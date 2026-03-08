export function add_geoman_toolbar(map){
    // Enable Geoman toolbar
    map.pm.addControls({
        position: 'topleft',
        drawMarker: false,
        drawCircleMarker:false,
        drawCircle: false,
        drawPolygon: false,
        drawPolyline: false,
        drawRectangle: true,
        drawText: false,
        editMode: false,
        rotateMode: false,
        dragMode: false,
        cutMode: false,
        cutPolygon: false,
        removalMode: true
    });

};

