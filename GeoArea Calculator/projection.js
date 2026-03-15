function utmToLatLon(easting, northing, zone){

let utm = "+proj=utm +zone="+zone+" +datum=WGS84 +units=m +no_defs"
let wgs84 = "+proj=longlat +datum=WGS84 +no_defs"

let result = proj4(utm,wgs84,[easting,northing])

return [result[1],result[0]]

}
