// Motor das peças de loja: portas de enrolar e passagens entre seções.
// Só liga com movimento permitido e tela alta o bastante; sem ele a página fica em sequência, toda visível.
const PODE = '(prefers-reduced-motion: no-preference) and (min-height: 500px)'

const prende = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const acha = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!

class Mola {
  v = 0
  x: number; k: number; c: number
  constructor(x: number, k: number, c: number) { this.x = x; this.k = k; this.c = c }
  passo(alvo: number, dt: number) {
    this.v += (this.k * (alvo - this.x) - this.c * this.v) * dt
    this.x += this.v * dt
  }
  parada(alvo: number, e = .05) { return Math.abs(this.x - alvo) < e && Math.abs(this.v) < e * 10 }
}

/** Porta de aço: ripas soltas que correm no trilho e deitam para dentro da caixa do topo. */
class Cortina {
  el: HTMLElement; folha: HTMLElement; barra: HTMLElement; botao: HTMLElement
  ripas = document.createElement('div')
  lista: { el: HTMLElement; k: number; t: string }[] = []
  r = 0; raio = 0; dobra = 0; topo = 0; aberta = 0; palmo = 0
  kBarra = 0; kBotao = 0
  x = 0; v = 0
  folga = new Mola(0, 420, 13)

  constructor(el: HTMLElement) {
    this.el = el
    this.folha = el.querySelector('.porta-folha')!
    this.barra = this.folha.lastElementChild as HTMLElement
    this.botao = this.folha.querySelector('.botao')!
    this.ripas.className = 'ripas'
    this.ripas.setAttribute('aria-hidden', 'true')
    el.append(this.ripas)
  }

  /** Corta a tinta da porta em ripas. Cada uma leva a fatia da letra que passa por ela. */
  medir() {
    this.ripas.innerHTML = '<i class="regua"></i><i class="regua regua-caixa"></i>'
    const [a, b] = [...this.ripas.children].map(e => e.getBoundingClientRect().height)
    if (!a) return
    this.r = a
    this.raio = a * 1.7
    this.dobra = b + this.raio * .94
    this.topo = this.folha.offsetTop
    this.palmo = a * Number(getComputedStyle(this.el).getPropertyValue('--palmo'))
    // em tela baixa a folha passa do chão: a conta vai até o pé dela, senão a barra para em cima do texto
    this.aberta = Math.max(this.el.offsetHeight, this.topo + this.barra.offsetTop + this.barra.offsetHeight) - b + 18

    const tinta = this.folha.querySelector<HTMLElement>('.porta-tinta')!
    // a frase pequena assenta no meio das ripas: emenda nenhuma corta letra miúda
    const frase = tinta.querySelector<HTMLElement>('p')!
    frase.style.translate = ''
    const sobra = (frase.getBoundingClientRect().top - tinta.getBoundingClientRect().top) % a
    frase.style.translate = `0 ${(sobra > a / 2 ? a - sobra : -sobra).toFixed(2)}px`
    const molde = tinta.cloneNode(true) as HTMLElement
    const troca = (seletor: string, tag: string, classe: string) => {
      const velho = molde.querySelector(seletor)!, novo = document.createElement(tag)
      novo.className = classe
      novo.innerHTML = velho.innerHTML
      velho.replaceWith(novo)
    }
    troca('h1, h2', 'div', 'letreiro')
    troca('.botao', 'span', 'botao')
    molde.style.height = tinta.offsetHeight + 'px'

    const acima = Math.ceil((this.topo - this.dobra + this.raio * 1.6) / a) + 1
    const abaixo = Math.ceil(tinta.offsetHeight / a)
    this.ripas.innerHTML = ''
    this.lista = []
    for (let k = -acima; k < abaixo; k++) {
      const el = document.createElement('div')
      el.className = 'ripa'
      if (k >= 0) {
        const fatia = molde.cloneNode(true) as HTMLElement
        fatia.style.top = -k * a + 'px'
        el.append(fatia)
      }
      this.ripas.append(el)
      this.lista.push({ el, k, t: '' })
    }
    this.kBotao = (this.botao.offsetTop + this.botao.offsetHeight / 2) / a
    this.kBarra = tinta.offsetHeight / a
  }

  passo(dt: number) {
    this.folga.passo(Math.min(this.r * .085, Math.abs(this.v) * .0022), dt)
    this.folga.x = Math.max(-.7, this.folga.x)
  }

  pintar() {
    const { r, raio, dobra, x } = this, g = this.folga.x
    // a folga soma a partir da dobra: quem está mais embaixo se afasta mais
    const estica = (c: number) => g * Math.max(0, (c - dobra) / r)
    for (const p of this.lista) {
      let c = this.topo + (p.k + .5) * r - x
      c += estica(c)
      const ang = (dobra - c) / raio
      let t = 'fora', f = ''
      if (ang <= 0) t = `translate3d(0,${(c - r / 2).toFixed(2)}px,0)`
      else if (ang < 1.5) {
        t = `translate3d(0,${(dobra - raio * Math.sin(ang) - r / 2).toFixed(2)}px,0) perspective(700px) translateZ(${(-raio * (1 - Math.cos(ang))).toFixed(2)}px) rotateX(${ang.toFixed(3)}rad)`
        // brilho quando a ripa começa a deitar, sombra quando entra no rolo
        f = `brightness(${(1 + .16 * Math.sin(Math.min(1, ang * 1.6) * Math.PI) - .28 * ang * ang).toFixed(3)})`
      }
      if (t === p.t) continue
      p.t = t
      p.el.style.visibility = t === 'fora' ? 'hidden' : ''
      if (t !== 'fora') { p.el.style.transform = t; p.el.style.filter = f }
    }
    const desce = (k: number) => `translateY(${estica(this.topo + k * r - x).toFixed(2)}px)`
    this.folha.style.transform = `translate3d(0,${(-x).toFixed(2)}px,0)`
    this.botao.style.transform = desce(this.kBotao)
    this.barra.style.transform = desce(this.kBarra)
  }

  desfazer() {
    this.ripas.remove()
    for (const e of [this.folha, this.botao, this.barra]) e.style.transform = ''
    this.folha.querySelector('p')!.style.translate = ''
  }
}

function montar() {
  const raiz = document.documentElement
  raiz.classList.add('viva')

  const fachada = acha('.fachada'), loja = acha('.loja'), lojaTexto = acha('.loja-texto')
  const fecho = acha('.fecho'), caixa = acha('.caixa')
  const toldo = acha('.toldo'), mesa = acha('.mesa'), propostas = acha('.propostas'), varal = acha('.varal')
  const grade = acha<SVGElement>('.grade')
  const lampadas = [...varal.querySelectorAll<HTMLElement>('.lampada')]
  const [xis, barras, brilho] = grade.querySelectorAll('path')

  const topo = new Cortina(acha('.fachada > .porta'))
  const fim = new Cortina(acha('.porta-fim'))
  const mTopo = new Mola(0, 45, 9.5)
  const mToldo = new Mola(0, 85, 8), mSaia = new Mola(0, 70, 4)
  const mVaivem = new Mola(0, 24, 4.1)
  const mVaral = new Mola(0, 42, 2.6)
  const mGrade = new Mola(0, 130, 17)

  let H = 0, puxa = 1, gw = 0, gh = 0, aberto = 90
  let fechada = false, vaivem = false, solta = false, abrindo = true, primeira = true, medido = false
  let y = scrollY, vy = 0, antes = 0, quadro = 0

  const pedir = () => { if (!quadro) quadro = requestAnimationFrame(tudo) }

  function medir() {
    H = loja.offsetHeight
    // a folha só some quando fica de quina para quem olha; com 90 graus ainda taparia o texto
    aberto = 93 + Math.atan(mesa.offsetWidth / 2 / 1500) * 180 / Math.PI
    topo.medir()
    fim.medir()
    // quem chega pelo link "Ver os trabalhos" já encontra a porta toda aberta
    puxa = Math.max(1, (topo.aberta - topo.palmo) / (acha('.chegada').offsetTop * .96))
    const b = grade.getBoundingClientRect()
    gw = b.width
    gh = b.height
    medido = true
    pedir()
  }

  // Recolhe para a direita. Os xis ficam em pé conforme as barras se juntam.
  function desenharGrade(p: number) {
    const col = gw > 700 ? 10 : 6, lin = gw > 700 ? 4 : 3
    const w = gw * (1 - .93 * p), x0 = gw - w, cw = w / col, ch = gh / lin
    let b = '', x = ''
    for (let i = 0; i <= col; i++) {
      const e = (x0 + i * cw).toFixed(1), d = (x0 + (i + 1) * cw).toFixed(1)
      b += `M${e} 0V${gh}`
      for (let j = 0; i < col && j < lin; j++) x += `M${e} ${j * ch}L${d} ${(j + 1) * ch}M${e} ${(j + 1) * ch}L${d} ${j * ch}`
    }
    xis.setAttribute('d', x)
    barras.setAttribute('d', b)
    brilho.setAttribute('d', b)
  }

  // Um quadro: primeiro todas as leituras, depois as contas, por último as escritas.
  function tudo(agora: number) {
    quadro = 0
    const dt = antes ? prende((agora - antes) / 1000, .001, .05) : 1 / 60
    antes = agora
    const alto = (e: Element) => e.getBoundingClientRect().top / H
    const rolado = -fachada.getBoundingClientRect().top
    const tToldo = alto(toldo), tMesa = alto(mesa), tProp = alto(propostas), tVaral = alto(varal), tFecho = alto(fecho)
    const novo = scrollY
    vy += ((novo - y) / dt - vy) * .35
    y = novo
    if (Math.abs(vy) < 1) vy = 0

    if (abrindo && rolado > 4) { abrindo = false; mTopo.k = 270; mTopo.c = 23 }
    const aTopo = Math.min(topo.aberta, topo.palmo + Math.max(0, rolado) * puxa)
    const pToldo = prende((.98 - tToldo) / .55)
    const pGrade = prende((.95 - tFecho) / .72)
    const balanco = prende(vy * .012, -16, 16)
    // ligar e desligar em alturas diferentes, para a peça não ficar no vai e volta em cima da linha
    vaivem = tMesa < (vaivem ? .95 : .56)
    solta = tProp < (solta ? .98 : .56)
    fechada = tFecho < (fechada ? -.14 : -.26)

    if (primeira) {
      // quem recarrega no meio da página encontra tudo no lugar, sem peça correndo
      if (rolado > 4) mTopo.x = aTopo
      mToldo.x = pToldo
      mGrade.x = pGrade
      mVaivem.x = vaivem ? aberto : 0
      fim.x = fechada ? 0 : fim.aberta
      vy = 0
      primeira = false
    }

    const n = Math.ceil(dt / .006), h = dt / n
    for (let i = 0; i < n; i++) {
      mTopo.passo(aTopo, h)
      topo.x = mTopo.x
      topo.v = mTopo.v
      topo.passo(h)
      if (!fechada) {
        fim.v += (60 * (fim.aberta - fim.x) - 15 * fim.v) * h
        fim.x += fim.v * h
      } else if (fim.x > 0 || fim.v) {
        // cai pelo peso, bate no chão e quica pouco
        fim.v -= 3400 * h
        fim.x += fim.v * h
        if (fim.x <= 0) {
          const pancada = -fim.v
          fim.x = 0
          fim.v = pancada > 260 ? pancada * .17 : 0
          fim.folga.v = -pancada * .03
          if (pancada > 1200) caixa.animate({ transform: ['none', 'translateY(4px)', 'translateY(-1px)', 'none'] }, { duration: 220, easing: 'ease-out' })
        }
      }
      fim.passo(h)
      mToldo.passo(pToldo, h)
      mSaia.passo(prende(mToldo.v * -16 + balanco, -38, 38), h)
      mVaivem.passo(vaivem ? aberto : 0, h)
      mVaral.passo(balanco, h)
      mGrade.passo(pGrade, h)
    }

    if (rolado < H * 2.4 || medido) {
      topo.pintar()
      const abre = prende((mTopo.x - topo.palmo) / (topo.aberta - topo.palmo)).toFixed(3)
      loja.style.setProperty('--abre', abre)
      topo.el.style.setProperty('--abre', abre)
      lojaTexto.classList.toggle('acesa', H - mTopo.x < H * .3)
    }
    if (tFecho < 1.1 || medido) {
      fim.pintar()
      desenharGrade(prende(mGrade.x))
    }
    medido = false
    if (Math.abs(tToldo) < 1.3) {
      toldo.style.setProperty('--ang', (84 - 60 * mToldo.x).toFixed(2) + 'deg')
      toldo.style.setProperty('--saia', mSaia.x.toFixed(2) + 'deg')
      toldo.style.setProperty('--p', prende(mToldo.x).toFixed(3))
    }
    mesa.style.setProperty('--gira', mVaivem.x.toFixed(2) + 'deg')
    mesa.style.setProperty('--vao', prende(mVaivem.x / aberto).toFixed(3))
    propostas.classList.toggle('solta', solta)
    if (Math.abs(tVaral) < 1.3) {
      const acesas = prende((.86 - tVaral) / .46) * lampadas.length
      varal.style.setProperty('--balanco', mVaral.x.toFixed(2) + 'deg')
      lampadas.forEach((l, i) => l.classList.toggle('acesa', i < acesas - .2))
    }

    const quieto = !vy && mTopo.parada(aTopo) && topo.folga.parada(0, .02) && fim.folga.parada(0, .02)
      && (fechada ? !fim.x && !fim.v : Math.abs(fim.aberta - fim.x) < .5)
      && mToldo.parada(pToldo, .002) && mSaia.parada(0) && mVaivem.parada(vaivem ? aberto : 0) && mVaral.parada(0) && mGrade.parada(pGrade, .002)
    if (quieto) antes = 0
    else pedir()
  }

  // teclado: o botão focado nunca fica dentro do rolo
  const focoTopo = () => { if (topo.x > topo.palmo + H * .3) scrollTo({ top: 0 }) }
  const focoFim = () => { if (!fechada) scrollTo({ top: raiz.scrollHeight }) }

  const ro = new ResizeObserver(medir)
  ro.observe(loja)
  ro.observe(topo.folha)
  document.fonts.ready.then(() => { if (raiz.classList.contains('viva')) medir() })
  addEventListener('scroll', pedir, { passive: true })
  topo.el.addEventListener('focusin', focoTopo)
  fim.el.addEventListener('focusin', focoFim)

  return () => {
    ro.disconnect()
    cancelAnimationFrame(quadro)
    removeEventListener('scroll', pedir)
    topo.el.removeEventListener('focusin', focoTopo)
    fim.el.removeEventListener('focusin', focoFim)
    topo.desfazer()
    fim.desfazer()
    for (const e of [loja, topo.el, toldo, mesa, varal]) e.removeAttribute('style')
    raiz.classList.remove('viva')
  }
}

export function ligar() {
  const mq = matchMedia(PODE)
  let parar: (() => void) | undefined
  const ver = () => { parar?.(); parar = mq.matches ? montar() : undefined }
  ver()
  mq.addEventListener('change', ver)
  return () => { mq.removeEventListener('change', ver); parar?.() }
}
