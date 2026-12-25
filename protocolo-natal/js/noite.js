// Cena inspirada em "A Noite Estrelada", com céu, pinceladas e neve.
const Quadro = (() => {
  const c = document.getElementById("quadro"), x = c.getContext("2d");
  const n = document.getElementById("neve"), y = n.getContext("2d");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let alvo = .12, nivel = .12, pulso = 0, giro = 0;
  const estrelas = Array.from({ length: 13 }, (_, i) => ({
    a: i * 2.399,
    r: 75 + (i % 5) * 18,
    tam: 5 + (i % 3) * 2
  }));
  const neve = Array.from({ length: 60 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.6 + .4,
    velocidade: Math.random() * .0007 + .0002
  }));

  function ajustar() {
    const d = devicePixelRatio || 1;
    c.width = c.height = c.clientWidth * d;
    n.width = innerWidth * d;
    n.height = innerHeight * d;
  }

  function pincelada(x0, y0, comprimento, angulo, largura, cor, curva = 0) {
    x.save();
    x.translate(x0, y0);
    x.rotate(angulo);
    x.strokeStyle = cor;
    x.lineWidth = largura;
    x.lineCap = "round";
    x.beginPath();
    x.moveTo(-comprimento / 2, 0);
    x.bezierCurveTo(
      -comprimento / 6, curva,
      comprimento / 6, -curva,
      comprimento / 2, 0
    );
    x.stroke();
    x.restore();
  }

  function estrela(cx, cy, raio, intensidade) {
    const halo = x.createRadialGradient(cx, cy, 0, cx, cy, raio * 2.1);
    halo.addColorStop(0, `rgba(255,246,168,${intensidade})`);
    halo.addColorStop(.24, `rgba(246,213,74,${intensidade * .9})`);
    halo.addColorStop(1, "rgba(246,213,74,0)");
    x.fillStyle = halo;
    x.beginPath();
    x.arc(cx, cy, raio * 2.1, 0, Math.PI * 2);
    x.fill();

    x.strokeStyle = `rgba(255,250,198,${intensidade})`;
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(cx - raio, cy);
    x.lineTo(cx + raio, cy);
    x.moveTo(cx, cy - raio);
    x.lineTo(cx, cy + raio);
    x.moveTo(cx - raio * .7, cy - raio * .7);
    x.lineTo(cx + raio * .7, cy + raio * .7);
    x.moveTo(cx + raio * .7, cy - raio * .7);
    x.lineTo(cx - raio * .7, cy + raio * .7);
    x.stroke();
  }

  function desenharCidade() {
    x.fillStyle = "#07182f";
    x.beginPath();
    x.moveTo(-200, 120);
    x.lineTo(-200, 78);
    x.lineTo(-154, 90);
    x.lineTo(-112, 62);
    x.lineTo(-72, 96);
    x.lineTo(-20, 72);
    x.lineTo(28, 104);
    x.lineTo(92, 70);
    x.lineTo(200, 88);
    x.lineTo(200, 200);
    x.closePath();
    x.fill();

    // Igreja e casas da cidade de Saint-Rémy.
    x.fillStyle = "#071226";
    x.fillRect(-78, 112, 48, 88);
    x.beginPath();
    x.moveTo(-91, 112);
    x.lineTo(-54, 84);
    x.lineTo(-16, 112);
    x.closePath();
    x.fill();
    x.fillRect(-59, 45, 9, 58);
    x.beginPath();
    x.moveTo(-66, 45);
    x.lineTo(-54, 24);
    x.lineTo(-42, 45);
    x.closePath();
    x.fill();

    x.fillStyle = "#d7b84b";
    [[-68, 135], [-43, 135], [-68, 158], [-43, 158], [65, 145], [92, 145], [118, 145]]
      .forEach(([cx, cy]) => {
        x.fillRect(cx, cy, 7, 11);
      });

    // Cipreste vertical.
    x.fillStyle = "#081126";
    x.beginPath();
    x.moveTo(-164, 128);
    x.bezierCurveTo(-184, 93, -173, 30, -148, -17);
    x.bezierCurveTo(-125, 34, -139, 92, -119, 128);
    x.bezierCurveTo(-136, 119, -149, 124, -164, 128);
    x.fill();
  }

  function desenhar() {
    nivel += (alvo - nivel) * .03;
    pulso *= .94;
    if (!calmo) giro += .003 + nivel * .004;
    const s = c.width;
    const forca = Math.min(1, nivel + pulso);
    x.clearRect(0, 0, s, s);
    x.save();
    x.translate(s / 2, s / 2);
    x.scale(s / 400, s / 400);

    const fundo = x.createLinearGradient(-200, -200, 200, 200);
    fundo.addColorStop(0, "#15365f");
    fundo.addColorStop(.55, "#17649a");
    fundo.addColorStop(1, "#06152d");
    x.fillStyle = fundo;
    x.fillRect(-200, -200, 400, 400);

    x.save();
    x.beginPath();
    x.arc(0, 0, 196, 0, Math.PI * 2);
    x.clip();

    // Campo azul com pinceladas circulares.
    const cores = ["#2d74a1", "#397fa7", "#1f568d", "#68a9bd"];
    for (let i = 0; i < 15; i++) {
      const angulo = i * .77 + giro;
      const raio = 32 + i * 10;
      pincelada(
        Math.cos(angulo) * raio * .25,
        Math.sin(angulo) * raio * .25,
        55 + i * 3,
        angulo + Math.PI / 2,
        5 + (i % 3),
        cores[i % cores.length],
        9 + i
      );
    }

    // Grande remoinho de pinceladas.
    x.save();
    x.translate(-15, -42);
    x.rotate(giro * 1.2);
    for (let i = 0; i < 12; i++) {
      x.strokeStyle = i % 2 ? "#84b8c8" : "#3d82ac";
      x.lineWidth = 5;
      x.beginPath();
      x.ellipse(0, 0, 82 - i * 5, 42 - i * 2.5, i * .22, 0, Math.PI * 1.55);
      x.stroke();
    }
    x.restore();

    estrelas.forEach((e, i) => {
      const a = e.a + giro * (.08 + i * .002);
      estrela(
        Math.cos(a) * e.r - 15,
        Math.sin(a) * e.r * .72 - 32,
        e.tam,
        .72 + forca * .28
      );
    });

    estrela(-108, -116, 18, .82 + forca * .18);
    estrela(112, -118, 21, .88 + forca * .12);

    desenharCidade();

    if (pulso > .02) {
      x.beginPath();
      x.arc(112, -118, 22 + pulso * 25, 0, Math.PI * 2);
      x.strokeStyle = `rgba(255,246,168,${pulso})`;
      x.lineWidth = 3;
      x.stroke();
    }
    x.restore();

    x.beginPath();
    x.arc(0, 0, 196, 0, Math.PI * 2);
    x.strokeStyle = "rgba(215,184,75,.85)";
    x.lineWidth = 5;
    x.stroke();
    x.restore();

    y.clearRect(0, 0, n.width, n.height);
    y.fillStyle = "#eaf6fa88";
    for (const f of neve) {
      if (!calmo) f.y = (f.y + f.velocidade) % 1;
      y.beginPath();
      y.arc(f.x * n.width, f.y * n.height, f.r * (devicePixelRatio || 1), 0, Math.PI * 2);
      y.fill();
    }
    requestAnimationFrame(desenhar);
  }

  addEventListener("resize", ajustar);
  ajustar();
  desenhar();
  return {
    energia(v) { alvo = v; },
    pulsar() { pulso = .8; }
  };
})();
