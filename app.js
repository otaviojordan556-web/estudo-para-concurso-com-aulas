(() => {
"use strict";
const DATA = [
 {id:"bnb",title:"Banco do Nordeste — Analista Bancário",desc:"Trilha preparatória de nível médio. Confirme o conteúdo no edital vigente.",groups:[
  ["Conhecimentos Bancários",["Sistema Financeiro Nacional","Conselho Monetário Nacional (CMN)","Banco Central do Brasil (BCB)","Conselho de Recursos do SFN (CRSFN)","Instituições financeiras: conceitos e funções","Produtos e serviços bancários","Crédito: modalidades, garantias e risco","Política monetária, inflação e juros","Mercado financeiro e de capitais","Prevenção à lavagem de dinheiro e financiamento do terrorismo","Sigilo bancário e proteção de dados"]],
  ["Banco do Nordeste e desenvolvimento regional",["Missão, atuação e área de abrangência do BNB","Fundo Constitucional de Financiamento do Nordeste (FNE)","Programas de microcrédito e agricultura familiar","Desenvolvimento regional e políticas públicas","Sustentabilidade e responsabilidade socioambiental"]],
  ["Língua Portuguesa",["Interpretação e compreensão de textos","Ortografia oficial e acentuação","Classes de palavras","Sintaxe da oração e do período","Concordância verbal e nominal","Regência verbal e nominal","Crase","Pontuação","Coesão, coerência e reescrita"]],
  ["Raciocínio Lógico e Matemática",["Proposições e conectivos lógicos","Tabelas-verdade e equivalências","Argumentação e diagramas lógicos","Conjuntos e operações","Razão, proporção e regra de três","Porcentagem e juros","Sequências e padrões","Análise de gráficos e tabelas"]],
  ["Informática",["Sistemas operacionais","Internet, navegadores e pesquisa","Correio eletrônico e ferramentas de colaboração","Segurança da informação","Backup, armazenamento em nuvem e proteção de dados"]],
  ["Atendimento e conhecimentos gerais",["Qualidade no atendimento","Comunicação e relacionamento com clientes","Ética no serviço e nas relações profissionais","Atualidades econômicas e sociais do Nordeste"]]
 ]},
 {id:"paripueira",title:"Prefeitura de Paripueira — Área administrativa e educação",desc:"Base geral para cargos de nível médio; adaptar ao cargo e ao edital publicado.",groups:[
  ["Língua Portuguesa",["Interpretação de textos","Ortografia e acentuação","Classes de palavras","Concordância e regência","Crase e pontuação","Sintaxe e período composto"]],
  ["Raciocínio Lógico e Matemática",["Operações fundamentais","Frações, razão e proporção","Regra de três e porcentagem","Sequências numéricas","Proposições e conectivos","Tabelas e gráficos"]],
  ["Conhecimentos gerais e locais",["História e formação de Paripueira","Geografia, população e características do município","Cultura, patrimônio e turismo local","Atualidades de Alagoas e do Brasil"]],
  ["Noções de Administração Pública",["Princípios da Administração Pública","Organização administrativa","Atos administrativos: noções gerais","Ética, atendimento ao público e cidadania","Noções de arquivo e protocolo"]],
  ["Legislação e educação — trilha geral",["Constituição Federal: educação e direitos sociais","Lei de Diretrizes e Bases da Educação (LDB)","Estatuto da Criança e do Adolescente (ECA)","Inclusão e atendimento à diversidade","Organização escolar e rotina institucional","Direitos e deveres no serviço público"]]
 ]}
];

const RESOURCES = {
 bnb: [
  {title:"Conhecimentos Bancários",links:[
   ["Curso BNB — Renan Duarte: Sistema Financeiro Nacional","https://www.youtube.com/watch?v=a-PM-2_jQOI"],
   ["Aulas gratuitas — Concurso BNB (Qconcursos)","https://www.qconcursos.com/playlist/concurso-bnb-2ms"],
   ["Revisão de véspera — Analista Bancário (Estratégia)","https://www.youtube.com/watch?v=M4HRIoVQIC0"]]},
  {title:"Matemática Financeira",links:[
   ["Playlist — Matemática Financeira para concursos bancários","https://www.youtube.com/playlist?list=PLe82WKsecrpyC-uUAoodQcwfGnazDIdtO"],
   ["Buscar aulas de juros simples, compostos e amortização","https://www.youtube.com/results?search_query=matem%C3%A1tica+financeira+concursos+juros+simples+compostos+SAC+Price"]]},
  {title:"Português e Raciocínio Lógico",links:[
   ["Buscar aulas de Português para concursos bancários","https://www.youtube.com/results?search_query=portugu%C3%AAs+concurso+banc%C3%A1rio+interpreta%C3%A7%C3%A3o+gram%C3%A1tica"],
   ["Buscar aulas de Raciocínio Lógico e Matemática","https://www.youtube.com/results?search_query=racioc%C3%ADnio+l%C3%B3gico+matem%C3%A1tico+concurso+banc%C3%A1rio"]]},
  {title:"Informática e Atendimento",links:[
   ["Buscar aulas de Informática para concursos","https://www.youtube.com/results?search_query=inform%C3%A1tica+para+concursos+n%C3%ADvel+m%C3%A9dio"],
   ["Buscar aulas de Atendimento e Vendas para bancos","https://www.youtube.com/results?search_query=atendimento+e+vendas+concurso+banc%C3%A1rio"]]}
 ],
 paripueira: [
  {title:"Legislação Educacional e LDB",links:[
   ["LDB para concursos — aula atualizada em 2026","https://www.youtube.com/watch?v=kIxlZUcy9xk"],
   ["Como estudar LDB — Professora Carla Oliveira (2026)","https://www.youtube.com/watch?v=m08cVTCnX64"],
   ["Texto oficial da LDB — Planalto","https://www.planalto.gov.br/ccivil_03/leis/l9394.htm"]]},
  {title:"ECA, Inclusão e Fundamentos da Educação",links:[
   ["Buscar aulas do ECA para concursos","https://www.youtube.com/results?search_query=ECA+estatuto+da+crian%C3%A7a+e+adolescente+concurso+aula+atualizada"],
   ["Buscar aulas de Educação Inclusiva para concursos","https://www.youtube.com/results?search_query=educa%C3%A7%C3%A3o+inclusiva+concursos+p%C3%BAblicos+aula"],
   ["Buscar Fundamentos da Educação e Organização Escolar","https://www.youtube.com/results?search_query=fundamentos+da+educa%C3%A7%C3%A3o+organiza%C3%A7%C3%A3o+escolar+concursos"]]},
  {title:"Português e Raciocínio Lógico",links:[
   ["Buscar Português para concursos municipais","https://www.youtube.com/results?search_query=portugu%C3%AAs+concurso+municipal+n%C3%ADvel+m%C3%A9dio+aula"],
   ["Buscar Raciocínio Lógico para concursos municipais","https://www.youtube.com/results?search_query=racioc%C3%ADnio+l%C3%B3gico+concurso+municipal+aula"]]},
  {title:"Conhecimentos locais — Paripueira",links:[
   ["História oficial de Paripueira — Prefeitura","https://www.paripueira.al.gov.br/prefeitura/historia"],
   ["Dados oficiais do município — IBGE","https://www.ibge.gov.br/cidades-e-estados/al/paripueira.html"],
   ["Paripueira — Assembleia Legislativa de Alagoas","https://www.al.al.leg.br/municipios/paripueira"]]}
 ]
};
function renderResources(){
 const root=$("resourceList"); if(!root)return;
 const keys=currentTab==="all"?["bnb","paripueira"]:[currentTab];
 root.innerHTML=keys.map(key=>`<div class="resource-group"><h3 style="margin:8px 0;color:var(--green)">${key==="bnb"?"Banco do Nordeste":"Paripueira"}</h3><div class="resource-grid">${RESOURCES[key].map(card=>`<article class="resource-card"><h3>${esc(card.title)}</h3>${card.links.map(link=>`<a href="${esc(link[1])}" target="_blank" rel="noopener noreferrer">↗ ${esc(link[0])}</a>`).join("")}</article>`).join("")}</div></div>`).join("");
}

const KEY="aprovacao2027_pc_v1";
let checked={}, notes="", currentTab="all", deferredPrompt=null;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function load(){try{const x=JSON.parse(localStorage.getItem(KEY)||"{}");checked=x.checked||{};notes=x.notes||"";}catch{}}
function save(){localStorage.setItem(KEY,JSON.stringify({checked,notes}));updateProgress();}
function render(){
 const root=$("tree"), q=$("search").value.trim().toLocaleLowerCase("pt-BR"); root.innerHTML="";
 DATA.filter(d=>currentTab==="all"||d.id===currentTab).forEach(d=>{
  const branch=document.createElement("section");branch.className="branch";branch.dataset.branch=d.id;
  branch.innerHTML=`<div class="branch-head"><h2>${esc(d.title)}</h2><p>${esc(d.desc)}</p><div class="branch-actions"><button data-expand="${d.id}">Expandir ramo</button><button data-collapse="${d.id}">Recolher ramo</button></div></div>`;
  d.groups.forEach((g,i)=>{
   const group=document.createElement("div");group.className="node group";
   const gid=`${d.id}-g${i}`;
   group.innerHTML=`<div class="node-row"><button class="toggle" data-toggle="${gid}" aria-label="Expandir ou recolher">−</button><span class="node-title" data-toggle="${gid}">${esc(g[0])}</span></div><div class="children" id="${gid}"></div>`;
   const children=group.querySelector(".children");
   g[1].forEach((topic,j)=>{
    const id=`${d.id}-${i}-${j}`, row=document.createElement("div");row.className="node leaf";
    row.innerHTML=`<div class="node-row"><input type="checkbox" data-check="${id}" ${checked[id]?"checked":""}><span class="node-title leaf">${esc(topic)}</span></div>`;
    children.appendChild(row);
   });
   branch.appendChild(group);
  });
  root.appendChild(branch);
 });
 document.querySelectorAll("[data-toggle]").forEach(el=>el.addEventListener("click",()=>toggle(el.dataset.toggle)));
 document.querySelectorAll("[data-check]").forEach(el=>el.addEventListener("change",()=>{checked[el.dataset.check]=el.checked;save();}));
 document.querySelectorAll("[data-expand]").forEach(el=>el.addEventListener("click",()=>setBranch(el.dataset.expand,false)));
 document.querySelectorAll("[data-collapse]").forEach(el=>el.addEventListener("click",()=>setBranch(el.dataset.collapse,true)));
 filterSearch(q);updateProgress();renderResources();
}
function toggle(id){const box=$(id);if(!box)return;box.classList.toggle("collapsed");const btn=document.querySelector(`[data-toggle="${id}"].toggle`);if(btn)btn.textContent=box.classList.contains("collapsed")?"+":"−";}
function setBranch(id,collapse){const b=document.querySelector(`[data-branch="${id}"]`);if(!b)return;b.querySelectorAll(".children").forEach(c=>{c.classList.toggle("collapsed",collapse);const btn=b.querySelector(`[data-toggle="${c.id}"].toggle`);if(btn)btn.textContent=collapse?"+":"−";});}
function filterSearch(q){document.querySelectorAll(".branch").forEach(b=>{let visible=false;b.querySelectorAll(".group").forEach(g=>{const match=!q||g.textContent.toLocaleLowerCase("pt-BR").includes(q);g.classList.toggle("hidden-search",!match);if(match){visible=true;if(q)g.querySelector(".children").classList.remove("collapsed");}});b.classList.toggle("hidden-search",!visible);});}
function updateProgress(){const total=DATA.reduce((n,d)=>n+d.groups.reduce((m,g)=>m+g[1].length,0),0);const done=Object.values(checked).filter(Boolean).length;$("count").textContent=`${done} de ${total} tópicos (${Math.round(done/total*100)}%)`;$("progress").style.width=`${done/total*100}%`;}
function toast(s){const t=$("toast");t.textContent=s;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2300);}
$("search").addEventListener("input",e=>filterSearch(e.target.value.trim().toLocaleLowerCase("pt-BR")));
$("expandAll").addEventListener("click",()=>{document.querySelectorAll(".branch").forEach(b=>setBranch(b.dataset.branch,false));});
$("collapseAll").addEventListener("click",()=>{document.querySelectorAll(".branch").forEach(b=>setBranch(b.dataset.branch,true));});
$("print").addEventListener("click",()=>window.print());
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{currentTab=t.dataset.tab;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===t));render();}));
$("notes").addEventListener("input",e=>{notes=e.target.value;save();$("noteStatus").textContent="Salvo automaticamente neste computador.";});
$("export").addEventListener("click",()=>{const blob=new Blob([JSON.stringify({checked,notes,exportedAt:new Date().toISOString()},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="backup-aprovacao-2027.json";a.click();URL.revokeObjectURL(a.href);toast("Backup exportado!");});
$("import").addEventListener("click",()=>$("importFile").click());
$("importFile").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);checked=d.checked||{};notes=d.notes||"";$("notes").value=notes;save();render();toast("Backup importado!");}catch{toast("Arquivo de backup inválido.");}};r.readAsText(f);e.target.value="";});
$("reset").addEventListener("click",()=>{if(confirm("Tem certeza de que deseja apagar todas as marcações e anotações? Exporte um backup antes, se necessário.")){checked={};notes="";$("notes").value="";save();render();toast("Progresso reiniciado.");}});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installApp").hidden=false;});
$("installApp").addEventListener("click",async()=>{if(!deferredPrompt){toast("Use o menu do Chrome e escolha Instalar página como app.");return;}deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installApp").hidden=true;});
load();$("notes").value=notes;render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
})();