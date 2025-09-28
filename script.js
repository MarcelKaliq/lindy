function mostrarMensagem() {
  document.getElementById("inicio").style.display = "none";
  document.getElementById("mensagem").style.display = "block";
  criarCorações();
}

function criarCorações() {
  setInterval(() => {
    let coração = document.createElement("div");
    coração.innerHTML = "❤️";
    coração.classList.add("coração");
    coração.style.left = Math.random() * window.innerWidth + "px";
    coração.style.fontSize = (20 + Math.random() * 40) + "px";
    document.body.appendChild(coração);

    setTimeout(() => {
      coração.remove();
    }, 5000);
  }, 300);
}
