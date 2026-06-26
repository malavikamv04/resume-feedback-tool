import {Link} from "react-router-dom";
import {
useContext
} from "react";

import {
ThemeContext
} from "../context/ThemeContext";


function Navbar(){

return(

<nav className="bg-blue-600 p-4">

<div className="container mx-auto flex justify-between">

<h1 className="text-white text-2xl font-bold">
ResumeAI
</h1>

<div className="space-x-4">

<Link to="/" className="text-white">
Home
</Link>

<Link to="/dashboard" className="text-white">
Dashboard
</Link>

<Link to="/upload" className="text-white">
Upload
</Link>

<Link to="/profile" className="text-white">
Profile
</Link>

const {dark,setDark}=
useContext(ThemeContext);

<button

onClick={()=>setDark(!dark)}

className="bg-white px-4 py-2 rounded">

{dark?"Light":"Dark"}

</button>

</div>

</div>

</nav>

)

}

export default Navbar;