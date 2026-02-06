let totalGeral = 0;
limpar();

function adicionar()
{
    //recuperar os valores nome do produto, quantidade e valor
    let produto = document.getElementById("produto").value;
    let nomeProduto = produto.split("-")[0];
    let valorUnitario = produto.split("R$")[1];
    let quantidade = document.getElementById("quantidade").value;

    //calcular o preço
    let preco = quantidade * valorUnitario;
   
    //adicionar o produto no carrinho
    let listaCarrinho = document.getElementById("lista-produtos");
    listaCarrinho.innerHTML += `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco.toLocaleString('pt-BR')},00</span>
        </section>`;

    //atualizar o valor total do carrinho
    totalGeral += preco;
    let campoTotal = document.getElementById("valor-total");
    campoTotal.textContent = `R$${totalGeral.toLocaleString('pt-BR')},00`;
    document.getElementById("quantidade").value = "";
}

function limpar()
{
    //limpar o carrinho, limpar total de produtos e valor total
    document.getElementById("lista-produtos").innerHTML = "";
    document.getElementById("valor-total").textContent = "R$0,00";
    totalGeral = 0;
}