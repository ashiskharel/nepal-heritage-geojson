# Nepal Cultural Heritage, Sacred Pilgrimage & Homestay Circuits — Open GeoJSON Dataset

**License:** Creative Commons Attribution 4.0 International (`CC-BY-4.0`)

An open, RFC 7946–compliant GeoJSON dataset mapping **historic places of interest, scriptural pilgrimage shrines, vetted community homestay towns, and interconnected cultural circuits** primarily across **Nepal** (Kathmandu Valley, Kavre, Nuwakot, Gandaki Hills, Lumbini, Janakpur/Mithila, Koshi, Mustang, and Sudurpashchim) with cross-border spiritual and trans-Himalayan corridors into **India** and **Tibet-China**.

Built for OpenStreetMap Nepal contributors, travel researchers, educators, trekking/cultural agencies, and developers building maps in PostGIS, MapLibre GL, Leaflet, Mapbox, or Flutter.

## Files Included

- [`data/nepal_heritage_sites.geojson`](./data/nepal_heritage_sites.geojson): **41** historic & sacred `Point` features (`flagship` + `deep_sanatana` scriptural tiers) across Nepal (primary), India, and Tibet-China with era, UNESCO status, tradition, scripture reference, category, indicative entry fee, and story highlights.
- [`data/nepal_cultural_circuits.geojson`](./data/nepal_cultural_circuits.geojson): **13** interconnected `LineString` corridors (**8 flagship**: Kathmandu Valley Living Heritage, Historic Hilltop Palaces, Buddha Circuit [Lumbini–Tilaurakot–Ramagrama–Bodh Gaya], Trans-Himalayan Kathmandu–Lhasa, Kailash–Manasarovar, Ramayana Circuit [Janakpur–Dhanushadham–Valmiki Ashram–Ayodhya], Goddesses / Shakti & Siddha Pithas Route, and Shiva–Buddha–Rishis Scriptural Route; plus **5 `deep_sanatana`** scriptural corridors: Char Kshetra Mahaparikrama, Far-West Shakti & Siddha Trail, Rishi Tapobhumi Trail, Damodar Kunda Shaligram Source, and Kedarkhanda Valley Mandala) linked via `connected_circuit_slugs`.
- [`data/nepal_community_homestays.geojson`](./data/nepal_community_homestays.geojson): **6** rural & heritage community homestay hubs in Nepal (zero personal phone numbers or PII — community/collective metadata only).

## Progressive Disclosure (`discovery_depth`)
Every site and circuit includes `discovery_depth` (`flagship` or `deep_sanatana`) so map and travel apps can render a clean core pilgrimage/heritage view by default and reveal deeper Sanatana Dharma scriptural circuits (Char Kshetra, Badimalika, Khaptad, Damodar Kunda, Rishi Tapobhumi) when users probe deeper.

## Privacy & Ethics Policy
- **Zero PII:** No personal phone numbers, passport data, or private residential addresses are included in this public dataset.
- **Verify Locally:** Entry fees and cross-border permit requirements (e-TIMS, ACAP, RAP, India e-Visa, Tibet Travel Permit) change periodically — always confirm with TAAN / NTB / NTNC / Department of Immigration.

## Validation

```bash
node scripts/validate_geojson.mjs
```

## Loading into PostGIS

```bash
ogr2ogr -f "PostgreSQL" PG:"dbname=nepal_tourism_os user=tourism" \
  data/nepal_heritage_sites.geojson -nln open_heritage_sites -overwrite
```
