let numero = "5599999999999"

let produtos = [
{nome:"X-Burger",preco:18},
{nome:"Batata Frita",preco:10},
{nome:"Refrigerante",preco:6}
]

let carrinho = []

let area = document.getElementById("produtos")

produtos.forEach(p=>{

area.innerHTML += `
<div class="card">
<h3>${p.nome}</h3>
<p>R$ ${p.preco}</p>
<button onclick="addCarrinho('${p.nome}',${p.preco})">Adicionar</button>
</div>
`

})

function addCarrinho(nome,preco){

carrinho.push({nome,preco})
renderCarrinho()

}

function renderCarrinho(){

let html=""
let total=0

carrinho.forEach(p=>{

html+=`<p>${p.nome} - R$${p.preco}</p>`
total+=p.preco

})

html+=`<h3>Total: R$${total}</h3>`

document.getElementById("carrinho").innerHTML = html

}

function finalizarPedido(){

let nome = document.getElementById("nomeCliente").value
let telefone = document.getElementById("telefoneCliente").value
let endereco = document.getElementById("enderecoCliente").value
let tipo = document.getElementById("tipoPedido").value

let mensagem="Pedido - Pediu Chegou\n\n"

mensagem+=`Cliente: ${nome}\n`
mensagem+=`Telefone: ${telefone}\n`
mensagem+=`Tipo: ${tipo}\n`

if(tipo=="entrega"){
mensagem+=`Endereço: ${endereco}\n`
}

mensagem+="\nItens:\n"

let total=0

carrinho.forEach(p=>{
mensagem+=`${p.nome} - R$${p.preco}\n`
total+=p.preco
})

mensagem+=`\nTotal: R$${total}`

let url=`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`

window.open(url)

}