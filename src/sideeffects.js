import React, { useEffect, useState } from "react";

 function Weather(){


//declaring variables and functions , that is initialized as empty as string.

const [city,setcity]=useState("");
const [search,setsearch]=useState("");
const [temp,settemp]=useState("");



useEffect(()=>{

    if(!search)return;


   fetch(` https://geocoding-api.open-meteo.com/v1/search?name=${search}  `)
   .then(res => res.json())
.then(location =>{

const{latitude,longitude}=location.results[0];
return fetch(

`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`

);

})

.then(res=>res.json())
.then(data => settemp(data.current_weather.temperature));





},[search]


);



return(
  <div>

<h2 className=" text-center text-success mt-3">Temperature</h2>
<br></br>
<br></br>
<input type="text" placeholder="Enter city" 

onChange={e=>setcity(e.target.value)}


/>

<br></br>
<br></br>
<button className="btn btn-primary "   onClick={()=>setsearch(city)}>Get Weather</button>

{temp && <p> Temperature:{temp} Celsious</p>}

  </div>



);



 }


 export default Weather;