import {Vinil,Pizza} from './Oficina'
import {useState} from 'react'
import {Ampliar} from './Vitrine'
const imagens=['cloudrs','trending-dark','search-dark']
export function Som(){
  const [i,setI]=useState(1)
  return <section id="cloudrs" className="som">
    <div className="onda" aria-hidden="true">{Array.from({length:106},(_,j)=><i key={j} style={{height:(9+Math.abs(Math.cos(j*.07+i)*Math.sin(j*1.36))*90)+'%',transitionDelay:(j*4)+'ms'}}/>)}</div>
    <div className="disco">
      <Vinil i={i}/><h2 data-entra>cloudrs</h2>
      <p>Com o Jam, você e seus amigos ouvem a mesma faixa ao mesmo tempo. Veja o site e duas telas do aplicativo.</p>
      <div className="trocar">{['Site','Em alta','Busca'].map((t,k)=><button key={t} aria-pressed={i===k} onClick={()=>setI(k)}>{t}</button>)}</div>
    </div>
    <div className="quadro som-tela">
      <Ampliar foto={5+i}/>
      <img key={i} src={'/img/'+imagens[i]+'.webp'} width="1200" height="750" alt={['Site do cloudrs','Playlists e músicas em alta','Busca de músicas'][i]}/>
    </div>
  </section>
}

export function Laboratorio(){
  const [tela,mudar]=useState(2)
  const etapas=["Hoje","Aula","Correção","Revisão"]
  const [resposta,setResposta]=useState(0)
  return <div className="bancada">
    <section id="tino" className="experiencia">
      <div className="intro-tino"><h2 data-entra>Tino</h2><p className="estado">Tutor de estudos para Windows</p>
      <p>O Tino organiza a revisão do dia e ajuda a entender a matéria. Veja uma sessão de estudo no aplicativo.</p></div>
      <div className="telas-tino">
        <div className="trocar" role="group" aria-label="Telas do Tino">{etapas.map((etapa,k)=><button key={etapa} aria-pressed={tela===k} onClick={()=>mudar(k)}>{etapa}</button>)}</div>
        <div className="quadro"><Ampliar foto={8+tela}/><img key={tela} src={'/img/tino-'+[1,2,4,8][tela]+'.webp'} width="1200" height="760" alt={'Tino · '+etapas[tela]+' com dados de exemplo'} loading="lazy"/></div>
      </div>
      <div className="aula"><Pizza resposta={resposta}/>
        <h3>Questão de exemplo</h3><p>Um produto de R$ 150 tem 20% de desconto. Quanto você economiza?</p>
        <div className="trocar">{[15,30,45].map(x=><button key={x} aria-pressed={resposta===x} onClick={()=>setResposta(x)}>R$ {x}</button>)}</div>
        <p key={resposta} aria-live="polite">{resposta===30?'Acertou! 20% é um quinto. Divida 150 por 5 e você chega a R$ 30.':resposta===0?'Escolha uma resposta.':'Tente de novo. Se 10% são R$ 15, quanto é o dobro?'}</p>
      </div>
    </section>
  </div>
}
