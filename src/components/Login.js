import { useState } from "react";

function Login(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleSubmit = async (e)=>{

e.preventDefault();

let response = await fetch(
"https://worksheet-auth.mashupstack.com/login",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
email:email,
password:password
})
}
);

let data = await response.json();

alert("Successfully Logged In");

console.log("Token:",data.token);

};

return(

<div>

<h2>Login</h2>

<form onSubmit={handleSubmit}>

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

<button>Login</button>

</form>

</div>

);

}

export default Login;