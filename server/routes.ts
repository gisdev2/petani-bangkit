import type { Express, NextFunction, Request, Response } from "express";
import { createServer, type Server } from "http";
import { query } from "./db";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(
    "/api/district-stats",
    async (
      req: Request,
      res: Response,
      next: NextFunction,
    ): Promise<void> => {
      try {
        const { province, district } = req.body ?? {};
        console.log("=== START /api/district-stats ===");
        console.log("Request body:", { province, district });

        if (!province || !district) {
          console.log("ERROR: Missing province or district");
          res.status(400).json({
            message: "province and district are required",
          });
          return;
        }

        // First, check what districts exist for this province (Diagnostic only)
        console.log("0. Checking available districts for province:", province);
        // We don't await this to block the main stats, just fire and forget or await if we want to see it in order.
        // Actually, let's keep it but not let it block the main stats if possible, or just include it in Promise.all if we want to log it.
        // For now, I'll keep it as is but move it before the parallel block.
        
        console.log("Starting parallel queries...");
        console.log(`Querying district area for Province: '${province}', District: '${district}'`);
        console.time("QueryDuration");

        const districtQuery = query<{ area_ha: number }>(
          `SELECT area_ha
           FROM pb_boundary_district
           WHERE TRIM(gaul1_name) ILIKE TRIM($1) AND TRIM(gaul2_name) ILIKE TRIM($2)
           LIMIT 1`,
          [province, district]
        );

        const floodQuery = query<{ total_area: string | null }>(
          `SELECT COALESCE(SUM(area_ha), 0) AS total_area
           FROM pb_flood
           WHERE gaul1_name = $1 AND gaul2_name = $2`,
          [province, district]
        );

        const landslideQuery = query<{ total_area: string | null }>(
          `SELECT COALESCE(SUM(area_ha), 0) AS total_area
           FROM pb_landslide
           WHERE gaul1_name = $1 AND gaul2_name = $2`,
          [province, district]
        );

        const cocoaQuery = query<{ total_area: string | null }>(
          `SELECT COALESCE(SUM(area_ha), 0) AS total_area
           FROM pb_comm_cocoa
           WHERE gaul1_name = $1 AND gaul2_name = $2`,
          [province, district]
        );

        const cocoaFloodQuery = query<{ total_area: string | null }>(
          `SELECT COALESCE(SUM(area_ha), 0) AS total_area
           FROM pb_flood_cocoa_intersect
           WHERE gaul1_name = $1 AND gaul2_name = $2`,
          [province, district]
        );

        const [districtResult, floodResult, landslideResult, cocoaResult, cocoaFloodResult] = await Promise.all([
          districtQuery,
          floodQuery,
          landslideQuery,
          cocoaQuery,
          cocoaFloodQuery
        ]);
        
        console.timeEnd("QueryDuration");
        console.log("Queries finished.");

        console.log(`District Query returned ${districtResult.rows.length} rows.`);
        if (districtResult.rows.length > 0) {
            console.log("Row data:", districtResult.rows[0]);
        } else {
            console.log("No district found matching the criteria.");
        }

        console.log("Flood result:", floodResult.rows[0]);
        console.log("Landslide result:", landslideResult.rows[0]);
        console.log("Cocoa result:", cocoaResult.rows[0]);
        console.log("Cocoa Flood result:", cocoaFloodResult.rows[0]);

        const response = {
          districtAreaHa: Number(districtResult.rows[0]?.area_ha ?? 0),
          floodAreaHa: Number(floodResult.rows[0]?.total_area ?? 0),
          landslideAreaHa: Number(landslideResult.rows[0]?.total_area ?? 0),
          cocoaAreaHa: Number(cocoaResult.rows[0]?.total_area ?? 0),
          cocoaFloodAreaHa: Number(cocoaFloodResult.rows[0]?.total_area ?? 0),
        };
        
        console.log("Final response:", response);
        console.log("=== END /api/district-stats SUCCESS ===");
        
        res.json(response);
      } catch (error) {
        console.error("=== ERROR in /api/district-stats ===");
        console.error("Error details:", error);
        console.error("Error message:", error instanceof Error ? error.message : String(error));
        console.error("Error stack:", error instanceof Error ? error.stack : "No stack trace");
        res.status(500).json({
          message: "Failed to compute district statistics. Please try again.",
          error: error instanceof Error ? error.message : String(error)
        });
      }
    },
  );

  app.post(
    "/api/flood-geojson",
    async (
      req: Request,
      res: Response,
      next: NextFunction,
    ): Promise<void> => {
      try {
        const { province, district } = req.body ?? {};

        if (!province || !district) {
          res.status(400).json({
            message: "province and district are required",
          });
          return;
        }

        const result = await query<{
          geojson: any;
        }>(
          `SELECT 
            json_build_object(
              'type', 'FeatureCollection',
              'features', COALESCE(json_agg(
                json_build_object(
                  'type', 'Feature',
                  'geometry', ST_AsGeoJSON(geom)::json,
                  'properties', json_build_object(
                    'gid', gid,
                    'gaul0_name', gaul0_name,
                    'gaul1_name', gaul1_name,
                    'gaul2_name', gaul2_name,
                    'area_ha', area_ha
                  )
                )
              ) FILTER (WHERE geom IS NOT NULL), '[]'::json)
            ) AS geojson
          FROM pb_flood
          WHERE gaul1_name = $1
            AND gaul2_name = $2;`,
          [province, district],
        );

        const geojson = result.rows[0]?.geojson ?? {
          type: "FeatureCollection",
          features: [],
        };

        res.json(geojson);
      } catch (error) {
        next(error);
      }
    },
  );

  app.post(
    "/api/landslide-geojson",
    async (
      req: Request,
      res: Response,
      next: NextFunction,
    ): Promise<void> => {
      try {
        const { province, district } = req.body ?? {};

        if (!province || !district) {
          res.status(400).json({
            message: "province and district are required",
          });
          return;
        }

        const result = await query<{
          geojson: any;
        }>(
          `SELECT 
            json_build_object(
              'type', 'FeatureCollection',
              'features', COALESCE(json_agg(
                json_build_object(
                  'type', 'Feature',
                  'geometry', ST_AsGeoJSON(geom)::json,
                  'properties', json_build_object(
                    'gid', gid,
                    'gaul0_name', gaul0_name,
                    'gaul1_name', gaul1_name,
                    'gaul2_name', gaul2_name,
                    'area_ha', area_ha
                  )
                )
              ) FILTER (WHERE geom IS NOT NULL), '[]'::json)
            ) AS geojson
          FROM pb_landslide
          WHERE gaul1_name = $1
            AND gaul2_name = $2;`,
          [province, district],
        );

        const geojson = result.rows[0]?.geojson ?? {
          type: "FeatureCollection",
          features: [],
        };

        res.json(geojson);
      } catch (error) {
        next(error);
      }
    },
  );

  app.post(
    "/api/cocoa-geojson",
    async (
      req: Request,
      res: Response,
      next: NextFunction,
    ): Promise<void> => {
      try {
        const { province, district } = req.body ?? {};

        if (!province || !district) {
          res.status(400).json({
            message: "province and district are required",
          });
          return;
        }

        const result = await query<{
          geojson: any;
        }>(
          `SELECT 
            json_build_object(
              'type', 'FeatureCollection',
              'features', COALESCE(json_agg(
                json_build_object(
                  'type', 'Feature',
                  'geometry', ST_AsGeoJSON(geom)::json,
                  'properties', json_build_object(
                    'gid', gid,
                    'gaul0_name', gaul0_name,
                    'gaul1_name', gaul1_name,
                    'gaul2_name', gaul2_name,
                    'area_ha', area_ha
                  )
                )
              ) FILTER (WHERE geom IS NOT NULL), '[]'::json)
            ) AS geojson
          FROM pb_comm_cocoa
          WHERE gaul1_name = $1
            AND gaul2_name = $2;`,
          [province, district],
        );

        const geojson = result.rows[0]?.geojson ?? {
          type: "FeatureCollection",
          features: [],
        };

        res.json(geojson);
      } catch (error) {
        next(error);
      }
    },
  );

  app.post(
    "/api/coffee-geojson",
    async (
      req: Request,
      res: Response,
      next: NextFunction,
    ): Promise<void> => {
      try {
        const { province, district } = req.body ?? {};

        if (!province || !district) {
          res.status(400).json({
            message: "province and district are required",
          });
          return;
        }

        // Sanitize table name: "Aceh Barat" -> "aceh_barat"
        // Only allow letters, numbers, and underscores
        const tableName = district.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
        
        console.log(`[Coffee API] Lookup for district: '${district}' -> table: '${tableName}'`);

        if (!tableName) {
          res.status(400).json({ message: "Invalid district name for table lookup" });
          return;
        }

        // Dynamic table query
        // We assume the table exists and has 'geom', 'gid', 'area_ha' columns
        const queryText = `
          SELECT 
            json_build_object(
              'type', 'FeatureCollection',
              'features', COALESCE(json_agg(
                json_build_object(
                  'type', 'Feature',
                  'geometry', ST_AsGeoJSON(geom)::json,
                  'properties', json_build_object(
                    'gid', gid,
                    'area_ha', area_ha
                  )
                )
              ) FILTER (WHERE geom IS NOT NULL), '[]'::json)
            ) AS geojson
          FROM "${tableName}"
        `;

        const result = await query<{
          geojson: any;
        }>(queryText);
        
        const featureCount = result.rows[0]?.geojson?.features?.length || 0;
        console.log(`[Coffee API] Found ${featureCount} features in table '${tableName}'`);

        const geojson = result.rows[0]?.geojson ?? {
          type: "FeatureCollection",
          features: [],
        };

        res.json(geojson);
      } catch (error) {
        // If table doesn't exist, return empty feature collection
        if (error instanceof Error && (error.message.includes('does not exist') || error.message.includes('undefined table'))) {
          const districtName = req.body?.district || 'unknown';
          console.warn(`[Coffee API] Table "${String(districtName).toLowerCase().replace(/\s+/g, '_')}" not found. Returning empty.`);
          res.json({ type: "FeatureCollection", features: [] });
          return;
        }
        console.error("[Coffee API] Error:", error);
        next(error);
      }
    },
  );

  return httpServer;
}
