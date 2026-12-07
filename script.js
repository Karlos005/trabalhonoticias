// Formularios SEM nenhuma verificacao. Aceita tudo, incluindo campos vazios.

var fn = document.getElementById("form-noticia");
if (fn) {
  fn.addEventListener("submit", function (e) {
    e.preventDefault();
    var lista = JSON.parse(localStorage.getItem("noticias") || "[]");
    lista.push({
      titulo: document.getElementById("titulo").value,
      autor: document.getElementById("autor").value,
      data: document.getElementById("data").value,
      categoria: document.getElementById("categoria").value,
      texto: document.getElementById("texto").value,
      imagem: document.getElementById("imagem").value
    });
    localStorage.setItem("noticias", JSON.stringify(lista));
    // innerHTML directo, sem limpar nada
    document.getElementById("resultado").innerHTML =
      "Noticia enviada: " + document.getElementById("titulo").value;
  });
}

var fc = document.getElementById("form-contacto");
if (fc) {
  fc.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("resultado").innerHTML =
      "Obrigado " + document.getElementById("nome").value + ", mensagem enviada!";
  });
}

// Login que nao funciona: ignora o que se escreve e responde sempre o mesmo
var fl = document.getElementById("form-login");
if (fl) {
  fl.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("resultado").innerHTML = "Erro ao iniciar sessao. Tente novamente.";
  });
}

// Mostra as noticias submetidas na home, sem validar nada
var lista = document.getElementById("lista-noticias");
if (lista) {
  var guardadas = JSON.parse(localStorage.getItem("noticias") || "[]");
  for (var i = 0; i < guardadas.length; i++) {
    var n = guardadas[i];
    lista.innerHTML +=
      '<div class="col-md-4"><div class="card">' +
      '<img src="' + n.imagem + '" width="' + (i * 77 + 30) + '" height="' + (400 - i * 50) + '">' +
      '<div class="card-body"><h5 class="card-title">' + n.titulo + '</h5>' +
      '<p class="card-text fonte-mono texto-pequeno">' + n.texto + '</p>' +
      '<small>' + n.autor + ' - ' + n.data + ' - ' + n.categoria + '</small></div></div></div>';
  }
}
