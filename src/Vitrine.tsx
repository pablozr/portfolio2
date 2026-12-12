import { useEffect, useRef, useState } from 'react'

const telas = [
  ['LevelAI Academy', 'levelai-largo-1600', 'Projeto meu'],
  ['Suisse Débarras', 'suisse-celular-780', 'Orçamento no celular'],
  ['Suisse Débarras', 'suisse-largo-1600', 'Site no computador'],
  ['LifeLaser Clinic', 'lifelaser-1200', 'Proposta'],
  ['Clínica Conexão Mental', 'conexao-1200', 'Proposta'],
  ['cloudrs', 'cloudrs', 'Site'],
  ['cloudrs', 'trending-dark', 'Aplicativo • Em alta'],
  ['cloudrs', 'search-dark', 'Aplicativo • Busca'],
  ['Tino','tino-1','Hoje'],
  ['Tino','tino-2','Aula'],
  ['Tino','tino-4','Correção'],
  ['Tino','tino-8','Revisão'],
]

export function Ampliar({foto}:{foto:number}) {
  return <button className="ampliar" aria-label={'Ampliar ' + telas[foto][0] + ', ' + telas[foto][2]}
    onClick={()=>window.dispatchEvent(new CustomEvent('vitrine',{detail:foto}))}>
    <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
      <circle cx="10" cy="10" r="7"/><path d="M15 15l7 7M6 10h8M10 6v8"/>
    </svg>
  </button>
}

export function Galeria(){
  const ref=useRef<HTMLDialogElement>(null)
  const [foto,setFoto]=useState(0)
  const [zoom,setZoom]=useState(false)
  function mudar(i:number){
    setZoom(false)
    setFoto((i+telas.length)%telas.length)
  }
  useEffect(()=>{
    function abrir(e:Event){
      mudar((e as CustomEvent<number>).detail)
      ref.current!.showModal()
    }
    window.addEventListener('vitrine',abrir)
    return ()=>window.removeEventListener('vitrine',abrir)
  },[])
  const [titulo,arquivo,tipo]=telas[foto]
  return <dialog ref={ref} className="galeria" aria-label="Trabalhos de Pablo Farina"
    onKeyDown={e=>{
      if(e.key==='ArrowRight') mudar(foto+1)
      if(e.key==='ArrowLeft') mudar(foto-1)
    }}>
    <div className="foto-titulo">
      <div aria-live="polite"><strong>{titulo}</strong><br/>{tipo} · {foto+1} de {telas.length}</div>
      <button onClick={()=>ref.current!.close()}>Fechar ×</button>
    </div>
    <div key={arquivo} className={'foto-area'+(zoom?' maior':'')}>
      <img src={'/img/'+arquivo+(foto>=5?'.webp':'.avif')} alt={titulo+' • '+tipo} loading="lazy" width={foto===1?780:foto>=8?1200:1600} height={foto===1?1560:foto>=8?760:1000}/>
    </div>
    <div className="foto-controle">
      <button onClick={()=>mudar(foto-1)} aria-label="Imagem anterior">←</button>
      <button onClick={()=>setZoom(!zoom)}>{zoom?'Ajustar à tela':'Ver detalhes'}</button>
      <button onClick={()=>mudar(foto+1)} aria-label="Próxima imagem">→</button>
    </div>
  </dialog>
}

export function Indice(){
  const menu=useRef<HTMLDetailsElement>(null)
  useEffect(()=>{
    const fechar=(e:Event)=>{if(!menu.current?.contains(e.target as Node)) menu.current!.open=false}
    document.addEventListener('pointerdown',fechar)
    document.addEventListener('focusin',fechar)
    return ()=>{
      document.removeEventListener('pointerdown',fechar)
      document.removeEventListener('focusin',fechar)
    }
  },[])
  return <details ref={menu} className="indice" onKeyDown={e=>{
    if(e.key==='Escape'){menu.current!.open=false;menu.current!.querySelector('summary')!.focus()}
  }}>
    <summary>Menu <i/></summary>
    <nav aria-label="Atalhos" onClick={()=>{menu.current!.open=false}}>
      <a href="#cloudrs">cloudrs</a>
      <a href="#levelai">LevelAI Academy</a>
      <a href="#suisse">Suisse Débarras</a>
      <a href="#mesa">Testar o cardápio</a>
      <a href="#tino">Tino</a>
      <a href="#clinicas">Propostas para clínicas</a>
      <a href="#ramos">Ideias para o meu negócio</a>
      <a href="#pablo">Quem é o Pablo</a>
    </nav>
  </details>
}