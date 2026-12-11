# Pablo Farina, portfólio de vendas: design

> O dono do negócio entende em segundos o que o Pablo faz, tem vontade de levantar a porta para ver o que há dentro e chama no WhatsApp.

Modo: negócio local
Tema: claro e colorido, porque a página é uma fachada de rua pintada, vista de dia. O escuro só aparece dentro da loja.

**Ideia em uma frase:** a página é uma porta de loja: rolar a tela levanta a porta de aço e mostra os trabalhos lá dentro; entre um trabalho e outro se passa por peças de comércio de rua; no fim a porta desce com "Fechou?" pintado.

## Assunto

- **O que é característico deste mundo:** porta de aço de enrolar, esmalte sintético, letra pintada na porta, caixa do rolo, puxador, comanda, "fechou?" como aperto de mão.
- **Elemento gráfico próprio:** a ripa de aço (`--ripa`). Ela dá a entrelinha do H1, faz a porta do topo e a porta do rodapé, e agora se move sozinha, uma a uma.
- **O que os outros portfólios fazem e vamos evitar:** fundo preto com degradê, "olá, eu sou", grade de cards iguais, lista de tecnologias, números sem fonte.

## Referências e o que foi emprestado

- [delice.ca](https://delice.ca/): cada seção é um campo chapado de uma cor só, com letra gorda de personalidade. Sem degradê decorativo.
- [gkc.ca](https://gkc.ca/en): trabalho grande, legenda pequena e colunas quebradas.
- Fotos de portas comerciais pintadas em São Paulo: cor única na porta, letra clara ou escura chapada, sulco da ripa cortando a tinta, moldura da parede em outra cor.

## Cores

| Nome | Hex | Token | Papel |
|---|---|---|---|
| Cal | `#F0F6F1` | `--color-cal` | parede clara, fundo |
| Vinho | `#2E0D16` | `--color-vinho` | texto e interior da loja |
| Vinho lavado | `#694B52` | `--color-lavado` | texto secundário sobre cal |
| Esmalte | `#A5D6C6` | `--color-esmalte` | a porta, e só o que é porta ou parede |
| Vermelho | `#C4261B` | `--color-vermelho` | ação principal, palavra pintada do título e listra do toldo |

## Tipografia

| Papel | Família | Peso | Tamanho (mobile → desktop) | Altura de linha |
|---|---|---|---|---|
| Letreiro (h1, h2) | Passion One | 700 | h1 preso à ripa; h2 `clamp(2.9rem, 7vw, 6.5rem)` | h1 = 2 ripas; h2 .92 |
| Palavra pintada | Fraunces itálica | 900 | 1em do título | igual |
| Corpo | Gabarito | 400 a 600 | 17 a 20px | 1.5 |
| Legenda | Gabarito | 500 | ≥ 14px | 1.4 |

Fontsource, hospedadas no projeto. A palavra pintada aparece uma vez por título e nunca se repete; dois títulos ficam sem ela.

## Espaço e forma

- Base 8px. Seção com 80 a 128px de respiro. Cada captura e cada texto tem a sua coluna; sem margem negativa. Raio 0 nas portas e 4px nos botões (chapa, não pílula). Linhas, sem sombras de card.

## Motion

> Versão 3, escrita antes do código. O Pablo pediu portas melhores e passagens com "um a mais" entre as seções. Isso vale mais que o "reveals leves" do modo negócio local.

**As coisas chegam como** comércio de rua abrindo de manhã e fechando à noite: peça pesada que corre no trilho, bate e assenta. Sons: *trrrrac* longo da porta subindo, *tac* seco quando encosta no chão.

**Momento de assinatura: a porta de enrolar, duas vezes.**
- A cortina é feita de ripas separadas. A letra é pintada nelas, fatia por fatia.
- Perto da caixa do topo, cada ripa deita para trás e some no rolo, com brilho na dobra e sombra depois.
- A frase pequena tem uma linha por ripa, para nenhuma emenda cortar letra miúda.
- As ripas têm folga: abrem frestas com a velocidade e juntam quando a porta para.
- Trilhos dos dois lados e luz da rua parados, porta correndo entre eles.
- **Topo:** sobe um palmo sozinha, depois acompanha o dedo com peso de mola. A loja clareia conforme abre.
- **Fim:** cai sozinha, por gravidade, sobre a seção do Pablo, bate no chão e quica pouco. Voltar a rolagem levanta de novo.

**Passagens: uma peça de loja por fronteira, nenhuma repetida.**

| De → para | Peça | Como anda | Quem manda |
|---|---|---|---|
| LevelAI → Suisse | toldo listrado | desenrola para a frente, o babado balança | rolagem |
| Suisse → Mesa 7 | porta vaivém de cozinha | duas folhas giram na dobradiça e balançam | dispara e termina sozinha |
| Mesa 7 → propostas | papel que tapa vitrine em obra | as folhas soltam da fita e caem | dispara e termina sozinha |
| Propostas → ramos | varal de lâmpadas | acendem em fila e balançam | rolagem |
| Ramos → Pablo | grade pantográfica | recolhe para o lado | rolagem |
| Pablo → Fechou? | porta de enrolar | cai | dispara e termina sozinha |

- **Regra principal:** uma passagem pode cobrir a seção, mas peça opaca sobre texto sempre termina o movimento sozinha. Quem para de rolar nunca fica com texto pela metade. Peça presa à rolagem não passa por cima de texto.
- **O resto fica parado.** Saem os movimentos pequenos da v2 (escala de 92%, 56px, 7vw). As capturas ficam quietas para as passagens aparecerem. LevelAI é o respiro depois da porta.
- **Papéis:** título sobe do trilho (0,7 s, uma vez); resposta dos ramos troca; a comanda imprime quando a mesa paga.
- **Curva:** `cubic-bezier(.16,1,.3,1)` no que é interface; mola ou gravidade no que é peça de loja.
- **Técnica:** um motor pequeno em JavaScript, igual em todos os navegadores. Não depende de animação por rolagem em CSS. Só mexe em `transform` e `opacity`, menos a grade, que é redesenhada.
- **Sem JavaScript ou antes de ele carregar:** a porta do topo sobe com a página e nada fica coberto. As peças que cobrem só existem com o motor ligado.
- **Reduced-motion:** portas em sequência na página, toldo aberto, lâmpadas acesas, sem grade, sem vaivém e sem papel.

## Seções

```
[caixa do rolo: Pablo Farina · (WhatsApp depois da abertura)]
[PORTA: H1 pintado, o que faz, CTA, puxador]          entende em 5 s
[LOJA, escuro: robô em pé + LevelAI Academy]          respiro de tela cheia
[LevelAI: captura larga e celular, mesma altura]        projeto próprio
[Suisse Débarras, cal, celular parado ao lado]        cliente no ar
[Mesa 7, esmalte: cardápio que funciona → comanda]    componente útil, demonstração
[Só na ideia, cal: LifeLaser e Conexão Mental]        propostas, linhas alternadas
[Qual é a sua porta?, vinho: escolhe o ramo]          site, sistema e automação no caso dele
[Pablo, e a porta cai na frente: "Fechou?"]           contato e marca
```

## Revisão de clichê

- Trocar o nome por outro desenvolvedor: a porta, a comanda e o "Fechou?" só fazem sentido para quem vende a comércio de rua. Passa.
- Rejeitado: fundo escuro com brilho, pílula em cima do H1, três cards de serviço, faixa de números, celulares flutuando inclinados.

## Faça / Não faça

- Faça: alinhar a letra da porta às ripas; dizer o estado de cada trabalho (projeto meu, cliente, demonstração, proposta); deixar a captura falar.
- Não faça: chamar proposta de cliente; escrever que a LevelAI está no ar; usar esmalte como enfeite fora de porta ou parede.
