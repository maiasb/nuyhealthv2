/* =========================================================
   NUY · cadastros de usuários ("Quero praticar") e de parceiros
   Qualquer elemento com data-form="lancamento" (ou "usuario") ou data-form="parceiro" abre a janela.
   Os envios vão para o e-mail comercial pelo FormSubmit (formsubmit.co).
   ATENÇÃO: o primeiro envio dispara um e-mail de ativação para DESTINO;
   alguém precisa clicar no link desse e-mail uma vez para liberar o recebimento.
   Cidades: lista oficial do IBGE (servicodados.ibge.gov.br); se falhar, vira campo de texto.
   Nesta etapa NÃO pedir CPF, documentos, endereço completo ou informações de saúde.
   ========================================================= */
(function () {
'use strict';
const DESTINO = 'comercial@nuyhealth.com.br';
const ENDPOINT = 'https://formsubmit.co/ajax/' + DESTINO;
const TEL = '(79) 99114-6836', TEL_LINK = 'tel:+5579991146836', WA_LINK = 'https://wa.me/5579991146836';
const PRIVACIDADE = window.NUY_PRIVACIDADE || 'politica-de-privacidade.html';
const IBGE = uf => `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`;
const UF_PADRAO = 'SE';
const UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];

const css = `
.nf-fundo{position:fixed;inset:0;z-index:200;background:rgba(5,6,7,.8);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;padding:16px;overflow-y:auto;overscroll-behavior:contain;opacity:0;visibility:hidden;transition:opacity .22s var(--e-out,ease),visibility .22s}
.nf-fundo.on{opacity:1;visibility:visible}
.nf{margin:auto;width:min(990px,100%);background:#12161A;color:#F4F7F5;border:1px solid rgba(255,255,255,.12);position:relative;font-family:var(--b,inherit);display:grid;grid-template-columns:290px 1fr;transform:translateY(10px) scale(.985);transition:transform .32s var(--e-out,ease)}
.nf-fundo.on .nf{transform:none}
.nf-lado{padding:34px 30px 28px;border-right:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;gap:18px}
.nf-corpo{padding:30px 32px 26px;min-width:0}
.nf h2{font-family:var(--t,inherit);font-stretch:112%;font-size:clamp(26px,2.6vw,32px);line-height:1.02;letter-spacing:-.01em;margin:0;font-weight:800;text-wrap:balance}
.nf .nf-sub{color:#A3ABA8;font-size:15px;margin:0;line-height:1.5}
.nf-abas{display:grid;gap:6px;margin-top:4px}
.nf-abas button{min-height:46px;padding:0 14px;border:1px solid rgba(255,255,255,.14);background:none;color:#C9D0CD;font-family:var(--t,inherit);font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;text-align:left;cursor:pointer;transition:background-color .2s,color .2s,border-color .2s}
.nf-abas button[aria-pressed="true"]{background:#8BE04E;border-color:#8BE04E;color:#0B0D0E}
@media (hover:hover){.nf-abas button[aria-pressed="false"]:hover{border-color:rgba(255,255,255,.4);color:#F4F7F5}}
.nf-alt{margin:auto 0 0;font-size:13px;color:#A3ABA8;line-height:1.6}
.nf-alt a{color:#F4F7F5;font-weight:700;display:block;width:max-content;max-width:100%;overflow-wrap:anywhere}
.nf-obr{margin:0 0 14px;font-size:13px;color:#A3ABA8}
.nf-obr b,.nf .ast{color:#8BE04E;font-weight:800}
.nf form{display:grid;gap:12px}
.nf-2{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px}
.nf label,.nf legend,.nf-rot{font-size:13.5px;font-weight:600;color:#DDE3E0}
.nf-campo{display:grid;gap:6px;align-content:start}
.nf-opc{font-weight:500;color:#8E9693}
.nf input:not([type=checkbox]):not([type=radio]),.nf select{width:100%;min-height:46px;padding:9px 13px;border-radius:0;border:1px solid rgba(255,255,255,.34);background:#0B0D0E;color:#F4F7F5;font:inherit;font-size:16px}
.nf select:has(option[value=""]:checked){color:#8E9693}
.nf-err{display:block;margin-top:2px;font-size:13.5px;font-weight:600;color:#FF8A7A;line-height:1.4}
.sr-only{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.nf select{appearance:none;-webkit-appearance:none;padding-right:34px;background:#0B0D0E url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23A3ABA8' stroke-width='1.8'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 13px center}
.nf select:disabled{color:#8E9693}
.nf ::placeholder{color:#6F7774}
.nf-local{display:grid;grid-template-columns:84px 1fr;gap:8px}
.nf input:focus,.nf select:focus{outline:2px solid #8BE04E;outline-offset:1px;border-color:transparent}
.nf [aria-invalid="true"]{border-color:#FF8A7A!important}
.nf fieldset{border:0;margin:0;padding:0;min-width:0}
.nf legend{padding:0;margin-bottom:8px}
.nf-chips{display:flex;flex-wrap:wrap;gap:8px}
.nf-chip{position:relative;display:inline-flex}
.nf-chip input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
.nf-chip span{display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:0 14px;border:1px solid rgba(255,255,255,.34);color:#C9D0CD;font-size:14px;font-weight:600;transition:background-color .18s,border-color .18s,color .18s,transform .14s var(--e-out,ease)}
.nf-chip input:checked+span{background:rgba(139,224,78,.14);border-color:#8BE04E;color:#F4F7F5}
.nf-chip input[type=checkbox]:checked+span::before{content:"";width:9px;height:5px;border:solid #8BE04E;border-width:0 0 2px 2px;transform:translateY(-2px) rotate(-45deg)}
.nf-chip input:focus-visible+span{outline:2px solid #8BE04E;outline-offset:2px}
.nf-chip input:active+span{transform:scale(.97)}
@media (hover:hover){.nf-chip input:not(:checked):hover+span{border-color:rgba(255,255,255,.4);color:#F4F7F5}}
.nf .nf-chip input[aria-invalid="true"]+span{border-color:#FF8A7A}
@media (pointer:coarse){.nf-chip span{min-height:44px!important}}
.nf-ok{display:flex;gap:10px;align-items:flex-start;font-weight:500!important;font-size:13.5px;color:#C9D0CD!important;line-height:1.45;cursor:pointer}
.nf-ok input{appearance:none;-webkit-appearance:none;width:20px;height:20px;flex:none;margin:0;border:1px solid rgba(255,255,255,.34);background:#0B0D0E;display:grid;place-items:center;cursor:pointer}
.nf-ok input:checked{background:#8BE04E;border-color:#8BE04E}
.nf-ok input:checked::after{content:"";width:9px;height:5px;border:solid #0B0D0E;border-width:0 0 2px 2px;transform:translateY(-1px) rotate(-45deg)}
.nf-pe{display:grid;grid-template-columns:1fr auto;align-items:center;gap:10px 18px;margin-top:2px}
.nf-priv{margin:0;font-size:13px;color:#8E9693;line-height:1.5}
.nf-priv a{color:#C9D0CD;text-decoration:underline;text-underline-offset:2px;padding-block:6px}
.nf-voltar{margin-top:8px;min-height:50px;padding:0 24px;border:1px solid rgba(255,255,255,.34);background:none;color:#F4F7F5;font-family:var(--t,inherit);font-size:12.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
@media (hover:hover){.nf-voltar:hover{border-color:#8BE04E}}
.nf-enviar{min-height:50px;padding:0 24px;border:0;border-radius:0;background:#8BE04E;color:#0B0D0E;font-family:var(--t,inherit);font-size:12.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:transform .16s var(--e-out,ease),opacity .2s}
.nf-enviar:active{transform:scale(.97)}
.nf-enviar:disabled{opacity:.6;cursor:wait}
.nf-msg{min-height:0;font-size:14px;font-weight:600;margin:0}
.nf-msg:empty{display:none}
.nf-msg.erro{color:#FF8A7A}
.nf-fechar{position:absolute;right:10px;top:10px;z-index:1;width:44px;height:44px;border:0;border-radius:0;background:rgba(255,255,255,.06);color:#F4F7F5;display:grid;place-items:center;cursor:pointer}
.nf-fechar svg{width:14px;height:14px}
@media (hover:hover){.nf-fechar:hover{background:rgba(255,255,255,.12)}}
.nf-hp{position:absolute;left:-9999px;width:1px;height:1px}
.nf-feito{display:grid;align-content:center;justify-items:start;gap:12px;min-height:100%;padding:20px 0}
.nf-feito svg{width:52px;height:52px;color:#8BE04E}
.nf-feito h3{font-family:var(--t,inherit);font-stretch:112%;font-size:26px;line-height:1.1;margin:0;font-weight:800}
.nf-feito p{margin:0;color:#A3ABA8;font-size:16px;line-height:1.55;max-width:42ch}
.nf :focus-visible{outline:2px solid #8BE04E;outline-offset:2px}
.nf-entra{animation:nfEntra .3s var(--e-out,ease)}
@keyframes nfEntra{from{opacity:0;transform:translateY(6px)}}
/* computador baixo: tudo encolhe um pouco para continuar sem rolagem */
@media (min-width:861px) and (max-height:700px){.nf-fundo{padding:10px}.nf-lado{padding:26px 26px 22px;gap:14px}.nf-corpo{padding:24px 28px 20px}.nf form{gap:10px}.nf-2{gap:10px 14px}.nf input:not([type=checkbox]):not([type=radio]),.nf select{min-height:42px;padding-top:7px;padding-bottom:7px}.nf-chip span{min-height:36px}.nf-obr{margin-bottom:10px}.nf-enviar{min-height:46px}}
/* tablet e celular: uma coluna; quem rola é o fundo, nunca a caixa */
@media (max-width:860px){.nf{grid-template-columns:1fr;width:min(600px,100%)}.nf-lado{border-right:0;border-bottom:1px solid rgba(255,255,255,.08);padding:28px 24px 20px;gap:14px}.nf-abas{grid-template-columns:1fr 1fr}.nf-abas button{text-align:center;padding:0 8px;letter-spacing:.1em}.nf-alt{display:none}.nf-corpo{padding:22px 24px 24px}.nf h2{padding-right:44px}}
@media (max-width:520px){.nf-fundo{padding:0;backdrop-filter:none;-webkit-backdrop-filter:none;background:#12161A}.nf{border:0;min-height:100%}.nf-lado{padding:24px 18px 18px}.nf-corpo{padding:20px 18px 28px}.nf-2,.nf-pe{grid-template-columns:1fr}.nf-enviar,.nf-voltar{width:100%}.nf-abas button{font-size:12px;letter-spacing:.04em;padding:0 4px}}
@media (prefers-reduced-motion:reduce){.nf-fundo,.nf,.nf-enviar,.nf-chip span,.nf-abas button{transition:none}.nf{transform:none}.nf-entra{animation:none}.nf-enviar:active,.nf-chip input:active+span{transform:none}}`;

const ast = '<span class="ast" aria-hidden="true"> *</span>';
const opc = '<span class="nf-opc"> (opcional)</span>';
const campo = (rot, input, obrig = true) => `<label class="nf-campo"><span>${rot}${obrig ? ast : opc}</span>${input}</label>`;
const local = `<div class="nf-campo" role="group" aria-labelledby="nfLocRot">
    <span id="nfLocRot" class="nf-rot">Cidade e estado${ast}</span>
    <div class="nf-local">
      <select name="Estado" aria-label="Estado" required>${UFS.map(u => `<option${u === UF_PADRAO ? ' selected' : ''}>${u}</option>`).join('')}</select>
      <span class="nf-cid"><select name="Cidade" aria-label="Cidade" required disabled><option value="">Carregando…</option></select></span>
    </div></div>`;
const zap = campo('WhatsApp com DDD', '<input name="WhatsApp" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(79) 99999-9999" required data-tel>');
const chips = (nome, tipo, lista) => lista.map(x => `<label class="nf-chip"><input type="${tipo}" name="${nome}" value="${x}"><span>${x}</span></label>`).join('');

const FORMS = {
  usuario: {
    aba: 'Quero praticar',
    titulo: 'Seu próximo movimento começa aqui',
    sub: 'Já pratica alguma atividade ou quer começar? Conte o que você procura e acompanhe as novidades da NUY na sua região.',
    botao: 'Quero conhecer a NUY',
    contato: 'Usuário',
    assunto: 'NUY · novo cadastro de usuário',
    feitoT: 'Pronto! Seu interesse foi registrado.',
    feitoP: 'Você receberá informações sobre as novidades da NUY na sua região.',
    html: `
      <div class="nf-2">
        ${campo('Nome completo', '<input name="Nome completo" autocomplete="name" required>')}
        ${zap}
        ${campo('E-mail', '<input name="E-mail" type="email" autocomplete="email" placeholder="nome@email.com">', false)}
        ${local}
      </div>
      <fieldset data-min="1"><legend>Quais atividades despertam seu interesse?${ast}<span class="sr-only"> (obrigatório)</span> <span class="nf-opc">Pode marcar mais de uma.</span></legend>
        <div class="nf-chips">${chips('Atividades de interesse', 'checkbox', ['Musculação', 'Corrida', 'Futebol', 'Vôlei', 'Natação', 'Ciclismo', 'Lutas', 'Pilates', 'Outras'])}</div></fieldset>
      <fieldset><legend>Como está sua rotina de atividades?${opc}</legend>
        <div class="nf-chips">${chips('Rotina de atividades', 'radio', ['Quero começar', 'Quero voltar a praticar', 'Já pratico regularmente'])}</div></fieldset>`
  },
  parceiro: {
    aba: 'Quero ser parceiro',
    titulo: 'Faça parte da rede NUY',
    sub: 'Você representa uma academia, arena ou espaço esportivo? Atua como profissional do esporte? Cadastre seu interesse em fazer parte da NUY.',
    botao: 'Quero ser parceiro NUY',
    contato: 'Parceiro',
    assunto: 'NUY · novo cadastro de parceiro',
    feitoT: 'Recebemos seu cadastro!',
    feitoP: 'A equipe NUY entrará em contato para conhecer seu trabalho e conversar sobre a parceria.',
    html: `
      <div class="nf-2">
        ${campo('Nome do responsável', '<input name="Nome do responsável" autocomplete="name" placeholder="Nome completo" required>')}
        ${campo('Nome do negócio ou nome profissional', '<input name="Nome do negócio ou profissional" autocomplete="organization" required>')}
        ${campo('Tipo de parceiro', `<select name="Tipo de parceiro" required><option value="">Escolha</option>${['Academia', 'Arena ou quadra', 'Estúdio', 'Profissional autônomo', 'Outro'].map(x => `<option>${x}</option>`).join('')}</select>`)}
        ${local}
        ${zap}
        ${campo('E-mail', '<input name="E-mail" type="email" autocomplete="email" placeholder="nome@email.com" required>')}
        ${campo('Atividades ou serviços oferecidos', '<input name="Atividades ou serviços" maxlength="140" placeholder="Ex.: musculação, natação, vôlei" required>')}
        ${campo('Instagram ou site', '<input name="Instagram ou site" autocomplete="url" placeholder="@seuperfil ou seusite.com.br">', false)}
      </div>`
  }
};
FORMS.lancamento = FORMS.usuario;

let fundo, caixa, atual = 'usuario', voltar = null;
const cidades = {};

function montar() {
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  fundo = document.createElement('div');
  fundo.className = 'nf-fundo';
  fundo.setAttribute('data-lenis-prevent', '');
  fundo.innerHTML = `<div class="nf" role="dialog" aria-modal="true" aria-labelledby="nfTit" aria-describedby="nfSub">
    <button type="button" class="nf-fechar" aria-label="Fechar"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M1.5 1.5l11 11M12.5 1.5l-11 11"/></svg></button>
    <p class="sr-only" aria-live="polite" id="nfAviso"></p>
    <div class="nf-lado">
      <h2 id="nfTit"></h2>
      <p class="nf-sub" id="nfSub"></p>
      <div class="nf-abas" role="group" aria-label="Tipo de cadastro">
        <button type="button" data-aba="usuario">${FORMS.usuario.aba}</button>
        <button type="button" data-aba="parceiro">${FORMS.parceiro.aba}</button>
      </div>
      <p class="nf-alt">Prefere falar direto?<a href="${TEL_LINK}">${TEL}</a><a href="${WA_LINK}" target="_blank" rel="noopener">WhatsApp<span class="sr-only"> (abre em nova aba)</span></a><a href="mailto:${DESTINO}">${DESTINO}</a></p>
    </div>
    <div class="nf-corpo"></div>
  </div>`;
  document.body.appendChild(fundo);
  caixa = fundo.querySelector('.nf');
  caixa.querySelectorAll('[data-aba]').forEach(b => b.onclick = () => {
    if (b.dataset.aba === atual) return;
    render(b.dataset.aba, true);
    caixa.querySelector('#nfAviso').textContent = 'Formulário: ' + FORMS[atual].titulo;
  });
  // só fecha se o clique começou E terminou no fundo (selecionar texto e soltar fora não fecha)
  let desceu = null;
  fundo.addEventListener('mousedown', e => { desceu = e.target; });
  fundo.addEventListener('click', e => {
    if (e.target.closest('.nf-fechar') || e.target.closest('.nf-voltar')) return fechar();
    if (e.target === fundo && desceu === fundo) fechar();
  });
  document.addEventListener('keydown', e => {
    if (!fundo.classList.contains('on')) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'Tab') {
      const f = [...caixa.querySelectorAll('a,button,input,select')].filter(x => !x.disabled && x.offsetParent && !x.classList.contains('nf-hp') && x.tabIndex >= 0);
      const a = f[0], z = f[f.length - 1];
      if (!caixa.contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? z : a).focus(); }
      else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
}

/* ---------- cidades do IBGE ---------- */
async function carregaCidades(uf, form, manter) {
  const lugar = form.querySelector('.nf-cid');
  const sel = () => lugar.querySelector('select');
  if (!sel()) lugar.innerHTML = '<select name="Cidade" aria-label="Cidade" required disabled></select>';
  sel().disabled = true; sel().innerHTML = '<option value="">Carregando…</option>';
  try {
    if (!cidades[uf]) {
      const r = await fetch(IBGE(uf));
      if (!r.ok) throw new Error('ibge');
      cidades[uf] = (await r.json()).map(m => m.nome);
    }
    if (form.querySelector('[name="Estado"]').value !== uf) return; // trocou de estado no meio
    const pref = manter || '';
    sel().innerHTML = '<option value="">Escolha a cidade</option>' + cidades[uf].map(n => `<option${n === pref ? ' selected' : ''}>${n}</option>`).join('');
    sel().disabled = false;
  } catch (err) {
    lugar.innerHTML = `<input name="Cidade" aria-label="Cidade" autocomplete="address-level2" placeholder="Sua cidade" required>`;
  }
}

/* ---------- telefone: (79) 99999-9999 ---------- */
// só DDD + número: o +55 colado (12 ou 13 dígitos) é descartado
// o 55 só é tratado como país se vier com "+" ou de uma vez (colar, autopreencher); digitado pode ser o DDD 55 (RS)
function digitosTel(v, colado) {
  let d = v.replace(/\D/g, '');
  if ((colado || /^\s*\+/.test(v)) && (d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2);
  return d.slice(0, 11);
}
function mascara(i, colado) {
  const d = digitosTel(i.value, colado);
  i.value = d.length < 3 ? d.replace(/^(\d{1,2})/, '($1') :
    d.length < 7 ? d.replace(/^(\d{2})(\d+)/, '($1) $2') :
    d.length < 11 ? d.replace(/^(\d{2})(\d{4})(\d+)/, '($1) $2-$3') : d.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

/* ---------- erro junto do campo ---------- */
function limpaErros(f) {
  f.querySelectorAll('[aria-invalid]').forEach(i => { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); });
  f.querySelectorAll('.nf-err').forEach(x => x.remove());
}
function marcaErro(alvo, texto) {
  const lista = alvo.tagName === 'FIELDSET' ? [...alvo.querySelectorAll('input')] : [alvo];
  const casa = alvo.tagName === 'FIELDSET' ? alvo : alvo.closest('.nf-campo') || alvo.parentNode;
  const p = document.createElement('span'); p.className = 'nf-err'; p.id = 'nfErr'; p.textContent = texto;
  casa.appendChild(p);
  lista.forEach(i => { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', 'nfErr'); });
  lista[0].focus();
}

// modalidade clicada na página (data-k) já vem marcada nas atividades
const MOD = { corrida: 'Corrida', volei: 'Vôlei', futebol: 'Futebol', natacao: 'Natação', pedal: 'Ciclismo', academia: 'Musculação' };

function render(tipo, trocando, k) {
  atual = tipo === 'parceiro' ? 'parceiro' : 'usuario';
  const F = FORMS[atual];
  caixa.querySelector('#nfTit').textContent = F.titulo;
  caixa.querySelector('#nfSub').textContent = F.sub;
  caixa.querySelectorAll('[data-aba]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.aba === atual)));
  const corpo = caixa.querySelector('.nf-corpo');
  corpo.innerHTML = `
    <form novalidate class="${trocando ? 'nf-entra' : ''}">
      <p class="nf-obr">Campos com <b>*</b> são obrigatórios.</p>
      ${F.html}
      <input class="nf-hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <label class="nf-ok"><input type="checkbox" name="novidades"> <span>Quero receber novidades e oportunidades da NUY pelo WhatsApp.</span></label>
      <p class="nf-msg" role="alert"></p>
      <div class="nf-pe">
        <p class="nf-priv">Seus dados são usados só para este contato, conforme a <a href="${PRIVACIDADE}" target="_blank" rel="noopener">Política de Privacidade</a>.</p>
        <button type="submit" class="nf-enviar">${F.botao}</button>
      </div>
    </form>`;
  const form = corpo.querySelector('form');
  form.addEventListener('submit', enviar);
  form.querySelectorAll('[data-tel]').forEach(i => i.addEventListener('input', e => mascara(i, e.inputType !== 'insertText')));
  form.querySelector('[name="Estado"]').addEventListener('change', e => carregaCidades(e.target.value, form));
  form.addEventListener('change', e => { if (e.target.getAttribute('aria-invalid')) limpaErros(form); });
  // rotina é opcional: segundo clique no mesmo rádio desmarca
  form.querySelectorAll('input[type=radio]').forEach(r => {
    r.addEventListener('pointerdown', () => { r.dataset.era = r.checked ? '1' : ''; });
    r.addEventListener('click', () => { if (r.dataset.era) { r.checked = false; r.dataset.era = ''; } });
  });
  if (k && MOD[k]) { const c = form.querySelector(`[name="Atividades de interesse"][value="${MOD[k]}"]`); if (c) c.checked = true; }
  carregaCidades(UF_PADRAO, form, 'Itabaiana'); // começa na cidade do lançamento (decisão do cliente, 04/12/2026)
}

async function enviar(e) {
  e.preventDefault();
  const f = e.currentTarget, msg = f.querySelector('.nf-msg'), bt = f.querySelector('.nf-enviar');
  msg.className = 'nf-msg'; msg.textContent = '';
  limpaErros(f);
  let ruim = null, texto = 'Preencha este campo para continuar.';
  for (const i of f.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not(.nf-hp),select,fieldset[data-min]')) {
    if (i.tagName === 'FIELDSET') {
      if (!i.querySelector('input:checked')) { ruim = i; texto = 'Escolha pelo menos uma atividade.'; break; }
      continue;
    }
    // campo desativado escapa da validação do navegador (cidades ainda carregando)
    if (i.name === 'Cidade' && (i.disabled || !i.value.trim())) { ruim = i; texto = i.disabled ? 'Aguarde carregar as cidades e escolha a sua.' : 'Escolha a cidade.'; break; }
    if (i.dataset.tel !== undefined && i.value && digitosTel(i.value).length < 10) { ruim = i; texto = 'Informe o WhatsApp com DDD, por exemplo (79) 99999-9999.'; break; }
    if (!i.checkValidity()) {
      ruim = i;
      texto = i.type === 'email' && i.value ? 'Confira o e-mail, por exemplo nome@email.com.' : i.tagName === 'SELECT' ? 'Escolha uma opção para continuar.' : texto;
      break;
    }
  }
  if (ruim) { marcaErro(ruim, texto); return; }
  if (f.querySelector('.nf-hp').value) return;
  const F = FORMS[atual], fd = new FormData(f), dados = {};
  dados['Tipo de contato'] = F.contato;
  dados['Data do cadastro'] = new Date().toLocaleString('pt-BR', { timeZone: 'America/Maceio', dateStyle: 'short', timeStyle: 'short' });
  for (const [k, v] of fd) {
    if (k === '_honey' || k === 'novidades' || k === 'Estado' || k === 'Cidade') continue;
    dados[k] = dados[k] ? dados[k] + ', ' + v : v;
  }
  dados['Cidade e estado'] = `${fd.get('Cidade')}/${fd.get('Estado')}`;
  dados['Novidades pelo WhatsApp'] = fd.get('novidades') ? 'Sim' : 'Não';
  dados._subject = F.assunto;
  dados._template = 'table';
  dados._captcha = 'false';
  dados['Página'] = location.href.split('#')[0];
  bt.disabled = true; bt.textContent = 'Enviando…';
  try {
    const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(dados) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.success === 'false' || j.success === false) throw new Error(j.message || 'falha');
    caixa.querySelector('.nf-corpo').innerHTML = `<div class="nf-feito nf-entra" role="status"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg><h3 tabindex="-1">${F.feitoT}</h3><p>${F.feitoP}</p><button type="button" class="nf-voltar">Voltar ao site</button></div>`;
    caixa.querySelector('.nf-feito h3').focus();
  } catch (err) {
    bt.disabled = false; bt.textContent = F.botao;
    msg.className = 'nf-msg erro';
    msg.textContent = `Não foi possível enviar agora. Tente de novo ou fale pelo WhatsApp ${TEL}.`;
  }
}

function abrir(tipo, origem) {
  if (!fundo) montar();
  document.dispatchEvent(new CustomEvent('nuy:modal', { detail: true }));   // a página fecha o menu do celular, se aberto
  voltar = origem && origem.closest && origem.closest('#folha') ? document.getElementById('menuBtn') : (origem || document.activeElement);   // link do menu some ao fechar
  render(tipo, false, origem && origem.dataset && origem.dataset.k);
  fundo.scrollTop = 0;
  fundo.classList.add('on');
  document.documentElement.style.overflow = 'hidden';
  // o resto da página fica inerte (foco e leitor de tela não escapam da janela)
  [...document.body.children].forEach(el => { if (el !== fundo && !el.inert && el.tagName !== 'SCRIPT') { el.inert = true; el.dataset.nfInert = '1'; } });
  // no toque, focar o primeiro campo abriria o teclado por cima do título: foca a caixa
  setTimeout(() => { const i = matchMedia('(pointer:fine)').matches ? caixa.querySelector('.nf-corpo input:not(.nf-hp)') : caixa.querySelector('.nf-fechar'); i && i.focus({ preventScroll: true }); }, 60);
}
function fechar() {
  fundo.classList.remove('on');
  document.documentElement.style.overflow = '';
  document.querySelectorAll('[data-nf-inert]').forEach(el => { el.inert = false; delete el.dataset.nfInert; });
  voltar && voltar.focus && voltar.focus();
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-form]');
  if (!a) return;
  e.preventDefault(); e.stopPropagation();
  abrir(a.dataset.form, a);
}, true);
window.nuyForm = abrir;
})();
