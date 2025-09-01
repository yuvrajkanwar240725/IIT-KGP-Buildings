var wms_layers = [];


        var lyr_Satellite_0 = new ol.layer.Tile({
            'title': 'Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_KgpBuildings_1 = new ol.format.GeoJSON();
var features_KgpBuildings_1 = format_KgpBuildings_1.readFeatures(json_KgpBuildings_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KgpBuildings_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KgpBuildings_1.addFeatures(features_KgpBuildings_1);
var lyr_KgpBuildings_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KgpBuildings_1, 
                style: style_KgpBuildings_1,
                popuplayertitle: 'Kgp Buildings',
                interactive: true,
                title: '<img src="styles/legend/KgpBuildings_1.png" /> Kgp Buildings'
            });

lyr_Satellite_0.setVisible(true);lyr_KgpBuildings_1.setVisible(true);
var layersList = [lyr_Satellite_0,lyr_KgpBuildings_1];
lyr_KgpBuildings_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_KgpBuildings_1.set('fieldImages', {'id': '', 'Name': '', });
lyr_KgpBuildings_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_KgpBuildings_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});