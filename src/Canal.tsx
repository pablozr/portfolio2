import {useRef,useState} from 'react'
import {zap} from './config'
import {Zap} from './pecas'
const destaques=[
 ['levelai','LevelAI Academy','Site de curso'],
 ['mesa','Mesa 7','Cardápio digital · demonstração'],
 ['cloudrs','cloudrs','Aplicativo de música']
]
export function Canal({oi}:{oi:string}){
 const [i,set]=useState(0)
 const [id,nome,tipo]=destaques[i]
 const x=useRef(0)
 function ir(d:number){set(n=>(n+d+3)%3)}
 return <section className={'cinema cena-'+id} aria-label="Trabalhos em destaque"
 onKeyDown={e=>{if(e.key==='ArrowLeft')ir(-1);if(e.key==='ArrowRight')ir(1)}}
 onPointerMove={e=>{if(e.pointerType==='mouse')e.currentTarget.style.setProperty('--pan',String(e.clientX/window.innerWidth-.5))}}>
  <div className="letreiro">
   <h1>Pablo<br/><span>Farina</span></h1>
   <div className="texto-capa">
    <p>Eu crio sites, sistemas e automações para negócios.</p>
    <a id="cta-porta" href={zap(oi)} target="_blank" rel="noopener"><Zap/>Falar comigo</a>
   </div>
  </div>
  <div className="plano" key={id} aria-hidden="true" onPointerDown={e=>{x.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={e=>{if(Math.abs(x.current-e.clientX)>40)ir(x.current>e.clientX?1:-1)}}>
   {i===0?<><div className="eclipse"/><img className="heroi" src="/img/robo-1400.avif" srcSet="/img/robo-760.avif 760w, /img/robo-1400.avif 1400w" sizes="(max-width:800px) 85vw, 50vw" width="1400" height="1562" fetchPriority="high" alt=""/><img className="rocha" src="/img/rocha.webp" width="2000" height="590" alt=""/>
   <div className="faíscas">{Array.from({length:42},(_,j)=><i key={j} style={{left:(j*67%101)+'%',top:(j*41%92)+'%',animationDelay:-j*.093+'s'}}/>)}</div></>:i===1?<img className="lanche" src="/img/burger2.webp" width="840" height="1050" alt=""/>:<><div className="lp"/><img className="album" src="/img/trending-dark.webp" width="1440" height="900" alt=""/></>}
  </div>
  <div className="trailer">
   <a className="ver-trabalho" href={'#'+id} aria-live="polite"><small>{tipo}</small><strong>{nome} ↘</strong></a>
   <div className="cortes"><button aria-label="Projeto anterior" onClick={()=>ir(-1)}>←</button><button className="mais" aria-label="Próximo projeto" onClick={()=>ir(1)}>→</button></div>
  </div>
 </section>
}

