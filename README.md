# Nepal Cultural Heritage & Homestay Circuits — Open GeoJSON Dataset

**License:** Creative Commons Attribution 4.0 International (`CC-BY-4.0`)

An open, RFC 7946–compliant GeoJSON dataset mapping **historic places of interest, vetted community homestay towns, and curated cultural heritage circuits** primarily across **Nepal** (Kathmandu Valley, Kavre, Nuwakot, Gandaki Hills, Lumbini, and Mustang) with cross-border spiritual and trans-Himalayan links into **India** and **Tibet**.

Built for OpenStreetMap Nepal contributors, travel researchers, educators, trekking/cultural agencies, and developers building maps in PostGIS, Leaflet, Mapbox, or Flutter.

## Files Included

- [`data/nepal_heritage_sites.geojson`](./data/nepal_heritage_sites.geojson): 15 historic `Point` features (10 in Nepal, 3 in India, 2 in Tibet) with era, UNESCO status, category, indicative entry fee, and story highlights.
- [`data/nepal_cultural_circuits.geojson`](./data/nepal_cultural_circuits.geojson): 4 curated `LineString` cultural corridors linking historic towns and cross-border pilgrimage/trade routes.
- [`data/nepal_community_homestays.geojson`](./data/nepal_community_homestays.geojson): 6 rural & heritage community homestay hubs in Nepal (zero personal phone numbers or PII — community/collective metadata only).

## Privacy & Ethics Policy
- **Zero PII:** No personal phone numbers, passport data, or private residential addresses are included in this public dataset.
- **Verify Locally:** Entry fees and cross-border permit requirements (TIMS, India e-Visa, Tibet Travel Permit) change periodically — always confirm with TAAN / NTB / official authorities.

## Validation

```bash
node scripts/validate_geojson.mjs
```

## Loading into PostGIS

```bash
ogr2ogr -f "PostgreSQL" PG:"dbname=nepal_tourism_os user=tourism" \
  data/nepal_heritage_sites.geojson -nln open_heritage_sites -overwrite
```
