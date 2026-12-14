var wms_layers = [];


        var lyr_esrigray_0 = new ol.layer.Tile({
            'title': 'esri gray',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_gadm41_TUR_1_1 = new ol.format.GeoJSON();
var features_gadm41_TUR_1_1 = format_gadm41_TUR_1_1.readFeatures(json_gadm41_TUR_1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gadm41_TUR_1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gadm41_TUR_1_1.addFeatures(features_gadm41_TUR_1_1);
var lyr_gadm41_TUR_1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gadm41_TUR_1_1, 
                style: style_gadm41_TUR_1_1,
                popuplayertitle: 'gadm41_TUR_1',
                interactive: true,
    title: 'gadm41_TUR_1<br />\
    <img src="styles/legend/gadm41_TUR_1_1_0.png" /> 16147 - 144913<br />\
    <img src="styles/legend/gadm41_TUR_1_1_1.png" /> 144913 - 306852<br />\
    <img src="styles/legend/gadm41_TUR_1_1_2.png" /> 306852 - 575306<br />\
    <img src="styles/legend/gadm41_TUR_1_1_3.png" /> 575306 - 880919<br />\
    <img src="styles/legend/gadm41_TUR_1_1_4.png" /> 880919 - 1297885<br />' });

lyr_esrigray_0.setVisible(true);lyr_gadm41_TUR_1_1.setVisible(true);
var layersList = [lyr_esrigray_0,lyr_gadm41_TUR_1_1];
lyr_gadm41_TUR_1_1.set('fieldAliases', {'GID_1': 'GID_1', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'NAME_1': 'NAME_1', 'VARNAME_1': 'VARNAME_1', 'NL_NAME_1': 'NL_NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'CC_1': 'CC_1', 'HASC_1': 'HASC_1', 'ISO_1': 'ISO_1', 'MISIR_DANE': 'MISIR_DANE', 'Arpa_Ton': 'Arpa_Ton', 'MISIR_SILAJ': 'MISIR_SILAJ', 'Buyukbas': 'Buyukbas', 'Kucukbas': 'Kucukbas', 'BBHB': 'BBHB', });
lyr_gadm41_TUR_1_1.set('fieldImages', {'GID_1': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'NAME_1': 'TextEdit', 'VARNAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'TYPE_1': 'TextEdit', 'ENGTYPE_1': 'TextEdit', 'CC_1': 'TextEdit', 'HASC_1': 'TextEdit', 'ISO_1': 'TextEdit', 'MISIR_DANE': 'Range', 'Arpa_Ton': 'Range', 'MISIR_SILAJ': 'Range', 'Buyukbas': 'Range', 'Kucukbas': 'Range', 'BBHB': 'TextEdit', });
lyr_gadm41_TUR_1_1.set('fieldLabels', {'GID_1': 'hidden field', 'GID_0': 'hidden field', 'COUNTRY': 'hidden field', 'NAME_1': 'inline label - always visible', 'VARNAME_1': 'hidden field', 'NL_NAME_1': 'hidden field', 'TYPE_1': 'hidden field', 'ENGTYPE_1': 'hidden field', 'CC_1': 'hidden field', 'HASC_1': 'hidden field', 'ISO_1': 'hidden field', 'MISIR_DANE': 'inline label - always visible', 'Arpa_Ton': 'inline label - always visible', 'MISIR_SILAJ': 'inline label - always visible', 'Buyukbas': 'inline label - always visible', 'Kucukbas': 'inline label - always visible', 'BBHB': 'inline label - always visible', });
lyr_gadm41_TUR_1_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});