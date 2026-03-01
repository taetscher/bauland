export function filteredWmsRequestFromGeom(url, layername, wfs_version, crs = 'EPSG:4326', filter_geometry){

    // convert geojson to gml
    console.log(filter_geometry);
    const gml_representation = geoJSONPolygonToGML(filter_geometry, crs);

    // create xml filter geom
    const xmlFilter = `
    <ogc:Filter xmlns:ogc="http://www.opengis.net/ogc">
    <ogc:Intersects>
        <ogc:PropertyName>geom</ogc:PropertyName>
        ${gml_representation}
    </ogc:Intersects>
    </ogc:Filter>
    `;

    // create a BBOX
    const bbox = geoJSONToBBox(filter_geometry);

    console.log(xmlFilter);

    // create request params
    const params = new URLSearchParams({
        service: "WFS",
        srsName: crs,
        request: "GetFeature",
        typeName: layername,
        version: wfs_version,
        outputFormat: "application/json; subtype=geojson",
        BBOX: bbox
    });

    console.log(`Requesting ${url} with params ${params}`)

    fetch(`${url}?${params.toString()}`)
    .then(response => {
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        console.log("HTTP status:", response.status);
        return response.json(); // parse JSON correctly
    })
    .then(data => {
        console.log("Response data:", data);
    })
    .catch(error => {
        console.error("Error:", error);
    });
};

function geoJSONToBBox(geojson) {
  const coords = geojson.geometry.coordinates[0]; // outer ring
  let minX = coords[0][0];
  let minY = coords[0][1];
  let maxX = coords[0][0];
  let maxY = coords[0][1];

  coords.forEach(([x, y]) => {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  });

  
  const bboxString = [minX, minY, maxX, maxY].join(",");

  console.log(bboxString);

  return bboxString;
}

function geoJSONPolygonToGML(geom, srsName = "EPSG:4326") {
    if (geom.geometry.type !== "Polygon") {
        throw new Error("Only Polygon type is supported");
    }

    const outerRing = geom.geometry.coordinates[0];

    // Repeat the first coordinate at the end if it's not already closed
    const closedRing = [...outerRing];
    const first = outerRing[0];
    const last = outerRing[outerRing.length - 1];

    if (first[0] !== last[0] || first[1] !== last[1]) {
        closedRing.push(first);
    }

    // Convert [[lng,lat],...] → "lng lat lng lat ..."
    const posList = closedRing
        .map(coord => `${coord[0]} ${coord[1]}`)
        .join(" ");

    const gmlfilter = `
    <gml:Polygon srsName="${srsName}" xmlns:gml="http://www.opengis.net/gml">
    <gml:exterior>
        <gml:LinearRing>
        <gml:posList>
            ${posList}
        </gml:posList>
        </gml:LinearRing>
    </gml:exterior>
    </gml:Polygon>`;

    console.log(gmlfilter);

    return gmlfilter
}