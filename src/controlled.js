import React, { useState } from "react";


function ControlledLogin(){

const [username,setusername]=useState("");
const [password,setpassword]=useState("");
const [error,seterror]=useState("");


const Handlesubmit=(e)=>{
//It avaoids forms auto submission everytime.
e.preventDefault();

if(username===""){

    seterror("Username is required");
}

else if(password.length < 6){


    seterror("password must be atleast 6 characters");
}

else{

seterror("");
alert("Login is successful");

}



};



return(


<div>
<form onSubmit={Handlesubmit}>
    <h3>Controlled login</h3>
    <input type="text" placeholder="Enter username"
    value={username}
    onChange={(e)=> setusername(e.target.value)}
    
    
    />
    <br></br>

    <input type="text" placeholder="password"
value={password}
onChange={(e)=>setpassword(e.target.value)}
/>

<br></br>

{error && <p style={{color:"red"}}>{error}</p>}
<button type="submit">Login</button>









</form>
</div>


)

}

export default ControlledLogin;

