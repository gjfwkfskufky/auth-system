import { Link } from "react-router-dom";

function Navbar() {

return(

<nav style={{background:"#222", padding:"15px"}}>

<Link style={{color:"white", marginRight:"20px"}} to="/">
Register
</Link>

<Link style={{color:"white"}} to="/login">
Login
</Link>

</nav>

);

}

export default Navbar;