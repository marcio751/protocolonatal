// GALERIA DE MEMÓRIAS
(() => {
  let atual = 0;
  function moldura(m) {
    const div = document.createElement("div");
    div.className = "moldura";
    div.textContent = "Espaço para foto";
    const img = new Image();
    img.alt = m.titulo;
    img.onload = () => div.firstChild.textContent = "";
    img.onerror = () => img.remove(); // sem arquivo, fica o espaço reservado
    img.src = m.foto;
    div.append(img);
    return div;
  }
  function ver(i) {
    atual = (i + MEMORIAS.length) % MEMORIAS.length;
    const m = MEMORIAS[atual];
    $("vFoto").replaceChildren(moldura(m));
    $("vTitulo").textContent = m.titulo;
    $("vTexto").textContent = m.mensagem;
    $("vNumero").textContent = `${atual + 1} de ${MEMORIAS.length}`;
    if (!$("visor").open) $("visor").showModal();
    Som.tocar(400, .35, 1000);
  }
  MEMORIAS.forEach((m, i) => {
    const b = document.createElement("button");
    const nome = document.createElement("small");
    nome.textContent = m.titulo;
    b.style.animationDelay = i * .1 + "s";
    b.append(moldura(m), nome);
    b.onclick = () => ver(i);
    $("arquivos").append(b);
  });
  $("abrirGaleria").onclick = () => mostrar("galeria", "Banco de memórias");
  $("voltar").onclick = () => mostrar("liberado", "Protocolo concluído");
  $("fechar").onclick = () => $("visor").close();
  $("anterior").onclick = () => ver(atual - 1);
  $("proxima").onclick = () => ver(atual + 1);
})();
