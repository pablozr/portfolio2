import {useEffect} from 'react'
const tinta='#290f20',papel='#fff2d6',sol='#ffcf3d',tomate='#ff4935'
const traço={stroke:tinta,strokeWidth:4,strokeLinejoin:'round' as const,strokeLinecap:'round' as const}
const lista=(n:number)=>Array.from({length:n},(_,i)=>i)
export function Vinil({i}:{i:number}){
 return <svg className="vinil" viewBox="0 0 310 220" aria-hidden="true">
 <g className="prato"><circle cx="155" cy="110" r="106" fill="#19161c" stroke="#ff7931" strokeWidth="4"/>
 {lista(16).map(k=><circle key={k} cx="155" cy="110" r={46+3.5*k} stroke={k%4?'#524750':'#908088'} fill="none"/>)}
 <path d="M155 110L58 80Q68 48 99 25ZM155 110l97 30q-10 32-41 55Z" fill="#fff6df35"/>
 <circle key={i} className="selo" cx="155" cy="110" r="44" fill={[sol,'#ff7833','#c2b4ff'][i]}/>
 <path d="M130 91q24-22 50 0m-47 36q22 19 44 0" fill="none" stroke={tinta} strokeWidth="5"/>
 <circle cx="155" cy="110" r="7" fill={tinta}/></g>
 <g {...traço} fill={papel}><circle cx="277" cy="32" r="24"/><path d="M271 31v83l-39 37 9 9 43-40V31Z"/><path fill={tomate} d="M242 129l18 18-27 27-18-18Z"/></g></svg>
}
export function Alpes(){
 return <svg className="alpes" aria-hidden="true" viewBox="0 0 620 220" {...traço}>
 <circle fill={tomate} cx="406" cy="77" r="65"/>
 <path fill="#93c7cd" d="M-10 184L135 43l42 42L253 8l63 60 27-19 111 111 72-80 110 92v21H-10Z"/>
 <path fill={papel} d="M93 84l42-41 42 42-33-13-10 16-14-18zM177 85L253 8l63 60-48-14-15 31-24-27z"/>
 <path fill="#247160" d="M-10 113q80 2 170 42Q296 208 426 139q89-43 205-17v81H-10Z"/>
 {[24,55,91,505,549,583].map((x,i)=><path key={x} transform={'translate('+x+' 182) scale('+(i%2?.68:1)+')'} fill="#163839" d="M0 0v-90l-20 39h10l-17 36h54L10-51h10L0-90"/>)}
 <path d="M0 188H620M88 207H530" fill="none"/>
 <g className="van" fill={papel}><path d="M200 162h204v-36l-30-31h-52v60H200Z"/><path fill="#92c7cd" d="M340 107h29l17 19h-46Z"/>
 <rect x="189" y="72" width="137" height="86" rx="6" fill={tomate}/><path fill={sol} d="M225 101l32-13 32 13v29l-32 13-32-13Z"/><path d="M225 101l32 13 32-13m-32 13v29m-15-49 31 14v11" fill="none"/>
 {[228,368].map(x=><g key={x}><circle cx={x} cy="166" r="21" fill={tinta}/><circle cx={x} cy="166" r="10"/></g>)}
 <path d="M141 106h32m-57 20h48m-16 20h25"/></g></svg>
}
export function Prato({pago}:{pago:boolean}){
 return <svg className={'bandeja '+(pago?'servido':'')} viewBox="0 0 310 140" aria-hidden="true" {...traço}>
 <ellipse cx="155" cy="118" rx="136" ry="14" fill={tinta}/>
 <path fill={papel} d="M8 99h294l-25 20H33Z"/>
 <path fill={sol} d="M74 95q6-50 78-51t84 51Z"/>
 <path strokeDasharray="3 8" strokeWidth="3" d="M87 88q8-37 66-37t69 37" fill="none"/>
 <g className="tampa"><circle cx="155" cy="19" r="12" fill={tomate}/><path fill="#90d9c1" d="M32 99q18-73 123-73t123 73Z"/><path d="M67 78q12-25 54-34" stroke={papel} strokeWidth="10" fill="none"/></g>
 </svg>
}
export function Pizza({resposta}:{resposta:number}){
 return <svg className="pizza" viewBox="0 0 200 170" aria-hidden="true" {...traço}>
 {lista(5).map(i=><g key={i} transform={'rotate('+72*i+' 100 94)'}>
 <g className={i===0&&resposta===30?'fatia certa':'fatia'}><path d="M100 94L59 37A70 70 0 0 1 141 37Z" fill={sol}/>
 <path d="M59 37Q100 8 141 37" fill="none" stroke="#e6813a" strokeWidth="9"/>
 <circle cx="87" cy="46" r="8" fill={tomate}/><circle cx="109" cy="58" r="7" fill={tomate}/></g></g>)}</svg>
}
export function Flor(){
 return <svg className="flor" viewBox="0 0 200 200" aria-hidden="true" {...traço}>
 {lista(12).map(i=><ellipse key={i} fill={i%2?'#ee92b0':'#ffb7ca'} cx="100" cy="56" rx="17" ry="51" transform={'rotate('+i*30+' 100 100)'}/>)}
 <circle cx="100" cy="100" r="39" fill={sol}/><path d="M84 111q16 16 32 0M90 87v10m20-10v10" fill="none" strokeWidth="6"/></svg>
}
export function useCartazes(){
 useEffect(()=>{
 const mq=matchMedia('(prefers-reduced-motion: reduce)')
 const alvos=[...document.querySelectorAll<HTMLElement>('.canal,.vinil,.alpes,.flor,.bandeja,.academia,.som,.proposta,.experiencia,.dentro,.mesa-demo,.suisse-largo,.levelai-largo,.levelai-celular,.loja-ramo')]
 let frame=0
 function pintar(){
 frame=0
 const medidas=alvos.map(el=>el.getBoundingClientRect())
 medidas.forEach(({top,height},i)=>{
 const p=Math.min(1,Math.max(0,(innerHeight-top)/(innerHeight+height)))
 const el=alvos[i]
 const valor=mq.matches?'0.5':p.toFixed(4)
 if(el.style.getPropertyValue('--curso')!==valor)el.style.setProperty('--curso',valor)
 el.classList.toggle('impressa',top<innerHeight*.94||mq.matches)
 })
 }
 const pedir=()=>{if(!frame)frame=requestAnimationFrame(pintar)}
 const ro=new ResizeObserver(pedir);ro.observe(document.body)
 addEventListener('scroll',pedir,{passive:true});mq.addEventListener('change',pedir);pintar()
 return ()=>{ro.disconnect();cancelAnimationFrame(frame);removeEventListener('scroll',pedir);mq.removeEventListener('change',pedir)}
 },[])
}
