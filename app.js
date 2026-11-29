const categories = [
  {name:"Psychologie",desc:"Comprends ton esprit",emoji:"🧠",cls:"cat-1"},
  {name:"Hypersensibilité",desc:"Comprends ta sensibilité",emoji:"💗",cls:"cat-2"},
  {name:"Force mentale",desc:"Développe ta résilience",emoji:"⛰️",cls:"cat-3"},
  {name:"Développement personnel",desc:"Évolue chaque jour",emoji:"🌱",cls:"cat-4"}
];
const books = [
 {id:"b1",title:"Mieux se connaître",category:"Psychologie",tag:"Connaissance de soi",desc:"Un premier parcours pour observer tes valeurs, tes besoins et tes habitudes.",color:"linear-gradient(145deg,#329eac,#193f6b)",chapters:["Se regarder avec honnêteté","Identifier ses valeurs","Comprendre ses besoins","Faire le point sans se juger"],body:"Se connaître ne signifie pas se coller une étiquette. C'est apprendre à observer ses réactions, ses besoins, ses valeurs et ses habitudes avec curiosité.\n\nCommence par noter les situations dans lesquelles tu te sens à l'aise, celles qui te fatiguent et les activités qui donnent du sens à tes journées. Avec le temps, ces observations peuvent t'aider à prendre des décisions plus cohérentes."},
 {id:"b2",title:"Comprendre ses émotions",category:"Hypersensibilité",tag:"Intelligence émotionnelle",desc:"Identifier ce que tu ressens et trouver des façons adaptées de l'exprimer.",color:"linear-gradient(145deg,#ee8eaa,#9259b8)",chapters:["Nommer une émotion","Repérer les déclencheurs","Faire une pause","Exprimer un besoin"],body:"Les émotions sont des informations sur notre expérience. Elles ne sont ni des ordres ni des preuves absolues. Les nommer précisément — frustration, inquiétude, joie, déception — aide parfois à mieux comprendre ce qui se passe.\n\nQuand une émotion devient intense, prends un temps de pause si possible. Respire lentement, observe les faits et choisis ensuite une réponse qui respecte tes besoins et ceux des autres."},
 {id:"b3",title:"Renforcer sa concentration",category:"Cerveau",tag:"Capacités cognitives",desc:"Découvre des méthodes simples pour mieux organiser ton attention.",color:"linear-gradient(145deg,#4e9de4,#344caa)",chapters:["Comprendre l'attention","Réduire les distractions","Travailler par séquences","Faire des pauses utiles"],body:"La concentration dépend du contexte, du repos, de la motivation et de la difficulté de la tâche. Pour commencer, choisis une seule tâche, éloigne les distractions les plus évidentes et fixe une durée réaliste.\n\nAprès une séquence de travail, fais une courte pause. Ajuste progressivement la durée selon ton expérience plutôt que de chercher une performance parfaite dès le départ."},
 {id:"b4",title:"Construire sa confiance",category:"Force mentale",tag:"Confiance en soi",desc:"Développe une confiance fondée sur l'expérience et des actions réalistes.",color:"linear-gradient(145deg,#e9b94e,#d66d39)",chapters:["Comprendre la confiance","Reconnaître ses ressources","Oser progressivement","Apprendre de ses erreurs"],body:"La confiance en soi se construit souvent par l'expérience. Choisis une action légèrement inconfortable mais accessible, prépare-la, réalise-la et observe ce que tu as appris.\n\nL'objectif n'est pas de ne jamais douter. Il est de pouvoir avancer malgré une part d'incertitude et de traiter les erreurs comme des occasions d'ajuster sa méthode."},
 {id:"b5",title:"Mieux communiquer",category:"Relations humaines",tag:"Relations",desc:"Écouter, exprimer ses limites et clarifier les malentendus.",color:"linear-gradient(145deg,#36b8a5,#287c9b)",chapters:["Écouter activement","Exprimer un désaccord","Poser ses limites","Réparer un malentendu"],body:"Une communication claire repose sur l'écoute, la précision et le respect mutuel. Décris une situation concrète plutôt que d'attribuer une intention à l'autre personne.\n\nTu peux exprimer une limite en expliquant ce que tu acceptes, ce que tu n'acceptes pas et ce que tu feras si la situation continue."},
 {id:"b6",title:"Développer sa mémoire",category:"Cerveau",tag:"Mémoire et apprentissage",desc:"Découvre le rappel actif et la répétition espacée pour apprendre durablement.",color:"linear-gradient(145deg,#7f72d9,#3d56a8)",chapters:["Comprendre le rappel","Réviser à intervalles","Faire des liens","Vérifier ses acquis"],body:"Pour retenir une notion, essaie de la retrouver de mémoire avant de relire tes notes. Ce rappel actif permet de repérer ce que tu maîtrises et ce qui mérite une nouvelle révision.\n\nRépartis les révisions dans le temps et relie les nouvelles idées à des exemples concrets."},
 {id:"b7",title:"Apprivoiser le stress",category:"Gestion du stress",tag:"Bien-être quotidien",desc:"Repérer les sources de tension et préparer des stratégies réalistes.",color:"linear-gradient(145deg,#50b8a8,#3975a9)",chapters:["Repérer les signaux","Distinguer contrôle et influence","Créer une routine d'apaisement","Demander du soutien"],body:"Le stress peut se manifester dans le corps, les pensées et les comportements. Repérer ses premiers signes aide à agir plus tôt.\n\nNote ce qui dépend de toi, ce que tu peux influencer et ce qui échappe à ton contrôle. Pour les difficultés persistantes ou envahissantes, demander l'aide d'un professionnel peut être utile."},
 {id:"b8",title:"Créer de bonnes habitudes",category:"Développement personnel",tag:"Habitudes",desc:"Transformer une intention en action simple et répétable.",color:"linear-gradient(145deg,#70b98b,#277c80)",chapters:["Choisir une habitude","Commencer petit","Relier à un déclencheur","Faire le bilan"],body:"Une habitude devient plus facile à répéter lorsqu'elle est précise et simple. Remplace « lire davantage » par « lire deux pages après le petit-déjeuner ».\n\nPrévois une version minimale pour les journées difficiles et observe tes progrès sans chercher la perfection."}
];
const guides=[
 {title:"Faire une pause émotionnelle",icon:"🌿",desc:"Une méthode courte pour prendre du recul avant de réagir.",body:"1. Arrête-toi quelques instants.\n2. Nomme l'émotion présente.\n3. Observe ce qui l'a déclenchée.\n4. Choisis une réponse utile plutôt qu'une réaction automatique."},
 {title:"Organiser une séance de concentration",icon:"🎯",desc:"Préparer une période de travail sans surcharge.",body:"Choisis une tâche précise. Prépare le matériel. Éloigne les notifications. Travaille pendant une durée adaptée, puis prends une pause. Note ce qui a fonctionné."},
 {title:"Poser une limite avec respect",icon:"🧭",desc:"Exprimer clairement ce qui est acceptable pour toi.",body:"Décris le comportement concret, explique ta limite sans insulte et indique ce que tu feras pour la respecter. Une limite porte sur tes propres choix, pas sur le contrôle de l'autre."},
 {title:"Tenir un journal de réflexion",icon:"📓",desc:"Quelques questions pour mieux observer tes journées.",body:"Qu'est-ce qui m'a donné de l'énergie aujourd'hui ? Qu'est-ce qui m'a pesé ? Qu'ai-je appris ? Quelle petite action puis-je essayer demain ?"}
];
const exercises=[
 {title:"Le scan de tes émotions",time:"5 minutes",desc:"Identifie une émotion, son intensité et ce dont tu pourrais avoir besoin.",icon:"💗"},
 {title:"Le rappel de mémoire",time:"7 minutes",desc:"Lis un court passage puis écris trois idées sans regarder le texte.",icon:"🧠"},
 {title:"La petite victoire",time:"3 minutes",desc:"Note une action que tu as menée à bien aujourd'hui, même modeste.",icon:"🌟"},
 {title:"L'objectif en une étape",time:"5 minutes",desc:"Transforme un objectif vague en une action concrète réalisable aujourd'hui.",icon:"🎯"}
];
const faq={
 b1:[["Pourquoi est-il parfois difficile de se connaître ?","Nos habitudes et nos attentes peuvent masquer nos besoins. L'observation régulière et honnête aide à mieux les distinguer."],["Peut-on changer sa personnalité ?","Certains traits peuvent évoluer avec les expériences et les apprentissages. Le changement est généralement progressif et variable selon les personnes."]],
 b2:[["Une émotion forte est-elle une faiblesse ?","Non. Une émotion intense est une expérience humaine. L'enjeu est d'apprendre à la comprendre et à choisir comment agir."],["Comment éviter de tout garder pour soi ?","Tu peux commencer par écrire ce que tu ressens ou en parler à une personne de confiance, dans un moment adapté."]],
 b3:[["Combien de temps faut-il rester concentré ?","Il n'existe pas de durée idéale universelle. Commence avec une séquence courte et ajuste selon la tâche et ton niveau d'énergie."],["La musique aide-t-elle à se concentrer ?","Cela dépend des personnes et des tâches. Compare quelques séances avec et sans musique pour voir ce qui t'aide réellement."]],
 b4:[["La confiance signifie-t-elle ne jamais avoir peur ?","Non. On peut avoir peur et agir malgré tout, en commençant par des étapes adaptées."],["Comment réagir après un échec ?","Prends le temps de comprendre ce qui s'est passé, distingue ce qui dépendait de toi et choisis un ajustement concret."]],
 b5:[["Comment dire non sans culpabiliser ?","Un refus peut être bref et respectueux. Tu peux expliquer ta décision sans devoir fournir une justification interminable."],["Comment éviter les malentendus ?","Pose des questions, reformule ce que tu as compris et décris les faits plutôt que de supposer les intentions."]],
 b6:[["Relire suffit-il pour mémoriser ?","La relecture peut aider, mais essayer de retrouver l'information de mémoire et espacer les révisions sont souvent des stratégies plus actives."],["Pourquoi j'oublie ce que j'apprends ?","L'oubli est normal. Le sommeil, l'attention, les liens entre les idées et les révisions espacées influencent la mémorisation."]],
 b7:[["Le stress est-il toujours mauvais ?","Une activation ponctuelle peut aider à répondre à un défi. Un stress durable ou envahissant mérite une attention particulière."],["Quand demander de l'aide ?","Si le stress perturbe durablement le sommeil, les études, le travail ou les relations, un professionnel de santé peut aider."]],
 b8:[["Combien de temps pour créer une habitude ?","Il n'existe pas de délai fixe. Cela dépend de l'action, du contexte et de la régularité."],["Que faire après avoir manqué un jour ?","Reprends simplement à la prochaine occasion. Un écart ne supprime pas les efforts précédents."]]
};
const quotes=["Apprendre à se connaître est le premier pas vers l'évolution.","Les petits progrès répétés construisent de grands changements.","Tu peux avancer sans tout maîtriser dès le départ.","La curiosité ouvre la porte à de nouvelles possibilités."];
const state=loadState();let activeCategory="Tous";let installPrompt=null;let quizIndex=0;let quizScore=0;state.chapters=state.chapters||{};state.last=state.last||{};
function loadState(){try{return JSON.parse(localStorage.getItem("mindset-state"))||{name:"",language:"fr",dark:false,read:[],completed:[],exercises:[],activity:[],feedback:[]}}catch{return {name:"",language:"fr",dark:false,read:[],completed:[],exercises:[],activity:[],feedback:[]}}}
function save(){localStorage.setItem("mindset-state",JSON.stringify(state));}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function logActivity(msg){state.activity.unshift({msg,date:new Date().toLocaleDateString()});state.activity=state.activity.slice(0,12);save();renderProgress()}
function renderCategories(){document.getElementById("categoryGrid").innerHTML=categories.map(c=>`<a href="#library" class="category-card ${c.cls}" data-category="${c.name}"><span class="emoji">${c.emoji}</span><strong>${c.name}</strong><small>${c.desc}</small></a>`).join("");document.querySelectorAll("[data-category]").forEach(el=>el.addEventListener("click",()=>{activeCategory=el.dataset.category;renderBooks()}))}
function renderFilters(){const cats=["Tous",...new Set(books.map(b=>b.category))];document.getElementById("filterRow").innerHTML=cats.map(c=>`<button class="filter-chip ${activeCategory===c?"active":""}" data-filter="${c}">${c}</button>`).join("");document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{activeCategory=b.dataset.filter;renderFilters();renderBooks()})}
function renderBooks(){const q=(document.getElementById("searchInput")?.value||"").toLowerCase();const list=books.filter(b=>(activeCategory==="Tous"||b.category===activeCategory)&&(b.title+" "+b.category+" "+b.desc).toLowerCase().includes(q));document.getElementById("bookGrid").innerHTML=list.length?list.map(b=>`<article class="book-card" data-book="${b.id}"><div class="book-cover">${MS_cover(b)}</div><h3>${esc(b.title)}</h3><p>${esc(b.desc)}</p><div class="book-meta"><span>${esc(b.category)} · ${b.pdfUrl?"PDF":bookContent(b.id)?"Livre complet":"Aperçu"}</span><span>${state.completed.includes(b.id)?"✓ Terminé":"Lire →"}</span></div></article>`).join(""):`<p>Aucun livre ne correspond à cette recherche.</p>`;document.querySelectorAll("[data-book]").forEach(el=>el.onclick=()=>openBook(el.dataset.book))}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function md(t){const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>");return String(t).replace(/\r/g,"").trim().split(/\n{2,}/).map(b=>{if(/^## /.test(b))return `<h3 class="ch-h">${inline(b.slice(3))}</h3>`;if(/^### /.test(b))return `<h4 class="ch-h2">${inline(b.slice(4))}</h4>`;if(/^> /.test(b))return `<blockquote>${inline(b.replace(/^> ?/gm,"").replace(/\n/g," "))}</blockquote>`;if(/^- /.test(b))return `<ul>${b.split("\n").map(l=>`<li>${inline(l.replace(/^- /,""))}</li>`).join("")}</ul>`;if(/^\d+\. /.test(b))return `<ol>${b.split("\n").map(l=>`<li>${inline(l.replace(/^\d+\. /,""))}</li>`).join("")}</ol>`;return `<p>${inline(b).replace(/\n/g,"<br>")}</p>`}).join("")}
function bookContent(id){const c=window.BOOKS_CONTENT&&window.BOOKS_CONTENT[id];return c&&c.chapters&&c.chapters.length?c:null}
function countWords(c){return c.chapters.reduce((n,ch)=>n+((ch.text||"")+" "+(ch.exercise||"")+" "+(ch.points||[]).join(" ")).split(/\s+/).filter(Boolean).length,0)+((c.intro||"").split(/\s+/).filter(Boolean).length)}
function openBook(id){const b=books.find(x=>x.id===id);if(!b)return;if(!state.read.includes(id))state.read.push(id);save();logActivity("Lecture ouverte : "+b.title);document.getElementById("readerContent").dataset.bookid=id;if(b.pdfUrl)renderPdfBook(id);else if(bookContent(id)){renderToc(id);const c=bookContent(id);const last=state.last[id];renderChapter(id,typeof last==="number"&&last>=0&&last<c.chapters.length?last:0);}else renderShortBook(id);document.getElementById("readerDialog").showModal()}
function renderShortBook(id){const b=books.find(x=>x.id===id);const questions=faq[id]||[];document.getElementById("readerContent").innerHTML=`${MS_coverPage(b,b.chapters.length,0)}<p class="small-note"><strong>Aperçu :</strong> la version complète de ce livre est en cours de rédaction.</p><h3>Dans ce livre</h3><ol>${b.chapters.map(c=>`<li>${esc(c)}</li>`).join("")}</ol><div class="chapter-body">${md(b.body)}</div><h3>Questions fréquentes</h3>${questions.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}<button class="primary-btn" data-act="complete">${state.completed.includes(id)?"Livre déjà terminé":"Marquer comme terminé ✓"}</button><p class="small-note">Contenu éducatif général : il ne remplace pas un accompagnement médical ou psychologique.</p>`}
function renderToc(id){const b=books.find(x=>x.id===id),c=bookContent(id),n=c.chapters.length,done=state.chapters[id]||[],last=state.last[id],words=countWords(c),faqs=c.faq||faq[id]||[];document.getElementById("readerContent").innerHTML=`${MS_coverPage(b,n,Math.round(words/200))}<p class="small-note">Environ ${words.toLocaleString("fr-FR")} mots</p><div class="progress-track"><span style="width:${Math.round(done.length/n*100)}%"></span></div><p class="small-note">${done.length}/${n} chapitres lus</p>${c.intro?`<div class="chapter-body">${md(c.intro)}</div>`:""}<h3>Sommaire</h3><div class="toc">${c.chapters.map((ch,i)=>`<button class="toc-item" data-act="ch" data-i="${i}"><span class="toc-num">${i+1}</span><span class="toc-title">${esc(ch.title)}</span><span class="toc-check">${done.includes(i)?"✓":""}</span></button>`).join("")}</div><button class="primary-btn" data-act="ch" data-i="${typeof last==="number"?last:0}">${typeof last==="number"?"Reprendre ma lecture":"Commencer la lecture"} →</button><h3>Questions fréquentes</h3>${faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}<p class="small-note">Contenu éducatif général : il ne remplace pas un accompagnement médical ou psychologique.</p>`;document.getElementById("readerDialog").scrollTop=0}
function renderChapter(id,i){const c=bookContent(id),n=c.chapters.length;if(i<0||i>=n)return;const ch=c.chapters[i],done=(state.chapters[id]||[]).includes(i);state.last[id]=i;save();document.getElementById("readerContent").innerHTML=`<button class="text-link toc-back" data-act="toc">← Sommaire</button><span class="eyebrow">CHAPITRE ${i+1} / ${n}</span><h2>${esc(ch.title)}</h2><div class="chapter-body">${md(ch.text)}</div>${ch.points&&ch.points.length?`<div class="key-points"><strong>À retenir</strong><ul>${ch.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></div>`:""}${ch.exercise?`<div class="exercise-box"><strong>Exercice pratique</strong>${md(ch.exercise)}</div>`:""}<button class="primary-btn" data-act="markread" data-i="${i}">${done?"Chapitre lu ✓ (annuler)":"Marquer ce chapitre comme lu ✓"}</button><div class="reader-nav"><button class="secondary-btn" data-act="ch" data-i="${i-1}" ${i===0?"disabled":""}>← Précédent</button><button class="secondary-btn" data-act="ch" data-i="${i+1}" ${i===n-1?"disabled":""}>Suivant →</button></div>`;document.getElementById("readerDialog").scrollTop=0}
function renderPdfBook(id){const b=books.find(x=>x.id===id);const ok=/^https:\/\//.test(b.pdfUrl||"");document.getElementById("readerContent").innerHTML=`${MS_coverPage(b,0,0)}${ok?`<a class="primary-btn pdf-open" href="${esc(b.pdfUrl)}" target="_blank" rel="noopener">Ouvrir le livre (PDF) →</a>`:""}<button class="secondary-btn" data-act="complete">${state.completed.includes(id)?"Livre déjà terminé":"Marquer comme terminé ✓"}</button><p class="small-note">Contenu éducatif général : il ne remplace pas un accompagnement médical ou psychologique.</p>`}
async function loadRemoteBooks(){const cfg=window.MINDSET_CONFIG;if(!cfg||!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY||!window.supabase)return;try{const sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);const {data,error}=await sb.from("library_books").select("*").eq("published",true).order("created_at",{ascending:false});if(error||!data)return;const base=cfg.SUPABASE_URL.replace(/\/$/,"")+"/storage/v1/object/public/library/";data.forEach(r=>{if(books.some(b=>b.id==="u_"+r.id))return;books.push({id:"u_"+r.id,title:r.title,category:r.category||"Bibliothèque",desc:r.description||"",author:r.author||"Mind-Set",chapters:[],body:"",pdfUrl:base+r.pdf_path,coverUrl:r.cover_path?base+r.cover_path:""})});renderFilters();renderBooks()}catch(e){console.warn("Bibliothèque en ligne indisponible",e)}}
function toggleChapter(id,i){const b=books.find(x=>x.id===id),c=bookContent(id),arr=state.chapters[id]=state.chapters[id]||[],k=arr.indexOf(i);if(k>=0){arr.splice(k,1);const j=state.completed.indexOf(id);if(j>=0)state.completed.splice(j,1);save()}else{arr.push(i);save();if(arr.length===c.chapters.length&&!state.completed.includes(id)){state.completed.push(id);save();logActivity("Livre terminé : "+b.title);toast("Bravo, tu as terminé ce livre !")}else{logActivity("Chapitre lu : "+b.title+" — "+(i+1));toast("Chapitre enregistré.")}}renderBooks();renderChapter(id,i)}
document.getElementById("readerContent").addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t||t.disabled)return;const rc=document.getElementById("readerContent"),id=rc.dataset.bookid,act=t.dataset.act,i=+t.dataset.i;if(act==="toc")renderToc(id);else if(act==="ch")renderChapter(id,i);else if(act==="markread")toggleChapter(id,i);else if(act==="complete"){const b=books.find(x=>x.id===id);if(!state.completed.includes(id)){state.completed.push(id);save();logActivity("Livre terminé : "+b.title);toast("Lecture enregistrée.");renderBooks();(b.pdfUrl?renderPdfBook:renderShortBook)(id)}else toast("Ce livre est déjà terminé.")}});
document.getElementById("closeReader").addEventListener("click",()=>{const id=document.getElementById("readerContent").dataset.bookid;renderBooks()});
function renderGuides(){document.getElementById("guideGrid").innerHTML=guides.map((g,i)=>`<article class="guide-card" data-guide="${i}"><div class="guide-icon">${g.icon}</div><h3>${g.title}</h3><p>${g.desc}</p><span class="text-link">Lire le guide →</span></article>`).join("");document.querySelectorAll("[data-guide]").forEach(el=>el.onclick=()=>{const g=guides[+el.dataset.guide];document.getElementById("readerContent").innerHTML=`<span class="eyebrow">GUIDE PRATIQUE</span><h2>${g.title}</h2><p>${g.desc}</p><div class="chapter-body">${md(g.body)}</div>`;document.getElementById("readerDialog").showModal()})}
function renderExercises(){document.getElementById("exerciseList").innerHTML=exercises.map((e,i)=>`<div class="exercise-item"><span class="exercise-icon">${e.icon}</span><div><strong>${e.title}</strong><p>${e.desc} · ${e.time}</p></div><button data-ex="${i}">${state.exercises.includes(i)?"Terminé ✓":"Valider"}</button></div>`).join("");document.querySelectorAll("[data-ex]").forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.ex;if(!state.exercises.includes(i)){state.exercises.push(i);save();logActivity("Exercice terminé : "+exercises[i].title);toast("Exercice enregistré.");renderExercises()}else toast("Déjà validé.")})}
const quiz=[{q:"Quel est un premier pas utile pour mieux se connaître ?",o:["Se comparer à tout le monde","Observer ses besoins et ses réactions","Éviter toute émotion"],a:1,why:"L'observation aide à reconnaître ses besoins et ses habitudes."},{q:"Que faire face à une émotion intense ?",o:["Prendre une pause et la nommer","Réagir immédiatement","La nier systématiquement"],a:0,why:"Identifier l'émotion peut aider à choisir une réponse plus adaptée."},{q:"Quelle méthode aide à mémoriser ?",o:["Ne jamais réviser","Relire uniquement une fois","Se tester et espacer les révisions"],a:2,why:"Le rappel actif et les révisions espacées soutiennent l'apprentissage."}];
function startQuiz(){quizIndex=0;quizScore=0;showQuestion()}
function showQuestion(){const area=document.getElementById("quizArea");if(quizIndex>=quiz.length){area.innerHTML=`<h3>Résultat : ${quizScore}/${quiz.length}</h3><p>Le quiz est terminé. Reviens aux livres pour approfondir les notions.</p><button class="primary-btn" onclick="startQuiz()">Recommencer</button>`;logActivity("Quiz terminé : "+quizScore+"/"+quiz.length);return}const q=quiz[quizIndex];area.innerHTML=`<p><b>Question ${quizIndex+1}/${quiz.length}</b> — ${q.q}</p>${q.o.map((o,i)=>`<button class="quiz-option" data-answer="${i}">${o}</button>`).join("")}`;document.querySelectorAll("[data-answer]").forEach(btn=>btn.onclick=()=>{const correct=+btn.dataset.answer===q.a;if(correct)quizScore++;area.innerHTML=`<p><b>${correct?"Bonne réponse.":"Pas tout à fait."}</b> ${q.why}</p><button class="primary-btn" id="nextQuestion">Continuer →</button>`;document.getElementById("nextQuestion").onclick=()=>{quizIndex++;showQuestion()}})}
function renderProgress(){document.getElementById("booksRead").textContent=state.completed.length;document.getElementById("readCount").textContent=state.read.length;document.getElementById("exerciseCount").textContent=state.exercises.length;document.getElementById("activityList").innerHTML=state.activity.length?state.activity.map(a=>`<p>• ${a.msg} <small>— ${a.date}</small></p>`).join(""):"<p>Ton activité apparaîtra ici.</p>"}
function renderProfile(){document.getElementById("profileName").textContent=state.name||"Utilisateur";document.getElementById("nameInput").value=state.name||"";document.getElementById("languageSelect").value=state.language||"fr";document.getElementById("darkToggle").checked=!!state.dark;document.body.classList.toggle("dark",!!state.dark)}
function navigate(){const id=location.hash.replace("#","")||"home";document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".nav-item").forEach(a=>a.classList.toggle("active",a.dataset.nav===id));if(id==="progress")renderProgress();if(id==="profile")renderProfile();window.scrollTo(0,0)}
window.addEventListener("hashchange",navigate);
document.getElementById("searchInput").addEventListener("input",renderBooks);document.getElementById("searchClear").onclick=()=>{document.getElementById("searchInput").value="";renderBooks()};
document.getElementById("startQuiz").onclick=startQuiz;
document.getElementById("closeReader").onclick=()=>document.getElementById("readerDialog").close();
document.getElementById("closeFeedback").onclick=()=>document.getElementById("feedbackDialog").close();
document.getElementById("profileForm").onsubmit=e=>{e.preventDefault();state.name=document.getElementById("nameInput").value.trim();state.language=document.getElementById("languageSelect").value;save();renderProfile();toast("Profil enregistré sur cet appareil.")};
document.getElementById("darkToggle").onchange=e=>{state.dark=e.target.checked;save();document.body.classList.toggle("dark",state.dark)};
document.getElementById("feedbackBtn").onclick=()=>{if(state.completed.length<2){toast("Termine au moins deux livres pour débloquer l'avis général.");return}document.getElementById("feedbackDialog").showModal()};
document.getElementById("feedbackForm").onsubmit=e=>{e.preventDefault();state.feedback.push({rating:+document.getElementById("feedbackRating").value,text:document.getElementById("feedbackText").value,date:new Date().toISOString()});save();document.getElementById("feedbackDialog").close();toast("Merci pour ton avis.");};
document.getElementById("notificationBtn").onclick=()=>toast("Les préférences de rappel sont disponibles dans ton profil.");
document.getElementById("profileShortcut").onclick=()=>location.hash="#profile";
document.getElementById("readingReminder").onchange=e=>toast(e.target.checked?"Rappel activé (préférence enregistrée après configuration).":"Rappel désactivé.");
document.getElementById("quoteReminder").onchange=e=>toast(e.target.checked?"Pensée du jour activée.":"Pensée du jour désactivée.");
document.getElementById("dailyQuote").textContent=quotes[new Date().getDate()%quotes.length];
function setupInstall(){const btn=document.getElementById("installBtn");window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;btn.hidden=false});btn.onclick=async()=>{if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;btn.hidden=true}else if(/iphone|ipad|ipod/i.test(navigator.userAgent)){toast("Sur iPhone : ouvre Partager dans Safari, puis « Sur l’écran d’accueil ».")}else toast("Si l'installation n'est pas proposée, ouvre le menu du navigateur puis « Installer l'application ».")};window.addEventListener("appinstalled",()=>{btn.hidden=true;toast("Mind-Set a été installé.")});if(window.matchMedia("(display-mode: standalone)").matches)btn.hidden=true}
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
renderCategories();renderFilters();renderBooks();renderGuides();renderExercises();renderProgress();renderProfile();navigate();setupInstall();
loadRemoteBooks();
/* Mind-Set — application (interface). Chargée avant auth.js ; démarrée par MS.start() après connexion. */
window.MS = window.MS || {};
(function () {
  "use strict";
  var D = MS.data, Store = MS.store;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
  var wc = function (s) { return (s || "").split(/\s+/).filter(Boolean).length; };

  /* ---------- Texte (mini-markdown sûr) ---------- */
  function inline(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>"); }
  function md(text) {
    return String(text || "").replace(/\r/g, "").trim().split(/\n{2,}/).map(function (b) {
      if (/^## /.test(b)) return '<h3 class="ch-h">' + inline(b.slice(3)) + "</h3>";
      if (/^### /.test(b)) return '<h4 class="ch-h2">' + inline(b.slice(4)) + "</h4>";
      if (/^> /.test(b)) return "<blockquote>" + inline(b.replace(/^> ?/gm, "").replace(/\n/g, " ")) + "</blockquote>";
      if (/^\s*- /.test(b)) return "<ul>" + b.split("\n").map(function (l) { return "<li>" + inline(l.replace(/^\s*- /, "")) + "</li>"; }).join("") + "</ul>";
      if (/^\d+\. /.test(b)) return "<ol>" + b.split("\n").map(function (l) { return "<li>" + inline(l.replace(/^\d+\. /, "")) + "</li>"; }).join("") + "</ol>";
      if (/^\|/.test(b)) {
        var rows = b.split("\n").filter(function (l) { return !/^\|\s*-/.test(l); }).map(function (l) { return l.replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); }); });
        return '<div class="tablewrap"><table><thead><tr>' + rows[0].map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          rows.slice(1).map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      }
      return "<p>" + inline(b).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  /* ---------- Livres ---------- */
  var remote = [];
  function catName(id) { var c = D.categories.filter(function (x) { return x.id === id; })[0]; return c ? tx(c.name) : ""; }
  function content(id) { var C = window.BOOKS_CONTENT || {}; return (C[I18N.lang] || {})[id] || (C.fr || {})[id] || null; }
  function hasLang(id) { return !!(((window.BOOKS_CONTENT || {})[I18N.lang] || {})[id]); }
  function allBooks() {
    var local = D.books.filter(function (b) { return content(b.id); }).map(function (b) {
      return { id: b.id, cat: b.cat, title: tx(b.title), tag: tx(b.tag), desc: tx(b.desc), category: catName(b.cat), author: "Mind-Set" };
    });
    return local.concat(remote);
  }
  function bookById(id) { return allBooks().filter(function (b) { return b.id === id; })[0]; }
  function words(c) { return wc(c.intro) + c.chapters.reduce(function (n, ch) { return n + wc(ch.text) + wc(ch.exercise) + (ch.points || []).reduce(function (m, p) { return m + wc(p); }, 0); }, 0); }
  function mins(c) { return Math.max(1, Math.round(words(c) / 200)); }
  function statusOf(b) {
    var p = Store.prog(b.id), c = content(b.id);
    if (p.completed) return '<span class="badge ok">✓ ' + t("done") + "</span>";
    if (c && p.chapters.length) return '<span class="badge">' + p.chapters.length + "/" + c.chapters.length + "</span>";
    return "";
  }
  function bookCard(b) {
    return '<a class="book" href="#/book/' + esc(b.id) + '"><div class="cover">' + MS_cover(b) + "</div><h3>" + esc(b.title) + '</h3><p class="meta">' + esc(b.category) + " " + statusOf(b) + "</p></a>";
  }
  function coverPage(b, stats) {
    return '<div class="cover-page"><div class="cover-big">' + MS_cover(b) + '</div><h1 class="cover-title">' + esc(b.title) + '</h1><p class="cover-author">' + t("by") + " <strong>" + esc(b.author || "Mind-Set") + '</strong></p><div class="cover-stats">' +
      stats.map(function (s) { return "<span>" + s + "</span>"; }).join("") + '</div><p class="cover-desc">' + esc(b.desc) + "</p></div>";
  }

  /* ---------- Outils d'interface ---------- */
  function view(html) { $("#view").innerHTML = html; window.scrollTo(0, 0); }
  function toast(msg) { var el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 2800); }
  function stars(n) { var s = ""; for (var i = 1; i <= 5; i++) s += i <= n ? "★" : "☆"; return s; }
  function dateFmt(iso) { try { return new Date(iso).toLocaleDateString(I18N.lang === "en" ? "en-GB" : "fr-FR"); } catch (e) { return ""; } }
  function applyTheme() { document.documentElement.dataset.theme = Store.state.theme === "dark" ? "dark" : "light"; }
  var NAV = [["home", "⌂", "nav.home"], ["library", "📚", "nav.library"], ["exercises", "✍️", "nav.exercises"], ["progress", "📈", "nav.progress"], ["profile", "👤", "nav.profile"]];
  function buildShell() {
    document.documentElement.lang = I18N.lang;
    document.title = "Mind-Set";
    $("#tabbar").innerHTML = NAV.map(function (n) { return '<a href="#/' + n[0] + '" data-tab="' + n[0] + '"><span aria-hidden="true">' + n[1] + "</span><b>" + t(n[2]) + "</b></a>"; }).join("");
    var nm = (Store.profile.full_name || Store.user.email || "?").trim();
    $("#avatar").textContent = nm.charAt(0).toUpperCase();
    $("#avatar").setAttribute("aria-label", t("nav.profile"));
  }
  function setTab(hash) {
    var m = /^#\/([a-z]+)/.exec(hash), p = m ? m[1] : "home";
    var map = { book: "library", read: "library", guide: "home", guides: "home", quiz: "home", exercise: "exercises" };
    var tab = map[p] || p;
    document.querySelectorAll("#tabbar a").forEach(function (a) { a.classList.toggle("on", a.dataset.tab === tab); });
  }

  /* ---------- Accueil ---------- */
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; if (MS.running && /^#\/(home)?$/.test(location.hash)) route(); });
  function standalone() { return matchMedia("(display-mode: standalone)").matches || navigator.standalone; }
  function ios() { return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream; }
  function installCard() {
    if (standalone()) return "";
    if (deferred) return '<div class="card install"><div><b>' + t("install.title") + "</b><p>" + t("install.text") + '</p></div><button class="btn gold" data-act="install">' + t("install.btn") + "</button></div>";
    if (ios()) return '<div class="card install"><div><b>' + t("install.title") + "</b><p>" + t("install.ios") + "</p></div></div>";
    return "";
  }
  function home() {
    var st = Store.state, first = (Store.profile.full_name || "").split(" ")[0];
    var q = D.quotes[new Date().getDate() % D.quotes.length];
    var cont = st.lastBook && bookById(st.lastBook), cta;
    if (cont && !Store.prog(cont.id).completed && content(cont.id) && !cont.pdfUrl) cta = '<a class="btn gold" href="#/read/' + esc(cont.id) + "/" + (st.last[cont.id] || 0) + '">' + t("home.continue") + " · " + esc(cont.title) + "</a>";
    else cta = '<a class="btn gold" href="#/library">' + t("home.explore") + "</a>";
    var rec = allBooks().filter(function (b) { return !Store.prog(b.id).completed; }).slice(0, 4);
    view('<section class="hero"><p class="eyebrow">' + t("home.eyebrow") + "</p><h1>" + t("home.hello", { name: esc(first) }) + "</h1><p>" + esc(tx(q)) + "</p>" + cta + "</section>" + installCard() +
      '<section class="quick"><a class="card q" href="#/guides"><span>🧭</span><b>' + t("nav.guides") + '</b></a><a class="card q" href="#/quiz"><span>🧩</span><b>' + t("nav.quiz") + '</b></a><a class="card q" href="#/exercises"><span>✍️</span><b>' + t("nav.exercises") + "</b></a></section>" +
      (rec.length ? "<h2>" + t("home.forYou") + '</h2><div class="hrow">' + rec.map(bookCard).join("") + "</div>" : "") +
      "<h2>" + t("home.categories") + '</h2><div class="cats">' + D.categories.map(function (c) {
        return '<a class="cat" href="#/library" data-act="cat" data-v="' + esc(tx(c.name)) + '"><span>' + c.emoji + "</span><b>" + esc(tx(c.name)) + "</b><small>" + esc(tx(c.sub)) + "</small></a>";
      }).join("") + "</div>");
  }

  /* ---------- Bibliothèque ---------- */
  var libCat = "all", libQ = "";
  function chips() {
    var cats = [], seen = {};
    allBooks().forEach(function (b) { if (b.category && !seen[b.category]) { seen[b.category] = 1; cats.push(b.category); } });
    var list = [["all", t("lib.all")], ["fav", "♥ " + t("lib.fav")]].concat(cats.map(function (c) { return [c, c]; }));
    return list.map(function (c) { return '<button class="chip ' + (libCat === c[0] ? "on" : "") + '" data-act="cat" data-v="' + esc(c[0]) + '">' + esc(c[1]) + "</button>"; }).join("");
  }
  function drawGrid() {
    var q = norm(libQ), fav = Store.state.favorites;
    var list = allBooks().filter(function (b) {
      if (libCat === "fav" && fav.indexOf(b.id) < 0) return false;
      if (libCat !== "all" && libCat !== "fav" && b.category !== libCat) return false;
      return !q || norm([b.title, b.desc, b.tag, b.category].join(" ")).indexOf(q) >= 0;
    });
    $("#grid").innerHTML = list.length ? list.map(bookCard).join("") : '<p class="empty">' + t("lib.empty") + "</p>";
  }
  function library() {
    view("<h1>" + t("lib.title") + '</h1><input id="q" class="search" type="search" placeholder="' + esc(t("lib.search")) + '" value="' + esc(libQ) + '" aria-label="' + esc(t("lib.search")) + '"><div class="chips" id="chips">' + chips() + '</div><div class="grid" id="grid"></div>');
    drawGrid();
    $("#q").addEventListener("input", function (e) { libQ = e.target.value; drawGrid(); });
  }

  /* ---------- Page d'un livre ---------- */
  function bookPage(id) {
    var b = bookById(id); if (!b) return notFound();
    var c = content(id), p = Store.prog(id), isFav = Store.state.favorites.indexOf(id) >= 0, html = "", stats = [];
    if (b.pdfUrl) {
      html = coverPage(b, ["<b>PDF</b>", "<b>" + esc(b.category) + "</b>"]) +
        (/^https:\/\//.test(b.pdfUrl) ? '<a class="btn gold block" href="' + esc(b.pdfUrl) + '" target="_blank" rel="noopener">' + t("book.openPdf") + " →</a>" : "") +
        '<button class="btn ghost block" data-act="simple" data-id="' + esc(id) + '">' + (p.completed ? "✓ " + t("book.completedUndo") : t("book.markDone")) + "</button>";
    } else {
      stats = ["<b>" + c.chapters.length + "</b> " + t("chapters"), "<b>≈ " + mins(c) + "</b> min", "<b>" + esc(b.category) + "</b>"];
      var idx = Store.state.last[id], started = p.chapters.length > 0 || typeof idx === "number";
      html = coverPage(b, stats) +
        (!hasLang(id) && I18N.lang !== "fr" ? '<p class="notice">' + t("book.frOnly") + "</p>" : "") +
        '<div class="progress"><span style="width:' + Math.round(p.chapters.length / c.chapters.length * 100) + '%"></span></div><p class="muted small">' + t("book.progress", { a: p.chapters.length, b: c.chapters.length }) + (p.completed ? " · ✓ " + t("done") : "") + "</p>" +
        '<a class="btn gold block" href="#/read/' + esc(id) + "/" + (typeof idx === "number" ? idx : 0) + '">' + (started ? t("book.resume") : t("book.start")) + " →</a>" +
        (c.intro ? '<div class="chapter-body">' + md(c.intro) + "</div>" : "") +
        "<h2>" + t("book.toc") + '</h2><div class="toc">' + c.chapters.map(function (ch, i) {
          return '<a class="toc-item" href="#/read/' + esc(id) + "/" + i + '"><span class="num">' + (i + 1) + "</span><span class=\"ttl\">" + esc(ch.title) + '</span><span class="chk">' + (p.chapters.indexOf(i) >= 0 ? "✓" : "") + "</span></a>";
        }).join("") + "</div>" +
        (c.faq && c.faq.length ? "<h2>" + t("book.faq") + "</h2>" + c.faq.map(function (f) { return "<details><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("") : "");
    }
    view('<a class="back" href="#/library">← ' + t("back") + "</a>" + html +
      '<button class="btn ghost block" data-act="fav" data-id="' + esc(id) + '">' + (isFav ? "♥ " + t("book.unfav") : "♡ " + t("book.fav")) + "</button>" +
      '<section id="reviews" class="reviews"></section><p class="muted small">' + t("legal.edu") + "</p>");
    loadReviews(id);
  }

  /* ---------- Lecteur ---------- */
  function reader(id, i) {
    var b = bookById(id), c = content(id); i = +i;
    if (!b || !c || b.pdfUrl || !(i >= 0 && i < c.chapters.length)) return notFound();
    var ch = c.chapters[i], n = c.chapters.length, done = Store.prog(id).chapters.indexOf(i) >= 0;
    Store.state.last[id] = i; Store.state.lastBook = id; Store.save();
    view('<a class="back" href="#/book/' + esc(id) + '">← ' + esc(b.title) + '</a><div class="progress"><span style="width:' + Math.round((i + 1) / n * 100) + '%"></span></div>' +
      '<p class="eyebrow">' + t("read.chapter", { a: i + 1, b: n }) + "</p><h1>" + esc(ch.title) + "</h1>" +
      (!hasLang(id) && I18N.lang !== "fr" ? '<p class="notice">' + t("book.frOnly") + "</p>" : "") +
      '<div class="chapter-body">' + md(ch.text) + "</div>" +
      ((ch.points || []).length ? '<div class="key-points"><b>' + t("read.points") + "</b><ul>" + ch.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>" : "") +
      (ch.exercise ? '<div class="exercise-box"><b>' + t("read.exercise") + "</b>" + md(ch.exercise) + "</div>" : "") +
      '<button class="btn ' + (done ? "ghost" : "gold") + ' block" data-act="mark" data-id="' + esc(id) + '" data-i="' + i + '">' + (done ? "✓ " + t("read.readUndo") : t("read.markRead")) + "</button>" +
      '<div class="nav2">' + (i > 0 ? '<a class="btn ghost" href="#/read/' + esc(id) + "/" + (i - 1) + '">← ' + t("read.prev") + "</a>" : "<span></span>") +
      (i < n - 1 ? '<a class="btn ghost" href="#/read/' + esc(id) + "/" + (i + 1) + '">' + t("read.next") + " →</a>" : '<a class="btn ghost" href="#/book/' + esc(id) + '">' + t("read.finish") + "</a>") + "</div>");
  }

  /* ---------- Avis ---------- */
  function reviewForm(kind, id, mine) {
    var r = mine ? mine.rating : 0, sid = id ? ' data-id="' + esc(id) + '"' : "";
    var st = "";
    for (var k = 1; k <= 5; k++) st += '<label class="star ' + (k <= r ? "on" : "") + '"><input type="radio" name="rating" value="' + k + '"' + (k === r ? " checked" : "") + ' aria-label="' + k + '">★</label>';
    return '<form class="reviewform" data-form="review" data-kind="' + kind + '"' + sid + '><b>' + (mine ? t("rev.edit") : t("rev.write")) + '</b><div class="stars">' + st + '</div><textarea maxlength="1000" placeholder="' + esc(t("rev.placeholder")) + '">' + esc(mine ? mine.comment : "") + '</textarea><div class="row"><button class="btn gold" type="submit">' + t("rev.send") + "</button>" +
      (mine ? '<button class="btn ghost" type="button" data-act="delReview" data-kind="' + kind + '"' + sid + ">" + t("rev.delete") + "</button>" : "") + "</div></form>";
  }
  async function loadReviews(id) {
    var box = $("#reviews"); if (!box) return;
    var uid = Store.user.id;
    var r = await Store.sb.from("book_reviews").select("id,user_id,rating,comment,author_name,created_at").eq("book_id", id).order("created_at", { ascending: false }).limit(40);
    box = $("#reviews"); if (!box) return;
    if (r.error) { box.innerHTML = ""; return; }
    var data = r.data || [], mine = data.filter(function (x) { return x.user_id === uid; })[0], others = data.filter(function (x) { return x.user_id !== uid; });
    var avg = data.length ? data.reduce(function (a, x) { return a + x.rating; }, 0) / data.length : 0;
    var form = Store.prog(id).completed ? reviewForm("book", id, mine) : '<p class="notice">' + t("rev.lockedBook") + "</p>";
    box.innerHTML = "<h2>" + t("rev.title") + "</h2>" + (data.length ? '<p class="avg"><span class="gold">★</span> ' + avg.toFixed(1) + " · " + t("rev.count", { n: data.length }) + "</p>" : '<p class="muted">' + t("rev.none") + "</p>") + form +
      others.map(function (x) {
        return '<div class="rev"><div class="rh"><b>' + esc(x.author_name || "—") + '</b><span class="gold">' + stars(x.rating) + '</span></div>' + (x.comment ? "<p>" + esc(x.comment) + "</p>" : "") + '<div class="rf"><small>' + dateFmt(x.created_at) + '</small><button class="link" data-act="report" data-id="' + esc(x.id) + '">' + t("rev.report") + "</button></div></div>";
      }).join("");
  }

  /* ---------- Guides ---------- */
  function guides() {
    view("<h1>" + t("nav.guides") + "</h1><p class=\"muted\">" + t("guides.sub") + '</p><div class="list">' + D.guides.map(function (g, i) {
      return '<a class="card row-item" href="#/guide/' + i + '"><span class="ico">' + g.icon + "</span><div><b>" + esc(tx(g.title)) + "</b><p>" + esc(tx(g.desc)) + "</p></div></a>";
    }).join("") + "</div>");
  }
  function guideDetail(i) {
    var g = D.guides[+i]; if (!g) return notFound();
    view('<a class="back" href="#/guides">← ' + t("back") + "</a><h1>" + g.icon + " " + esc(tx(g.title)) + "</h1><p class=\"muted\">" + esc(tx(g.desc)) + '</p><ol class="steps">' +
      tx(g.steps).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ol><div class="key-points"><b>' + t("guide.tip") + "</b><p>" + esc(tx(g.tip)) + '</p></div><p class="muted small">' + t("legal.edu") + "</p>");
  }

  /* ---------- Exercices ---------- */
  function exercises() {
    view("<h1>" + t("nav.exercises") + "</h1><p class=\"muted\">" + t("ex.sub") + '</p><div class="list">' + D.exercises.map(function (e, i) {
      var n = ((Store.state.exercises[e.id] || {}).entries || []).length;
      return '<a class="card row-item" href="#/exercise/' + i + '"><span class="ico">' + e.icon + "</span><div><b>" + esc(tx(e.title)) + "</b><p>" + esc(tx(e.desc)) + '</p><small>' + t("ex.minutes", { n: e.minutes }) + (n ? " · " + t("ex.done", { n: n }) : "") + "</small></div></a>";
    }).join("") + "</div>");
  }
  function exerciseDetail(i) {
    var e = D.exercises[+i]; if (!e) return notFound();
    var entries = (Store.state.exercises[e.id] || {}).entries || [];
    view('<a class="back" href="#/exercises">← ' + t("back") + "</a><h1>" + e.icon + " " + esc(tx(e.title)) + "</h1><p class=\"muted\">" + esc(tx(e.desc)) + " · " + t("ex.minutes", { n: e.minutes }) + '</p><ol class="steps">' +
      tx(e.prompts).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + '</ol><form data-form="exercise" data-id="' + esc(e.id) + '"><label class="lbl">' + t("ex.yourAnswer") + '<textarea maxlength="4000" required placeholder="' + esc(t("ex.placeholder")) + '"></textarea></label><button class="btn gold block" type="submit">' + t("ex.save") + "</button></form>" +
      (entries.length ? "<h2>" + t("ex.history") + "</h2>" + entries.slice(0, 3).map(function (x) { return '<div class="rev"><small>' + dateFmt(x.d) + "</small><p>" + esc(x.t) + "</p></div>"; }).join("") : ""));
  }

  /* ---------- Quiz ---------- */
  var qz = null;
  function quiz() {
    if (!qz) {
      var best = Store.state.quiz.reduce(function (m, r) { return Math.max(m, r.s); }, 0);
      return view("<h1>" + t("nav.quiz") + "</h1><p class=\"muted\">" + t("quiz.sub", { n: D.quiz.length }) + '</p><button class="btn gold block" data-act="qstart">' + t("quiz.start") + "</button>" +
        (Store.state.quiz.length ? '<p class="muted">' + t("quiz.best", { s: best, n: D.quiz.length }) + "</p>" : ""));
    }
    if (qz.i >= D.quiz.length) {
      var pct = Math.round(qz.score / D.quiz.length * 100);
      return view("<h1>" + t("quiz.result") + '</h1><div class="card score"><b>' + qz.score + " / " + D.quiz.length + "</b><span>" + pct + " %</span></div><p>" + t(pct >= 75 ? "quiz.great" : pct >= 50 ? "quiz.good" : "quiz.keep") + '</p><button class="btn gold block" data-act="qstart">' + t("quiz.retry") + '</button><a class="btn ghost block" href="#/home">' + t("quiz.home") + "</a>");
    }
    var q = D.quiz[qz.i], opts = tx(q.o);
    view('<p class="eyebrow">' + t("quiz.question", { a: qz.i + 1, b: D.quiz.length }) + '</p><div class="progress"><span style="width:' + Math.round(qz.i / D.quiz.length * 100) + '%"></span></div><h2>' + esc(tx(q.q)) + '</h2><div class="opts">' +
      opts.map(function (o, k) {
        var cls = qz.picked == null ? "" : k === q.a ? " right" : k === qz.picked ? " wrong" : "";
        return '<button class="opt' + cls + '" data-act="ans" data-k="' + k + '"' + (qz.picked != null ? " disabled" : "") + ">" + esc(o) + "</button>";
      }).join("") + "</div>" +
      (qz.picked != null ? '<div class="key-points"><b>' + (qz.picked === q.a ? t("quiz.correct") : t("quiz.wrong")) + "</b><p>" + esc(tx(q.x)) + '</p></div><button class="btn gold block" data-act="qnext">' + (qz.i === D.quiz.length - 1 ? t("quiz.see") : t("quiz.next")) + "</button>" : ""));
  }

  /* ---------- Progression ---------- */
  function progress() {
    var books = allBooks(), done = books.filter(function (b) { return Store.prog(b.id).completed; }).length;
    var chapters = books.reduce(function (n, b) { return n + Store.prog(b.id).chapters.length; }, 0);
    var exs = Object.keys(Store.state.exercises).reduce(function (n, k) { return n + (Store.state.exercises[k].entries || []).length; }, 0);
    var qs = Store.state.quiz, avg = qs.length ? Math.round(qs.reduce(function (a, r) { return a + r.s / r.n; }, 0) / qs.length * 100) : 0;
    view("<h1>" + t("nav.progress") + '</h1><div class="stats"><div class="card"><b>' + done + "/" + books.length + "</b><span>" + t("prog.books") + '</span></div><div class="card"><b>' + chapters + "</b><span>" + t("prog.chapters") + '</span></div><div class="card"><b>' + exs + "</b><span>" + t("prog.exercises") + '</span></div><div class="card"><b>' + (qs.length ? avg + " %" : "—") + "</b><span>" + t("prog.quiz") + "</span></div></div>" +
      "<h2>" + t("prog.byBook") + "</h2>" + books.map(function (b) {
        var c = content(b.id), p = Store.prog(b.id), pct = c && !b.pdfUrl ? Math.round(p.chapters.length / c.chapters.length * 100) : (p.completed ? 100 : 0);
        return '<a class="card prow" href="#/book/' + esc(b.id) + '"><div><b>' + esc(b.title) + '</b><div class="progress"><span style="width:' + pct + '%"></span></div></div><span>' + (p.completed ? "✓" : pct + "%") + "</span></a>";
      }).join("") +
      (qs.length ? "<h2>" + t("prog.quizHistory") + "</h2>" + qs.slice(-5).reverse().map(function (r) { return '<div class="rev"><small>' + dateFmt(r.d) + "</small><p>" + r.s + " / " + r.n + "</p></div>"; }).join("") : ""));
  }

  /* ---------- Profil ---------- */
  async function profile() {
    var st = Store.state, uid = Store.user.id, dark = st.theme === "dark", mine = null;
    view("<h1>" + t("nav.profile") + "</h1><p class=\"muted\">" + esc(Store.user.email) + '</p>' +
      '<form class="card" data-form="name"><label class="lbl">' + t("prof.name") + '<input id="pname" type="text" maxlength="60" minlength="2" required value="' + esc(Store.profile.full_name) + '"></label><button class="btn gold" type="submit">' + t("prof.saveName") + "</button></form>" +
      '<div class="card"><b>' + t("prof.lang") + '</b><div class="row"><button class="chip ' + (I18N.lang === "fr" ? "on" : "") + '" data-act="lang" data-v="fr">Français</button><button class="chip ' + (I18N.lang === "en" ? "on" : "") + '" data-act="lang" data-v="en">English</button></div>' +
      '<b>' + t("prof.theme") + '</b><div class="row"><button class="chip ' + (!dark ? "on" : "") + '" data-act="theme" data-v="light">' + t("prof.light") + '</button><button class="chip ' + (dark ? "on" : "") + '" data-act="theme" data-v="dark">' + t("prof.dark") + "</button></div></div>" +
      '<div class="card" id="siteReview"><b>' + t("prof.reviewTitle") + '</b><p class="muted small">' + t("prof.reviewSub") + '</p><div id="srBox"></div></div>' +
      installCard() +
      '<div class="card"><button class="btn ghost block" data-act="logout">' + t("prof.logout") + '</button><button class="btn danger block" data-act="delete">' + t("prof.delete") + '</button><p class="muted small">' + t("prof.deleteNote") + "</p></div>" +
      '<p class="muted small center">Mind-Set v' + MS.VERSION + " · " + t("legal.edu") + "</p>");
    var r = await Store.sb.from("site_reviews").select("rating,comment").eq("user_id", uid).maybeSingle();
    mine = r.data; var box = $("#srBox"); if (!box) return;
    box.innerHTML = Store.completedCount() >= 2 ? reviewForm("site", null, mine) : '<p class="notice">' + t("rev.lockedSite", { n: Store.completedCount() }) + "</p>";
  }

  function notFound() { view('<h1>' + t("nf.title") + '</h1><p class="muted">' + t("nf.text") + '</p><a class="btn gold" href="#/home">' + t("nf.back") + "</a>"); }

  /* ---------- Routeur ---------- */
  var routes = [
    [/^#\/home$/, home], [/^#\/library$/, library], [/^#\/book\/(.+)$/, bookPage], [/^#\/read\/([^/]+)\/(\d+)$/, reader],
    [/^#\/guides$/, guides], [/^#\/guide\/(\d+)$/, guideDetail], [/^#\/exercises$/, exercises], [/^#\/exercise\/(\d+)$/, exerciseDetail],
    [/^#\/quiz$/, function () { qz = null; quiz(); }], [/^#\/progress$/, progress], [/^#\/profile$/, profile]
  ];
  function route() {
    var h = location.hash || "#/home";
    for (var k = 0; k < routes.length; k++) {
      var m = routes[k][0].exec(h);
      if (m) { setTab(h); routes[k][1].apply(null, m.slice(1).map(decodeURIComponent)); return; }
    }
    location.replace("#/home");
  }
  window.addEventListener("hashchange", function () { if (MS.running) route(); });

  /* ---------- Actions ---------- */
  async function setLang(l) {
    I18N.set(l); Store.profile.lang = l; libCat = "all";
    Store.sb.from("profiles").update({ lang: l }).eq("id", Store.user.id).then(function () {});
    buildShell(); route();
  }
  document.addEventListener("click", async function (e) {
    var el = e.target.closest("[data-act]"); if (!el || !MS.running) return;
    var a = el.dataset.act, id = el.dataset.id;
    try {
      if (a === "cat") { libCat = el.dataset.v; if (location.hash === "#/library") { $("#chips").innerHTML = chips(); drawGrid(); } }
      else if (a === "fav") { var f = Store.state.favorites, k = f.indexOf(id); if (k >= 0) f.splice(k, 1); else f.push(id); Store.save(); bookPage(id); }
      else if (a === "mark") {
        var i = +el.dataset.i, was = Store.prog(id).completed, y = window.scrollY;
        el.disabled = true;
        var p = await Store.mark(id, i, Store.prog(id).chapters.indexOf(i) < 0);
        reader(id, i); window.scrollTo(0, y);
        if (p.completed && !was) toast(t("read.bookDone"));
      }
      else if (a === "simple") { var pp = await Store.completeSimple(id, !Store.prog(id).completed); bookPage(id); toast(pp.completed ? t("read.bookDone") : t("read.saved")); }
      else if (a === "install") { if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; route(); } }
      else if (a === "qstart") { qz = { i: 0, score: 0, picked: null }; quiz(); }
      else if (a === "ans") { var q = D.quiz[qz.i]; qz.picked = +el.dataset.k; if (qz.picked === q.a) qz.score++; quiz(); }
      else if (a === "qnext") {
        qz.i++; qz.picked = null;
        if (qz.i >= D.quiz.length) { Store.state.quiz.push({ d: new Date().toISOString(), s: qz.score, n: D.quiz.length }); if (Store.state.quiz.length > 50) Store.state.quiz.shift(); Store.save(); }
        quiz();
      }
      else if (a === "report") { var rr = await Store.sb.from("review_reports").insert({ review_id: id, user_id: Store.user.id }); toast(rr.error && rr.error.code !== "23505" ? t("err.generic") : t("rev.reported")); }
      else if (a === "delReview") {
        if (!confirm(t("rev.confirmDelete"))) return;
        var kind = el.dataset.kind, dq = kind === "book" ? Store.sb.from("book_reviews").delete().eq("user_id", Store.user.id).eq("book_id", id) : Store.sb.from("site_reviews").delete().eq("user_id", Store.user.id);
        var dr = await dq; if (dr.error) return toast(t("err.generic"));
        toast(t("rev.deleted")); if (kind === "book") loadReviews(id); else profile();
      }
      else if (a === "lang") setLang(el.dataset.v);
      else if (a === "theme") { Store.state.theme = el.dataset.v; Store.save(); applyTheme(); profile(); }
      else if (a === "logout") { await MS.logout(); }
      else if (a === "delete") {
        var word = t("prof.deleteWord");
        var typed = prompt(t("prof.deletePrompt", { w: word }));
        if (typed && typed.trim().toUpperCase() === word.toUpperCase()) { await MS.deleteAccount(); }
      }
    } catch (err) { console.error(err); toast(t("err.generic")); }
  });
  document.addEventListener("change", function (e) {
    if (e.target.name === "rating") { var v = +e.target.value; e.target.closest(".stars").querySelectorAll(".star").forEach(function (l, k) { l.classList.toggle("on", k < v); }); }
  });
  document.addEventListener("submit", async function (e) {
    var f = e.target.closest("[data-form]"); if (!f || !MS.running) return;
    e.preventDefault();
    var form = f.dataset.form;
    try {
      if (form === "name") {
        var nm = $("#pname").value.trim();
        if (nm.length < 2 || nm.length > 60) return toast(t("auth.err.name"));
        var r = await Store.sb.from("profiles").update({ full_name: nm }).eq("id", Store.user.id);
        if (r.error) return toast(t("err.generic"));
        Store.profile.full_name = nm; buildShell(); toast(t("prof.saved"));
      } else if (form === "exercise") {
        var ex = f.dataset.id, txt = f.querySelector("textarea").value.trim(); if (!txt) return;
        var rec = Store.state.exercises[ex] = Store.state.exercises[ex] || { entries: [] };
        rec.entries.unshift({ d: new Date().toISOString(), t: txt }); rec.entries = rec.entries.slice(0, 10);
        Store.save(); toast(t("ex.saved")); exerciseDetail(D.exercises.map(function (x) { return x.id; }).indexOf(ex));
      } else if (form === "review") {
        var rating = +((f.querySelector("input[name=rating]:checked") || {}).value || 0), comment = f.querySelector("textarea").value.trim(), kind = f.dataset.kind, bid = f.dataset.id;
        if (!rating) return toast(t("rev.pickRating"));
        var row = kind === "book" ? { user_id: Store.user.id, book_id: bid, rating: rating, comment: comment } : { user_id: Store.user.id, rating: rating, comment: comment };
        var q = kind === "book" ? Store.sb.from("book_reviews").upsert(row, { onConflict: "user_id,book_id" }) : Store.sb.from("site_reviews").upsert(row, { onConflict: "user_id" });
        var res = await q; if (res.error) return toast(t("rev.denied"));
        toast(t("rev.saved")); if (kind === "book") loadReviews(bid); else profile();
      }
    } catch (err) { console.error(err); toast(t("err.generic")); }
  });

  /* ---------- Livres PDF ajoutés par l'administrateur ---------- */
  async function loadRemoteBooks() {
    try {
      var cfg = window.MINDSET_CONFIG || {};
      var r = await Store.sb.from("library_books").select("*").eq("published", true).order("created_at", { ascending: false });
      if (r.error || !r.data) return;
      var base = cfg.SUPABASE_URL.replace(/\/$/, "") + "/storage/v1/object/public/library/";
      remote = r.data.map(function (x) { return { id: "u_" + x.id, title: x.title, category: x.category || "Bibliothèque", desc: x.description || "", author: x.author || "Mind-Set", pdfUrl: base + x.pdf_path, coverUrl: x.cover_path ? base + x.cover_path : "" }; });
      if (MS.running && /^#\/(library|home)?$/.test(location.hash)) route();
    } catch (e) { console.warn("library_books", e); }
  }

  /* ---------- Démarrage / arrêt (appelés par auth.js) ---------- */
  MS.running = false;
  MS.start = async function (sb, user) {
    await Store.load(sb, user);
    I18N.set(Store.profile.lang || I18N.lang);
    applyTheme(); buildShell();
    document.getElementById("app").hidden = false;
    MS.running = true;
    if (!/^#\//.test(location.hash)) location.replace("#/home");
    route();
    loadRemoteBooks();
  };
  MS.stop = function () {
    MS.running = false; Store.clear(); remote = []; qz = null;
    document.getElementById("view").innerHTML = ""; document.getElementById("app").hidden = true;
    document.documentElement.dataset.theme = "light";
  };
})();
/* Mind-Set — application (interface). Chargée avant auth.js ; démarrée par MS.start() après connexion. */
window.MS = window.MS || {};
(function () {
  "use strict";
  var D = MS.data, Store = MS.store;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); };
  var wc = function (s) { return (s || "").split(/\s+/).filter(Boolean).length; };

  /* ---------- Texte (mini-markdown sûr) ---------- */
  function inline(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>"); }
  function md(text) {
    return String(text || "").replace(/\r/g, "").trim().split(/\n{2,}/).map(function (b) {
      if (/^## /.test(b)) return '<h3 class="ch-h">' + inline(b.slice(3)) + "</h3>";
      if (/^### /.test(b)) return '<h4 class="ch-h2">' + inline(b.slice(4)) + "</h4>";
      if (/^> /.test(b)) return "<blockquote>" + inline(b.replace(/^> ?/gm, "").replace(/\n/g, " ")) + "</blockquote>";
      if (/^\s*- /.test(b)) return "<ul>" + b.split("\n").map(function (l) { return "<li>" + inline(l.replace(/^\s*- /, "")) + "</li>"; }).join("") + "</ul>";
      if (/^\d+\. /.test(b)) return "<ol>" + b.split("\n").map(function (l) { return "<li>" + inline(l.replace(/^\d+\. /, "")) + "</li>"; }).join("") + "</ol>";
      if (/^\|/.test(b)) {
        var rows = b.split("\n").filter(function (l) { return !/^\|\s*-/.test(l); }).map(function (l) { return l.replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); }); });
        return '<div class="tablewrap"><table><thead><tr>' + rows[0].map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          rows.slice(1).map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      }
      return "<p>" + inline(b).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  /* ---------- Livres ---------- */
  var remote = [];
  function catName(id) { var c = D.categories.filter(function (x) { return x.id === id; })[0]; return c ? tx(c.name) : ""; }
  function content(id) { var C = window.BOOKS_CONTENT || {}; return (C[I18N.lang] || {})[id] || (C.fr || {})[id] || null; }
  function hasLang(id) { return !!(((window.BOOKS_CONTENT || {})[I18N.lang] || {})[id]); }
  function allBooks() {
    var local = D.books.filter(function (b) { return content(b.id); }).map(function (b) {
      return { id: b.id, cat: b.cat, title: tx(b.title), tag: tx(b.tag), desc: tx(b.desc), category: catName(b.cat), author: "Mind-Set" };
    });
    return local.concat(remote);
  }
  function bookById(id) { return allBooks().filter(function (b) { return b.id === id; })[0]; }
  function words(c) { return wc(c.intro) + c.chapters.reduce(function (n, ch) { return n + wc(ch.text) + wc(ch.exercise) + (ch.points || []).reduce(function (m, p) { return m + wc(p); }, 0); }, 0); }
  function mins(c) { return Math.max(1, Math.round(words(c) / 200)); }
  function statusOf(b) {
    var p = Store.prog(b.id), c = content(b.id);
    if (p.completed) return '<span class="badge ok">✓ ' + t("done") + "</span>";
    if (c && p.chapters.length) return '<span class="badge">' + p.chapters.length + "/" + c.chapters.length + "</span>";
    return "";
  }
  function bookCard(b) {
    return '<a class="book" href="#/book/' + esc(b.id) + '"><div class="cover">' + MS_cover(b) + "</div><h3>" + esc(b.title) + '</h3><p class="meta">' + esc(b.category) + " " + statusOf(b) + "</p></a>";
  }
  function coverPage(b, stats) {
    return '<div class="cover-page"><div class="cover-big">' + MS_cover(b) + '</div><h1 class="cover-title">' + esc(b.title) + '</h1><p class="cover-author">' + t("by") + " <strong>" + esc(b.author || "Mind-Set") + '</strong></p><div class="cover-stats">' +
      stats.map(function (s) { return "<span>" + s + "</span>"; }).join("") + '</div><p class="cover-desc">' + esc(b.desc) + "</p></div>";
  }

  /* ---------- Outils d'interface ---------- */
  function view(html) { $("#view").innerHTML = html; window.scrollTo(0, 0); }
  function toast(msg) { var el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 2800); }
  function stars(n) { var s = ""; for (var i = 1; i <= 5; i++) s += i <= n ? "★" : "☆"; return s; }
  function dateFmt(iso) { try { return new Date(iso).toLocaleDateString(I18N.lang === "en" ? "en-GB" : "fr-FR"); } catch (e) { return ""; } }
  function applyTheme() { document.documentElement.dataset.theme = Store.state.theme === "dark" ? "dark" : "light"; }
  var NAV = [["home", "⌂", "nav.home"], ["library", "📚", "nav.library"], ["exercises", "✍️", "nav.exercises"], ["progress", "📈", "nav.progress"], ["profile", "👤", "nav.profile"]];
  function buildShell() {
    document.documentElement.lang = I18N.lang;
    document.title = "Mind-Set";
    $("#tabbar").innerHTML = NAV.map(function (n) { return '<a href="#/' + n[0] + '" data-tab="' + n[0] + '"><span aria-hidden="true">' + n[1] + "</span><b>" + t(n[2]) + "</b></a>"; }).join("");
    var nm = (Store.profile.full_name || Store.user.email || "?").trim();
    $("#avatar").textContent = nm.charAt(0).toUpperCase();
    $("#avatar").setAttribute("aria-label", t("nav.profile"));
  }
  function setTab(hash) {
    var m = /^#\/([a-z]+)/.exec(hash), p = m ? m[1] : "home";
    var map = { book: "library", read: "library", guide: "home", guides: "home", quiz: "home", exercise: "exercises" };
    var tab = map[p] || p;
    document.querySelectorAll("#tabbar a").forEach(function (a) { a.classList.toggle("on", a.dataset.tab === tab); });
  }

  /* ---------- Accueil ---------- */
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; if (MS.running && /^#\/(home)?$/.test(location.hash)) route(); });
  function standalone() { return matchMedia("(display-mode: standalone)").matches || navigator.standalone; }
  function ios() { return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream; }
  function installCard() {
    if (standalone()) return "";
    if (deferred) return '<div class="card install"><div><b>' + t("install.title") + "</b><p>" + t("install.text") + '</p></div><button class="btn gold" data-act="install">' + t("install.btn") + "</button></div>";
    if (ios()) return '<div class="card install"><div><b>' + t("install.title") + "</b><p>" + t("install.ios") + "</p></div></div>";
    return "";
  }
  function home() {
    var st = Store.state, first = (Store.profile.full_name || "").split(" ")[0];
    var q = D.quotes[new Date().getDate() % D.quotes.length];
    var cont = st.lastBook && bookById(st.lastBook), cta;
    if (cont && !Store.prog(cont.id).completed && content(cont.id) && !cont.pdfUrl) cta = '<a class="btn gold" href="#/read/' + esc(cont.id) + "/" + (st.last[cont.id] || 0) + '">' + t("home.continue") + " · " + esc(cont.title) + "</a>";
    else cta = '<a class="btn gold" href="#/library">' + t("home.explore") + "</a>";
    var rec = allBooks().filter(function (b) { return !Store.prog(b.id).completed; }).slice(0, 4);
    view('<section class="hero"><p class="eyebrow">' + t("home.eyebrow") + "</p><h1>" + t("home.hello", { name: esc(first) }) + "</h1><p>" + esc(tx(q)) + "</p>" + cta + "</section>" + installCard() +
      '<section class="quick"><a class="card q" href="#/guides"><span>🧭</span><b>' + t("nav.guides") + '</b></a><a class="card q" href="#/quiz"><span>🧩</span><b>' + t("nav.quiz") + '</b></a><a class="card q" href="#/exercises"><span>✍️</span><b>' + t("nav.exercises") + "</b></a></section>" +
      (rec.length ? "<h2>" + t("home.forYou") + '</h2><div class="hrow">' + rec.map(bookCard).join("") + "</div>" : "") +
      "<h2>" + t("home.categories") + '</h2><div class="cats">' + D.categories.map(function (c) {
        return '<a class="cat" href="#/library" data-act="cat" data-v="' + esc(tx(c.name)) + '"><span>' + c.emoji + "</span><b>" + esc(tx(c.name)) + "</b><small>" + esc(tx(c.sub)) + "</small></a>";
      }).join("") + "</div>");
  }

  /* ---------- Bibliothèque ---------- */
  var libCat = "all", libQ = "";
  function chips() {
    var cats = [], seen = {};
    allBooks().forEach(function (b) { if (b.category && !seen[b.category]) { seen[b.category] = 1; cats.push(b.category); } });
    var list = [["all", t("lib.all")], ["fav", "♥ " + t("lib.fav")]].concat(cats.map(function (c) { return [c, c]; }));
    return list.map(function (c) { return '<button class="chip ' + (libCat === c[0] ? "on" : "") + '" data-act="cat" data-v="' + esc(c[0]) + '">' + esc(c[1]) + "</button>"; }).join("");
  }
  function drawGrid() {
    var q = norm(libQ), fav = Store.state.favorites;
    var list = allBooks().filter(function (b) {
      if (libCat === "fav" && fav.indexOf(b.id) < 0) return false;
      if (libCat !== "all" && libCat !== "fav" && b.category !== libCat) return false;
      return !q || norm([b.title, b.desc, b.tag, b.category].join(" ")).indexOf(q) >= 0;
    });
    $("#grid").innerHTML = list.length ? list.map(bookCard).join("") : '<p class="empty">' + t("lib.empty") + "</p>";
  }
  function library() {
    view("<h1>" + t("lib.title") + '</h1><input id="q" class="search" type="search" placeholder="' + esc(t("lib.search")) + '" value="' + esc(libQ) + '" aria-label="' + esc(t("lib.search")) + '"><div class="chips" id="chips">' + chips() + '</div><div class="grid" id="grid"></div>');
    drawGrid();
    $("#q").addEventListener("input", function (e) { libQ = e.target.value; drawGrid(); });
  }

  /* ---------- Page d'un livre ---------- */
  function bookPage(id) {
    var b = bookById(id); if (!b) return notFound();
    var c = content(id), p = Store.prog(id), isFav = Store.state.favorites.indexOf(id) >= 0, html = "", stats = [];
    if (b.pdfUrl) {
      html = coverPage(b, ["<b>PDF</b>", "<b>" + esc(b.category) + "</b>"]) +
        (/^https:\/\//.test(b.pdfUrl) ? '<a class="btn gold block" href="' + esc(b.pdfUrl) + '" target="_blank" rel="noopener">' + t("book.openPdf") + " →</a>" : "") +
        '<button class="btn ghost block" data-act="simple" data-id="' + esc(id) + '">' + (p.completed ? "✓ " + t("book.completedUndo") : t("book.markDone")) + "</button>";
    } else {
      stats = ["<b>" + c.chapters.length + "</b> " + t("chapters"), "<b>≈ " + mins(c) + "</b> min", "<b>" + esc(b.category) + "</b>"];
      var idx = Store.state.last[id], started = p.chapters.length > 0 || typeof idx === "number";
      html = coverPage(b, stats) +
        (!hasLang(id) && I18N.lang !== "fr" ? '<p class="notice">' + t("book.frOnly") + "</p>" : "") +
        '<div class="progress"><span style="width:' + Math.round(p.chapters.length / c.chapters.length * 100) + '%"></span></div><p class="muted small">' + t("book.progress", { a: p.chapters.length, b: c.chapters.length }) + (p.completed ? " · ✓ " + t("done") : "") + "</p>" +
        '<a class="btn gold block" href="#/read/' + esc(id) + "/" + (typeof idx === "number" ? idx : 0) + '">' + (started ? t("book.resume") : t("book.start")) + " →</a>" +
        (c.intro ? '<div class="chapter-body">' + md(c.intro) + "</div>" : "") +
        "<h2>" + t("book.toc") + '</h2><div class="toc">' + c.chapters.map(function (ch, i) {
          return '<a class="toc-item" href="#/read/' + esc(id) + "/" + i + '"><span class="num">' + (i + 1) + "</span><span class=\"ttl\">" + esc(ch.title) + '</span><span class="chk">' + (p.chapters.indexOf(i) >= 0 ? "✓" : "") + "</span></a>";
        }).join("") + "</div>" +
        (c.faq && c.faq.length ? "<h2>" + t("book.faq") + "</h2>" + c.faq.map(function (f) { return "<details><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("") : "");
    }
    view('<a class="back" href="#/library">← ' + t("back") + "</a>" + html +
      '<button class="btn ghost block" data-act="fav" data-id="' + esc(id) + '">' + (isFav ? "♥ " + t("book.unfav") : "♡ " + t("book.fav")) + "</button>" +
      '<section id="reviews" class="reviews"></section><p class="muted small">' + t("legal.edu") + "</p>");
    loadReviews(id);
  }

  /* ---------- Lecteur ---------- */
  function reader(id, i) {
    var b = bookById(id), c = content(id); i = +i;
    if (!b || !c || b.pdfUrl || !(i >= 0 && i < c.chapters.length)) return notFound();
    var ch = c.chapters[i], n = c.chapters.length, done = Store.prog(id).chapters.indexOf(i) >= 0;
    Store.state.last[id] = i; Store.state.lastBook = id; Store.save();
    view('<a class="back" href="#/book/' + esc(id) + '">← ' + esc(b.title) + '</a><div class="progress"><span style="width:' + Math.round((i + 1) / n * 100) + '%"></span></div>' +
      '<p class="eyebrow">' + t("read.chapter", { a: i + 1, b: n }) + "</p><h1>" + esc(ch.title) + "</h1>" +
      (!hasLang(id) && I18N.lang !== "fr" ? '<p class="notice">' + t("book.frOnly") + "</p>" : "") +
      '<div class="chapter-body">' + md(ch.text) + "</div>" +
      ((ch.points || []).length ? '<div class="key-points"><b>' + t("read.points") + "</b><ul>" + ch.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>" : "") +
      (ch.exercise ? '<div class="exercise-box"><b>' + t("read.exercise") + "</b>" + md(ch.exercise) + "</div>" : "") +
      '<button class="btn ' + (done ? "ghost" : "gold") + ' block" data-act="mark" data-id="' + esc(id) + '" data-i="' + i + '">' + (done ? "✓ " + t("read.readUndo") : t("read.markRead")) + "</button>" +
      '<div class="nav2">' + (i > 0 ? '<a class="btn ghost" href="#/read/' + esc(id) + "/" + (i - 1) + '">← ' + t("read.prev") + "</a>" : "<span></span>") +
      (i < n - 1 ? '<a class="btn ghost" href="#/read/' + esc(id) + "/" + (i + 1) + '">' + t("read.next") + " →</a>" : '<a class="btn ghost" href="#/book/' + esc(id) + '">' + t("read.finish") + "</a>") + "</div>");
  }

  /* ---------- Avis ---------- */
  function reviewForm(kind, id, mine) {
    var r = mine ? mine.rating : 0, sid = id ? ' data-id="' + esc(id) + '"' : "";
    var st = "";
    for (var k = 1; k <= 5; k++) st += '<label class="star ' + (k <= r ? "on" : "") + '"><input type="radio" name="rating" value="' + k + '"' + (k === r ? " checked" : "") + ' aria-label="' + k + '">★</label>';
    return '<form class="reviewform" data-form="review" data-kind="' + kind + '"' + sid + '><b>' + (mine ? t("rev.edit") : t("rev.write")) + '</b><div class="stars">' + st + '</div><textarea maxlength="1000" placeholder="' + esc(t("rev.placeholder")) + '">' + esc(mine ? mine.comment : "") + '</textarea><div class="row"><button class="btn gold" type="submit">' + t("rev.send") + "</button>" +
      (mine ? '<button class="btn ghost" type="button" data-act="delReview" data-kind="' + kind + '"' + sid + ">" + t("rev.delete") + "</button>" : "") + "</div></form>";
  }
  async function loadReviews(id) {
    var box = $("#reviews"); if (!box) return;
    var uid = Store.user.id;
    var r = await Store.sb.from("book_reviews").select("id,user_id,rating,comment,author_name,created_at").eq("book_id", id).order("created_at", { ascending: false }).limit(40);
    box = $("#reviews"); if (!box) return;
    if (r.error) { box.innerHTML = ""; return; }
    var data = r.data || [], mine = data.filter(function (x) { return x.user_id === uid; })[0], others = data.filter(function (x) { return x.user_id !== uid; });
    var avg = data.length ? data.reduce(function (a, x) { return a + x.rating; }, 0) / data.length : 0;
    var form = Store.prog(id).completed ? reviewForm("book", id, mine) : '<p class="notice">' + t("rev.lockedBook") + "</p>";
    box.innerHTML = "<h2>" + t("rev.title") + "</h2>" + (data.length ? '<p class="avg"><span class="gold">★</span> ' + avg.toFixed(1) + " · " + t("rev.count", { n: data.length }) + "</p>" : '<p class="muted">' + t("rev.none") + "</p>") + form +
      others.map(function (x) {
        return '<div class="rev"><div class="rh"><b>' + esc(x.author_name || "—") + '</b><span class="gold">' + stars(x.rating) + '</span></div>' + (x.comment ? "<p>" + esc(x.comment) + "</p>" : "") + '<div class="rf"><small>' + dateFmt(x.created_at) + '</small><button class="link" data-act="report" data-id="' + esc(x.id) + '">' + t("rev.report") + "</button></div></div>";
      }).join("");
  }

  /* ---------- Guides ---------- */
  function guides() {
    view("<h1>" + t("nav.guides") + "</h1><p class=\"muted\">" + t("guides.sub") + '</p><div class="list">' + D.guides.map(function (g, i) {
      return '<a class="card row-item" href="#/guide/' + i + '"><span class="ico">' + g.icon + "</span><div><b>" + esc(tx(g.title)) + "</b><p>" + esc(tx(g.desc)) + "</p></div></a>";
    }).join("") + "</div>");
  }
  function guideDetail(i) {
    var g = D.guides[+i]; if (!g) return notFound();
    view('<a class="back" href="#/guides">← ' + t("back") + "</a><h1>" + g.icon + " " + esc(tx(g.title)) + "</h1><p class=\"muted\">" + esc(tx(g.desc)) + '</p><ol class="steps">' +
      tx(g.steps).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ol><div class="key-points"><b>' + t("guide.tip") + "</b><p>" + esc(tx(g.tip)) + '</p></div><p class="muted small">' + t("legal.edu") + "</p>");
  }

  /* ---------- Exercices ---------- */
  function exercises() {
    view("<h1>" + t("nav.exercises") + "</h1><p class=\"muted\">" + t("ex.sub") + '</p><div class="list">' + D.exercises.map(function (e, i) {
      var n = ((Store.state.exercises[e.id] || {}).entries || []).length;
      return '<a class="card row-item" href="#/exercise/' + i + '"><span class="ico">' + e.icon + "</span><div><b>" + esc(tx(e.title)) + "</b><p>" + esc(tx(e.desc)) + '</p><small>' + t("ex.minutes", { n: e.minutes }) + (n ? " · " + t("ex.done", { n: n }) : "") + "</small></div></a>";
    }).join("") + "</div>");
  }
  function exerciseDetail(i) {
    var e = D.exercises[+i]; if (!e) return notFound();
    var entries = (Store.state.exercises[e.id] || {}).entries || [];
    view('<a class="back" href="#/exercises">← ' + t("back") + "</a><h1>" + e.icon + " " + esc(tx(e.title)) + "</h1><p class=\"muted\">" + esc(tx(e.desc)) + " · " + t("ex.minutes", { n: e.minutes }) + '</p><ol class="steps">' +
      tx(e.prompts).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + '</ol><form data-form="exercise" data-id="' + esc(e.id) + '"><label class="lbl">' + t("ex.yourAnswer") + '<textarea maxlength="4000" required placeholder="' + esc(t("ex.placeholder")) + '"></textarea></label><button class="btn gold block" type="submit">' + t("ex.save") + "</button></form>" +
      (entries.length ? "<h2>" + t("ex.history") + "</h2>" + entries.slice(0, 3).map(function (x) { return '<div class="rev"><small>' + dateFmt(x.d) + "</small><p>" + esc(x.t) + "</p></div>"; }).join("") : ""));
  }

  /* ---------- Quiz ---------- */
  var qz = null;
  function quiz() {
    if (!qz) {
      var best = Store.state.quiz.reduce(function (m, r) { return Math.max(m, r.s); }, 0);
      return view("<h1>" + t("nav.quiz") + "</h1><p class=\"muted\">" + t("quiz.sub", { n: D.quiz.length }) + '</p><button class="btn gold block" data-act="qstart">' + t("quiz.start") + "</button>" +
        (Store.state.quiz.length ? '<p class="muted">' + t("quiz.best", { s: best, n: D.quiz.length }) + "</p>" : ""));
    }
    if (qz.i >= D.quiz.length) {
      var pct = Math.round(qz.score / D.quiz.length * 100);
      return view("<h1>" + t("quiz.result") + '</h1><div class="card score"><b>' + qz.score + " / " + D.quiz.length + "</b><span>" + pct + " %</span></div><p>" + t(pct >= 75 ? "quiz.great" : pct >= 50 ? "quiz.good" : "quiz.keep") + '</p><button class="btn gold block" data-act="qstart">' + t("quiz.retry") + '</button><a class="btn ghost block" href="#/home">' + t("quiz.home") + "</a>");
    }
    var q = D.quiz[qz.i], opts = tx(q.o);
    view('<p class="eyebrow">' + t("quiz.question", { a: qz.i + 1, b: D.quiz.length }) + '</p><div class="progress"><span style="width:' + Math.round(qz.i / D.quiz.length * 100) + '%"></span></div><h2>' + esc(tx(q.q)) + '</h2><div class="opts">' +
      opts.map(function (o, k) {
        var cls = qz.picked == null ? "" : k === q.a ? " right" : k === qz.picked ? " wrong" : "";
        return '<button class="opt' + cls + '" data-act="ans" data-k="' + k + '"' + (qz.picked != null ? " disabled" : "") + ">" + esc(o) + "</button>";
      }).join("") + "</div>" +
      (qz.picked != null ? '<div class="key-points"><b>' + (qz.picked === q.a ? t("quiz.correct") : t("quiz.wrong")) + "</b><p>" + esc(tx(q.x)) + '</p></div><button class="btn gold block" data-act="qnext">' + (qz.i === D.quiz.length - 1 ? t("quiz.see") : t("quiz.next")) + "</button>" : ""));
  }

  /* ---------- Progression ---------- */
  function progress() {
    var books = allBooks(), done = books.filter(function (b) { return Store.prog(b.id).completed; }).length;
    var chapters = books.reduce(function (n, b) { return n + Store.prog(b.id).chapters.length; }, 0);
    var exs = Object.keys(Store.state.exercises).reduce(function (n, k) { return n + (Store.state.exercises[k].entries || []).length; }, 0);
    var qs = Store.state.quiz, avg = qs.length ? Math.round(qs.reduce(function (a, r) { return a + r.s / r.n; }, 0) / qs.length * 100) : 0;
    view("<h1>" + t("nav.progress") + '</h1><div class="stats"><div class="card"><b>' + done + "/" + books.length + "</b><span>" + t("prog.books") + '</span></div><div class="card"><b>' + chapters + "</b><span>" + t("prog.chapters") + '</span></div><div class="card"><b>' + exs + "</b><span>" + t("prog.exercises") + '</span></div><div class="card"><b>' + (qs.length ? avg + " %" : "—") + "</b><span>" + t("prog.quiz") + "</span></div></div>" +
      "<h2>" + t("prog.byBook") + "</h2>" + books.map(function (b) {
        var c = content(b.id), p = Store.prog(b.id), pct = c && !b.pdfUrl ? Math.round(p.chapters.length / c.chapters.length * 100) : (p.completed ? 100 : 0);
        return '<a class="card prow" href="#/book/' + esc(b.id) + '"><div><b>' + esc(b.title) + '</b><div class="progress"><span style="width:' + pct + '%"></span></div></div><span>' + (p.completed ? "✓" : pct + "%") + "</span></a>";
      }).join("") +
      (qs.length ? "<h2>" + t("prog.quizHistory") + "</h2>" + qs.slice(-5).reverse().map(function (r) { return '<div class="rev"><small>' + dateFmt(r.d) + "</small><p>" + r.s + " / " + r.n + "</p></div>"; }).join("") : ""));
  }

  /* ---------- Profil ---------- */
  async function profile() {
    var st = Store.state, uid = Store.user.id, dark = st.theme === "dark", mine = null;
    view("<h1>" + t("nav.profile") + "</h1><p class=\"muted\">" + esc(Store.user.email) + '</p>' +
      '<form class="card" data-form="name"><label class="lbl">' + t("prof.name") + '<input id="pname" type="text" maxlength="60" minlength="2" required value="' + esc(Store.profile.full_name) + '"></label><button class="btn gold" type="submit">' + t("prof.saveName") + "</button></form>" +
      '<div class="card"><b>' + t("prof.lang") + '</b><div class="row"><button class="chip ' + (I18N.lang === "fr" ? "on" : "") + '" data-act="lang" data-v="fr">Français</button><button class="chip ' + (I18N.lang === "en" ? "on" : "") + '" data-act="lang" data-v="en">English</button></div>' +
      '<b>' + t("prof.theme") + '</b><div class="row"><button class="chip ' + (!dark ? "on" : "") + '" data-act="theme" data-v="light">' + t("prof.light") + '</button><button class="chip ' + (dark ? "on" : "") + '" data-act="theme" data-v="dark">' + t("prof.dark") + "</button></div></div>" +
      '<div class="card" id="siteReview"><b>' + t("prof.reviewTitle") + '</b><p class="muted small">' + t("prof.reviewSub") + '</p><div id="srBox"></div></div>' +
      installCard() +
      '<div class="card"><button class="btn ghost block" data-act="logout">' + t("prof.logout") + '</button><button class="btn danger block" data-act="delete">' + t("prof.delete") + '</button><p class="muted small">' + t("prof.deleteNote") + "</p></div>" +
      '<p class="muted small center">Mind-Set v' + MS.VERSION + " · " + t("legal.edu") + "</p>");
    var r = await Store.sb.from("site_reviews").select("rating,comment").eq("user_id", uid).maybeSingle();
    mine = r.data; var box = $("#srBox"); if (!box) return;
    box.innerHTML = Store.completedCount() >= 2 ? reviewForm("site", null, mine) : '<p class="notice">' + t("rev.lockedSite", { n: Store.completedCount() }) + "</p>";
  }

  function notFound() { view('<h1>' + t("nf.title") + '</h1><p class="muted">' + t("nf.text") + '</p><a class="btn gold" href="#/home">' + t("nf.back") + "</a>"); }

  /* ---------- Routeur ---------- */
  var routes = [
    [/^#\/home$/, home], [/^#\/library$/, library], [/^#\/book\/(.+)$/, bookPage], [/^#\/read\/([^/]+)\/(\d+)$/, reader],
    [/^#\/guides$/, guides], [/^#\/guide\/(\d+)$/, guideDetail], [/^#\/exercises$/, exercises], [/^#\/exercise\/(\d+)$/, exerciseDetail],
    [/^#\/quiz$/, function () { qz = null; quiz(); }], [/^#\/progress$/, progress], [/^#\/profile$/, profile]
  ];
  function route() {
    var h = location.hash || "#/home";
    for (var k = 0; k < routes.length; k++) {
      var m = routes[k][0].exec(h);
      if (m) { setTab(h); routes[k][1].apply(null, m.slice(1).map(decodeURIComponent)); return; }
    }
    location.replace("#/home");
  }
  window.addEventListener("hashchange", function () { if (MS.running) route(); });

  /* ---------- Actions ---------- */
  async function setLang(l) {
    I18N.set(l); Store.profile.lang = l; libCat = "all";
    Store.sb.from("profiles").update({ lang: l }).eq("id", Store.user.id).then(function () {});
    buildShell(); route();
  }
  document.addEventListener("click", async function (e) {
    var el = e.target.closest("[data-act]"); if (!el || !MS.running) return;
    var a = el.dataset.act, id = el.dataset.id;
    try {
      if (a === "cat") { libCat = el.dataset.v; if (location.hash === "#/library") { $("#chips").innerHTML = chips(); drawGrid(); } }
      else if (a === "fav") { var f = Store.state.favorites, k = f.indexOf(id); if (k >= 0) f.splice(k, 1); else f.push(id); Store.save(); bookPage(id); }
      else if (a === "mark") {
        var i = +el.dataset.i, was = Store.prog(id).completed, y = window.scrollY;
        el.disabled = true;
        var p = await Store.mark(id, i, Store.prog(id).chapters.indexOf(i) < 0);
        reader(id, i); window.scrollTo(0, y);
        if (p.completed && !was) toast(t("read.bookDone"));
      }
      else if (a === "simple") { var pp = await Store.completeSimple(id, !Store.prog(id).completed); bookPage(id); toast(pp.completed ? t("read.bookDone") : t("read.saved")); }
      else if (a === "install") { if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; route(); } }
      else if (a === "qstart") { qz = { i: 0, score: 0, picked: null }; quiz(); }
      else if (a === "ans") { var q = D.quiz[qz.i]; qz.picked = +el.dataset.k; if (qz.picked === q.a) qz.score++; quiz(); }
      else if (a === "qnext") {
        qz.i++; qz.picked = null;
        if (qz.i >= D.quiz.length) { Store.state.quiz.push({ d: new Date().toISOString(), s: qz.score, n: D.quiz.length }); if (Store.state.quiz.length > 50) Store.state.quiz.shift(); Store.save(); }
        quiz();
      }
      else if (a === "report") { var rr = await Store.sb.from("review_reports").insert({ review_id: id, user_id: Store.user.id }); toast(rr.error && rr.error.code !== "23505" ? t("err.generic") : t("rev.reported")); }
      else if (a === "delReview") {
        if (!confirm(t("rev.confirmDelete"))) return;
        var kind = el.dataset.kind, dq = kind === "book" ? Store.sb.from("book_reviews").delete().eq("user_id", Store.user.id).eq("book_id", id) : Store.sb.from("site_reviews").delete().eq("user_id", Store.user.id);
        var dr = await dq; if (dr.error) return toast(t("err.generic"));
        toast(t("rev.deleted")); if (kind === "book") loadReviews(id); else profile();
      }
      else if (a === "lang") setLang(el.dataset.v);
      else if (a === "theme") { Store.state.theme = el.dataset.v; Store.save(); applyTheme(); profile(); }
      else if (a === "logout") { await MS.logout(); }
      else if (a === "delete") {
        var word = t("prof.deleteWord");
        var typed = prompt(t("prof.deletePrompt", { w: word }));
        if (typed && typed.trim().toUpperCase() === word.toUpperCase()) { await MS.deleteAccount(); }
      }
    } catch (err) { console.error(err); toast(t("err.generic")); }
  });
  document.addEventListener("change", function (e) {
    if (e.target.name === "rating") { var v = +e.target.value; e.target.closest(".stars").querySelectorAll(".star").forEach(function (l, k) { l.classList.toggle("on", k < v); }); }
  });
  document.addEventListener("submit", async function (e) {
    var f = e.target.closest("[data-form]"); if (!f || !MS.running) return;
    e.preventDefault();
    var form = f.dataset.form;
    try {
      if (form === "name") {
        var nm = $("#pname").value.trim();
        if (nm.length < 2 || nm.length > 60) return toast(t("auth.err.name"));
        var r = await Store.sb.from("profiles").update({ full_name: nm }).eq("id", Store.user.id);
        if (r.error) return toast(t("err.generic"));
        Store.profile.full_name = nm; buildShell(); toast(t("prof.saved"));
      } else if (form === "exercise") {
        var ex = f.dataset.id, txt = f.querySelector("textarea").value.trim(); if (!txt) return;
        var rec = Store.state.exercises[ex] = Store.state.exercises[ex] || { entries: [] };
        rec.entries.unshift({ d: new Date().toISOString(), t: txt }); rec.entries = rec.entries.slice(0, 10);
        Store.save(); toast(t("ex.saved")); exerciseDetail(D.exercises.map(function (x) { return x.id; }).indexOf(ex));
      } else if (form === "review") {
        var rating = +((f.querySelector("input[name=rating]:checked") || {}).value || 0), comment = f.querySelector("textarea").value.trim(), kind = f.dataset.kind, bid = f.dataset.id;
        if (!rating) return toast(t("rev.pickRating"));
        var row = kind === "book" ? { user_id: Store.user.id, book_id: bid, rating: rating, comment: comment } : { user_id: Store.user.id, rating: rating, comment: comment };
        var q = kind === "book" ? Store.sb.from("book_reviews").upsert(row, { onConflict: "user_id,book_id" }) : Store.sb.from("site_reviews").upsert(row, { onConflict: "user_id" });
        var res = await q; if (res.error) return toast(t("rev.denied"));
        toast(t("rev.saved")); if (kind === "book") loadReviews(bid); else profile();
      }
    } catch (err) { console.error(err); toast(t("err.generic")); }
  });

  /* ---------- Livres PDF ajoutés par l'administrateur ---------- */
  async function loadRemoteBooks() {
    try {
      var cfg = window.MINDSET_CONFIG || {};
      var r = await Store.sb.from("library_books").select("*").eq("published", true).order("created_at", { ascending: false });
      if (r.error || !r.data) return;
      var base = cfg.SUPABASE_URL.replace(/\/$/, "") + "/storage/v1/object/public/library/";
      remote = r.data.map(function (x) { return { id: "u_" + x.id, title: x.title, category: x.category || "Bibliothèque", desc: x.description || "", author: x.author || "Mind-Set", pdfUrl: base + x.pdf_path, coverUrl: x.cover_path ? base + x.cover_path : "" }; });
      if (MS.running && /^#\/(library|home)?$/.test(location.hash)) route();
    } catch (e) { console.warn("library_books", e); }
  }

  /* ---------- Démarrage / arrêt (appelés par auth.js) ---------- */
  MS.running = false;
  MS.start = async function (sb, user) {
    await Store.load(sb, user);
    I18N.set(Store.profile.lang || I18N.lang);
    applyTheme(); buildShell();
    document.getElementById("app").hidden = false;
    MS.running = true;
    if (!/^#\//.test(location.hash)) location.replace("#/home");
    route();
    loadRemoteBooks();
  };
  MS.stop = function () {
    MS.running = false; Store.clear(); remote = []; qz = null;
    document.getElementById("view").innerHTML = ""; document.getElementById("app").hidden = true;
    document.documentElement.dataset.theme = "light";
  };
})();
