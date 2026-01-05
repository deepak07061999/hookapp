import React, { useState } from "react";

import './counter.css';


function Counter(){

const [count,setcount]=useState(0);


const increment=()=>{

    setcount(count + 1);

}

const decrement=() =>{

setcount(count - 1);

}



return(

<div id="s">


<h1 style={{border:"2px solid black",backgroundColor:"red",width:"20%", marginLeft:"40%"}}>count app</h1>
<h3>count:{count}</h3>

<button onClick={increment} style={{margin:"10px"}}>+</button>
<button onClick={decrement}>-</button>






</div>


);


}

export default Counter;