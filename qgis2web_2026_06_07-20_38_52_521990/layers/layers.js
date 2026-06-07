var wms_layers = [];

var format_tza_admbnda_adm1_20181019_0 = new ol.format.GeoJSON();
var features_tza_admbnda_adm1_20181019_0 = format_tza_admbnda_adm1_20181019_0.readFeatures(json_tza_admbnda_adm1_20181019_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tza_admbnda_adm1_20181019_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tza_admbnda_adm1_20181019_0.addFeatures(features_tza_admbnda_adm1_20181019_0);
var lyr_tza_admbnda_adm1_20181019_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tza_admbnda_adm1_20181019_0, 
                style: style_tza_admbnda_adm1_20181019_0,
                popuplayertitle: 'tza_admbnda_adm1_20181019',
                interactive: true,
    title: 'tza_admbnda_adm1_20181019<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_0.png" /> Arusha<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_1.png" /> Dar-es-salaam<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_2.png" /> Dodoma<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_3.png" /> Geita<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_4.png" /> Iringa<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_5.png" /> Kagera<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_6.png" /> Kaskazini Pemba<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_7.png" /> Kaskazini Unguja<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_8.png" /> Katavi<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_9.png" /> Kigoma<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_10.png" /> Kilimanjaro<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_11.png" /> Kusini Pemba<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_12.png" /> Kusini Unguja<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_13.png" /> Lindi<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_14.png" /> Manyara<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_15.png" /> Mara<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_16.png" /> Mbeya<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_17.png" /> Mjini Magharibi<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_18.png" /> Morogoro<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_19.png" /> Mtwara<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_20.png" /> Mwanza<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_21.png" /> Njombe<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_22.png" /> Pwani<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_23.png" /> Rukwa<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_24.png" /> Ruvuma<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_25.png" /> Shinyanga<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_26.png" /> Simiyu<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_27.png" /> Singida<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_28.png" /> Songwe<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_29.png" /> Tabora<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_30.png" /> Tanga<br />\
    <img src="styles/legend/tza_admbnda_adm1_20181019_0_31.png" /> <br />' });

lyr_tza_admbnda_adm1_20181019_0.setVisible(true);
var layersList = [lyr_tza_admbnda_adm1_20181019_0];
lyr_tza_admbnda_adm1_20181019_0.set('fieldAliases', {'ADM0_EN': 'ADM0_EN', 'ADM0_SW': 'ADM0_SW', 'ADM0_PCODE': 'ADM0_PCODE', 'ADM1_EN': 'ADM1_EN', 'ADM1_PCODE': 'ADM1_PCODE', });
lyr_tza_admbnda_adm1_20181019_0.set('fieldImages', {'ADM0_EN': 'TextEdit', 'ADM0_SW': 'TextEdit', 'ADM0_PCODE': 'TextEdit', 'ADM1_EN': 'TextEdit', 'ADM1_PCODE': 'TextEdit', });
lyr_tza_admbnda_adm1_20181019_0.set('fieldLabels', {'ADM0_EN': 'inline label - always visible', 'ADM0_SW': 'inline label - always visible', 'ADM0_PCODE': 'inline label - always visible', 'ADM1_EN': 'inline label - always visible', 'ADM1_PCODE': 'inline label - always visible', });
lyr_tza_admbnda_adm1_20181019_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});