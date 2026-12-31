const KEY='proplayer1',SK=['Domínio','Drible','Passe','Cruzamento','Finalização','Controle de bola'];
const def={p:{nome:'',idade:'13–14',pos:'Ponta esquerda',pe:'Esquerdo',nivel:'Intermediário',obj:'Melhorar o pé direito e os cortes para dentro',foto:''},
rot:[['07:00','Acordar'],['07:30','Café da manhã'],['08:00','Escola e estudos'],['12:00','Almoço'],['14:00','Descanso e tempo livre'],['15:30','Futebol'],['17:00','Lanche e recuperação'],['19:00','Jantar'],['20:00','Estudos e organização'],['20:45','Menos telas'],['21:30','Dormir']],
done:{},hist:[],skills:[],diary:[],events:[],goals:[],run:null,notify:false};
let S;try{S=Object.assign(def,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=def}
S.routines??={};
S.activeRoutine??='Principal';
if(!Object.keys(S.routines).length) S.routines[S.activeRoutine]=Array.isArray(S.rot)?S.rot:[...def.rot];
if(!S.routines[S.activeRoutine]) S.activeRoutine=Object.keys(S.routines)[0];
S.rot=S.routines[S.activeRoutine];
const save=()=>{try{S.routines[S.activeRoutine]=S.rot;localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Não consegui salvar. Libere espaço no celular.')}};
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
futebol(){if(S.run)return V.timer();const cats=[...new Set(['Todos','Alongamento',...EX.map(e=>e[0])])];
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
function render(){const sx=$('.chips')?.scrollLeft||0;$('#app').innerHTML=V[sub||tab]();const ch=$('.chips');if(ch)ch.scrollLeft=sx;$('#nav').innerHTML=[['inicio','🏠','Início'],['futebol','⚽','Futebol'],['alimentacao','🍎','Alimentação'],['progresso','📈','Progresso'],['rotina','🗓️','Rotina'],['craques','⭐','Craques']].map(n=>`<button data-go="${n[0]}" class="${tab==n[0]?'on':''}"><span>${n[1]}</span>${n[2]}</button>`).join('');tick()}
const el=()=>S.run.t+(S.run.on?(Date.now()-S.run.on)/1000:0),all=()=>S.run.total+(S.run.on?(Date.now()-S.run.on)/1000:0);
const fmt=s=>[s/60,s%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':');
function tick(){if(!S.run||!$('#left'))return;const d=S.run.list[S.run.i][1]*60,e=el();$('#left').textContent=fmt(Math.max(0,d-e));$('#total').textContent=fmt(all());$('#pb').style.width=Math.min(100,e/d*100)+'%';if(e>=d&&!S.run.rang){S.run.rang=1;save();navigator.vibrate?.(400);toast('Tempo! Beba água e conclua o exercício.')}}
const start=l=>{S.run={list:l,i:0,t:0,total:0,on:Date.now(),done:[],rang:0};save();go('futebol')};
const stop=()=>{const r=S.run;if(r.on){const x=(Date.now()-r.on)/1000;r.t+=x;r.total+=x;r.on=0}};
function finish(){stop();const r=S.run,cur=EX[r.list[r.i][0]][2];if(r.t>=60&&!r.done.includes(cur))r.done.push(cur);if(r.total>=60){S.hist.unshift({d:iso(),min:Math.round(r.total/60),ex:r.done,note:r.note});toast('🏅 Treino salvo!')}else toast('Menos de 1 minuto: não registrei.');S.run=null;save();go('futebol')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go],[data-a]');if(!b)return;const{go:g,a,n,k,i}=b.dataset;
if(g)return ['calendario','perfil','diario','peneiras','recordes'].includes(g)?go(g=='calendario'?'rotina':'inicio',g):go(g);const r=S.run;
if(a=='useRoutine'&&S.routines[n]){S.routines[S.activeRoutine]=S.rot;S.activeRoutine=n;S.rot=S.routines[n];save();render();return}
if(a=='delRoutine'&&Object.keys(S.routines).length>1&&confirm('Apagar a rotina '+n+'?')){delete S.routines[n];S.activeRoutine=Object.keys(S.routines)[0];S.rot=S.routines[S.activeRoutine]}
if(a=='nofoto'){S.p.foto='';toast('Foto removida!')}
if(a=='hurt'){if(!S.hurt&&S.run)stop();S.hurt=!S.hurt}
if(a=='rest'){const d=+n;S.rest=S.rest.includes(d)?S.rest.filter(x=>x!=d):[...S.rest,d]}
if(a=='water')S.water[iso()]=Math.max(0,(S.water[iso()]||0)+ +n);
if(a=='endday'){const v=Object.values(S.done[iso()]||{}).filter(Boolean).length;S.days[iso()]={v,t:S.rot.length};toast(`Dia finalizado: ${v} de ${S.rot.length}. ${v>=S.rot.length/2?'Mandou bem!':'Amanhã tem mais.'}`)}
if(a=='ics')return ics();
if(a=='plan')return start(PLANS[n]);if(a=='one')return start([[+n,EX[n][3]]]);if(a=='cat')cat=n;if(a=='meal')meal=n;
if(a=='pause'){if(r.on)stop();else r.on=Date.now()}
if(a=='next'){const on=r.on;stop();r.done.push(EX[r.list[r.i][0]][2]);if(r.i==r.list.length-1){r.t=0;return finish()}r.i++;r.t=0;r.rang=0;r.on=on?Date.now():0}
if(a=='reset'&&confirm('Zerar o cronômetro deste treino?'))start(r.list);
if(a=='end')return finish();
if(a=='del'&&confirm('Apagar este registro?'))S[k].splice(i,1);
if(a=='notify'){if(!('Notification'in window))return toast('Este celular não permite avisos aqui.');Notification.requestPermission().then(p=>{S.notify=p=='granted';save();render()})}
save();render()});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f,o=Object.fromEntries(new FormData(e.target));
if(f=='newRoutine'){const name=(o.name||'').trim().slice(0,12);if(!name)return toast('Digite um nome curto.');if(S.routines[name])return toast('Já existe uma rotina com esse nome.');if(Object.keys(S.routines).length>=20)return toast('Limite de 20 rotinas.');S.routines[S.activeRoutine]=S.rot;S.routines[name]=S.rot.map(r=>[...r]);S.activeRoutine=name;S.rot=S.routines[name];save();render();toast('Rotina criada!');return}
if(f=='manual'){const t=x=>x.split(':')[0]*60+ +x.split(':')[1],min=t(o.fim)-t(o.ini);if(min<=0||min>240)return toast('Confira os horários de início e fim.');const ex=new FormData(e.target).getAll('ex');if(!ex.length)return toast('Marque pelo menos um exercício.');S.hist.push({d:o.d,min,ex,note:`${o.ini} às ${o.fim}. ${o.note}`});S.hist.sort((a,b)=>b.d.localeCompare(a.d))}else if(f=='add'){S.rot.push([o.h,o.t]);S.rot.sort((a,b)=>a[0].localeCompare(b[0]))}else if(f=='games'){const g=+o.g,as=+o.as;S.games.unshift({...o,g,as,nota:Math.max(0,Math.min(10,5+g+as+ +o.j))})}else if(f=='back')S.back=o.d;else if(f=='p')Object.assign(S.p,o);else if(f=='skill')S.skills.push({d:iso(),v:SK.map((_,i)=>+o['s'+i])});else if(f=='rot'){const a=[];for(let i=0;'n'+i in o;i++)if(o['n'+i].trim()&&o['h'+i])a.push([o['h'+i],o['n'+i].trim()]);if(a.length)S.rot=a.sort()}else if(f=='goals')S.goals.push(o.t);else if(f=='diary')S.diary.unshift({d:iso(),t:o.t});else S[f].push(o);save();render();toast('Salvo!')});
document.addEventListener('input',e=>{if(e.target.id=='note'){S.run.note=e.target.value;save()}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.task){(S.done[iso()]??={})[t.dataset.task]=t.checked;save()}
if(t.id=='foto'&&t.files[0]){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=240;const s=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,240,240);S.p.foto=c.toDataURL('image/jpeg',.8);save();toast('Foto salva!')};im.src=URL.createObjectURL(t.files[0])}});
let lastN='';setInterval(()=>{tick();const t=new Date().toTimeString().slice(0,5),r=S.rot.find(x=>x[0]==t);if(S.notify&&r&&lastN!=t){lastN=t;navigator.serviceWorker?.ready.then(s=>s.showNotification('PRO PLAYER',{body:r[1],icon:'icon-192.png'}))}},500);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
S.games??=[];S.tryouts??=[];S.records??=[];S.rest??=[];
const oI=V.inicio,oF=V.futebol,oR=V.rotina,hurtBtn=()=>`<button data-a="hurt">${S.hurt?'✅ Já fui liberado pelo médico':'🤕 Estou machucado'}</button>`;
V.inicio=()=>(S.hurt?'<div class="card">🤕 Modo machucado ligado. Sem treino até o médico liberar.</div>':S.rest.includes(new Date().getDay())?'<div class="card">😴 Hoje é seu dia de descanso.</div>':'')+oI()+`<div class="grid"><button data-go="diario">📓 Jogos e escolinha</button><button data-go="peneiras">📋 Peneiras</button><button data-go="recordes">🏆 Recordes</button>${hurtBtn()}</div>`;
V.futebol=()=>S.hurt?`<h1>Treino pausado</h1><p>Primeiro recupere a lesão. Só volte quando o médico liberar.</p><form class="card" data-f="back"><label>Próxima consulta<input type="date" name="d" value="${S.back||''}" required></label><button class="go">Salvar data</button></form>${hurtBtn()}`:oF();
V.rotina=()=>oR()+`<h2>Dias de descanso</h2><div class="chips">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map((d,i)=>`<button class="${S.rest.includes(i)?'go':''}" data-a="rest" data-n="${i}">${d}</button>`).join('')}</div>`;
V.diario=()=>`<h1>Jogos e escolinha</h1><small>Nota: começa em 5, soma 1 por gol e por assistência, mais como você jogou. Máximo 10.</small><form class="card" data-f="games"><select name="tipo"><option>Jogo</option><option>Treino da escolinha</option></select><input type="date" name="d" value="${iso()}" required><label>Gols<input type="number" name="g" min="0" max="30" value="0" required></label><label>Assistências<input type="number" name="as" min="0" max="30" value="0" required></label><label>Como você jogou?<select name="j"><option value="-1">Mal</option><option value="0" selected>Normal</option><option value="1">Bem</option><option value="2">Muito bem</option></select></label><input name="bem" placeholder="O que fez bem"><input name="mel" placeholder="O que melhorar"><button class="go">Salvar e ver nota</button></form>${list(S.games.map(x=>`<b>${x.tipo}, ${br(x.d)}: nota ${x.nota}</b><br><small>${x.g} gols, ${x.as} assistências<br>Bem: ${esc(x.bem)}<br>Melhorar: ${esc(x.mel)}</small>`),'games')}`;
V.peneiras=()=>`<h1>Peneiras</h1><small>Confirme no canal oficial do clube e vá com um responsável.</small><div class="card"><b>Florianópolis, nascidos em 2013</b><p>Em 29/12/2026 não achei peneira masculina com data confirmada. Cuidado com sites falsos que cobram inscrição. Veja sempre:</p><a style="color:#39ff6a" href="https://avai.com.br" target="_blank" rel="noopener">Site do Avaí</a><br><a style="color:#39ff6a" href="https://figueirense.com.br" target="_blank" rel="noopener">Site do Figueirense</a></div><form class="card" data-f="tryouts"><input name="clube" placeholder="Clube" required><input type="date" name="d" required><input name="local" placeholder="Local"><input name="docs" placeholder="Documentos para levar"><button class="go">Adicionar</button></form>${list(S.tryouts.map(x=>`<b>${esc(x.clube)}, ${br(x.d)}</b><br><small>${esc(x.local)}<br>${esc(x.docs)}</small>`),'tryouts')}`;
V.recordes=()=>`<h1>Recordes</h1><form class="card" data-f="records"><select name="t"><option>Embaixadinhas seguidas</option><option>Acertos no alvo</option></select><input type="number" name="v" min="1" placeholder="Quantidade" required><button class="go">Salvar</button></form>${['Embaixadinhas seguidas','Acertos no alvo'].map(t=>`<div class="card">🏆 ${t}: <b>${Math.max(0,...S.records.filter(r=>r.t==t).map(r=>+r.v))}</b></div>`).join('')}${list(S.records.map(r=>`${r.t}: ${+r.v}`),'records')}`;
[['Balanço de pernas (antes)','Apoie-se na parede e balance uma perna para frente e para trás, 10 vezes cada. Sem forçar.','Antes do treino'],
['Coxa da frente','Em pé e apoiado, puxe o pé em direção ao bumbum, joelhos juntos. 20 a 30 segundos cada perna.','Depois do treino'],
['Coxa de trás','Calcanhar à frente no chão, perna esticada. Leve o quadril para trás com as costas retas. 20 a 30 segundos cada.','Depois do treino'],
['Panturrilha','De frente para a parede, um pé atrás com o calcanhar no chão. Dobre o joelho da frente. 20 a 30 segundos cada.','Depois do treino'],
['Virilha (borboleta)','Sentado, junte as solas dos pés e deixe os joelhos descerem sem empurrar. 30 segundos.','Depois do treino'],
['Quadril','Um joelho no chão e o outro pé à frente. Leve o quadril um pouco para frente. 20 a 30 segundos cada.','Depois do treino']
].forEach(a=>EX.push(['Alongamento','🤸',a[0],2,'Fácil',a[1],a[2]+'. Não pode doer']));
const NUT={'Pão com ovos e fruta':[18,400,15,9],'Iogurte com frutas e leite':[15,350,30,9],'Sanduíche reforçado':[18,350,6,8],'Arroz, feijão e frango':[40,600,4,10],'Carne com legumes':[35,650,7,9],'Peixe com salada':[35,550,5,10],'Banana com iogurte':[9,250,25,9],'Sanduíche e fruta':[20,380,18,9],'Batata, frango e legumes':[35,500,7,10],'Arroz, ovos e salada':[22,550,4,9]};
V.alimentacao=()=>`<h1>Alimentação</h1><small>Números aproximados de um prato comum, só para conhecer. Não são meta: coma conforme sua fome e não pule refeições.</small><div class="chips">${Object.keys(FOOD).map(c=>`<button class="${c==meal?'go':''}" data-a="meal" data-n="${c}">${c}</button>`).join('')}</div>${FOOD[meal].map(f=>{const n=NUT[f[1]];return `<div class="card"><b>${f[0]} ${f[1]}</b><br><small>Proteína ${n[0]} g, ${n[1]} kcal, açúcar ${n[2]} g, nota ${n[3]}/10</small><br><small>${f[3]}. Troca: ${f[4]}</small></div>`}).join('')}`;
const KW={'Neymar':'Drible, criatividade, alegria','Cristiano Ronaldo (CR7)':'Disciplina, dedicação, mentalidade','Messi':'Talento, visão de jogo, humildade','Vini Jr.':'Velocidade, coragem, drible','Pelé':'Genialidade, gols, história','Marta':'Superação, liderança, talento','Lamine Yamal':'Ousadia, criatividade, maturidade'};
STARS.splice(4,0,['Lamine Yamal',['Nasceu na Espanha, em 2007, e é canhoto.','Foi formado na base do Barcelona.','Foi campeão da Eurocopa em 2024.','Foi campeão da Copa do Mundo em 2026, aos 19 anos.']]);
STARS.forEach(s=>s[0]=`${s[0]}</b><br><small>${KW[s[0]]}</small><b>`);
S.water??={};S.days??={};if(!S.restSet){if(!S.rest.length)S.rest=[0];S.restSet=1}
document.head.insertAdjacentHTML('beforeend','<style>body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea{-webkit-user-select:text;user-select:text}nav button{font-size:12px;padding:12px 0}nav span{font-size:29px}.hero{font-size:84px;text-align:center;line-height:1.4;border-radius:16px;background:radial-gradient(#1d6b3a,#06140b);display:block}summary b{font-size:17px}</style>');
const fold=(t,c)=>`<details class="card"><summary><b>${t}</b></summary>${c}</details>`;
// desenhos dos alongamentos
const fig=d=>`<svg viewBox="0 0 100 100" width="96" height="96" fill="none" stroke="#39ff6a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`,head=(x,y)=>`M${x-7} ${y}a7 7 0 1 0 14 0a7 7 0 1 0-14 0`;
const DRAW=[head(48,14)+'M48 21V55L42 92M48 55L76 76M48 32L80 36M84 8V92',head(46,14)+'M46 21V55V92M46 55L60 74L38 62M46 30L38 62M46 32L80 38M84 8V92',head(68,30)+'M62 36L38 54L44 92M38 54L66 70L84 92M62 38L58 66',head(64,16)+'M60 23L48 52L22 90M48 52L66 68L62 92M58 32L82 34M86 8V92',head(50,16)+'M50 23V62M50 62L18 76L48 88M50 62L82 76L52 88M50 34L48 84M50 34L52 84',head(46,18)+'M46 25L44 58L24 86H8M44 58L70 62V92M45 36L68 58'];
EX.filter(e=>e[0]=='Alongamento').forEach((e,i)=>e[1]=fig(DRAW[i]));
`Aquecimento|🏃|Bobinho leve|8|Em roda com amigos, um toque ou dois, sem carrinho.;Aquecimento|🦵|Corrida com mudanças|6|Trote, deslocamento lateral, joelho alto e acelerações curtas.
Domínio|⚽|Embaixadinhas|8|Alterne pé esquerdo, pé direito e coxa.;Domínio|🎈|Bola no alto|8|Jogue a bola para cima e domine sem deixar quicar duas vezes.
Controle orientado|↩️|Primeiro toque para o lado|8|Receba da parede e leve a bola para fora da marca em um toque.;Controle orientado|🔄|Receber de costas|8|Olhe antes, receba de costas para o alvo e gire.
Coordenação|🪜|Escada no chão|7|Desenhe quadrados e varie as pisadas.;Coordenação|👣|Sola e parte interna|7|Puxe com a sola e empurre com a parte interna, alternando os pés.
Agilidade|🔺|Teste do T|8|Corra entre cones em forma de T, com freadas controladas.;Agilidade|🚦|Arranque curto|8|Saia rápido por 5 metros ao sinal e volte caminhando.
Dribles|✂️|Pedalada e saída|10|Pedale diante do cone e saia para o lado oposto.;Dribles|📦|Espaço pequeno|10|Num quadrado de 3 passos, drible sem deixar a bola sair.
Movimentação de ponta|🏹|Diagonal para a área|8|Comece aberto na esquerda e corra em diagonal nas costas do cone.
Cruzamentos|🌈|Cruzamento rasteiro|8|Na linha de fundo, toque rasteiro para trás em um alvo.;Cruzamentos|📐|Cruzar em movimento|8|Conduza, ajeite e cruze sem parar a bola.
Finalizações|🌀|Corte e chute colocado|10|Corte para dentro e chute no canto mais distante.
Passes|🔺|Rondo com amigos|10|Roda com um no meio. Passe rápido e se ofereça.;Passes|🎯|Passe longo no alvo|8|Aumente a distância aos poucos, em local seguro.
Treinamento na quadra|🏟️|Circuito sozinho|12|Conduza, drible o cone, passe na parede e finalize.;Treinamento na quadra|⏱️|Desafio dos alvos|10|Acerte 5 alvos e anote quantas tentativas usou.
Recuperação|🚶|Caminhada leve|8|Caminhe e respire com calma.;Recuperação|😌|Respiração|5|Sentado, inspire em 4 tempos e solte em 4.`.split(/[;\n]/).forEach(l=>{const[c,em,n,m,d]=l.split('|');EX.push([c,em,n,+m,'Médio',d,c])});
const oF2=V.futebol;V.futebol=()=>{const h=oF2();if(S.hurt)return h;const cats=[...new Set(['Todos','Alongamento',...EX.map(e=>e[0])])];return h.split('<h2>Exercícios</h2>')[0]+`<h2>Exercícios</h2><small>Inspirados em treinos comuns na base de grandes clubes. Não são treinos oficiais deles.</small><div class="chips">${cats.map(c=>`<button class="${c==cat?'go':''}" data-a="cat" data-n="${c}">${c}</button>`).join('')}</div>${EX.map((e,i)=>cat=='Todos'||cat==e[0]?`<details class="card"><summary><span class="hero">${e[1]}</span><b>${e[2]}</b> <small>${e[3]} min</small></summary><p>${e[5]}</p><button class="go" data-a="one" data-n="${i}">Iniciar</button></details>`:'').join('')}`};
// comida: 5 por refeição
`Café da manhã|🥞|Panqueca de banana|Ovo, banana, aveia|14|330|14|9;Café da manhã|🫓|Tapioca com queijo|Tapioca, queijo, fruta|12|360|10|8
Almoço|🍝|Macarrão com carne|Macarrão, carne moída, tomate, salada|32|650|8|9;Almoço|🍗|Frango com purê|Frango, batata, legumes|38|550|6|9
Lanche|🥤|Vitamina de fruta|Leite, banana, aveia|12|300|26|9;Lanche|🫓|Tapioca com ovo|Tapioca, ovo, fruta|10|320|10|8;Lanche|🍎|Frutas e castanhas|Maçã, banana, castanhas|5|260|22|9
Jantar|🍲|Sopa de legumes e frango|Frango, batata, cenoura|28|380|7|9;Jantar|🐟|Peixe com arroz|Peixe, arroz, brócolis|34|520|3|10;Jantar|🌮|Wrap de frango|Pão folha, frango, salada|28|450|5|8`.split(/[;\n]/).forEach(l=>{const[c,em,n,ing,pr,k,a,nt]=l.split('|');FOOD[c].push([em,n,'',ing,'Troque por outro alimento parecido']);NUT[n]=[pr,k,a,nt]});
V.alimentacao=()=>`<h1>Alimentação</h1><small>Toque na imagem para ver os detalhes. Valores aproximados, não são meta: coma conforme sua fome.</small><div class="chips">${Object.keys(FOOD).map(c=>`<button class="${c==meal?'go':''}" data-a="meal" data-n="${c}">${c}</button>`).join('')}</div>${FOOD[meal].map(f=>{const n=NUT[f[1]];return `<details class="card"><summary><span class="hero">${f[0]}</span><b>${f[1]}</b></summary><p>Proteína ${n[0]} g, ${n[1]} kcal, açúcar ${n[2]} g, nota ${n[3]}/10</p><small>${f[3]}. Troca: ${f[4]}</small></details>`}).join('')}`+water();
const water=()=>{const w=S.water[iso()]||0;return `<h2>💧 Água</h2><div class="card">Guia aos 13 anos: cerca de 2 litros por dia, mais no calor e no treino.<p><b>Hoje: ${w} ml</b></p><div class="bar"><i style="width:${Math.min(100,w/20)}%"></i></div><button class="go" data-a="water" data-n="250">+250 ml</button> <button data-a="water" data-n="-250">−250 ml</button></div>`+fold('Que horas beber',['07:00','09:30','12:00','14:00','15:15','17:00','19:00','20:00'].map(h=>`<p>${h}: 250 ml</p>`).join('')+'<p>No treino: 150 a 250 ml a cada 20 minutos.</p>')};
// progresso
SK.push('Confiança');
const month=o=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-o);return iso(d).slice(0,7)};
const avg=a=>a.length?(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1):'–';
V.progresso=()=>{const l=S.skills.at(-1),A=month(1),B=month(0),row=(n,a,b)=>`<p>${n}: ${a} → <b>${b}</b>${a!='–'&&b!='–'?` (${(b-a>0?'+':'')+(b-a).toFixed(1)})`:''}</p>`,vals=(m,i)=>S.skills.filter(s=>s.d.startsWith(m)&&s.v[i]!=null).map(s=>s.v[i]);
return `<h1>Seu progresso</h1>${chart()}<h2>Mês passado → este mês</h2><div class="card">${SK.map((s,i)=>row(s,avg(vals(A,i)),avg(vals(B,i)))).join('')}<p>Minutos treinados: ${[A,B].map(m=>S.hist.filter(h=>h.d.startsWith(m)).reduce((a,h)=>a+h.min,0)).join(' → ')}</p>${row('Nota dos jogos',...[A,B].map(m=>avg(S.games.filter(g=>g.d.startsWith(m)).map(g=>g.nota))))}</div>
${fold('Me avaliar (1 a 10)',`<form data-f="skill">${SK.map((s,i)=>{const v=l?.v[i]??5;return `<label>${s}: <b>${v}</b><input type="range" min="1" max="10" name="s${i}" value="${v}" oninput="this.previousElementSibling.textContent=this.value"></label>`}).join('')}<button class="go">Salvar avaliação</button></form>`)}
${fold('Minhas avaliações',list(S.skills.map(x=>`<b>${br(x.d)}</b><br><small>${x.v.map((v,i)=>SK[i]+' '+v).join(', ')}</small>`),'skills'))}
${fold('Meus treinos',list(S.hist.map(h=>`<b>${br(h.d)}, ${h.min} min</b><br><small>${h.ex.join(', ')}<br>${esc(h.note||'')}</small>`),'hist'))}
${fold('Meus jogos',list(S.games.map(x=>`${br(x.d)}, ${x.tipo}: <b>nota ${x.nota}</b>, ${x.g} gols, ${x.as} assist.`),'games'))}
<h2>Medalhas</h2><div class="grid">${medals().map(m=>`<div class="card" style="text-align:center;opacity:${m[2]?1:.35}"><div class="em">${m[0]}</div>${m[1]}</div>`).join('')}</div>
<h2>Metas</h2><form class="row" data-f="goals"><input name="t" placeholder="Nova meta" required><button class="go">Adicionar</button></form>${list(S.goals.map(esc),'goals')}
${fold('Diário',`<form data-f="diary"><textarea name="t" placeholder="Como foi hoje?" required></textarea><button class="go">Salvar</button></form>${list(S.diary.map(x=>`<small>${br(x.d)}</small><br>${esc(x.t)}`),'diary')}`)}`};
const REC=['Gols em uma partida','Assistências em uma partida','Dribles certos em uma partida','Embaixadinhas seguidas','Acertos no alvo'];
V.recordes=()=>`<h1>Recordes</h1><form class="card" data-f="records"><select name="t">${REC.map(r=>`<option>${r}</option>`).join('')}</select><select name="onde"><option>Jogo</option><option>Treino</option></select><input type="number" name="v" min="1" placeholder="Quantidade" required><button class="go">Salvar</button></form>${REC.map(t=>`<div class="card">🏆 ${t}: <b>${Math.max(0,...S.records.filter(r=>r.t==t).map(r=>+r.v))}</b></div>`).join('')}${fold('Todos os registros',list(S.records.map(r=>`${r.t}: ${+r.v} ${r.onde||''}`),'records'))}`;
// rotina
const icon=n=>(/futebol|trein/i.test(n)?'⚽':/dormir/i.test(n)?'🌙':/café|almoço|jantar|lanche/i.test(n)?'🍽️':/escola|estud/i.test(n)?'📚':/acordar/i.test(n)?'☀️':'⭐');
const ics=()=>{const d=iso().replace(/-/g,''),t='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//proplayer//PT\r\n'+S.rot.map((r,i)=>['BEGIN:VEVENT','UID:pp'+i+'@proplayer','DTSTAMP:'+d+'T000000Z','DTSTART:'+d+'T'+r[0].replace(':','')+'00','DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:'+r[1],'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+r[1],'TRIGGER:PT0M','END:VALARM','END:VEVENT'].join('\r\n')).join('\r\n')+'\r\nEND:VCALENDAR';const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='rotina.ics';a.click()};
V.rotina=()=>{const dn=S.done[iso()]||{},v=S.rot.filter(([h,n])=>dn[h+'|'+n]).length;return `<h1>Rotinas</h1><small>Escolha qual rotina usar. As rotinas abertas ficam destacadas; as outras ficam minimizadas.</small>
<div class="chips">${Object.keys(S.routines).map(n=>`<button style="font-size:11px;padding:6px 9px" class="${n===S.activeRoutine?'go':''}" data-a="useRoutine" data-n="${esc(n)}">${n===S.activeRoutine?'●':'○'} ${esc(n)}</button>`).join('')}</div>
${fold('＋ Nova rotina',`<form data-f="newRoutine" class="row"><input name="name" maxlength="12" placeholder="Nome da rotina" required><button class="go">Criar</button></form><small>Até 12 caracteres e 20 rotinas.</small>`)}
${Object.keys(S.routines).length>1?`<button data-a="delRoutine" data-n="${esc(S.activeRoutine)}">Apagar rotina “${esc(S.activeRoutine)}”</button>`:''}
<h2>${esc(S.activeRoutine)}</h2><div class="pitch"><div class="big">${v}/${S.rot.length}</div><div class="bar"><i style="width:${S.rot.length?v/S.rot.length*100:0}%"></i></div></div>${S.rot.map(([h,n])=>`<label class="card row"><span class="em">${icon(n)}</span><span class="grow"><b>${esc(h)}</b><br>${esc(n)}</span><input type="checkbox" data-task="${esc(h+'|'+n)}" ${dn[h+'|'+n]?'checked':''}></label>`).join('')}<button class="go" data-a="endday" style="width:100%">🏁 Finalizar o dia</button>
${fold('➕ Adicionar na rotina',`<form data-f="add"><input type="time" name="h" required><input name="t" placeholder="O que vai fazer?" required><button class="go">Adicionar</button></form>`)}
${fold('Mudar ou apagar horários',`<form data-f="rot">${S.rot.map((r,i)=>`<div class="row"><input type="time" name="h${i}" value="${r[0]}" required><input name="n${i}" value="${esc(r[1])}"></div>`).join('')}<small>Apague o nome para remover.</small><br><button class="go">Salvar</button></form>`)}
${fold('🔔 Avisos com o app fechado','<p>Baixe e abra o arquivo no Calendário do celular. Importe só uma vez.</p><button class="go" data-a="ics">Baixar avisos</button>')}
${fold('Dias finalizados',Object.entries(S.days).reverse().map(([d,x])=>`<p>${br(d)}: ${x.v} de ${x.t}</p>`).join('')||'<p>Nenhum ainda.</p>')}
<h2>😴 Dias de descanso</h2><div class="chips">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map((d,i)=>`<button class="${S.rest.includes(i)?'go':''}" data-a="rest" data-n="${i}">${d}</button>`).join('')}</div><button data-go="calendario">🗓️ Calendário</button>`};
// craques
const MORE={'Neymar':'É um dos maiores artilheiros da história da Seleção.','Cristiano Ronaldo (CR7)':'Chorou ao perder a final da Euro 2004 e foi campeão em 2016.','Messi':'Perdeu um pênalti na final da Copa América de 2016 e depois foi campeão da América e do mundo.','Vini Jr.':'Foi criticado por errar gols no começo no Real Madrid, insistiu e virou decisivo.','Pelé':'Marcou mais de mil gols contando todos os tipos de jogos.','Marta':'Depois de uma derrota em 2019, pediu às meninas que se esforçassem mais: chorar no começo para sorrir no fim.','Lamine Yamal':'Estreou no time principal do Barcelona aos 15 anos.'};
STARS.forEach(s=>{const k=Object.keys(MORE).find(k=>s[0].startsWith(k));if(k)s[1].push(MORE[k])});
const oC=V.craques;V.craques=()=>`<h1>Sem medo de errar</h1><div class="card"><p>Todo craque erra. O que conta é a próxima jogada.</p><p>Respire fundo e diga: "próxima".</p><p>Peça a bola de novo, mesmo depois de errar.</p></div>`+oC();
const nv=()=>{const b=document.querySelector('#nav');if(b)b.innerHTML=(b.innerHTML||'').replace('>Alimentação<','>Comida<')};const oR2=render;render=()=>{oR2();nv()};
render();
// ===== Sequência de dias =====
const seq=()=>{let n=0;const d=new Date();d.setHours(12,0,0,0);
for(let i=0;i<730;i++){const v=Object.values(S.done[iso(d)]||{}).filter(Boolean).length;
if(v>0&&v>=S.rot.length/2)n++;else if(i>0&&!S.rest.includes(d.getDay()))break;
d.setDate(d.getDate()-1)}return n};
const oI2=V.inicio;
V.inicio=()=>{const n=seq();return `<div class="card">🔥 Sequência: <b>${n} ${n==1?'dia':'dias'}</b><br><small>Conta o dia com pelo menos metade das missões. Descanso não zera.</small></div>`+oI2()};

// ===== Animações dos exercícios =====
// pose: pescoço, quadril, joelho1, pé1, joelho2, pé2, mão1, mão2
const P={s:[60,45,60,72,56,88,54,105,64,88,68,105,48,68,74,68],
back:[62,45,60,72,64,90,66,105,50,86,34,90,44,58,80,62],
hit:[60,45,60,72,60,89,60,105,74,86,86,101,46,60,78,60],
fol:[56,46,60,72,60,89,60,105,82,76,102,74,40,56,76,54],
up:[60,45,60,72,58,89,58,105,78,80,90,88,42,60,80,60],
a:[62,45,58,72,72,86,74,105,48,90,32,96,74,62,44,60],
b:[62,45,58,72,48,90,32,96,72,86,74,105,44,60,74,62],
resp:[60,43,60,72,56,88,54,105,64,88,68,105,38,30,82,30]};
const ALONGA={'Coxa da frente':[60,45,60,72,60,88,60,105,66,90,46,76,82,55,48,73],
'Coxa de trás':[80,54,56,74,76,89,96,105,52,90,54,105,76,84,72,86],
'Panturrilha':[82,49,66,72,82,86,80,105,52,89,38,105,108,50,108,60],
'Virilha (borboleta)':[60,62,60,92,88,90,64,104,32,90,56,104,70,100,50,100],
'Quadril':[68,48,68,76,90,82,90,105,58,104,34,105,82,72,80,76]};
const anim=(poses,o={})=>{const dur=o.dur||3,A=(at,vals)=>`<animate attributeName="${at}" values="${vals.join(';')}" dur="${dur}s" repeatCount="indefinite"/>`;
const corpo=p=>`M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}L${p[6]} ${p[7]}M${p[2]} ${p[3]}L${p[8]} ${p[9]}L${p[10]} ${p[11]}M${p[12]} ${p[13]}L${p[0]} ${p[1]+6}L${p[14]} ${p[15]}`;
const bota=p=>`M${p[6]-1} ${p[7]}h9M${p[10]-1} ${p[11]}h9`;
const bola=o.ball?`<g><circle r="7" fill="#fff" stroke="#000"/><path d="M0-3L3-1L2 3H-2L-3-1Z" fill="#000"/><path d="M0-3V-7M3-1L7-2M2 3L4 6M-2 3L-4 6M-3-1L-7-2" stroke="#000"/><animateTransform attributeName="transform" type="translate" values="${o.ball.join(';')}" dur="${dur}s" repeatCount="indefinite"/></g>`:'';
return `<svg viewBox="0 0 200 115" style="display:block;width:100%;max-width:420px;margin:10px auto;background:#0e331b;border-radius:14px"><path d="M0 110H200" stroke="#fff" opacity=".4"/>${o.wall?'<path d="M188 40V110" stroke="#fff" stroke-width="5"/>':''}${o.cones?[60,105,150].map(x=>`<path d="M${x} 99l6 11h-12z" fill="#ff8c1a"/>`).join(''):''}<g>${o.move?`<animateTransform attributeName="transform" type="translate" values="0 0;40 0;80 0;40 0;0 0" dur="${dur*2}s" repeatCount="indefinite"/>`:''}<circle r="8" fill="#eefbf0">${A('cx',poses.map(p=>p[0]))}${A('cy',poses.map(p=>p[1]-9))}</circle><path fill="none" stroke="#eefbf0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${A('d',poses.map(corpo))}</path><path fill="none" stroke="#ffd23f" stroke-width="7" stroke-linecap="round">${A('d',poses.map(bota))}</path>${bola}</g></svg>`};
const desenho=i=>{const[c,,n]=EX[i],{s,back,hit,fol,up,a,b,resp}=P,q='96 101';
if(c=='Alongamento'){const p=ALONGA[n];return p?anim([s,p,p,p,s],{dur:6}):anim([back,fol,back],{dur:2.5})}
let v;
if(/Respiração/.test(n))v=anim([s,resp,resp,s,s],{dur:8});
else if(/Caminhada|Desaceleração/.test(n))v=anim([a,s,b,s,a],{dur:3,move:1});
else if(/mobilidade|Corrida|Arranque|Teste do T|Escada/.test(n))v=anim([a,b,a],{dur:1,move:1,cones:1});
else if(/Embaixadinhas|no alto|Toques|Domínio orientado/.test(n))v=anim([s,up,s,up,s],{ball:['90 30','94 82','90 30','94 82','90 30']});
else if(c=='Cruzamentos')v=anim([s,back,hit,fol,fol,s],{ball:[q,q,q,'140 25','188 90',q]});
else if(c=='Finalizações')v=anim([s,back,hit,fol,s],{ball:[q,q,q,'188 65',q]});
else if(/Passes/.test(c)||/giro|toque|costas|Bobinho|alvos|cores/.test(n))v=anim([s,back,hit,fol,s],{wall:1,ball:[q,q,q,'178 101',q]});
else v=anim([a,b,a],{dur:1.2,move:1,cones:1,ball:['90 101','104 101','90 101']});
return v};
const yt=i=>`<a style="display:block;color:#39ff6a;margin:8px 0" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('como fazer '+EX[i][2]+' futebol')}">▶️ Ver vídeos no YouTube</a>`;
const oF3=V.futebol;
V.futebol=()=>{if(S.run&&!S.hurt){const i=S.run.list[S.run.i][0];return V.timer()+desenho(i)+yt(i)}
return oF3().replace(/<p>[^<]*<\/p><button class="go" data-a="one" data-n="(\d+)">/g,(t,i)=>desenho(+i)+yt(+i)+t)};
render();
