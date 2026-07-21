import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";


function MainLayout({children}){


return (

<div
style={{
display:"flex"
}}
>

<Sidebar/>


<div
style={{
flex:1
}}
>

<Topbar/>


<main
style={{
padding:"30px"
}}
>

{children}

</main>


</div>


</div>

)


}


export default MainLayout;