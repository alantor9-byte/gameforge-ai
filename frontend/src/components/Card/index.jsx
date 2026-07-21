function Card({title,children}){


return (

<div

style={{

background:"var(--bg-card)",

padding:"25px",

borderRadius:"15px",

border:"1px solid #243047"

}}

>


<h3>

{title}

</h3>


<div>

{children}

</div>


</div>

)

}


export default Card;