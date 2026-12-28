/**
 * Peças que faltam em iPhones, iPads e Macs mais antigos. Cada uma só entra se o navegador não tiver a sua.
 * Este arquivo precisa ser o primeiro import de `iniciar.tsx`.
 */

// Safari anterior ao 15.4
if (!Array.prototype.at) {
  Object.defineProperty(Array.prototype, 'at', {
    configurable: true,
    writable: true,
    value(this: unknown[], i: number) {
      const n = Math.trunc(i) || 0
      return this[n < 0 ? this.length + n : n]
    },
  })
}

// Safari anterior ao 16: usado nas cenas dos brinquedos, sempre com um raio só
if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, raio = 0) {
    const r = Math.min(Number(raio), Math.abs(w) / 2, Math.abs(h) / 2)
    this.moveTo(x + r, y)
    this.arcTo(x + w, y, x + w, y + h, r)
    this.arcTo(x + w, y + h, x, y + h, r)
    this.arcTo(x, y + h, x, y, r)
    this.arcTo(x, y, x + w, y, r)
    this.closePath()
  }
}

// Safari anterior ao 15.4 não conhece <dialog>: o CSS com `sem-dialog` posiciona a janela
if (typeof HTMLDialogElement === 'undefined') {
  document.documentElement.classList.add('sem-dialog')
  Object.defineProperties(HTMLElement.prototype, {
    open: {
      configurable: true,
      get(this: HTMLElement) {
        return this.hasAttribute('open')
      },
    },
    showModal: {
      configurable: true,
      value(this: HTMLElement) {
        this.setAttribute('open', '')
      },
    },
    close: {
      configurable: true,
      value(this: HTMLElement) {
        if (!this.hasAttribute('open')) return
        this.removeAttribute('open')
        this.dispatchEvent(new Event('close'))
      },
    },
  })
}
