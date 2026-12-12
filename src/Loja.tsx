const simbolos = [
  <g><circle cx="-16" cy="14" r="7"/><circle cx="5" cy="14" r="7"/><path d="M-12 8L13-19M2 8L-19-19M18-15V18m0-25h7m-7 6h7m-7 6h7m-7 6h7"/></g>,
  <path d="M-7-20H7V-7H20V7H7V20H-7V7H-20V-7H-7Z"/>,
  <path d="M-18-20v15q6 9 12 0v-15m-6 0v40M12 20v-40q-10 7-9 23h9"/>,
  <path d="M-15 21l-6-6L-3-3Q-8-22 12-20L4-11l7 7 9-9Q22 6 4 3Z"/>,
  <path d="M-19-4h38l-3 23h-32ZM-9 0v-9a9 9 0 0 1 18 0v9"/>
]
export function Loja({i,nome}:{i:number,nome:string}){
  return <svg className="loja-ramo" viewBox="0 0 340 250" stroke="#2e0d16" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" fill="#f0f6f1" aria-hidden="true">
    <path d="M23 235H320" stroke="#a5d6c6"/>
    <path d="M62 52H278V233H62Z" fill="#a5d6c6"/>
    <path d="M78 120H186V211H78ZM202 120H262V232H202Z" fill="#2e0d16"/>
    <path d="M211 131H253V222H211Z" fill="#a5d6c6"/>
    <path d="M213 175h6m7-19 17-17m-8 18 8-8"/>
    <g key={nome} className="placa">
      <rect x="56" y="9" width="228" height="58" rx="5"/>
      <text x="170" y="49" textAnchor="middle" fill="#2e0d16" stroke="none" fontSize="36" fontFamily="Passion One" fontWeight="700">{nome}</text>
      <g transform="translate(132 165) scale(1.35)" fill="none" stroke="#f0f6f1">{simbolos[i]}</g>
    </g>
    {Array.from({length:10},(_,j)=><path key={j} fill={j%2?'#f0f6f1':'#c4261b'} d={`M${60+j*22} 67h22L${40+(j+1)*26} 102a13 13 0 0 1-26 0Z`}/>)}
    <path d="M40 101H300"/>
    {[36,301].map(x=><g key={x} transform={`translate(${x} 209)`}>
      <path fill="#a5d6c6" d="M-3 0Q-33-51-7-25Q0-76 6-24Q35-55 4 0Z"/>
      <path fill="#c4261b" d="M-15-7H15L11 24H-11Z"/><path d="M-16 0H16"/>
    </g>)}
  </svg>
}