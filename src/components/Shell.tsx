import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, prefersStill, registrarLenis, rolarAte, scroll, ScrollTrigger } from '../lib/motion'
import Loader from './Loader'
import Header from './Header'
import Hero, { type HeroProps } from './Hero'
import Rodape from './Rodape'
import Topo, { type TopoProps } from './Topo'

/** `hero` é a piscina das páginas principais; `topo` é a abertura curta das internas. */
type Props = { children: ReactNode } & ({ hero: Pick<HeroProps, 'linhas' | 'conteudo'>; topo?: never } | { topo: TopoProps; hero?: never })

// o nascer do sol aparece uma vez por sessão; depois, só a onda
// com os cookies bloqueados, o Safari dá erro só de tocar no sessionStorage
const jaVisitou = (() => {
  try {
    return sessionStorage.getItem('termas-visitou') === '1'
  } catch {
    return false
  }
})()

/** O que as páginas têm em comum: loading, menu, piscina, scroll suave e rodapé. */
export default function Shell({ hero, topo, children }: Props) {
  const lenis = useRef<Lenis | null>(null)
  const [fontsReady, setFontsReady] = useState(false)
  const [waterReady, setWaterReady] = useState(!hero)
  const [open, setOpen] = useState(false)
  const [loaderGone, setLoaderGone] = useState(false)

  useEffect(() => {
    Promise.all([
      document.fonts.load('100px "Bagel Fat One"', 'Termas'),
      document.fonts.load('16px "Onest Variable"', 'Termas'),
    ])
      .catch(() => {}) // sem a fonte, vale a do sistema
      .finally(() => setFontsReady(true))
    // conexão ruim: a página abre mesmo sem a fonte ou a piscina
    const fonte = setTimeout(() => setFontsReady(true), 3000)
    const piscina = setTimeout(() => setWaterReady(true), 7000)
    return () => {
      clearTimeout(fonte)
      clearTimeout(piscina)
    }
  }, [])

  useEffect(() => {
    if (prefersStill()) return
    const instance = new Lenis({ anchors: true })
    lenis.current = instance
    registrarLenis(instance)
    instance.on('scroll', () => {
      scroll.velocity = instance.velocity
      ScrollTrigger.update()
    })
    const raf = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      instance.destroy()
      registrarLenis(null)
      lenis.current = null
    }
  }, [])

  // a página fica parada até a onda do loading passar
  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !open)
    if (!open) {
      lenis.current?.stop()
      return
    }
    lenis.current?.start()
    // link direto: a página estava travada quando o navegador tentou rolar
    if (location.hash) {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (el) rolarAte(el)
      else window.dispatchEvent(new HashChangeEvent('hashchange'))
    }
  }, [open])

  const handleWater = useCallback(() => setWaterReady(true), [])
  const handleOpen = useCallback(() => {
    try {
      sessionStorage.setItem('termas-visitou', '1')
    } catch {
      // sem armazenamento, o nascer do sol aparece de novo na próxima página
    }
    setOpen(true)
  }, [])
  const handleGone = useCallback(() => setLoaderGone(true), [])

  return (
    <>
      {!loaderGone && (
        <Loader
          curto={jaVisitou}
          progress={(Number(fontsReady) + Number(waterReady)) / 2}
          onOpen={handleOpen}
          onDone={handleGone}
        />
      )}
      <Header />
      <main>
        {hero ? <Hero {...hero} fontsReady={fontsReady} open={open} onReady={handleWater} /> : <Topo {...topo} />}
        {children}
      </main>
      <Rodape />
    </>
  )
}
