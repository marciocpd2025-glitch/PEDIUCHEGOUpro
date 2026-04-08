let produtos=[]

function addProduto(){

let nome=document.getElementById("nomeProduto").value
let preco=document.getElementById("precoProduto").value

produtos.push({nome,preco})

render()

}

function render(){

let html=""

produtos.forEach(p=>{
html+=`<p>${p.nome} - R$${p.preco}</p>`
})

document.getElementById("listaProdutos").innerHTML=html

}