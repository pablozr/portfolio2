import {useState} from 'react'
const menu=[
 ['X-salada','Carne, queijo, alface e tomate','burger',29],
 ['Fritas da casa','Com parmesão e ervas','fritas',14],
 ['Coca-Cola','Lata gelada','soda',7]
] as const
const inicio=[1,0,0]
export function Mesa(){
 const [q,set]=useState(inicio)
 const [pago,pagar]=useState(false)
 const total=q.reduce((s,n,i)=>s+n*menu[i][3],0)
 const alterar=(i:number,d:number)=>set(old=>old.map((n,j)=>i===j?Math.max(0,Math.min(9,n+d)):n))
 return <section className="mesa" id="mesa">
  <div className="mesa-texto">
   <h2 data-entra>Cardápio<br/>digital.</h2>
   <p>Criei um sistema para o cliente escolher os pratos e pagar pelo celular. O pedido chega direto ao restaurante.</p>
   <p>Teste na mesa 7. Os preços são de exemplo e o pagamento é simulado.</p>
  </div>
  <div className="mesa-demo">
   <div className="telefone">
    <div className="resto"><b>Chapa!</b><span>Mesa 7</span></div>
    {pago?<div className="impresso" role="status">
     <strong>✓ Pedido recebido</strong>
     <p>Comanda da cozinha · Mesa 7</p>
     {menu.map(([n,,,v],i)=>q[i]>0&&<div key={n}><span>{q[i]} × {n}</span> R$ {q[i]*v}</div>)}
     <div><b>Total pago</b><b>R$ {total}</b></div>
     <p>Simulação concluída. Nenhum valor foi cobrado.</p>
    </div>:<ul className="itens">
     {menu.map(([nome,desc,img,preco],i)=><li key={img}>
      <img src={'/img/'+img+'.webp'} width="100" height="100" alt="" loading="lazy"/>
      <div><b>{nome}</b><small>{desc}</small>
       <div className="ajustar"><strong>R$ {preco}</strong>
        <button aria-label={'Tirar '+nome} disabled={!q[i]} onClick={()=>alterar(i,-1)}>−</button><output aria-label={'Quantidade de '+nome}>{q[i]}</output><button aria-label={'Adicionar '+nome} disabled={q[i]>=9} onClick={()=>alterar(i,1)}>+</button>
       </div>
      </div>
     </li>)}
    </ul>}
    <button id="pagar" disabled={!total} onClick={()=>{if(pago)set(inicio);pagar(!pago)}}>{pago?'Fazer outro pedido':total?'Simular pagamento · R$ '+total:'Escolha um item'}</button>
   </div>
  </div>
 </section>
}
