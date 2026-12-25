// As três missões e o progresso.
const Missoes = (() => {
  const CHAVE = "protocoloNatal";
  let dados = { feitas: 0, pergunta: 0 };
  try {
    if (location.search.includes("zerar")) localStorage.removeItem(CHAVE);
    Object.assign(dados, JSON.parse(localStorage.getItem(CHAVE)));
  } catch (e) {}
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) {} };
  const nomes = ["Memórias", "Coração Estrelado", "Carta Final"];
  const chips = [...document.querySelectorAll("#etapas button")];

  function painel(atual) {
    $("etapas").hidden = false;
    document.body.classList.add("com-missoes");
    chips.forEach((b, i) => {
      b.disabled = i > dados.feitas;
      b.className = (i < dados.feitas ? "feita " : "") + (i === atual ? "atual" : "");
      b.textContent = (i < dados.feitas ? "✓ " : "") + nomes[i];
    });
    $("energia").textContent = Math.round(dados.feitas / 3 * 100) + "%";
    Quadro.energia(Math.max(.12, dados.feitas / 3));
  }
  function abrir(i) {
    if (i > 2) { mostrar("liberado", "Protocolo concluído"); painel(); return; }
    mostrar("m" + (i + 1), "Missão " + (i + 1) + " de 3");
    painel(i);
    if (i === 0) quiz();
  }
  function concluir(n) {
    if (dados.feitas >= n) return;
    dados.feitas = n; salvar(); painel(n - 1);
    Quadro.pulsar(); Som.tocar(520, .6, 1560);
    for (let i = 0; i < 24; i++) {
      const f = document.createElement("span");
      f.className = "faisca"; f.textContent = i % 3 ? "✦" : "♥";
      f.style.setProperty("--x", (Math.random() - .5) * 90 + "vw");
      f.style.setProperty("--y", (Math.random() - .5) * 80 + "vh");
      document.body.append(f); setTimeout(() => f.remove(), 1300);
    }
  }

  // Missão 1
  function quiz() {
    const total = CONFIG.perguntas.length;
    const fim = dados.feitas > 0;
    const q = CONFIG.perguntas[Math.min(dados.pergunta, total - 1)];
    $("opcoes").textContent = $("feedback").textContent = "";
    $("seguir1").hidden = !fim;
    $("contador").textContent = fim ? "Missão concluída" : `Pergunta ${dados.pergunta + 1} de ${total}`;
    $("pergunta").textContent = fim ? "Todas as memórias foram confirmadas." : q.pergunta;
    if (fim) { $("seguir1").textContent = "Ir para a missão 2"; return; }
    q.opcoes.forEach((texto, i) => {
      const b = document.createElement("button");
      b.textContent = texto;
      b.onclick = () => {
        const certa = i + 1 === q.correta;
        b.className = "";
        void b.offsetWidth; // reinicia a animação
        b.className = certa ? "certa" : "errada";
        $("feedback").textContent = certa ? q.acerto : q.erro;
        if (!certa) { Som.tocar(180, .25, 90); return; }
        Som.tocar(660, .25, 990); Quadro.pulsar();
        [...$("opcoes").children].forEach(o => o.disabled = true);
        const ultima = dados.pergunta >= total - 1;
        if (ultima) concluir(1); else { dados.pergunta++; salvar(); }
        $("seguir1").textContent = ultima ? "Ir para a missão 2" : "Próxima pergunta";
        $("seguir1").hidden = false;
      };
      $("opcoes").append(b);
    });
  }
  $("seguir1").onclick = () => dados.feitas > 0 ? abrir(1) : quiz();

  // Missão 2
  let alvo;
  function radar() {
    alvo = Math.floor(Math.random() * 25);
    $("radar").textContent = $("sinal").textContent = "";
    $("seguir2").hidden = true;
    for (let i = 0; i < 25; i++) {
      const b = document.createElement("button");
      b.setAttribute("aria-label", "Setor " + (i + 1));
      b.onclick = () => {
        const d = Math.max(Math.abs(i % 5 - alvo % 5), Math.abs(Math.floor(i / 5) - Math.floor(alvo / 5)));
        if (d === 0) return achar(b);
        b.className = d === 1 ? "quente" : d === 2 ? "morno" : "frio";
        b.textContent = d === 1 ? "●●●" : d === 2 ? "●●" : "●";
        $("sinal").textContent = d === 1 ? "Muito quente! Está bem ao lado." : d === 2 ? "Sinal morno. Chegando perto." : "Sinal fraco. Procure longe daqui.";
        Som.tocar(900 - d * 150);
      };
      $("radar").append(b);
    }
    if (dados.feitas > 1) achar($("radar").children[alvo]);
  }
  function achar(b) {
    b.className = "achado"; b.textContent = "♥";
    [...$("radar").children].forEach(o => o.disabled = true);
    $("sinal").textContent = CONFIG.recompensa;
    $("seguir2").hidden = false;
    concluir(2);
  }
  $("seguir2").onclick = () => abrir(2);

  // Missão 3
  function acessar() {
    if ($("senha3").value.trim().toLowerCase() === CONFIG.senhaFinal.toLowerCase()) {
      concluir(3); abrir(3);
    } else {
      $("retorno3").textContent = "Código incorreto. " + CONFIG.dicaFinal;
      Som.tocar(180, .3, 90);
    }
  }
  $("acessar").onclick = acessar;
  $("senha3").onkeydown = e => { if (e.key === "Enter") acessar(); };
  chips.forEach((b, i) => b.onclick = () => abrir(i));
  radar();

  return {
    continuar() { abrir(dados.feitas); },
    zerar() {
      dados = { feitas: 0, pergunta: 0 }; salvar(); radar();
      $("senha3").value = $("retorno3").textContent = "";
      $("etapas").hidden = true;
      document.body.classList.remove("com-missoes");
    }
  };
})();
