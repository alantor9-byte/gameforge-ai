import {
    Home,
    LayoutDashboard,
    Settings
} from "lucide-react";

import {Link} from "react-router-dom";

import Logo from "../Logo";


function Sidebar(){

return (

<aside

style={{

width:"260px",
background:"var(--bg-secondary)",
minHeight:"100vh",
padding:"25px"

}}

>


<Logo/>


<nav

style={{

display:"flex",
flexDirection:"column",
gap:"15px",
marginTop:"50px"

}}

>


<Link to="/">

<Home size={18}/>
&nbsp; Home

</Link>



<Link to="/dashboard">

<LayoutDashboard size={18}/>
&nbsp; Dashboard

</Link>




<Link to="/settings">

<Settings size={18}/>
&nbsp; Configurações

</Link>


</nav>


</aside>


)

}


export default Sidebar;