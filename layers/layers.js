var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_COMM_1 = new ol.format.GeoJSON();
var features_COMM_1 = format_COMM_1.readFeatures(json_COMM_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_COMM_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_COMM_1.addFeatures(features_COMM_1);
var lyr_COMM_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_COMM_1, 
                style: style_COMM_1,
                popuplayertitle: 'COMM',
                interactive: true,
    title: 'COMM<br />\
    <img src="styles/legend/COMM_1_0.png" /> 24 - 93<br />\
    <img src="styles/legend/COMM_1_1.png" /> 93 - 163<br />\
    <img src="styles/legend/COMM_1_2.png" /> 163 - 232<br />\
    <img src="styles/legend/COMM_1_3.png" /> 232 - 302<br />\
    <img src="styles/legend/COMM_1_4.png" /> 302 - 371<br />' });
var format_REG_NANDO_2 = new ol.format.GeoJSON();
var features_REG_NANDO_2 = format_REG_NANDO_2.readFeatures(json_REG_NANDO_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_REG_NANDO_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_REG_NANDO_2.addFeatures(features_REG_NANDO_2);
var lyr_REG_NANDO_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_REG_NANDO_2, 
                style: style_REG_NANDO_2,
                popuplayertitle: 'REG_NANDO',
                interactive: true,
                title: '<img src="styles/legend/REG_NANDO_2.png" /> REG_NANDO'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_COMM_1.setVisible(true);lyr_REG_NANDO_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_COMM_1,lyr_REG_NANDO_2];
lyr_COMM_1.set('fieldAliases', {'COUNTRY': 'COUNTRY', 'NAME_3': 'NAME_3', 'COMM_NANDO_COUNTRY': 'COMM_NANDO_COUNTRY', 'COMM_NANDO_COMMUNE_NA': 'COMM_NANDO_COMMUNE_NA', 'COMM_NANDO_COMMUNE__1': 'COMM_NANDO_COMMUNE__1', 'COMM_NANDO_COMMUNE__2': 'COMM_NANDO_COMMUNE__2', 'COMM_NANDO_Sup km²': 'COMM_NANDO_Sup km²', 'COMM_NANDO_DENSITE': 'COMM_NANDO_DENSITE', });
lyr_REG_NANDO_2.set('fieldAliases', {'COUNTRY': 'COUNTRY', 'NAME_1': 'NAME_1', });
lyr_COMM_1.set('fieldImages', {'COUNTRY': 'TextEdit', 'NAME_3': 'TextEdit', 'COMM_NANDO_COUNTRY': 'TextEdit', 'COMM_NANDO_COMMUNE_NA': 'TextEdit', 'COMM_NANDO_COMMUNE__1': 'TextEdit', 'COMM_NANDO_COMMUNE__2': 'TextEdit', 'COMM_NANDO_Sup km²': 'TextEdit', 'COMM_NANDO_DENSITE': 'TextEdit', });
lyr_REG_NANDO_2.set('fieldImages', {'COUNTRY': 'TextEdit', 'NAME_1': 'TextEdit', });
lyr_COMM_1.set('fieldLabels', {'COUNTRY': 'no label', 'NAME_3': 'no label', 'COMM_NANDO_COUNTRY': 'no label', 'COMM_NANDO_COMMUNE_NA': 'no label', 'COMM_NANDO_COMMUNE__1': 'no label', 'COMM_NANDO_COMMUNE__2': 'no label', 'COMM_NANDO_Sup km²': 'no label', 'COMM_NANDO_DENSITE': 'inline label - always visible', });
lyr_REG_NANDO_2.set('fieldLabels', {'COUNTRY': 'hidden field', 'NAME_1': 'inline label - always visible', });
lyr_REG_NANDO_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});