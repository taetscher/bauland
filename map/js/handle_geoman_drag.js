// Function to disable map dragging
export function disableMapDragging(map) {
    map.dragging.disable();
    // Also disable tap, which is relevant for mobile devices
    if (map.tap) map.tap.disable(); 
}

// Function to enable map dragging
export function enableMapDragging(map) {
    map.dragging.enable();
    if (map.tap) map.tap.enable();
}