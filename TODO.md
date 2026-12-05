# TODO

## Em andamento
- (nada)

## Pendente
- [ ] Cliente escolheu a v1 como principal (e-mail de 04/12/2026); a v2 serve de fonte de elementos. Decidir com o cliente se a v2 continua publicada.
- [ ] Revisão (opcionais): cursor pula para o fim ao editar no meio do telefone; "+55" digitado à mão é cortado pela máscara; reverificar em aparelho real/Safari o foco ao fechar o modal.
- [ ] Revisão (cosmético): link de WhatsApp no bloco "Telefone e WhatsApp" usa a classe `canal-email`.
- [ ] UX-01: no celular o CTA principal tende a ficar abaixo da dobra (confirmar em aparelho); mover a foto para depois do botão.
- [ ] UX-08: modal no celular começa com o primeiro campo fora da tela.
- [ ] Retirar o aviso "Versão preliminar, em revisão" das páginas legais após a revisão do advogado. Validar com advogado: exceção de guarda por obrigação legal e eliminação de dados de menor (Política §11, comentário no HTML).
- [ ] Política §2 reflete o formulário atual (cidade/UF do IBGE); se `js/nuy-contato.js` mudar (campos, IBGE, FormSubmit), reajustar a política no mesmo trabalho.
- [ ] Antes de divulgar: envio de teste combinado com o cliente. O primeiro envio manda o e-mail de ativação do FormSubmit para `comercial@nuyhealth.com.br`; clicar no link para liberar o recebimento.
- [ ] Demais achados: `docs/ux/2026-11-30-auditoria-ux.md` e `docs/qa/2026-11-30-exploratorio.md`.
- [ ] Encarregado de dados (validar com advogado/lgpd-specialist): seção removida da política em 2026-11-30 e contato dos direitos do titular trocado por comercial@nuyhealth.com.br. Decidir se a ORBE (ME) está dispensada pela Resolução CD/ANPD nº 2/2022 — a dispensa não vale para tratamento de alto risco (dados de saúde do app). Se não estiver, indicar o encarregado e recolocar a seção com nome e e-mail.
- [ ] FormSubmit (provisório): adotado nos formulários e citado na política (seções 2 e 7). O site do fornecedor (operado sob a marca Devro LABS) não informa país, servidores nem retenção dos envios. Reavaliar por alternativa com garantias claras (ex.: endpoint próprio na Vercel enviando por e-mail transacional) quando houver backend ou antes do lançamento.
- [ ] Lista de fornecedores na política (seção 7): hoje só FormSubmit. Completar com a validação jurídica: hospedagem (Vercel, EUA), e-mail do domínio (Hostinger) e os fornecedores do app (pagamento, IA, videochamada, mensagens, análise) quando forem contratados. Incluir também que o FormSubmit recebe o IP e dados técnicos de quem envia (observação do dev-reviewer, 2026-12-01).
- [ ] **Definir o domínio final** e então: adicionar `<link rel="canonical">`, `og:url` e `og:image` (URL absoluta de `img/og-nuy-health.jpg`, 1200x630) no `index.html`; criar `sitemap.xml` (só `/`; termos e privacidade estão noindex) e acrescentar `Sitemap: https://DOMINIO/sitemap.xml` ao `robots.txt`; acrescentar `url` e `logo` ao JSON-LD.
- [ ] Depois do domínio: redirecionar o domínio antigo `nuy4.vercel.app` para o final, para não haver conteúdo duplicado. Cadastrar no Search Console e enviar o sitemap.
- [ ] Endereço não será publicado (decisão de 2026-11-30): criar o Perfil da Empresa no Google como empresa que atende na região (telefone igual ao site; o cadastro do CNPJ está com (79) 9114-6836, sem o 9).
- [ ] Pós-revisão jurídica: trocar `noindex,nofollow` por `index,follow` em `termos-de-uso.html` e `politica-de-privacidade.html`.
- [ ] Rodar Lighthouse móvel (mediana de 3) e PageSpeed Insights na URL publicada; esta varredura não mediu (Lighthouse não instalado).
- [ ] Opcional: GSAP + ScrollTrigger + Lenis somam ~133 KB sem compressão; avaliar só se o INP/TBT de campo indicar problema.
- [ ] Vercel (conta maiasb) suspensa por falta de forma de pagamento: regularizar, criar o projeto ligado a `maiasb/nuyhealthv2` e renomear `nuy4.vercel.app` → `nuyhealthv2` (pedido do Igor, 2026-11-30).

## Feito

- 2026-12-05: redes sociais ligadas no rodapé (e-mail do Mário, 03/12/2026) e `sameAs` no JSON-LD.

- 2026-12-05: decisões do cliente (04/12/2026): cidade continua escolhível pelo IBGE, já em Itabaiana/SE (QA-02/UX-06); parceiro mantém os 7 obrigatórios (UX-07). Política §2 e datas legais atualizadas para 05/12/2026.

- 2026-12-01: aviso das páginas legais trocado de "Modelo para revisão jurídica" para "Versão preliminar, em revisão. Pode ser atualizada antes do lançamento." Retirar após a revisão do advogado ou na publicação definitiva.

- 2026-12-01: pós-revisão (dev-reviewer): máscara do WhatsApp só descarta o 55 com "+" ou entrada de uma vez (colar/autopreencher), preservando DDD 55; foco volta ao botão Menu quando o modal abriu por link do menu do celular. Veredito do revisor: pode ir para commit.

- 2026-12-01: correções de QA/UX do formulário (`js/nuy-contato.js`, `index.html`): +55 colado é descartado e o WhatsApp exige 10–11 dígitos (QA-03); Ciclismo no mapa `MOD` e nos chips (QA-01/UX-05); menu do celular fecha ao abrir o modal (UX-04); link `wa.me` ao lado do `tel:` na faixa, em Parceiros, no fim da página e no modal (UX-09/UX-14).

- 2026-12-01: Termos §2 e Política §11: idade mínima 18 anos, sem exceção para adolescentes; §11 diz que menores não são público-alvo e que dados de menor identificados serão eliminados. Política §2 e §6: coleta conforme o formulário (campos, tipo de contato, data, página de origem, novidades pelo WhatsApp) e consulta ao IBGE feita pelo navegador (só a UF na URL; IP chega ao IBGE). QA-02 quanto ao texto da política resolvido; a decisão de manter o IBGE ou fixar Itabaiana/SE continua com o cliente. Data atualizada para 01/12/2026. Texto continua rascunho pendente de revisão jurídica.

- 2026-12-01: auditoria UI/UX (dev-uiux, estática) e QA exploratório (dev-qa, Chrome) da v2 — `docs/ux/2026-11-30-auditoria-ux.md`, `docs/qa/2026-11-30-exploratorio.md`. Parecer QA: GO (corrigir QA-03 antes de divulgar).

- 2026-11-30: ícones de Instagram, Facebook, TikTok e YouTube no rodapé, sem link até o cliente enviar os endereços.

- 2026-11-30: imagens `natacao.webp`/`futebol.webp` avaliadas; reencode a q78 ganhava ~10% com perda e a página usa as versões `-800`. Mantidas.

- 2026-11-30: política de privacidade sem a seção do encarregado (contato: comercial@nuyhealth.com.br), FormSubmit na lista de fornecedores, idade mínima 18 e Google Fonts retirado (fontes autohospedadas).

- 2026-11-30: páginas legais com fontes autohospedadas (`fonts/archivo-latin-800-900.woff2`, cobre wdth 125); `favicon.ico` só com 16/32/48 px (105 KB → 7 KB).

- 2026-11-30: data de publicação dos termos e da política preenchida (30/11/2026). Regra: atualizar para o dia do push quando o dia mudar.

- 2026-11-30: `noindex` na home até o domínio final (mesma regra da v1). Ao publicar no domínio definitivo, trocar por `index,follow,max-image-preview:large` no mesmo deploy.

- 2026-11-30: razão social (ORBE SOLUÇÕES TECNOLÓGICAS LTDA) e CNPJ 70.178.097/0001-02 preenchidos em termos de uso e política de privacidade. Endereço da sede não publicado (decisão de 2026-11-30); trecho "com sede em" removido da política. Idade mínima nos termos: 18 anos.
- 2026-11-30 Varredura de desempenho e SEO técnico do `index.html`: fontes Archivo e Manrope (subset latin) autohospedadas em `fonts/` com preload (remove 2 origens e o CSS bloqueante do Google Fonts); preload da imagem do hero (`corrida`) com `imagesrcset`; meta robots, Open Graph, `twitter:card`; JSON-LD `Organization`; `robots.txt`; `vercel.json` com cache de fontes, imagens, JS e CSS; `img/og-nuy-health.jpg` (1200x630).
