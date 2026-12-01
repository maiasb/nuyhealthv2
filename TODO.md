# TODO

## Em andamento
- (nada)

## Pendente
- [ ] Encarregado de dados (validar com advogado/lgpd-specialist): seção removida da política em 2026-11-30 e contato dos direitos do titular trocado por comercial@nuyhealth.com.br. Decidir se a ORBE (ME) está dispensada pela Resolução CD/ANPD nº 2/2022 — a dispensa não vale para tratamento de alto risco (dados de saúde do app). Se não estiver, indicar o encarregado e recolocar a seção com nome e e-mail.
- [ ] FormSubmit (provisório): adotado nos formulários e citado na política (seções 2 e 7). O site do fornecedor (operado sob a marca Devro LABS) não informa país, servidores nem retenção dos envios. Reavaliar por alternativa com garantias claras (ex.: endpoint próprio na Vercel enviando por e-mail transacional) quando houver backend ou antes do lançamento.
- [ ] Lista de fornecedores na política (seção 7): hoje só FormSubmit. Completar com a validação jurídica: hospedagem (Vercel, EUA), e-mail do domínio (Hostinger) e os fornecedores do app (pagamento, IA, videochamada, mensagens, análise) quando forem contratados.
- [ ] **Definir o domínio final** e então: adicionar `<link rel="canonical">`, `og:url` e `og:image` (URL absoluta de `img/og-nuy-health.jpg`, 1200x630) no `index.html`; criar `sitemap.xml` (só `/`; termos e privacidade estão noindex) e acrescentar `Sitemap: https://DOMINIO/sitemap.xml` ao `robots.txt`; acrescentar `url` e `logo` ao JSON-LD.
- [ ] Depois do domínio: redirecionar o domínio antigo `nuy4.vercel.app` para o final, para não haver conteúdo duplicado. Cadastrar no Search Console e enviar o sitemap.
- [ ] Cliente informar: horário, redes sociais (`sameAs`). Só então enriquecer o JSON-LD (`LocalBusiness`) e criar o Perfil da Empresa no Google.
- [ ] Pós-revisão jurídica: trocar `noindex,nofollow` por `index,follow` em `termos-de-uso.html` e `politica-de-privacidade.html`.
- [ ] Imagens: `natacao.webp`/`futebol.webp` (1200 px) só aparecem via versões `-800`; reencode a q78 ganhou ~10%, não compensa a perda. Nada a fazer salvo troca de arte.
- [ ] Rodar Lighthouse móvel (mediana de 3) e PageSpeed Insights na URL publicada; esta varredura não mediu (Lighthouse não instalado).
- [ ] Opcional: GSAP + ScrollTrigger + Lenis somam ~133 KB sem compressão; avaliar só se o INP/TBT de campo indicar problema.
- [ ] Ativar o FormSubmit (clicar no e-mail de ativação no primeiro envio), conforme o BRIEFING.md.

## Feito

- 2026-11-30: política de privacidade sem a seção do encarregado (contato: comercial@nuyhealth.com.br), FormSubmit na lista de fornecedores, idade mínima 18 e Google Fonts retirado (fontes autohospedadas).

- 2026-11-30: páginas legais com fontes autohospedadas (`fonts/archivo-latin-800-900.woff2`, cobre wdth 125); `favicon.ico` só com 16/32/48 px (105 KB → 7 KB).

- 2026-11-30: data de publicação dos termos e da política preenchida (30/11/2026). Regra: atualizar para o dia do push quando o dia mudar.

- 2026-11-30: `noindex` na home até o domínio final (mesma regra da v1). Ao publicar no domínio definitivo, trocar por `index,follow,max-image-preview:large` no mesmo deploy.

- 2026-11-30: razão social (ORBE SOLUÇÕES TECNOLÓGICAS LTDA) e CNPJ 70.178.097/0001-02 preenchidos em termos de uso e política de privacidade. Endereço da sede não publicado (decisão de 2026-11-30); trecho "com sede em" removido da política. Idade mínima nos termos: 18 anos.
- 2026-11-30 Varredura de desempenho e SEO técnico do `index.html`: fontes Archivo e Manrope (subset latin) autohospedadas em `fonts/` com preload (remove 2 origens e o CSS bloqueante do Google Fonts); preload da imagem do hero (`corrida`) com `imagesrcset`; meta robots, Open Graph, `twitter:card`; JSON-LD `Organization`; `robots.txt`; `vercel.json` com cache de fontes, imagens, JS e CSS; `img/og-nuy-health.jpg` (1200x630).
