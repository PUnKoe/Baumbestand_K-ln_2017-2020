var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Stadtteil_1 = new ol.format.GeoJSON();
var features_Stadtteil_1 = format_Stadtteil_1.readFeatures(json_Stadtteil_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stadtteil_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stadtteil_1.addFeatures(features_Stadtteil_1);
var lyr_Stadtteil_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stadtteil_1, 
                style: style_Stadtteil_1,
                popuplayertitle: 'Stadtteil',
                interactive: false,
                title: '<img src="styles/legend/Stadtteil_1.png" /> Stadtteil'
            });
var format_Vernderung3Jahre_2 = new ol.format.GeoJSON();
var features_Vernderung3Jahre_2 = format_Vernderung3Jahre_2.readFeatures(json_Vernderung3Jahre_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vernderung3Jahre_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vernderung3Jahre_2.addFeatures(features_Vernderung3Jahre_2);
var lyr_Vernderung3Jahre_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vernderung3Jahre_2, 
                style: style_Vernderung3Jahre_2,
                popuplayertitle: 'Veränderung (3 Jahre)',
                interactive: true,
    title: 'Veränderung (3 Jahre)<br />\
    <img src="styles/legend/Vernderung3Jahre_2_0.png" /> < -50<br />\
    <img src="styles/legend/Vernderung3Jahre_2_1.png" /> -50 - 0<br />\
    <img src="styles/legend/Vernderung3Jahre_2_2.png" /> 0 - 250<br />\
    <img src="styles/legend/Vernderung3Jahre_2_3.png" /> 250 - 500<br />\
    <img src="styles/legend/Vernderung3Jahre_2_4.png" /> > 500<br />' });
var lyr_Parkanlagen_3 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://geoportal.stadt-koeln.de/arcgis/services/freizeit_natur_sport/parkanlagen/MapServer/WMSServer",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Parkanlagen_punktuell24487",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Parkanlagen',
                            popuplayertitle: 'Parkanlagen',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Parkanlagen_3, 0]);

lyr_OpenStreetMap_0.setVisible(true);lyr_Stadtteil_1.setVisible(true);lyr_Vernderung3Jahre_2.setVisible(true);lyr_Parkanlagen_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Stadtteil_1,lyr_Vernderung3Jahre_2,lyr_Parkanlagen_3];
lyr_Stadtteil_1.set('fieldAliases', {'nummer': 'nummer', 'name': 'name', 'nr_stbez': 'nr_stbez', 'stbezirk': 'stbezirk', 'flaeche': 'flaeche', });
lyr_Vernderung3Jahre_2.set('fieldAliases', {'fid': 'fid', 'nummer': 'nummer', 'name': 'name', 'nr_stbez': 'nr_stbez', 'stbezirk': 'stbezirk', 'flaeche': 'flaeche', 'Bäume 2017': 'Bäume 2017', 'Bäume_2020': 'Bäume_2020', 'Baumbestand_Diff': 'Baumbestand_Diff', 'Veränderung': 'Veränderung', });
lyr_Stadtteil_1.set('fieldImages', {'nummer': 'TextEdit', 'name': 'TextEdit', 'nr_stbez': 'TextEdit', 'stbezirk': 'TextEdit', 'flaeche': 'TextEdit', });
lyr_Vernderung3Jahre_2.set('fieldImages', {'fid': '', 'nummer': 'TextEdit', 'name': 'TextEdit', 'nr_stbez': 'TextEdit', 'stbezirk': 'TextEdit', 'flaeche': 'TextEdit', 'Bäume 2017': 'TextEdit', 'Bäume_2020': 'TextEdit', 'Baumbestand_Diff': 'Range', 'Veränderung': '', });
lyr_Stadtteil_1.set('fieldLabels', {'nummer': 'hidden field', 'name': 'header label - always visible', 'nr_stbez': 'hidden field', 'stbezirk': 'hidden field', 'flaeche': 'hidden field', });
lyr_Vernderung3Jahre_2.set('fieldLabels', {'fid': 'hidden field', 'nummer': 'hidden field', 'name': 'inline label - visible with data', 'nr_stbez': 'hidden field', 'stbezirk': 'hidden field', 'flaeche': 'hidden field', 'Bäume 2017': 'hidden field', 'Bäume_2020': 'hidden field', 'Baumbestand_Diff': 'hidden field', 'Veränderung': 'inline label - visible with data', });
lyr_Vernderung3Jahre_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});