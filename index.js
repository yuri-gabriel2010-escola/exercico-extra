function calcularFrete(valorProduto) {
  if (valorProduto >= 100) {
    console.log("Valor da compra: " + valorProduto);
    console.log("Vlaor do frete: gratis");
  }
  if (valorProduto < 100) {
    console.log("Valor da compra: " + valorProduto);
    console.log("valor do frete: R$" + 15);
  }
}

calcularFrete(100);
