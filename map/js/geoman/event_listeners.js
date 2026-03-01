import { enableMapDragging, disableMapDragging } from "./handle_geoman_drag.js";
import { analyze_bauland } from "../bauland_analysis/analyze_bauland.js";

export function add_geoman_event_listeners(map){

    console.log("adding geoman event listeners...")

    // listen to when a new layer (feature) is created
    map.on('pm:create', async function(e) {

        enableMapDragging(map);
        
        const layer = e.layer;
        const gjson = layer.toGeoJSON();

        await analyze_bauland(gjson, map);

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
