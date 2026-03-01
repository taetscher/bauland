import { add_geoman_toolbar } from "./geoman/add_geoman_toolbar.js";
import { add_geoman_event_listeners } from "./geoman/event_listeners.js";

// Initialize Leaflet map
const maxzoom = 25;
const map = L.map('map', {
    maxZoom: maxzoom
}).setView([46.56,8.17], 9);

// Add a basemap (Orthofoto)
const orthofoto = L.tileLayer('https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg', {
    maxNativeZoom: 21,
    maxZoom: 21,
    opacity: 0.7,
    zIndex: 12,
    format: 'image/png',
    attribution: '&copy; <a href="www.swisstopo.admin.ch">swisstopo</a>'
});

// add basemap to map
orthofoto.addTo(map);

// Add a basemap (Orthofoto)
const orthofoto_wms = L.tileLayer.wms('https://wms.geo.admin.ch/', {
    layers: 'ch.swisstopo.swissimage', 
    minZoom: 20,
    maxZoom: maxzoom,
    opacity: 0.7,
    zIndex: 13,
    attribution: '&copy; <a href="www.swisstopo.admin.ch">swisstopo</a>'
});

// add basemap to map
orthofoto_wms.addTo(map);

// Add a basemap (Orthofoto)
const av = L.tileLayer.wms('https://geodienste.ch/db/av_0/deu', {
    layers: 'daten',
    maxNativeZoom: 23,
    maxZoom: maxzoom,
    opacity: 0.4,
    zIndex: 15,
    attribution: '&copy; <a href="geodienste.ch">geodienste.ch</a>'
});

// add basemap to map
av.addTo(map);


//when map is loaded append event listeners
map.whenReady(function() {

    add_geoman_toolbar(map);
    add_geoman_event_listeners(map);

});

