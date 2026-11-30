# NUY4 (teste: landing do N.UY no estilo Profi)

Variante experimental. Os projetos `nuy`, `nuyvi` e `nuy3` continuam intactos; o briefing da marca está em `projetos/nuy/BRIEFING.md` e `projetos/nuy/DIRECAO-VISUAL.md`.

- **Referência "Profi":** template Framer "Profi - Minimal Handyman" (https://www.framer.com/marketplace/templates/profi/, prévia https://profi.framer.wiki/). Só a composição em blocos e a animação; marca, textos e fotos são da N.UY.
- **Aprovado em 25/11/2026:** tema escuro.
- **Página:** `site/index.html` (HTML + CSS próprio, GSAP + ScrollTrigger, Lenis só no computador).
- **Ver local:** dentro de `site/`, `python -m http.server 5182` e abrir http://localhost:5182/index.html.

## Estilo
Fundo #0B0D0E, blocos #15191B / #1B2023, verde N.UY #8BE04E como única cor de destaque. Cantos retos, sem sombra, rótulos pequenos em caixa alta espaçada. Títulos Archivo, texto Manrope.
Animação: cada foto se abre por recorte (alternando o lado) com zoom que assenta; textos sobem em sequência.

## Redesign premium "Ritmo de treino" (26/11/2026)
Aprovado pelo Igor. Referência de motion: skills emilkowalski/skills. Versão anterior guardada em `arquivo/index-v1-antes-redesign.html`.
- Archivo com eixo de largura (`font-stretch` até 118%) nos títulos-display; tema escuro mantido; **Planos em superfície clara #F4F7F5 (teste aprovado)**.
- Abertura: título gigante em 4 palavras mascaradas que invade a foto; entrada em CSS puro (não espera scripts); foto recua ao rolar (computador).
- Modalidades: lista tipográfica com foto que segue o cursor (computador com mouse); faixa de cartões no toque. Cada esporte abre o formulário do lançamento.
- O app: manifesto (h2) que acende palavra por palavra com a rolagem + 3 princípios.
- Funções: lista numerada + moldura fixa que troca de foto (computador); pilha com fotos no celular.
- Planos: tabela de comparação (array `PF`), Gold em destaque; seletor de plano no celular.
- Parceiros em linhas editoriais; Dúvidas com título fixo e abertura animada; Contato como fechamento tipográfico ("Bora treinar junto?").
- Movimento: entradas ease-out, uma por bloco, hover só com mouse; `gsap.matchMedia` desfaz tudo com "menos movimento". Não usar `once:true` no ScrollTrigger (quebra ao recarregar no meio da página).
- Ver local: `python -m http.server 5182` dentro de `site/` (o deploy na Vercel ainda é a versão anterior).
- **Logo em SVG reconstruída (26/11/2026, pedido do Igor):** `assets/logo-nuy-vetor-reconstruido.svg` (cópia em `site/img/logo-nuy-vetor.svg`), feita a partir de `projetos/nuy/assets/logo-nuy-transparente.png`: N como traço central medido do tubo (degradê e larguras medidos no original), rede com 14 nós e 37 ligações conferidas na ampliação, "UY" pelo contorno. É uma reconstrução, **não o arquivo oficial da marca**: precisa do aval do cliente; se ele mandar o vetor oficial, substituir. Usada inline no Contato (o N se desenha, a rede se forma, nós atraídos pelo cursor).

## Fotos
11 imagens geradas por IA no Google Flow (Nano Banana 2.1, 4:3, 1K, 0 créditos), projeto Flow "nov. 25 - 11:42". Originais em `assets/flow/`, versões WebP em `site/img/` (cheia e `-800`). Duas repetidas ficaram em `assets/flow/descartadas/`.

## Simulado (trocar pelos dados reais)
- Depoimentos (marcados como exemplo), `LOGIN_URL`, links das lojas, redes, Central de ajuda, Termos e Privacidade.
- Planos/preços provisórios (os mesmos do nuyvi). Conteúdo nos arrays `FUN`, `DEP`, `FAQ`, `PL` no script.
- **Publicado em:** https://nuy4.vercel.app (Vercel, projeto `nuy4`; para atualizar: `vercel deploy --prod` dentro de `site/`). Publicado em 25/11/2026.

## Ajustes pedidos pelo cliente (25/11/2026) — NUY Health
- Marca nos textos: **NUY Health** (logo aprovada mantida).
- Pré-lançamento: botões "Quero participar do lançamento" e "Quero ser parceiro" abrem um formulário (`js/nuy-contato.js`; no nuyvi, `app/public/js/`). Os envios vão para comercial@nuyhealth.com.br pelo FormSubmit (formsubmit.co). **Pendente:** no primeiro envio chega um e-mail de ativação nesse endereço; o cliente precisa clicar no link uma vez.
- Seção de parceiros (academias, arenas, profissionais). Benefícios descritos são proposta, a validar.
- Planos sem preços ("Valores no lançamento"), sem a consulta mensal do Premium e sem percentuais de desconto. Aviso de funções em validação.
- Depoimentos de exemplo removidos.
- Contato comercial: (79) 99114-6836 · comercial@nuyhealth.com.br · Itabaiana/SE.
- **Logo na abertura (27/11/2026):** a mesma logo do Contato (vetor reconstruído) fica grande abaixo do botão, com um ciclo de animação contínuo (feixe de luz percorrendo o N, nós respirando, linhas e riscos cintilando; o ciclo pausa fora da tela). Ao rolar, ela encolhe e vai até o lugar da logo do header. O header passou a usar `img/logo-nuy-vetor.svg`, e a troca acontece quando as duas se encontram. Usar `autoRound:false` ao animar `strokeDashoffset` com `pathLength=1`. Versão anterior em `arquivo/index-antes-logo-abertura.html`. Publicado na Vercel em 27/11/2026.
- Prompt para reaproveitar as seções Modalidades e Dúvidas em outro modelo: `PROMPT-modalidades-e-duvidas.md`.
- **Formulários v2 (27/11/2026, documento do cliente):** abas "Quero praticar" (usuários) e "Quero ser parceiro", com os campos, títulos, botões e confirmações do documento; Cidade/UF por seleção (lista do IBGE; se falhar, vira texto); caixa opcional de novidades pelo WhatsApp; o envio registra tipo de contato, data e escolha de novidades. Sem rolagem dentro da caixa: no computador, duas colunas que cabem na tela; no celular, folha de tela cheia (rola o fundo). Versão anterior em `arquivo/nuy-contato-v1.js`. Cidade começa vazia (SE já marcado). Ao trocar o script, subir o `?v=` no `<script>` do index (cache). Sem CPF, documentos, endereço ou saúde nesta etapa.
- Termos de uso e Política de privacidade ligados; continuam como modelo para revisão jurídica (campos entre colchetes a preencher). A política cita os formulários e o FormSubmit.
