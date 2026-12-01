# Auditoria visual e de UX: nuyhealthv2 (HTML/CSS/JS estático, GSAP + ScrollTrigger + Lenis)

Referência: auditoria solicitada em 2026-11-30. Páginas: `index.html` (CSS e JS inline), `js/nuy-contato.js`, publicada em https://odevmaia.com.br/nuyhealthv2/. As referências de linha são de `index.html`, salvo indicação de `nuy-contato.js`.

## Escopo e limites da análise

- Análise estática do código e dos briefings. Nenhuma tela foi renderizada em navegador ou celular. O que depende de medida real (altura de dobra, FPS, largura do menu) está marcado como **estimativa** e precisa de confirmação em aparelho.
- Fora de escopo, por já estar em `TODO.md`: domínio, `noindex`, `og:image`, canonical, sitemap, redes sem link, revisão jurídica, encarregado de dados, FormSubmit, Lighthouse, Vercel.
- Texto, preço, regra de negócio e jurídico não são decididos aqui. Onde há dependência, o achado vem marcado **decisão do cliente**.
- WCAG 2.2.2 (Pause, Stop, Hide, nível A) foi conferido em w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html. Os demais critérios (contraste AA 4.5:1, alvo de toque) são citados de memória: não verificados nesta sessão. Razões de contraste foram calculadas à mão e são aproximadas.
- O catálogo `~/.claude/patterns/uiux/` está vazio; nenhum padrão aplicado.

## O que já funciona (manter)

- Proposta de valor melhor resolvida que na v1: o parágrafo da abertura (`index.html:466`) diz o que o app faz, a faixa verde fixa "Pré-lançamento em Itabaiana/SE" e o telefone, e o CTA primário ("Quero participar do lançamento") diz o que acontece ao clicar.
- Hierarquia de botões consistente (um primário preenchido por bloco, secundário em contorno ou link), CTA no cabeçalho desktop, botões em largura total no celular (`index.html:410,415`).
- Ordem das seções coerente com a decisão de compra: modalidades, o app, funções, planos, parceiros, dúvidas, contato.
- Acessibilidade acima da média: link de pular conteúdo, `inert` no menu e no modal, FAQ com `aria-expanded` e resposta oculta quando fechada, tabela de planos com cabeçalhos e texto para leitor de tela, `gsap.matchMedia` que desfaz o movimento com "menos movimento" e conteúdo visível sem JS (`index.html:427`).
- Formulário com erro junto do campo (`nuy-contato.js:239-246`), máscara de telefone, clique fora só fecha se começou fora (`:186-191`), tela de sucesso com foco no título e botão "Voltar ao site" (`:324`).
- Plano e funções com avisos honestos de validação; sem preço e sem depoimento inventado.

## Achados

### Severidade alta

**UX-01 | Alta | Esforço P | No celular, o CTA principal tende a ficar abaixo da dobra**
- Onde: `index.html:375-383` (celular: título em 4 linhas, foto, depois texto), `:409` (rótulo de abertura oculto), `:463-467` (ordem: foto, parágrafo, botões).
- Problema: no celular o título de 4 linhas (`14,6vw`) vem primeiro, depois a foto (altura `clamp(200px, 26svh, 340px)`), depois o parágrafo e só então o botão. Por cálculo do CSS, em aparelho de ~650 a 700 px de altura útil o botão começa perto ou abaixo do limite da tela (**estimativa**, confirmar em 360×640 e 390×844). O público é local e acessa pelo celular.
- Recomendação: no celular, mover a foto para depois do botão (ou reduzir a altura da foto) para que título, parágrafo e CTA caibam na primeira tela. A foto e a logo animada continuam logo abaixo.

### Severidade média

**UX-02 | Média | Esforço P | Logo do cabeçalho some no celular e pisca ao carregar**
- Onde: `:80-81` (`.voo .nav .logo img{opacity:0}`), `:828` (a classe `voo` é posta pelo script depois da carga), `:468-490` (logo grande abaixo do CTA).
- Problema: com movimento ligado, a logo do cabeçalho fica invisível até a logo grande "voar" até ela. No celular a logo grande está abaixo do botão, provavelmente fora da primeira tela (ver UX-01), então a primeira tela fica sem marca. Como a classe entra só quando o script roda, a logo do cabeçalho aparece e desaparece (piscada).
- Recomendação: no celular (≤960 px) manter a logo do cabeçalho sempre visível e desligar o "voo"; no desktop, aplicar a classe `voo` no `<head>` (junto do `js`, `:427`) para não haver piscada.

**UX-03 | Média | Esforço M | Celular sem CTA persistente**
- Onde: `:446` (só o botão "Menu"), `:452` (CTA dentro da folha do menu).
- Problema: depois da abertura, o cadastro só aparece nos blocos (modalidades, planos, parceiros, contato). Quem decide no meio da página tem de rolar até um bloco com botão.
- Recomendação: barra de CTA fixa na base do celular depois da abertura (≥ 44 px, `safe-area`), escondida quando o formulário abre. Hipótese de conversão: testar com A/B, métrica "envios por visita", só com tráfego suficiente.

**UX-04 | Média | Esforço P | Menu do celular continua aberto atrás do formulário**
- Onde: `nuy-contato.js:352-357` (captura o clique e chama `stopPropagation`) × `index.html:686` (o menu só fecha no `click` do próprio link).
- Problema: o CTA da folha do menu (`index.html:452`) tem `data-form`; o clique é interceptado em captura e não chega ao ouvinte que fecha o menu. Ao fechar o formulário, o foco volta ao link dentro do menu ainda aberto. Conclusão por leitura de código: **confirmar em aparelho**.
- Recomendação: fechar o menu antes de abrir o formulário (por exemplo, ouvir `data-form` também em `menu()`), e devolver o foco ao botão "Menu".

**UX-05 | Média | Esforço P | "Ciclismo" aparece na página, mas não existe no formulário**
- Onde: `index.html:506` (`data-k="pedal"`); `nuy-contato.js:128` (chips sem Ciclismo), `:249` (mapa `MOD` sem `pedal`).
- Problema: quem clica em "Ciclismo" cai no formulário sem nenhuma atividade marcada e sem a opção. Precisa escolher "Outras". A v1 trata (`Ciclismo` nos chips e no mapa).
- Recomendação: incluir "Ciclismo" nos chips e no `MOD`. A lista de atividades vem do documento do cliente: confirmar a inclusão (**decisão do cliente**).

**UX-06 | Média | Esforço P | Cidade e estado viram dois controles e dependem de uma API externa**
- Onde: `nuy-contato.js:101-106`, `:206-224`, `:281`.
- Problema: o formulário de usuário (5 campos obrigatórios) gasta dois controles em um dado que, no lançamento, é quase sempre o mesmo (Itabaiana/SE). A cidade abre desativada com "Carregando…" e só depois lista as cidades do estado; se a API do IBGE falhar, o campo muda de tipo sozinho. Mensagem "Aguarde carregar as cidades" é possível (`:296`).
- Recomendação: pré-selecionar Itabaiana (depois do carregamento ou com lista curta embutida) para o estado padrão e manter o seletor só como alternativa. Se o cliente só quer a cidade do lançamento, tratar como informação fixa (como a v1). **Decisão do cliente**.

**UX-07 | Média | Esforço P | Formulário de parceiro com sete campos obrigatórios**
- Onde: `nuy-contato.js:142-151`.
- Problema: para dono de academia, arena ou profissional, o atrito é alto: responsável, negócio, tipo, cidade/estado, WhatsApp, e-mail e atividades. WhatsApp e e-mail pedem o mesmo (um contato).
- Recomendação: reduzir para o necessário ao primeiro contato (responsável, negócio, tipo, WhatsApp) e deixar o resto para a conversa; oferecer a alternativa "Prefiro falar pelo WhatsApp" (ver UX-09). Os campos vieram do documento do cliente: **decisão do cliente**.

**UX-08 | Média | Esforço P-M | Modal no celular: cabeçalho ocupa a primeira tela e a alternativa de contato some**
- Onde: `nuy-contato.js:94` (`.nf-alt{display:none}` abaixo de 860 px), `:95` (tela cheia), `:167-175` (título, subtítulo e abas antes dos campos).
- Problema: em celular pequeno, título, subtítulo de três linhas e abas empurram o primeiro campo para fora da primeira tela. A alternativa "Prefere falar direto?" some; o telefone só aparece dentro da mensagem de falha, como texto e não como link (`:329`).
- Recomendação: no celular, ocultar ou reduzir o subtítulo, tornar as abas um controle compacto e levar "Prefere falar direto?" (com links `tel:` e WhatsApp) para o fim do formulário. A mensagem de falha deve ter o telefone clicável.

**UX-09 | Média | Esforço P | "Telefone e WhatsApp" sem link de WhatsApp**
- Onde: `:606` (rótulo promete WhatsApp, link é `tel:`), `:560` (parceiros).
- Problema: o público local espera abrir a conversa no WhatsApp. O rótulo e o link divergem.
- Recomendação: acrescentar link `wa.me` com mensagem pré-escrita (usuário e parceiro, uma para cada contexto). Confirmar que o número atende por WhatsApp: **decisão do cliente**.

**UX-10 | Média | Esforço P-M | Animação infinita da logo, sem pausa (WCAG 2.2.2) e com custo não medido**
- Onde: `:803-813` (feixe, nós, linhas, riscos e halo em loop `repeat:-1`), `:476,487` (filtros SVG de desfoque).
- Problema: o movimento começa sozinho, dura mais de 5 s e está ao lado de outro conteúdo; o critério 2.2.2 pede mecanismo para pausar, parar ou ocultar. Hoje só há pausa fora da tela (`:820-822`) e com "menos movimento". Em Android intermediário, o desfoque de filtro SVG animado e dezenas de elementos podem pesar (**não medido**).
- Recomendação: transformar em ciclo finito (por exemplo, parar depois de alguns ciclos ou após 5 s) ou oferecer botão "Pausar animações". Medir FPS no celular antes de manter o loop.

**UX-11 | Média | Esforço M | Nenhuma imagem real do app e nenhuma prova social**
- Onde: página inteira (fotos de IA, sem tela do app, sem parceiro, sem número).
- Problema: o visitante não vê a interface do que vai usar. Depoimentos de exemplo foram removidos corretamente.
- Recomendação: **decisão do cliente**: se existir protótipo, 1 a 3 telas na seção "O app" ou "Funções"; parceiros já confirmados e autorizados com nome ou logo; contador de inscritos só se for dado real. Nunca inventar número.

**UX-12 | Média | Esforço P | Rodapé sem dados da empresa e com o aviso de IA pequeno demais**
- Onde: `:618` (texto de 12,5 px; "Fotos ilustrativas geradas por IA" dentro da linha de direitos).
- Problema: a razão social e o CNPJ constam nos termos, mas não no rodapé, onde o visitante procura confirmar quem está por trás. O aviso de IA existe (melhor que a v1), mas se mistura com o copyright.
- Recomendação: linha própria com razão social e CNPJ e o aviso de IA em destaque legível. **Decisão do cliente** sobre exibir esses dados na home (já são públicos nos documentos legais).

**UX-13 | Média | Esforço P | Planos e funções não batem entre si**
- Onde: `:632-639` (FUN), `:661-671` (PF).
- Problema: "Especialistas" não indica plano e não tem linha na tabela; "Avatar 3D e evolução" está na tabela, mas não em Funções; "Comunidade" mostra "Grátis · no plano Gratuito" (redundante). O visitante não consegue responder "o que cada plano inclui" de forma única.
- Recomendação: conferir com o cliente a lista final e usar a mesma nomenclatura nos dois lugares. **Decisão do cliente** (planos em validação).

### Severidade baixa

**UX-14 | Baixa | Esforço P | Manifesto marcado como título (`h2`) com ~45 palavras**
- Onde: `:517` (`<h2 class="manif">`), `:189`.
- Problema: a lista de títulos do leitor de tela passa a ter um parágrafo inteiro como título.
- Recomendação: manter o título curto (por exemplo "O app da sua galera") como `h2` e o manifesto como `p`. O efeito palavra por palavra não muda.

**UX-15 | Baixa | Esforço P | Tipografia informativa muito pequena**
- Onde: `:48` (rótulos 11,5 px), `:57` (botão 12,5 px), `:66` (link 12 px), `:70` (faixa 11 px), `:84` (menu 11,5 px), `:298` (selo "Recomendado" 10,5 px), `:353` (links do rodapé 11 px).
- Problema: caixa alta com espaçamento largo em 10,5 a 12,5 px dificulta a leitura, e a faixa de pré-lançamento (que dá confiança) tem 11 px.
- Recomendação: mínimo de 12 px em rótulos decorativos e 13 px no que informa (faixa, selo, links do rodapé); botão a partir de 13 px.

**UX-16 | Baixa | Esforço P | Menu desktop pode não caber entre 961 e ~1060 px**
- Onde: `:83-88` (seis links + botão "Participar do lançamento" em caixa alta espaçada), `:371` (menu vira botão só abaixo de 961 px).
- Problema: pela soma aproximada das larguras (**estimativa**, ~1000 px necessários para 913 px disponíveis em 961 px), o cabeçalho pode apertar ou quebrar em iPad horizontal e notebooks pequenos.
- Recomendação: testar nessas larguras e, se confirmar, mover o ponto de quebra do menu para ~1100 px.

**UX-17 | Baixa | Esforço P | Formulário: um erro por vez, troca de aba apaga os dados e sucesso sem próximo passo**
- Onde: `nuy-contato.js:289-304` (`break` no primeiro erro), `:180-184,258` (a troca recria o formulário), `:324`.
- Problema: quem erra em dois campos descobre um de cada vez; trocar de aba apaga nome e WhatsApp; o sucesso não diz prazo nem convida a trazer amigos (o valor do app depende da rede).
- Recomendação: mostrar todos os erros de uma vez (resumo no topo + mensagem em cada campo), preservar nome e WhatsApp ao trocar de aba, e acrescentar "Chame quem treina com você" (compartilhar por WhatsApp, depois do domínio definitivo). Prazo e canal de retorno: **decisão do cliente**.

**UX-18 | Baixa | Esforço P | Contraste do texto de exemplo dos campos**
- Onde: `nuy-contato.js:48` (`#6F7774` sobre `#0B0D0E`).
- Problema: cerca de 4,1:1 (estimativa), abaixo de 4,5:1.
- Recomendação: usar cor com contraste ≥ 4,5:1.

**UX-19 | Baixa | Esforço M | Alinhamento no celular diferente da preferência do dono**
- Onde: `:371-417` (celular mantém título, textos, cartões, logo e links à esquerda; só o rodapé é centralizado).
- Problema: a preferência para landing pages é centralizar títulos, textos e botões no celular. O layout editorial da v2 é à esquerda por design (BRIEFING).
- Recomendação: **decisão do cliente/dono**: registrar a exceção em `docs/design/` ou centralizar títulos curtos, textos de apoio e botões no celular, mantendo FAQ, tabela, lista de modalidades e formulário à esquerda.

**UX-20 | Baixa | Esforço P | FAQ sem resposta sobre dados e sem previsão de lançamento**
- Onde: `:646-654`.
- Problema: o formulário pede WhatsApp e não há "O que fazem com meu número?". "Quando será lançada?" não dá referência de data.
- Recomendação: acrescentar a pergunta de dados (texto com copywriter e lgpd-specialist) e, se houver, a previsão (**decisão do cliente**).

**UX-21 | Baixa | Esforço P | Abertura no celular não diz "app"**
- Onde: `:409` (rótulo "O app esportivo da sua cidade" oculto até 620 px; o outro rótulo some em 960 px), `:460`.
- Problema: a frase que nomeia o produto como app só existe nos rótulos ocultos; o parágrafo (`:466`) descreve funções sem dizer "app".
- Recomendação: começar o parágrafo com "O app esportivo de Itabaiana: ..." ou manter um rótulo visível no celular.

## Top 5 de maior impacto em conversão

1. **UX-01**: trazer o CTA principal para dentro da primeira tela no celular (foto depois do botão).
2. **UX-06**: tirar o atrito de cidade e estado do formulário de usuário (pré-selecionar Itabaiana ou tratar como fixo).
3. **UX-08**: modal do celular que mostra os campos logo na primeira tela e mantém uma alternativa de contato.
4. **UX-09**: WhatsApp de verdade (`wa.me`), em especial para o parceiro.
5. **UX-07**: encurtar o formulário de parceiro para o que o primeiro contato exige.

Ficam fora do top 5, mas dependem do cliente e pesam na confiança: UX-11 (imagem real do app, prova social) e UX-12 (dados da empresa). Hipóteses de conversão (UX-03, UX-17) só com teste A/B, hipótese e métrica definidas, e com tráfego suficiente.
