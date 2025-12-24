export interface DistrictData {
  gaul2_name: string;
  gaul1_name: string;
  gaul2_code: number;
  geometry: any;
  properties: any;
}

export interface ProvinceOption {
  name: string;
  code: number;
}

export interface DistrictOption {
  name: string;
  code: number;
  gaul1_name: string;
}

export function parseGeoJSON(geojson: any): DistrictData[] {
  if (!geojson.features || !Array.isArray(geojson.features)) {
    return [];
  }

  return geojson.features
    .filter((feature: any) => feature.geometry && feature.properties)
    .map((feature: any) => ({
      gaul2_name: feature.properties.gaul2_name || '',
      gaul1_name: feature.properties.gaul1_name || '',
      gaul2_code: feature.properties.gaul2_code || 0,
      geometry: feature.geometry,
      properties: feature.properties,
    }));
}

export function getProvinces(districts: DistrictData[]): ProvinceOption[] {
  const provinceMap = new Map<string, number>();

  districts.forEach((d) => {
    if (!provinceMap.has(d.gaul1_name)) {
      provinceMap.set(d.gaul1_name, d.gaul2_code);
    }
  });

  return Array.from(provinceMap.entries())
    .map(([name, code]) => ({ name, code }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getDistrictsByProvince(
  districts: DistrictData[],
  province: string
): DistrictOption[] {
  return districts
    .filter((d) => d.gaul1_name === province)
    .map((d) => ({
      name: d.gaul2_name,
      code: d.gaul2_code,
      gaul1_name: d.gaul1_name,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getDistrictByCode(
  districts: DistrictData[],
  code: number
): DistrictData | null {
  return districts.find((d) => d.gaul2_code === code) || null;
}

export function getDistrictArea(geometry: any): number {
  if (geometry.type === 'GeometryCollection' && geometry.geometries) {
    const polygon = geometry.geometries.find((g: any) => g.type === 'Polygon');
    if (polygon) {
      return calculatePolygonArea(polygon.coordinates[0]);
    }
  } else if (geometry.type === 'Polygon') {
    return calculatePolygonArea(geometry.coordinates[0]);
  }
  return 0;
}

function calculatePolygonArea(coords: [number, number][]): number {
  let area = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    area +=
      (coords[i + 1][0] - coords[i][0]) *
      (coords[i + 1][1] + coords[i][1]);
  }
  return Math.abs(area) / 2;
}

export function getGeometryForMap(geometry: any): any {
  if (geometry.type === 'GeometryCollection' && geometry.geometries) {
    const polygon = geometry.geometries.find((g: any) => g.type === 'Polygon');
    return polygon || geometry;
  }
  return geometry;
}

export function calculateBounds(geometry: any): [[number, number], [number, number]] | null {
  const coords: [number, number][] = [];

  const collectCoords = (coords_array: any[]) => {
    coords_array.forEach((item: any) => {
      if (Array.isArray(item)) {
        if (typeof item[0] === 'number' && typeof item[1] === 'number') {
          coords.push([item[1], item[0]]);
        } else {
          collectCoords(item);
        }
      }
    });
  };

  if (geometry.type === 'GeometryCollection' && geometry.geometries) {
    const polygon = geometry.geometries.find((g: any) => g.type === 'Polygon');
    if (polygon && polygon.coordinates) {
      collectCoords(polygon.coordinates);
    }
  } else if (geometry.type === 'Polygon' && geometry.coordinates) {
    collectCoords(geometry.coordinates);
  } else if (geometry.type === 'MultiPolygon' && geometry.coordinates) {
    collectCoords(geometry.coordinates);
  }

  if (coords.length === 0) return null;

  const lats = coords.map(c => c[0]);
  const lngs = coords.map(c => c[1]);

  return [
    [Math.min(...lats), Math.min(...lngs)],
    [Math.max(...lats), Math.max(...lngs)]
  ];
}
