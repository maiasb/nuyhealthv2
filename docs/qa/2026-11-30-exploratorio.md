# QA exploratório: NUY Health v2 (HTML/CSS/JS estático, GSAP + Lenis)

Data: 2026-11-30 (continuou em 2026-12-01). Analista: dev-qa. Nenhum código foi alterado. Nenhum formulário foi enviado.

## 1. Escopo e regras do ensaio

- URL: https://odevmaia.com.br/nuyhealthv2/ (GitHub Pages, pré-lançamento, sem dado real). Commit testado: o publicado (igual ao último commit, conforme informado).
- Referência: `BRIEFING.md` (sem spec com CA/RN). Pendências do `TODO.md` não foram reportadas como bug.
- Navegador: Chrome 158 (Linux). Desktop: viewport real ~1568x715.
- Celular: `resize_window` não altera o viewport neste ambiente; usei página local com `iframe` de 390 px. Sem emulação de toque, teclado virtual ou aparelho real.
- Formulários: abri, fechei, digitei só texto e números fictícios, troquei de aba. Não cliquei em "enviar" (risco de e-mail real). Envio, sucesso e erro foram avaliados lendo `js/nuy-contato.js`.

## 2. Matriz de cobertura

| Área | Cenário | Resultado | Evidência |
|---|---|---|---|
| Carregamento | Console sem erros | Passou | Recarga com rastreio: nenhuma mensagem |
| Carregamento | Requisições sob `/nuyhealthv2/` | Passou | 18 requisições (fontes, imagem, SVG, GSAP, ScrollTrigger, Lenis, contato): todas 200. `curl` em todos os `src`/`href` do HTML: 200 (os 404 listados vêm de modelos de texto do JS, não de arquivos) |
| Navegação | Menu desktop e links diretos `#planos`, `#duvidas`, `#modalidades` | Passou | Capturas: chegam nas seções, cabeçalho visível |
| Navegação | Menu no celular (abrir, fechar, ir a Planos) | Passou | Capturas do iframe 390 px |
| Navegação | Termos e política | Passou (parcial) | `curl` 200; fontes e CSS relativos corretos; leitura visual não feita |
| Formulário | Abrir (botão), Esc, foco devolvido ao botão | Passou | Capturas: foco visível no botão ao fechar |
| Formulário | Máscara de telefone | Passou, com ressalva QA-03 | Digitar "ab7999114683699" gera "(79) 99114-6836" |
| Formulário | Cidades do IBGE (UF padrão SE) | Passou | Requisição ao IBGE 200; lista aparece. Veja QA-02 |
| Formulário | Modal no celular (390 px): abre, rola, botão fechar | Passou | Capturas do iframe |
| Formulário | Validação de obrigatórios e erros junto do campo | Não testado na tela (envio bloqueado); revisado no código | Coerente: erro ao lado do campo, foco no campo, grupo de atividades |
| Formulário | Pré-seleção da atividade pela modalidade | Falhou para Ciclismo | QA-01 |
| Interações | Tabela de planos (desktop) e seletor de plano (celular) | Passou | Capturas |
| Interações | FAQ abre e fecha | Passou | Captura: primeira resposta abre, "+" vira "−" |
| Interações | Lista de modalidades com foto no cursor | Não testado (hover real) | Só a lista estática foi vista |
| Bordas | Recarregar com âncora | Passou | Links diretos com recarga |
| Bordas | prefers-reduced-motion | Não testado ao vivo; lido no código | `gsap.matchMedia` desfaz as animações |
| Conteúdo | Telefone, e-mail, CNPJ | Passou | Iguais ao v1 e aos termos |
| Conteúdo | Idade mínima | Falhou | QA-04 |

## 3. Bugs

### QA-01 "Ciclismo" não existe no formulário e a modalidade Ciclismo não marca nada
- Severidade: Média.
- Ambiente: desktop e celular.
- Passos: 1) Na seção Modalidades, clicar em "Ciclismo". 2) Olhar as atividades do formulário.
- Esperado: o formulário abre com Ciclismo marcado (como Corrida, Vôlei, Futebol, Natação e Musculação). A página e o FAQ listam ciclismo entre os esportes.
- Obtido: as opções são Musculação, Corrida, Futebol, Vôlei, Natação, Lutas, Pilates e Outras; não há Ciclismo. No código, o item usa `data-k="pedal"` e o mapa `MOD` não tem `pedal`. Quem pedala só pode marcar "Outras". O v1 tem a opção Ciclismo.
- Evidência: captura do modal aberto (lista sem Ciclismo) e `index.html` linha do item "Ciclismo" + constante `MOD` em `nuy-contato.js`. Não cliquei no cartão de Ciclismo.
- Frequência: sempre.
- Dono provável: dev-react/front estático (com decisão de produto do arquiteto-specs: manter ou não Ciclismo). Regressão: teste que clica em cada modalidade e confere a atividade marcada.

### QA-02 O formulário chama o IBGE ao abrir e a Política não informa isso
- Severidade: Média (privacidade, para o lgpd-specialist).
- Ambiente: desktop.
- Passos: abrir "Quero participar do lançamento" e ver as requisições de rede.
- Esperado: toda terceirização que recebe dado do visitante aparece na Política (Seção de fornecedores).
- Obtido: ao abrir o modal há `GET https://servicodados.ibge.gov.br/api/v1/localidades/estados/SE/municipios?orderBy=nome` (200). O IP do visitante chega ao IBGE. A Política não cita o IBGE. Se o IBGE falhar, o campo vira texto livre (bom; não simulei a falha).
- Evidência: requisição de rede capturada. Busca por "ibge" nos termos e na política: sem resultado.
- Dono provável: lgpd-specialist (texto) e dev-integrations (alternativa: lista de cidades local).

### QA-03 Número colado com +55 vira outro número sem aviso
- Severidade: Média.
- Ambiente: desktop.
- Passos: 1) Abrir o formulário. 2) No WhatsApp, digitar ou colar "+5579991146836" (número fictício, formato comum ao copiar do WhatsApp).
- Esperado: "(79) 99114-6836" ou erro.
- Obtido: o campo mostra "(55) 79991-1468". A máscara tira o "+", corta em 11 dígitos e trata "55" como DDD. O valor passa na validação (10 ou mais dígitos) e o cliente receberia um contato errado.
- Evidência: captura do campo após digitar. Também vale para preenchimento automático que traga o código do país.
- Frequência: sempre com número em formato internacional.
- Dono provável: front estático. Regressão: teste de unidade da função `mascara` com "+55", "55" e "0".

### QA-04 Termos e Política: idade mínima contraditória e aviso de "modelo para revisão" visível
- Severidade: Média (jurídico; lgpd-specialist).
- Mesmo achado do v1 (os textos são os mesmos). Termos seção 2 e Política (crianças e adolescentes) dizem "maiores de 18 anos" e depois "adolescentes precisam da autorização de um dos pais". O aviso "Modelo para revisão jurídica... trechos entre colchetes" aparece ao público sem colchetes restantes. A Política descreve a coleta como "cidade e esporte principal", mas o formulário coleta também atividades, rotina, nome do negócio e a opção de WhatsApp (já anotado como pendente). Telefone, e-mail e CNPJ batem com a página.

## 3.1 Melhorias (não são defeitos)

- M-01 A máscara reposiciona o cursor no fim ao editar no meio do número.
- M-02 Validação do telefone só confere quantidade de dígitos (aceita DDD "00" ou "11 1111-1111").
- M-03 No celular a faixa verde mostra só "Pré-lançamento em Itabaiana/SE" (o telefone some); o contato continua no menu e no rodapé.
- M-04 Plano: v1 e v2 divergem (Silver com "Personal IA básico" no v1 e simples no v2; Premium igual ao Gold no v1 e com 2 linhas próprias no v2; rótulo "Limite diário" × "limitado"). Definir uma versão única do quadro.
- M-05 Faltam `maxlength` na maioria dos campos.
- M-06 Telefone com placeholder diferente do v1 ("(79) 99999-9999" × "(79) 9 0000-0000"); padronizar.
- M-07 `og:image` e `canonical` pendentes (conhecido); o arquivo `img/og-nuy-health.jpg` já existe e não é usado.
- M-08 Sem página 404 própria.
- M-09 O formulário usa fuso `America/Maceio` e o v1 `America/Sao_Paulo` (mesmo horário hoje; padronizar).

## 4. Sessão exploratória

Charter: usar a página como visitante com pressa, desktop e 390 px, 30 min.
- Tentei: links diretos com recarga, menu no celular, abrir e fechar o modal, trocar o número com letras e com +55, FAQ, seletor de plano, rolagem do modal no celular.
- Não quebrou: carregamento, console, âncoras, menu móvel, foco devolvido, máscara com letras, FAQ, plano no celular.
- Observação positiva: o modal fecha só se o clique começa e termina no fundo; o resto da página fica inerte enquanto o modal está aberto.

## 5. Não testado e por quê

- Envio real e FormSubmit (e-mail real ao cliente). Código revisado: `disabled` durante o envio, mensagem de erro com o telefone, sucesso com foco no título. FormSubmit ainda não ativado (pendência conhecida).
- Falha do IBGE (campo vira texto), troca de UF no meio do carregamento.
- Foto que segue o cursor, animação da logo no cabeçalho, rolagem fixada de Funções.
- Safari/iOS, Firefox, aparelho real, toque, teclado virtual, leitor de tela, zoom 200%.
- prefers-reduced-motion ao vivo.

## 6. Lacunas de automação (para o dev-tests)

- Função `mascara` (casos com +55, letras, colagem).
- Clicar em cada modalidade e conferir a atividade marcada.
- Foco preso e devolvido ao fechar; resto da página inerte.
- Validação de obrigatórios sem chamar o endpoint.
- Comando recomendado quando o usuário permitir: não verifiquei quais scripts de teste existem; o projeto é estático e não tem `package.json` na raiz.

## 7. Parecer de liberação

GO para continuar no ar como pré-lançamento.
- Bloqueantes: nenhum. Alto: nenhum confirmado.
- Médios para a próxima rodada: QA-01 (Ciclismo), QA-02 (IBGE na Política), QA-03 (+55), QA-04 (texto legal). Resolver QA-03 antes de divulgar bastante, pois grava número errado sem aviso.
- Ressalva: o envio do formulário nunca foi exercitado (nem aqui nem no v1) e o FormSubmit está sem ativação; faça um envio de teste combinado com o cliente antes de divulgar.
- Decisão final é do usuário.
