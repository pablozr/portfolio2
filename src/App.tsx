import {Alpes,Flor,useCartazes} from './Oficina'
import {Canal} from './Canal'
import { Som, Laboratorio } from './Mostra'
import { useEffect, useState } from 'react'
import { zap } from './config'
import { Galeria, Ampliar, Indice } from './Vitrine'
import { Mesa } from './Mesa'
import { ligar } from './movimento'
import { Ramos } from './Ramos'
import { Grade, Toldo, Varal, Video, Zap } from './pecas'

const OI = 'Oi, Pablo! Vi seus trabalhos e quero conversar sobre o meu negócio.'

export default function App() {
  useCartazes()
  const [aberta, setAberta] = useState(false)

  useEffect(() => {
    const entra = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('entrou'); entra.unobserve(e.target) }
    }), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('[data-entra]').forEach(el => entra.observe(el))
    // O botão da caixa só aparece quando o botão pintado na porta já saiu da tela.
    const botao = new IntersectionObserver(([e]) => setAberta(!e.isIntersecting), { rootMargin: '-60px 0px 0px' })
    botao.observe(document.getElementById('cta-porta')!)
    const desligar = ligar()
    return () => { entra.disconnect(); botao.disconnect(); desligar() }
  }, [])

  return (
    <>
      <header className="caixa">
        <a href="#topo" className="marca" aria-label="Portfólio de Pablo Farina, início"><i aria-hidden="true"/>Portfólio</a>
        <a className="atalho" href="#cloudrs">Meu trabalho ↓</a>
        {aberta && <a href={zap(OI)} target="_blank" rel="noopener" className="caixa-zap"><Zap /> Conversar</a>}
        <Indice />
      </header>

      <main id="topo">
        <Canal oi={OI} />
        <Som />
        <div className="academia">
          <section id="levelai" className="loja" aria-labelledby="t-levelai">
            <div className="loja-texto">
              <h2 id="t-levelai">LevelAI Academy</h2>
              <p className="estado">Página de curso</p>
              <p>Da apresentação do curso à inscrição, com o robô da LevelAI acompanhando a leitura.</p>
            </div>
            <div className="orbita"><img className="robo" src="/img/robo-760.avif" srcSet="/img/robo-760.avif 760w, /img/robo-1400.avif 1400w" sizes="(min-width: 900px) 50vw, 90vw" width={760} height={848} alt="Robô de armadura branca e pelo laranja, mascote da LevelAI Academy" /></div>
          </section>

        </div>

        <section className="levelai" aria-label="Como é a página da LevelAI Academy">
          <div className="quadro levelai-largo">
            <Ampliar foto={0} />
            <img src="/img/levelai-largo-800.avif" srcSet="/img/levelai-largo-800.avif 800w, /img/levelai-largo-1600.avif 1600w" sizes="(min-width: 900px) 70vw, 100vw" width={1600} height={1000} loading="lazy" decoding="async" alt="Página da LevelAI no computador, com o robô ao lado do título" />
          </div>
          <Video />
        </section>

        <Toldo />
        <section id="suisse" className="suisse">
          <div className="suisse-texto">
            <Alpes/><h2 data-entra>Suisse Débarras</h2>
            <p className="estado">Site no ar</p>
            <p>Precisa esvaziar um imóvel na Suíça? Escolha a região e peça um orçamento em cinco passos.</p>
            <p>O site fala francês, inglês e italiano.</p>
            <a className="fio" href="https://suisse-debarras.ch" target="_blank" rel="noopener">Abrir suisse-debarras.ch</a>
          </div>
          <div className="quadro suisse-celular">
            <Ampliar foto={1} />
            <img src="/img/suisse-celular-480.avif" srcSet="/img/suisse-celular-480.avif 480w, /img/suisse-celular-780.avif 780w" sizes="(min-width: 900px) 380px, 72vw" width={780} height={1560} loading="lazy" decoding="async" alt="Primeiro passo do orçamento no celular: escolher a região da Suíça pelo brasão" />
          </div>
          <div className="quadro suisse-largo">
            <Ampliar foto={2} />
            <img src="/img/suisse-largo-800.avif" srcSet="/img/suisse-largo-800.avif 800w, /img/suisse-largo-1600.avif 1600w" sizes="(min-width: 900px) 60vw, 100vw" width={1600} height={1000} loading="lazy" decoding="async" alt="Página inicial da Suisse Débarras no computador" />
          </div>
        </section>

        <Mesa />
        <Laboratorio />

        <section id="clinicas" className="propostas">
          
          <div className="propostas-topo">
            <Flor/><h2 data-entra>Dois estudos para clínicas.</h2>
            <p>Duas propostas de como apresentar tratamentos e facilitar o primeiro contato. As clínicas não são clientes.</p>
          </div>
          <figure className="proposta proposta-a">
            <div className="quadro">
              <Ampliar foto={3} />
            <img src="/img/lifelaser-1200.avif" width={1200} height={750} loading="lazy" decoding="async" alt="Proposta de página para a LifeLaser Clinic" />
            </div>
            <figcaption><p className="estado">Proposta</p><h3>LifeLaser Clinic</h3><p>Página para uma clínica de depilação a laser.</p></figcaption>
          </figure>
          <figure id="conexao" className="proposta proposta-b">
            <div className="quadro">
              <Ampliar foto={4} />
            <img src="/img/conexao-1200.avif" width={1200} height={750} loading="lazy" decoding="async" alt="Proposta de página para a Clínica Conexão Mental" />
            </div>
            <figcaption><p className="estado">Proposta</p><h3>Clínica Conexão Mental</h3><p>Página para uma clínica de saúde mental.</p></figcaption>
          </figure>
        </section>

        <Varal />
        <Ramos />

        <section id="pablo" className="fecho" aria-label="Contato">
          <div className="palco">
            <div className="dentro">
              <img src="/img/pablo-720.avif" width={720} height={900} loading="lazy" decoding="async" alt="Retrato de Pablo Farina" />
              <div className="dentro-texto">
                <h2 data-entra>Pablo Farina</h2>
                <p>Eu desenho as telas e programo o que acontece depois do clique. Do agendamento ao aviso que chega no celular.</p>
              </div>
              <Grade />
            </div>
            <div className="porta porta-fim">
              <div className="porta-folha">
                <div className="porta-tinta">
                  <h2>Fechou?</h2>
                  <div className="porta-pe">
                    <p>Me conte o que o seu negócio faz e o que mais toma o seu tempo.</p>
                    <a href={zap(OI)} target="_blank" rel="noopener" className="botao"><Zap /> Contar no WhatsApp</a>
                  </div>
                </div>
                <footer className="soleira">Pablo Farina. Sites, sistemas e automações.</footer>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Galeria />
    </>
  )
}
