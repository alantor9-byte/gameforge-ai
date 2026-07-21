import Card from "../../components/Card";


function Home(){

return (

<div>


<h1>

Bem-vindo ao GameForge AI

</h1>


<p style={{
color:"var(--text-muted)",
marginTop:"10px"
}}>

Sua inteligência artificial para dominar seus jogos.

</p>



<div

style={{

display:"grid",

gridTemplateColumns:"repeat(3,1fr)",

gap:"20px",

marginTop:"40px"

}}

>


<Card title="🎮 Coach AI">

Analise suas partidas.

</Card>



<Card title="⚔️ Build AI">

Melhores estratégias.

</Card>



<Card title="📊 Meta AI">

Acompanhe o cenário competitivo.

</Card>



</div>


</div>

)

}


export default Home;