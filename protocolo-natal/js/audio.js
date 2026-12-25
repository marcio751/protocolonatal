// Sons gerados pelo próprio navegador (sem arquivos de áudio).
const Som = {
  ligado: false, ctx: null,
  alternar() {
    this.ligado = !this.ligado;
    const A = window.AudioContext || window.webkitAudioContext;
    if (this.ligado && A) { this.ctx = this.ctx || new A(); this.ctx.resume(); this.tocar(660, .2); }
    return this.ligado;
  },
  tocar(freq, dur = .1, fim = freq) {
    if (!this.ligado || !this.ctx) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(fim, t + dur);
    g.gain.setValueAtTime(.08, t);
    g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + dur);
  }
};
