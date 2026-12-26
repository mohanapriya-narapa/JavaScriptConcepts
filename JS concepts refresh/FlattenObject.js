function flattenObject(obj, parent, finalObj ){
for(let key in obj)
{  let path=key;
    if(parent)
    {
        path=parent+"_"+key
    }
    if(typeof obj[key]==="object")
    {
        flattenObject(obj[key], path, finalObj)
    }
    else{
        finalObj[path]=obj[key];
    }
}
return finalObj;
}
const user = {
    name: "Priya",
    address: {
        city: "Dallas",
        zip: "75201",
        coordinates: { lat: 32.78, lng: -96.8 }
    },
    preferences: {
        theme: "dark",
        emailAlerts: true
    }
};
console.log(flattenObject(user,"",{}));
// {
//     name: "Priya",
//     "address.city": "Dallas",
//     "address.zip": "75201",
//     "address.coordinates.lat": 32.78,
//     "address.coordinates.lng": -96.8,
//     "preferences.theme": "dark",
//     "preferences.emailAlerts": true
// }