import React, { useEffect, useState } from "react";


function Time(){

const [second,setseconds]=useState(0);
const [running,setrunning]=useState(false);


useEffect(() => {

if(!running) return

const timer=setInterval(()=>{

setseconds(s=>s + 1);



},1000);

return()=>clearInterval(timer);

},[running]);






return(

<div>

<h1>Attendance Timer:{second}</h1>
<button onClick={()=>setrunning(true)}>start</button>
<button onClick={()=>setrunning(false)}>stop</button>


</div>



);

}

export default Time;