// FINAL CHRISTMAS PROTOCOL
(() => {
  const linhas = ["Três missões concluídas", "Céu estrelado em plena luz", "Analisando a história escrita por nós", "Arquivo confidencial de amor desbloqueado"];
  let pular = false;

  function enfeitar() {
    const cores = ["#d4a24c", "#e0283a", "#4fe3ff"];
    for (let i = 0; i < 16; i++) {   // luzes nas bordas
      const l = document.createElement("span");
      l.className = "enfeite luz";
      l.style.color = cores[i % 3];
      l.style.left = i % 2 ? "4px" : "calc(100% - 13px)";
      l.style.top = 10 + Math.floor(i / 2) * 11 + "%";
      l.style.animationDelay = i * .2 + "s";
      document.body.append(l);
    }
    for (let i = 0; i < 40; i++) {   // partículas
      const p = document.createElement("span");
      p.className = "enfeite brilho";
      p.textContent = i % 5 ? "✦" : "♥";
      p.style.color = cores[i % 3];
      p.style.left = Math.random() * 95 + "%";
      p.style.animationDuration = 5 + Math.random() * 6 + "s";
      p.style.animationDelay = Math.random() * 5 + "s";
      document.body.append(p);
    }
  }
  function limpar() {
    document.body.classList.remove("dourado");
    document.querySelectorAll(".enfeite").forEach(e => e.remove());
  }
  async function iniciar() {
    limpar(); pular = false;
    mostrar("final", "Final Christmas Protocol");
    scrollTo(0, 0);
    ["diag", "revelacao", "carta", "assinatura"].forEach(id => $(id).textContent = "");
    $("feliz").hidden = $("depois").hidden = $("pular").hidden = true;

    for (const texto of linhas) {
      const li = document.createElement("li");
      li.textContent = texto;
      $("diag").append(li);
      Quadro.pulsar(); Som.tocar(300 + $("diag").children.length * 140, .2);
      await espera(1100);
    }
    document.body.classList.add("dourado");
    for (let i = 0; i < 3; i++) { Quadro.pulsar(); Som.tocar(220 * (i + 1), .6, 440 * (i + 1)); await espera(700); }
    $("diag").textContent = "";
    $("revelacao").textContent = "A missão nunca foi salvar o mundo. Era preparar sua surpresa de Natal.";
    await espera(3000);

    $("pular").hidden = false;
    const letras = Array.from(DECLARACAO);
    for (let i = 0; i < letras.length && !pular; i++) {
      $("carta").textContent += letras[i];
      if (i % 40 === 0) $("carta").scrollIntoView({ block: "nearest" });
      await espera(".!?\n".includes(letras[i]) ? 400 : 45);
    }
    $("carta").textContent = DECLARACAO;
    $("pular").hidden = true;
    $("assinatura").textContent = ASSINATURA;
    await espera(2000);

    enfeitar();
    $("feliz").hidden = $("depois").hidden = false;
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => Som.tocar(f, .7), i * 220));
  }
  $("abrirFinal").onclick = $("rever").onclick = iniciar;
  $("pular").onclick = () => pular = true;
  $("sair").onclick = () => { limpar(); mostrar("liberado", "Protocolo concluído"); };
})();
