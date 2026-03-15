let coords = [];
let map = L.map('map').setView([6.5244,3.3792],13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
}).addTo(map);

let polygonLayer = null;

function loadExcel(){

let file = document.getElementById("excelFile").files[0];

if(!file){
alert("Please choose a coordinate file");
return;
}

let reader = new FileReader();

reader.onload = function(e){

let data = new Uint8Array(e.target.result);
let workbook = XLSX.read(data,{type:'array'});
let sheet = workbook.Sheets[workbook.SheetNames[0]];
let rows = XLSX.utils.sheet_to_json(sheet);

coords = [];

let table = document.getElementById("coordTable");

table.innerHTML = "<tr><th>Point</th><th>X</th><th>Y</th><th>Bearing</th><th>Distance</th></tr>";

rows.forEach((row,i)=>{

let x = row.X || row.Easting || row.E || row.x;
let y = row.Y || row.Northing || row.N || row.y;

if(x && y){

coords.push([parseFloat(x),parseFloat(y)]);

let r = table.insertRow();

r.insertCell(0).innerHTML = i+1;
r.insertCell(1).innerHTML = x;
r.insertCell(2).innerHTML = y;
r.insertCell(3).innerHTML = "";
r.insertCell(4).innerHTML = "";

}

});

};

reader.readAsArrayBuffer(file);

}

function computeSurvey(){

let table = document.getElementById("coordTable");

let area = 0;
let latlngs = [];

for(let i=0;i<coords.length;i++){

let j = (i+1)%coords.length;

let dx = coords[j][0] - coords[i][0];
let dy = coords[j][1] - coords[i][1];

let distance = Math.sqrt(dx*dx + dy*dy);

let azimuth = Math.atan2(dx,dy) * 180/Math.PI;

if(azimuth < 0){
azimuth += 360;
}

table.rows[i+1].cells[3].innerHTML = azimuth.toFixed(4)+"°";
table.rows[i+1].cells[4].innerHTML = distance.toFixed(3);

area += (coords[i][0]*coords[j][1]) - (coords[j][0]*coords[i][1]);

/* approximate UTM → LatLon for map display */

let lat = coords[i][1] / 111320;
let lon = coords[i][0] / 111320;

latlngs.push([lat,lon]);

}

area = Math.abs(area/2);

document.getElementById("areaResult").innerHTML =
"Parcel Area = "+area.toFixed(3)+" sq.m";

if(polygonLayer){
map.removeLayer(polygonLayer);
}

polygonLayer = L.polygon(latlngs,{color:'red'}).addTo(map);

map.fitBounds(polygonLayer.getBounds());

window.finalArea = area;

}

function exportCAD(){

let cad = "POINT,X,Y\n";

coords.forEach((c,i)=>{

cad += (i+1)+","+c[0]+","+c[1]+"\n";

});

cad += "\nAREA,"+window.finalArea;

let blob = new Blob([cad],{type:"text/csv"});

let link = document.createElement("a");

link.href = URL.createObjectURL(blob);

link.download = "GeoSurvey_CAD.csv";

link.click();

}
