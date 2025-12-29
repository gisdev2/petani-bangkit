-- Script to add and populate area_ha column for all district tables

DO $$
DECLARE
    table_name_iter text;
    tables text[] := ARRAY[
        'aceh_barat_daya',
        'aceh_besar',
        'aceh_jaya',
        'aceh_selatan',
        'aceh_singkil',
        'aceh_tamiang',
        'aceh_tengah',
        'aceh_timur',
        'nagan_raya',
        'pidie',
        'pidie_jaya',
        'simeulue',
        'dharmasraya',
        'kota_bukittinggi',
        'kota_padang',
        'kota_sawah_lunto',
        'lima_puluh_kota',
        'padang_pariaman',
        'karo',
        'kota_gunungsitoli',
        'kota_padangsidimpuan',
        'kota_pematang_siantar',
        'kota_tebing_tinggi',
        'labuhan_batu',
        'labuhan_batu_selatan',
        'labuhan_batu_utara',
        'langkat',
        'mandailing_natal',
        'nias',
        'nias_barat',
        'nias_selatan',
        'nias_utara',
        'padang_lawas',
        'padang_lawas_utara',
        'samosir',
        'serdang_bedagai',
        'simalungun',
        'tapanuli_selatan',
        'tapanuli_tengah',
        'toba_samosir',
        'aceh_tenggara',
        'aceh_utara',
        'bener_meriah',
        'bireuen',
        'gayo_lues',
        'kota_banda_aceh',
        'kota_langsa',
        'kota_lhokseumawe',
        'kota_sabang',
        'kota_subulussalam',
        'danau',
        'kepulauan_mentawai',
        'kota_padang_panjang',
        'kota_pariaman',
        'kota_payakumbuh',
        'kota_solok',
        'pasaman',
        'pasaman_barat',
        'sijunjung',
        'solok',
        'solok_selatan',
        'tanah_datar',
        'asahan',
        'batu_bara',
        'dairi',
        'danau_toba',
        'deli_serdang',
        'humbang_hasundutan',
        'kota_binjai',
        'kota_medan',
        'kota_sibolga',
        'kota_tanjung_balai',
        'pakpak_bharat'
    ];
BEGIN
    FOREACH table_name_iter IN ARRAY tables
    LOOP
        BEGIN
            -- 1. Add column if not exists
            EXECUTE format('ALTER TABLE public.%I ADD COLUMN IF NOT EXISTS area_ha numeric;', table_name_iter);
            
            -- 2. Update area_ha based on geometry (assuming SRID 4326, casting to geography for meters, then / 10000 for hectares)
            EXECUTE format('UPDATE public.%I SET area_ha = ST_Area(geom::geography) / 10000 WHERE area_ha IS NULL AND geom IS NOT NULL;', table_name_iter);
            
            RAISE NOTICE 'Processed table: %', table_name_iter;
        EXCEPTION WHEN OTHERS THEN
            RAISE NOTICE 'Skipping table % (might not exist or error: %)', table_name_iter, SQLERRM;
        END;
    END LOOP;
END $$;
