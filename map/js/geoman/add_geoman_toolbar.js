export function add_geoman_toolbar(map){
    // Enable Geoman toolbar
    map.pm.addControls({
        position: 'topleft',
        drawMarker: false,
        drawCircleMarker:false,
        drawCircle: false,
        drawPolygon: true,
        drawPolyline: false,
        drawRectangle: true,
        drawText: false,
        editMode: true,
        rotateMode: true,
        dragMode: true,
        cutMode: false,
        cutPolygon: false,
        removalMode: true
    });

};

