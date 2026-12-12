import { useState } from 'react'
import { zap } from './config'
import { Loja } from './Loja'
import { Zap } from './pecas'

const RAMOS = [
  { nome: 'Barbearia', meu: 'a minha barbearia', site: 'Cortes, fotos e endereço, com o botão de marcar horário.', sistema: 'Agenda por barbeiro, sem dois clientes na mesma hora.', automacao: 'Lembrete no WhatsApp antes do corte.' },
  { nome: 'Clínica', meu: 'a minha clínica', site: 'Especialidades, equipe e como chegar, com a conversa a um toque.', sistema: 'A agenda de todos os profissionais na mesma tela.', automacao: 'Pedido de confirmação da consulta, sem ninguém ligar.' },
  { nome: 'Restaurante', meu: 'o meu restaurante', site: 'Cardápio que abre rápido e não é PDF.', sistema: 'Pedido e pagamento pela mesa.', automacao: 'Aviso no painel quando o pagamento entra.' },
  { nome: 'Oficina', meu: 'a minha oficina', site: 'O que você conserta, as marcas que atende e o mapa.', sistema: 'Ordem de serviço com foto, peça e prazo.', automacao: 'Mensagem para o dono quando o carro fica pronto.' },
  { nome: 'Outro', meu: 'o meu negócio', site: 'Quem você é, o que vende e onde fica, em uma página.', sistema: 'A planilha que todo mundo mexe vira uma tela só.', automacao: 'A mensagem que você repete todo dia sai sozinha.' },
]

export function Ramos() {
  const [i, setI] = useState(0)
  const r = RAMOS[i]
  return (
    <section className="ramos" id="ramos">
      <h2 data-entra>E no seu negócio?</h2>
      <fieldset>
        <legend>Escolha o ramo e veja o que dá para fazer.</legend>
        {RAMOS.map((x, j) => (
          <label key={x.nome}><input type="radio" name="ramo" value={x.nome} checked={i === j} onChange={() => setI(j)} /><span>{x.nome}</span></label>
        ))}
      </fieldset>
      <Loja i={i} nome={i===4?"Sua loja":r.nome} />
      <div className="ramos-lista" aria-live="polite">
        <dl>
          <div><dt>Site</dt><dd key={r.site}>{r.site}</dd></div>
          <div><dt>Sistema</dt><dd key={r.sistema}>{r.sistema}</dd></div>
          <div><dt>Automação</dt><dd key={r.automacao}>{r.automacao}</dd></div>
        </dl>
      </div>
      {i < 2 && <Agenda key={r.nome} clinica={i===1} />}
      <a className="botao" href={zap(`Oi, Pablo! Vi seus trabalhos e quero conversar sobre ${r.meu}.`)} target="_blank" rel="noopener"><Zap /> Falar sobre {r.meu}</a>
    </section>
  )
}
function Agenda({clinica}:{clinica:boolean}){
  const [hora,setHora]=useState('')
  return <div className="agenda">
    <div>
      <h3>Teste a agenda</h3>
      <p>Escolha um horário de exemplo. Nenhuma reserva será feita.</p>
      <div className="horas">
        {['9h','11h30','14h','16h30'].map(h=>
          <button key={h} aria-pressed={hora===h} onClick={()=>setHora(h)}>{h}</button>)}
      </div>
    </div>
    <div aria-live="polite" className="lembrete">
      <strong>Na tela do cliente</strong>
      <p key={hora}>{hora ? (clinica ? 'Sua consulta' : 'Seu corte') + ' ficou para amanhã às '+hora+'. Pode confirmar?' : 'O lembrete vai aparecer aqui.'}</p>
    </div>
  </div>
}
