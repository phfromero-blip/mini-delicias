function comprar(produto) {
  let numero = "5517996320730";
  let mensagem = `Olá! Quero pedir: ${produto}`;
  let url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank');
}