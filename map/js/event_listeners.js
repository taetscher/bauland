import { enableMapDragging, disableMapDragging } from "./handle_geoman_drag.js";
import { filteredWmsRequestFromGeom } from "./request_filteded_wfs.js";

export function add_geoman_event_listeners(map){

    console.log("adding geoman event listeners...")

    // listen to when a new layer (feature) is created
    map.on('pm:create', function(e) {

        enableMapDragging(map);
        
        const layer = e.layer;
        const gjson = layer.toGeoJSON();

        console.log(gjson);
        
        const url = 'https://wfs.geodienste.ch/npl_nutzungsplanung_v1_2_0/deu';
        const typename = 'ms:grundnutzung';
        const epsg = 'urn:ogc:def:crs:EPSG::4326';
        const wfs_version = "1.1.0"
        const data = filteredWmsRequestFromGeom(url, typename, wfs_version, epsg, gjson);
        console.log(data);

    });

    // When a drawing mode starts (e.g., you click the 'Draw Polygon' button)
    map.on('pm:drawstart', function(e) {
        console.log("Draw mode started for shape:", e.shape);
        disableMapDragging(map);
    });

    // When the user explicitly cancels drawing (e.g. presses ESC or clicks the cancel button)
    map.on('pm:drawend', function(e) {
        console.log("Draw mode manually disabled/cancelled, enabling drag.");
        enableMapDragging(map);
    });

};
