let restaurantes = [
{
nome:"Pizzaria do Zé",
slug:"pizza",
whatsapp:"5599999999999"
},
{
nome:"Lanches Silva",
slug:"lanche",
whatsapp:"5598888888888"
}
]

let area = document.getElementById("listaRestaurantes")

restaurantes.forEach(r=>{

area.innerHTML += `
<div class="card">

<h3>${r.nome}</h3>

<a href="loja.html?loja=${r.slug}">
<button>Ver Cardápio</button>
</a>

</div>
`

})