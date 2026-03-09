import { useState } from "react";

function Register(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [confirmPassword,setConfirmPassword] = useState("");

const handleSubmit = async (e)=>{

e.preventDefault();

if(password !== confirmPassword){
alert("Passwords do not match");
return;
}

let response = await fetch(
"https://worksheet-auth.mashupstack.com/register",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
user_name:name,
email:email,
password:password
})
}
);

let data = await response.json();

alert("Registration Successful");

};

return(

<div>

<h2>Register</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<input
type="email"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<br/><br/>

<input
type="password"
placeholder="Confirm Password"
onChange={(e)=>setConfirmPassword(e.target.value)}
/>

<br/><br/>

<button>Register</button>

</form>

</div>

);

}

export default Register;