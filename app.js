const KEY='proplayer1',SK=['Domínio','Drible','Passe','Cruzamento','Finalização','Controle de bola'];
const def={p:{nome:'',idade:'13–14',pos:'Ponta esquerda',pe:'Esquerdo',nivel:'Intermediário',obj:'Melhorar o pé direito e os cortes para dentro',foto:''},
rot:[['07:00','Acordar'],['07:30','Café da manhã'],['08:00','Escola e estudos'],['12:00','Almoço'],['14:00','Descanso e tempo livre'],['15:30','Futebol'],['17:00','Lanche e recuperação'],['19:00','Jantar'],['20:00','Estudos e organização'],['20:45','Menos telas'],['21:30','Dormir']],
done:{},hist:[],skills:[],diary:[],events:[],goals:[],run:null,notify:false};
let S;try{S=Object.assign(def,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=def}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Não consegui salvar. Libere espaço no celular.')}};
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const iso=(d=new Date())=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),br=d=>d.split('-').reverse().join('/');
function toast(t){const e=$('#toast');e.textContent=t;e.className='show';setTimeout(()=>e.className='',2200)}
// [categoria,emoji,nome,minutos,nível,como fazer,objetivo]
const EX=[
['Aquecimento','🏃','Movimentação e mobilidade',15,'Fácil','Trote leve, giros de quadril e tornozelo e condução lenta.','Preparar o corpo'],
['Domínio','⚽','Domínio orientado',8,'Médio','Jogue a bola na parede e domine já saindo para um lado. Alterne os pés.','Controle com os dois pés'],
['Controle orientado','🧭','Domínio e giro',7,'Médio','Olhe por cima do ombro, receba e gire para o espaço livre.','Decidir antes da bola chegar'],
['Coordenação','🦶','Toques alternados',7,'Fácil','Toques com a parte interna, sola e peito do pé, sem parar.','Coordenação'],
['Agilidade','⚡','Zigue-zague',10,'Médio','Conduza entre 5 garrafas com toques curtos.','Mudar de direção'],
['Dribles','🌀','Fintas e dribles curtos',10,'Médio','Finta de corpo e pedalada diante de um cone; acelere depois.','Passar pelo marcador'],
['Movimentação de ponta','↪️','Corte para dentro',8,'Médio','Parta da esquerda, finja ir à linha e puxe para dentro com o pé direito.','Abrir o chute'],
['Movimentação de ponta','💨','Condução pela lateral',7,'Médio','Conduza com o pé esquerdo junto à linha e acelere após um cone.','Ganhar a linha de fundo'],
['Cruzamentos','🎯','Cruzamento no alvo',8,'Difícil','Da lateral, cruze em um alvo na área. Levante a cabeça antes.','Precisão e visão'],
['Finalizações','🥅','Chute com o pé esquerdo',8,'Médio','Pé de apoio ao lado da bola, mire os cantos.','Precisão'],
['Finalizações','🥾','Chute com o pé direito',7,'Difícil','Mesmo movimento, devagar no começo. Qualidade antes de força.','Evoluir o pé fraco'],
['Passes','🧱','Passe na parede',10,'Fácil','Use uma parede permitida e segura. Passe, domine e repita variando o alvo.','Passe e visão de jogo'],
['Treinamento na quadra','👀','Decisão com cores',10,'Médio','Marque 3 alvos. Antes de dominar, escolha um diferente do anterior e olhe para ele.','Tomada de decisão'],
['Recuperação','🧘','Desaceleração',10,'Fácil','Caminhada leve, mobilidade confortável e água.','Recuperar']];
const PLANS={'Completo (1h40)':[[0,15],[1,8],[2,7],[5,10],[4,10],[6,8],[7,4],[8,3],[9,8],[10,7],[11,10],[13,10]],
'Médio (50 min)':[[0,10],[1,8],[5,10],[6,8],[9,8],[13,6]],'Leve (25 min)':[[0,8],[3,7],[11,5],[13,5]]};
const FOOD={'Café da manhã':[['🍳','Pão com ovos e fruta','Energia e proteína para a escola.','Pão, ovos, banana ou mamão','Queijo ou frango no lugar do ovo'],['🥣','Iogurte com frutas e leite','Rápido e nutritivo.','Iogurte, frutas, aveia, leite','Vitamina de fruta; bebida vegetal enriquecida se não puder leite'],['🥪','Sanduíche reforçado','Bom para dias corridos.','Pão, queijo, tomate, folhas','Ovo ou pasta de grão-de-bico']],
'Almoço':[['🍛','Arroz, feijão e frango','O prato brasileiro completo.','Arroz, feijão, frango, salada','Lentilha no lugar do feijão'],['🥩','Carne com legumes','Ferro e proteína.','Carne, arroz, feijão, cenoura, abobrinha','Ovos ou frango'],['🐟','Peixe com salada','Variedade na semana.','Peixe, arroz, batata, salada','Sardinha ou frango']],
'Lanche':[['🍌','Banana com iogurte','Depois do treino, com água.','Banana, iogurte, aveia','Outra fruta, leite'],['🥪','Sanduíche e fruta','Para recuperar e crescer.','Pão, frango ou queijo, fruta','Tapioca com ovo']],
'Jantar':[['🥔','Batata, frango e legumes','Refeição completa para a noite.','Batata, frango, legumes','Mandioca; peixe'],['🍲','Arroz, ovos e salada','Simples e rápido.','Arroz, ovos, salada, feijão','Omelete de legumes']]};
const STARS=[
['Neymar',['Nasceu em Mogi das Cruzes (SP), em 1992.','Foi campeão da Libertadores com o Santos em 2011.','Ganhou o ouro olímpico no Rio, em 2016.','Sua ida para o PSG, em 2017, custou 222 milhões de euros, um recorde.']],
['Cristiano Ronaldo (CR7)',['Nasceu na Ilha da Madeira, em Portugal, em 1985.','Começou como profissional no Sporting.','Ganhou 5 Bolas de Ouro.','Foi campeão da Eurocopa com Portugal em 2016.']],
['Messi',['Nasceu em Rosário, na Argentina, em 1987, e é canhoto como você.','Seu primeiro acordo com o Barcelona foi escrito em um guardanapo.','Foi campeão do mundo em 2022.','Ganhou 8 Bolas de Ouro.']],
['Vini Jr.',['Joga como ponta esquerda, a sua posição.','Foi revelado pelo Flamengo.','Foi eleito o melhor do mundo pela FIFA em 2024.']],
['Pelé',['É o único jogador com 3 títulos de Copa do Mundo.','Ganhou a primeira com apenas 17 anos, em 1958.']],
['Marta',['Nasceu em Alagoas.','Foi eleita 6 vezes a melhor do mundo pela FIFA.']]];
document.head.insertAdjacentHTML('beforeend','<style>summary{cursor:pointer;padding:4px 0}details[open]>summary{margin-bottom:8px}nav button{font-size:10px}</style>');
let tab='inicio',sub='',cat='Todos',meal='Café da manhã';
const go=(t,s='')=>{tab=t;sub=s;render();scrollTo(0,0)};
const week=()=>[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=iso(d);return{k,l:'DSTQQSS'[d.getDay()],m:S.hist.filter(h=>h.d==k).reduce((a,h)=>a+h.min,0)}});
const chart=()=>{const w=week(),mx=Math.max(30,...w.map(x=>x.m));return `<div class="card"><div class="row" style="align-items:flex-end;height:140px">${w.map(x=>`<div class="grow" style="text-align:center"><small>${x.m||''}</small><div style="height:${x.m/mx*90+3}px;background:#39ff6a;border-radius:6px"></div>${x.l}</div>`).join('')}</div><small>Minutos treinados nos últimos 7 dias</small></div>`};
const medals=()=>{const h=S.hist,up=n=>{const v=S.skills.map(x=>x.v[n]);return v.length>1&&v.at(-1)>v[0]};return[['🥇','Primeiro treino',h.length],['📅','Semana organizada',week().filter(x=>Object.values(S.done[x.k]||{}).some(Boolean)).length>=5],['⚽','Evolução no domínio',up(0)],['🌀','Evolução nos dribles',up(1)],['🥅','Treino de finalização',h.some(x=>x.ex.some(e=>e.startsWith('Chute')))],['🌙','Sono acompanhado',Object.values(S.done).some(d=>d['21:30|Dormir'])],['📓','Diário atualizado',S.diary.length]]};
const tasks=()=>{const d=S.done[iso()]||{};return S.rot.map(([h,n])=>`<label class="card row"><input type="checkbox" data-task="${esc(h+'|'+n)}" ${d[h+'|'+n]?'checked':''}><b>${esc(h)}</b><span class="grow">${esc(n)}</span></label>`).join('')};
const list=(a,k)=>a.map((x,i)=>`<div class="card row"><span class="grow">${x}</span><button data-a="del" data-k="${k}" data-i="${i}" aria-label="Apagar">✕</button></div>`).join('')||'<small>Nada registrado ainda. Use o formulário acima.</small>';
const V={
inicio(){const p=S.p,now=new Date().toTimeString().slice(0,5),nx=S.rot.find(r=>r[0]>now)||S.rot[0],d=Object.values(S.done[iso()]||{}).filter(Boolean).length;
return `<div class="row"><div class="grow"><h1>Fala, ${esc(p.nome||'craque')}!</h1><small>Treine. Evolua. Jogue.</small></div><button data-go="perfil" class="photo" style="padding:0;overflow:hidden;flex:none" aria-label="Perfil">${p.foto?`<img class="photo" src="${p.foto}" alt="">`:'👤'}</button></div>
<div class="pitch" style="margin-top:16px"><h2 style="margin:0">Próximo na rotina</h2><div class="big">${esc(nx[0])}</div><p style="text-align:center">${esc(nx[1])}</p></div>
<div class="card">Missões de hoje: ${d} de ${S.rot.length}<div class="bar"><i style="width:${Math.min(100,d/S.rot.length*100)}%"></i></div></div>
<div class="grid"><button class="go" data-go="futebol">⚽ Treinar</button><button data-go="rotina">✅ Missões</button><button data-go="alimentacao">🍎 Refeições</button><button data-go="calendario">🗓️ Calendário</button></div>
<div class="card">🌙 Dormir às ${esc((S.rot.find(r=>r[1]=='Dormir')||['21:30'])[0])}</div>${chart()}<div class="card">🏅 ${medals().filter(m=>m[2]).length} conquistas desbloqueadas</div>`},
futebol(){if(S.run)return V.timer();const cats=['Todos',...new Set(EX.map(e=>e[0]))];
return `<h1>Central de treino</h1><small>Alterne dias completos, leves e de descanso. Sentiu dor, tontura ou cansaço forte? Pare e avise um adulto.</small><details class="card"><summary><b>➕ Já treinou sem o celular? (toque para abrir)</b></summary><form data-f="manual"><label>Dia<input type="date" name="d" value="${iso()}" max="${iso()}" required></label><label>Começou às<input type="time" name="ini" required></label><label>Terminou às<input type="time" name="fim" required></label><p>O que você treinou?</p>${EX.map(e=>`<label class="row"><input type="checkbox" name="ex" value="${e[2]}">${e[2]}</label>`).join('')}<input name="note" placeholder="Como foi? (opcional)"><button class="go">Registrar treino</button></form></details><h2>Sessões</h2>${Object.entries(PLANS).map(([n,l])=>`<div class="card row"><span class="grow"><b>${n}</b><br><small>${l.length} exercícios, com pausas para água</small></span><button class="go" data-a="plan" data-n="${n}">Iniciar</button></div>`).join('')}
<h2>Exercícios</h2><div class="chips">${cats.map(c=>`<button class="${c==cat?'go':''}" data-a="cat" data-n="${c}">${c}</button>`).join('')}</div>${EX.map((e,i)=>cat=='Todos'||cat==e[0]?`<div class="card"><div class="row"><span class="em">${e[1]}</span><span class="grow"><b>${e[2]}</b><br><small>${e[3]} min, nível ${e[4].toLowerCase()}</small></span><button class="go" data-a="one" data-n="${i}">Iniciar</button></div><p>${e[5]}</p><small>Objetivo: ${e[6]}</small></div>`:'').join('')}`},
timer(){const r=S.run,[i,m]=r.list[r.i],e=EX[i],nx=r.list[r.i+1];
return `<h1>${e[1]} ${e[2]}</h1><p>${e[5]}</p><div class="pitch"><div class="big" id="left"></div><div class="bar"><i id="pb"></i></div><p style="text-align:center">Tempo total <b id="total"></b></p></div>
<p class="card">Próximo: ${nx?EX[nx[0]][2]:'fim do treino'}<br><small>💧 Beba água entre os exercícios e descanse quando precisar.</small></p>
<div class="grid"><button class="go" data-a="pause">${r.on?'Pausar':'Continuar'}</button><button data-a="next">Concluir exercício</button><button data-a="reset">Reiniciar</button><button data-a="end">Finalizar treino</button></div>
<textarea id="note" placeholder="Anotações do treino">${esc(r.note||'')}</textarea>`},
alimentacao(){return `<h1>Alimentação</h1><small>Ideias para quem está crescendo. Coma conforme sua fome. Alergias ou dúvidas: fale com sua família e um profissional.</small><div class="chips">${Object.keys(FOOD).map(c=>`<button class="${c==meal?'go':''}" data-a="meal" data-n="${c}">${c}</button>`).join('')}</div>${FOOD[meal].map(f=>`<div class="card"><div class="pitch em" style="text-align:center">${f[0]}</div><h2 style="margin-top:10px">${f[1]}</h2><p>${f[2]}</p><small>Ingredientes: ${f[3]}<br>Trocas: ${f[4]}</small></div>`).join('')}`},
progresso(){const last=S.skills.at(-1);return `<h1>Seu progresso</h1>${chart()}<h2>Como você se avalia (1 a 10)</h2><form class="card" data-f="skill">${SK.map((s,i)=>`<label>${s}: <b>${last?last.v[i]:5}</b><input type="range" min="1" max="10" name="s${i}" value="${last?last.v[i]:5}" oninput="this.previousElementSibling.textContent=this.value"></label>`).join('')}<button class="go">Salvar avaliação</button></form>
<small>${last?'Última avaliação: '+br(last.d):'Nenhuma avaliação ainda.'}</small>
<h2>Medalhas</h2><div class="grid">${medals().map(m=>`<div class="card" style="text-align:center;opacity:${m[2]?1:.35}"><div class="em">${m[0]}</div>${m[1]}</div>`).join('')}</div>
<h2>Metas</h2><form class="row" data-f="goals"><input name="t" placeholder="Nova meta" required><button class="go">Adicionar</button></form>${list(S.goals.map(esc),'goals')}
<h2>Diário</h2><form data-f="diary"><textarea name="t" placeholder="Como foi hoje?" required></textarea><button class="go">Salvar no diário</button></form>${list(S.diary.map(x=>`<small>${br(x.d)}</small><br>${esc(x.t)}`),'diary')}
<h2>Treinos feitos</h2>${list(S.hist.map(h=>`<b>${br(h.d)}, ${h.min} min</b><br><small>${h.ex.join(', ')}<br>${esc(h.note||'')}</small>`),'hist')}`},
craques(){return `<h1>Curiosidades dos craques</h1><small>Toque em um nome para abrir.</small>${STARS.map(s=>`<details class="card"><summary><b>${s[0]}</b></summary>${s[1].map(t=>`<p>⚽ ${t}</p>`).join('')}</details>`).join('')}`},
rotina(){return `<h1>Rotina de hoje</h1><button data-go="calendario">🗓️ Calendário</button> <button data-a="notify">${S.notify?'🔔 Avisos ligados':'🔕 Ligar avisos'}</button><br><small>Os avisos só funcionam com o app aberto.</small>${tasks()}
<h2>Mudar horários</h2><form class="card" data-f="rot">${S.rot.map((r,i)=>`<div class="row"><input type="time" name="h${i}" value="${r[0]}" required><input name="n${i}" value="${esc(r[1])}" aria-label="Atividade"></div>`).join('')}<div class="row"><input type="time" name="h${S.rot.length}"><input name="n${S.rot.length}" placeholder="Nova atividade"></div><small>Apague o nome para remover.</small><br><button class="go">Salvar rotina</button></form>`},
calendario(){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),C={Treino:'#39ff6a','Recuperação':'#4cc9ff',Partida:'#ffd23f',Meta:'#ff7ad9'};
return `<h1>Calendário</h1><h2>${n.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</h2><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center">${'DSTQQSS'.split('').map(x=>`<small>${x}</small>`).join('')}${'<i></i>'.repeat(new Date(y,m,1).getDay())}${[...Array(new Date(y,m+1,0).getDate())].map((_,i)=>{const k=iso(new Date(y,m,i+1,12)),t=S.hist.some(h=>h.d==k)?'Treino':(S.events.find(e=>e.d==k)||{}).c;return `<div style="padding:8px 0;border-radius:9px;background:${C[t]||'#0b1f12'};color:${t?'#000':'#fff'}">${i+1}</div>`}).join('')}</div>
<p>🟢 Treino 🔵 Recuperação 🟡 Partida 🩷 Meta</p><form class="card" data-f="events"><input type="date" name="d" value="${iso()}" required><select name="c">${Object.keys(C).map(c=>`<option>${c}</option>`).join('')}</select><input name="t" placeholder="Detalhes (ex.: jogo da escola)"><button class="go">Adicionar</button></form>${list(S.events.map(e=>`${br(e.d)}: ${e.c} ${esc(e.t)}`),'events')}`},
perfil(){const p=S.p,L={nome:'Nome',idade:'Idade',pos:'Posição',pe:'Pé dominante',nivel:'Nível',obj:'Objetivos'};return `<h1>Seu perfil</h1><form class="card" data-f="p">${Object.entries(L).map(([k,l])=>`<label>${l}<input name="${k}" value="${esc(p[k])}"></label>`).join('')}<label>Foto<input type="file" id="foto" accept="image/*"></label><button class="go">Salvar perfil</button></form>${p.foto?'<button data-a="nofoto">Remover foto</button> ':''}<button data-go="progresso">Ver histórico de evolução</button>`}};
function render(){$('#app').innerHTML=V[sub||tab]();$('#nav').innerHTML=[['inicio','🏠','Início'],['futebol','⚽','Futebol'],['alimentacao','🍎','Alimentação'],['progresso','📈','Progresso'],['rotina','🗓️','Rotina'],['craques','⭐','Craques']].map(n=>`<button data-go="${n[0]}" class="${tab==n[0]?'on':''}"><span>${n[1]}</span>${n[2]}</button>`).join('');tick()}
const el=()=>S.run.t+(S.run.on?(Date.now()-S.run.on)/1000:0),all=()=>S.run.total+(S.run.on?(Date.now()-S.run.on)/1000:0);
const fmt=s=>[s/60,s%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':');
function tick(){if(!S.run||!$('#left'))return;const d=S.run.list[S.run.i][1]*60,e=el();$('#left').textContent=fmt(Math.max(0,d-e));$('#total').textContent=fmt(all());$('#pb').style.width=Math.min(100,e/d*100)+'%';if(e>=d&&!S.run.rang){S.run.rang=1;save();navigator.vibrate?.(400);toast('Tempo! Beba água e conclua o exercício.')}}
const start=l=>{S.run={list:l,i:0,t:0,total:0,on:Date.now(),done:[],rang:0};save();go('futebol')};
const stop=()=>{const r=S.run;if(r.on){const x=(Date.now()-r.on)/1000;r.t+=x;r.total+=x;r.on=0}};
function finish(){stop();const r=S.run,cur=EX[r.list[r.i][0]][2];if(r.t>=60&&!r.done.includes(cur))r.done.push(cur);if(r.total>=60){S.hist.unshift({d:iso(),min:Math.round(r.total/60),ex:r.done,note:r.note});toast('🏅 Treino salvo!')}else toast('Menos de 1 minuto: não registrei.');S.run=null;save();go('futebol')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go],[data-a]');if(!b)return;const{go:g,a,n,k,i}=b.dataset;
if(g)return ['calendario','perfil'].includes(g)?go(g=='perfil'?'inicio':'rotina',g):go(g);const r=S.run;
if(a=='nofoto'){S.p.foto='';toast('Foto removida!')}
if(a=='plan')return start(PLANS[n]);if(a=='one')return start([[+n,EX[n][3]]]);if(a=='cat')cat=n;if(a=='meal')meal=n;
if(a=='pause'){if(r.on)stop();else r.on=Date.now()}
if(a=='next'){const on=r.on;stop();r.done.push(EX[r.list[r.i][0]][2]);if(r.i==r.list.length-1){r.t=0;return finish()}r.i++;r.t=0;r.rang=0;r.on=on?Date.now():0}
if(a=='reset'&&confirm('Zerar o cronômetro deste treino?'))start(r.list);
if(a=='end')return finish();
if(a=='del'&&confirm('Apagar este registro?'))S[k].splice(i,1);
if(a=='notify'){if(!('Notification'in window))return toast('Este celular não permite avisos aqui.');Notification.requestPermission().then(p=>{S.notify=p=='granted';save();render()})}
save();render()});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f,o=Object.fromEntries(new FormData(e.target));
if(f=='manual'){const t=x=>x.split(':')[0]*60+ +x.split(':')[1],min=t(o.fim)-t(o.ini);if(min<=0||min>240)return toast('Confira os horários de início e fim.');const ex=new FormData(e.target).getAll('ex');if(!ex.length)return toast('Marque pelo menos um exercício.');S.hist.push({d:o.d,min,ex,note:`${o.ini} às ${o.fim}. ${o.note}`});S.hist.sort((a,b)=>b.d.localeCompare(a.d))}else if(f=='p')Object.assign(S.p,o);else if(f=='skill')S.skills.push({d:iso(),v:SK.map((_,i)=>+o['s'+i])});else if(f=='rot'){const a=[];for(let i=0;'n'+i in o;i++)if(o['n'+i].trim()&&o['h'+i])a.push([o['h'+i],o['n'+i].trim()]);if(a.length)S.rot=a.sort()}else if(f=='goals')S.goals.push(o.t);else if(f=='diary')S.diary.unshift({d:iso(),t:o.t});else S[f].push(o);save();render();toast('Salvo!')});
document.addEventListener('input',e=>{if(e.target.id=='note'){S.run.note=e.target.value;save()}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.task){(S.done[iso()]??={})[t.dataset.task]=t.checked;save()}
if(t.id=='foto'&&t.files[0]){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=240;const s=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,240,240);S.p.foto=c.toDataURL('image/jpeg',.8);save();toast('Foto salva!')};im.src=URL.createObjectURL(t.files[0])}});
let lastN='';setInterval(()=>{tick();const t=new Date().toTimeString().slice(0,5),r=S.rot.find(x=>x[0]==t);if(S.notify&&r&&lastN!=t){lastN=t;navigator.serviceWorker?.ready.then(s=>s.showNotification('PRO PLAYER',{body:r[1],icon:'icon-192.png'}))}},500);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
render();
