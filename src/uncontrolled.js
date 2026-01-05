import React, { useRef } from "react";

function Uncontrolled(){


const phoneref=useRef();


const handleSubmit = (e)=>{
    
e.preventDefault();

const phone = phoneref.current.value;


if(phone === "") {

alert("phone number is required!!!");


}

else if(phone.length!==10){


alert("invalid!!! phone number must be 10 digits")

}
else{

alert("You entered a correct number"+phone)

}

}


    return(


        <div>

     <form onSubmit={handleSubmit}>
        <h1>uncontrolled form</h1>
        <input type="text"
        
        ref={phoneref}
        placeholder="enter your number"
        
        />

        <button type="submit">submit</button>

        </form>


        </div>
    );




}

export default Uncontrolled;