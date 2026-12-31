(function(){
 const ROOT="https://dolmundo-creator.github.io/bjj-curriculum-schedule/natural-health/";
 const topic=document.getElementById("topic-filter");
 const person=document.getElementById("person-filter");
 const status=document.getElementById("filter-status");
 const page=document.body.dataset.page;
 const params=new URLSearchParams(location.search);
 const valid=(sel,v)=>Array.from(sel.options).some(o=>o.value===v);
 if(page!=="index") topic.value=page;
 else if(valid(topic,params.get("topic"))) topic.value=params.get("topic");
 if(valid(person,params.get("person"))) person.value=params.get("person");

 function target(base){
   const u=new URL(base);
   if(person.value!=="all") u.searchParams.set("person",person.value);
   return u.href;
 }
 function matches(el){
   const t=topic.value,p=person.value;
   const ts=(el.dataset.topic||"").split(" ");
   const ps=(el.dataset.person||"").split(" ");
   return (t==="all"||ts.includes(t))&&(p==="all"||ps.includes(p));
 }
 function apply(){
   document.querySelectorAll("[data-filter]").forEach(el=>{el.hidden=!matches(el);});
   const results=document.getElementById("person-results");
   if(results) results.hidden=person.value==="all" && topic.value==="all";
   document.querySelectorAll("[data-comp]").forEach(el=>{
     el.hidden=person.value!=="all" && el.dataset.comp!==person.value;
   });
   document.querySelectorAll(".nh-voices").forEach(grid=>{
     const visible=Array.from(grid.children).filter(c=>!c.hidden).length;
     grid.style.setProperty("--cols",String(Math.min(4,Math.max(1,visible===5?3:visible))));
   });
   document.querySelectorAll('a[href^="'+ROOT+'"]').forEach(a=>{
     if(a.closest(".url")||a.closest("footer")) return;
     const u=new URL(a.href);
     if(u.pathname===new URL(ROOT).pathname) u.searchParams.delete("topic");
     if(person.value!=="all") u.searchParams.set("person",person.value);
     else u.searchParams.delete("person");
     a.href=u.href;
   });
   const cards=Array.from(document.querySelectorAll(".topic"));
   const any=page==="index"?cards.some(c=>!c.hidden):Array.from(document.querySelectorAll(".voice")).some(c=>!c.hidden);
   let msg="";
   if(!any) msg="No entries match these filters. Coming-soon topics have no entries yet.";
   else if(page==="index" && topic.value!=="all" && !document.querySelector('.topic[data-topic="'+topic.value+'"]:not(.soon)')) msg="This topic is coming soon.";
   status.textContent=msg; status.hidden=!msg;
 }
 topic.addEventListener("change",()=>{
   if(page!=="index"){
     if(topic.value==="all"){location.href=target(ROOT);return;}
     const active=["colds-flu","cancer","fasting","seed-oils","blood-sugar","circadian","inflammation","gut","detox","cholesterol","vaccines","supplements"];
     if(active.includes(topic.value)){location.href=target(ROOT+topic.value+"/");return;}
     const u=new URL(target(ROOT));u.searchParams.set("topic",topic.value);location.href=u.href;return;
   }
   apply();sync();
 });
 function sync(){
   const u=new URL(location.href);
   if(page==="index"){if(topic.value==="all")u.searchParams.delete("topic");else u.searchParams.set("topic",topic.value);}
   if(person.value==="all")u.searchParams.delete("person");else u.searchParams.set("person",person.value);
   history.replaceState(null,"",u.href);
 }
 person.addEventListener("change",()=>{apply();sync();});
 document.getElementById("reset-filters").addEventListener("click",()=>{
   if(page!=="index"){location.href=ROOT;return;}
   topic.value="all";person.value="all";apply();sync();
 });

 const PT={
 "Weekly Schedule":"Cronograma Semanal","32 Principles":"32 Princípios","15-Position Curriculum":"Currículo de 15 Posições",
 "Flowcharts":"Fluxogramas","Drills":"Exercícios","Reference":"Referências","Legends":"Lendas"
 };
 const labels={
 en:{natural:"Natural Health",topics:"All topics",brand:"Weekly Schedule · Stand-Up First · 32 Principles",title:"Natural Health Reference"},
 pt:{natural:"Saúde Natural",topics:"Todos os tópicos",brand:"Cronograma Semanal · Em Pé Primeiro · 32 Princípios",title:"Referência de Saúde Natural"}
 };
 const topPT={"colds-flu":"Resfriados e gripe","cancer":"Câncer","fasting":"Jejum","seed-oils":"Óleos de sementes","blood-sugar":"Glicemia","circadian":"Saúde circadiana","inflammation":"Inflamação","gut":"Saúde intestinal","detox":"Desintoxicação","cholesterol":"Colesterol e coração","vaccines":"Vacinas","supplements":"Suplementos"};
 function language(l,save){
   l=l==="pt"?"pt":"en";
   document.documentElement.lang=l==="pt"?"pt-BR":"en";
   document.querySelectorAll("[data-en]").forEach(a=>{a.textContent=l==="pt"?(PT[a.dataset.en]||a.dataset.en):a.dataset.en;});
   document.querySelectorAll("[data-i18n]").forEach(a=>{a.textContent=labels[l][a.dataset.i18n];});
   document.querySelectorAll("[data-topic-name]").forEach(a=>{if(!a.dataset.original)a.dataset.original=a.textContent;a.textContent=l==="pt"?topPT[a.dataset.topicName]:a.dataset.original;});
   document.querySelectorAll("[data-lang]").forEach(b=>{const on=b.dataset.lang===l;b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on));});
   const note=document.getElementById("lang-note");if(note)note.hidden=l!=="pt";
   if(save){try{localStorage.setItem("bjj-lang",l);}catch(e){}}
 }
 let lang="en";try{if(localStorage.getItem("bjj-lang")==="pt")lang="pt";}catch(e){}
 document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>language(b.dataset.lang,true)));
 language(lang,false);
 apply();
})();
