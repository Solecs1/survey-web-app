function exportDXF(coords){

let dxf = "0\nSECTION\n2\nENTITIES\n"

for(let i=0;i<coords.length;i++){

let j=(i+1)%coords.length

dxf += "0\nLINE\n8\n0\n"
dxf += "10\n"+coords[i][0]+"\n"
dxf += "20\n"+coords[i][1]+"\n"
dxf += "11\n"+coords[j][0]+"\n"
dxf += "21\n"+coords[j][1]+"\n"

}

dxf += "0\nENDSEC\n0\nEOF"

let blob = new Blob([dxf],{type:"application/dxf"})

let link=document.createElement("a")

link.href=URL.createObjectURL(blob)

link.download="GeoSurveyParcel.dxf"

link.click()

}
