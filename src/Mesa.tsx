import { useState } from 'react'
import { Vaivem } from './pecas'

const CARDAPIO = [
  { nome: 'Pastel de queijo', preco: 12 },
  { nome: 'Prato do dia', preco: 32 },
  { nome: 'Suco de caju', preco: 9 },
]
const INICIO = [1, 0, 1]

export function Mesa() {
  const [qtd, setQtd] = useState(INICIO)
  const [pago, setPago] = useState(false)
  const total = qtd.reduce((s, q, i) => s + q * CARDAPIO[i].preco, 0)
  const mudar = (i: number, d: number) => setQtd(q => q.map((v, j) => (j === i ? Math.min(9, Math.max(0, v + d)) : v)))
  const acao = () => {
    if (pago) setQtd(INICIO)
    setPago(!pago)
  }

  return (
    <section className="mesa" id="mesa">
      <Vaivem />
      <div className="mesa-texto">
        <h2 data-entra>A mesa pede, a mesa <em>paga</em>.</h2>
        <p className="estado">Projeto meu, em demonstração</p>
        <p>O cliente abre o cardápio da mesa dele, escolhe e paga pelo celular. Quando o pagamento entra, o aviso chega ao painel do restaurante.</p>
        <p>Essa parte já está programada. As telas aqui são uma demonstração: o cardápio é inventado e nada é cobrado.</p>
      </div>

      <div className="mesa-demo">
        <div className="cardapio">
          <p className="cardapio-topo"><strong>Mesa 7</strong> celular do cliente</p>
          <ul>
            {CARDAPIO.map((c, i) => (
              <li key={c.nome}>
                <span>{c.nome}<small>R$ {c.preco}</small></span>
                <span className="conta">
                  <button type="button" onClick={() => mudar(i, -1)} disabled={pago || !qtd[i]} aria-label={`Tirar ${c.nome}`}>−</button>
                  <output aria-label={`Quantidade de ${c.nome}`}>{qtd[i]}</output>
                  <button type="button" onClick={() => mudar(i, 1)} disabled={pago} aria-label={`Pôr ${c.nome}`}>+</button>
                </span>
              </li>
            ))}
          </ul>
          <button type="button" id="pagar" className={`botao ${pago ? 'botao-vinho' : ''}`} disabled={!total} onClick={acao}>
            {pago ? 'Fazer outro pedido' : `Simular pagamento de R$ ${total}`}
          </button>
        </div>

        <div className="painel">
          <p className="painel-topo">Painel do restaurante</p>
          <div className="painel-boca" aria-live="polite">
            {pago ? (
              <div className="comanda">
                <p className="comanda-mesa">Mesa 7</p>
                <ul>{CARDAPIO.map((c, i) => qtd[i] > 0 && <li key={c.nome}><span>{qtd[i]}x {c.nome}</span><span>R$ {qtd[i] * c.preco}</span></li>)}</ul>
                <p className="comanda-pago"><span>Pago</span><span>R$ {total}</span></p>
              </div>
            ) : <p className="painel-espera">Esperando a mesa 7 pagar.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
