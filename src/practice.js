import React, { useState } from "react";

function Functionname(){

const[username,setusername]=useState("");
const[pw,setpw]=useState("");
const[error,seterror]=useState("");

const Handlesubmit=(e)=>{

    e.preventDefault();

    if(username===""){

seterror("username is required");

    }
    else if(pw===""){

        seterror("pw is required")
    }
    
 else if(pw.length <5){

    seterror("pw required atleast 6 chars");


 }



 else{

seterror("");
alert("login is successful");

 };


}



return(

<div>

<form onSubmit={Handlesubmit}>
<input type="text" placeholder="username"
value={username}
onChange={(e)=>setusername(e.target.value)}

></input>

<input type="text" placeholder="pw"
value={pw}
onChange={(e)=>setpw(e.target.value)}

></input>
{error && <p style={{color:"red"}}>{error}</p>}
<button type="submit">login</button>

</form>


</div>

)





}

export default Functionname ;