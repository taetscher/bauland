import { filteredWmsRequestFromGeom } from "./request_filtered_wfs.js";
import * as layer_styles from "./layer_styles.js"

export async function analyze_bauland(drawn_polygon, map){

    const config = await loadWFSConfig();
    console.log(config);

    const datasets = {};

    for (const input in config) {
        //console.log(`${input}:`);
        const url = config[input].uri;
        const typename = config[input].typename;
        const epsg = config[input].srs;
        const wfs_version = config[input].wfs_version;

        //console.log(`${config[input]},${url},${typename},${epsg},${wfs_version}`);

        const data = await filteredWmsRequestFromGeom(url, typename, wfs_version, epsg, drawn_polygon);
        //console.log(data);

        datasets[input] = data;
        
    }

    // filter bauzone from grundnutzung
    const bauzone_codes = [11, 13];
    const bauzonen = {
        type: "FeatureCollection",
        features: datasets['grundnutzung'].features.filter(feature => bauzone_codes.includes(feature.properties.hauptnutzung_code))
    };

    // combine to multipolygon, to make intersects more accurate
    datasets['bauzone'] = turf.combine(bauzonen);
    L.geoJSON(datasets['bauzone'], layer_styles.bauzone_style).addTo(map);

    // filter liegenschaft in bauzone
    datasets['liegenschaft_in_bauzone'] = {
        type: "FeatureCollection",
        features: datasets['liegenschaft'].features.filter(f =>
            datasets['bauzone'].features.some(g => turf.booleanWithin(f, g))
        )
    };

    // filter liegenschaft that does not have gebaeude
    datasets['unbebaute_liegenschaften_in_bauzone'] = {
        type: "FeatureCollection",
        features: datasets['liegenschaft_in_bauzone'].features.filter(f =>
            !datasets['gebaeude'].features.some(g => turf.booleanIntersects(f, g))
        )
    };

    // Add each layer to the map
    console.log(datasets['unbebaute_liegenschaften_in_bauzone']);
    L.geoJSON(datasets['unbebaute_liegenschaften_in_bauzone'], layer_styles.bauland_style).addTo(map);

};

async function loadWFSConfig() {
    // Load the JSON file
    const response = await fetch('./map/js/bauland_analysis/wfs_sources.json'); // must be served by your dev server
    const config = await response.json();
    return config;
}
