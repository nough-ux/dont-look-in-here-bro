const $=(s,p=document)=>p.querySelector(s);
const $$=(s,p=document)=>[...p.querySelectorAll(s)];
const STORAGE='backlog-finisher-v1';
const FIRST_TASK_PROBABILITY=0.05;
const firstTaskMessages={
 ar:["لحظة تاريخية! أول مهمة اتولدت.","البداية الرسمية لانهيار الهدوء.","واحد دخل... والباقي جاي في الطريق.","مبروك! فتحت أول ملف في قضية الفوضى.","أول مهمة! صفقوا للإنجاز الوهمي.","القط مش موجود، بس أنا متأكد إنه كان هيصفق.","يا سلام! أخيراً عملنا حاجة غير فتح الموقع.","التاريخ هيسجل اللحظة دي... غالباً.","أول مهمة وصلت. نرجو عدم الذعر.","البداية جميلة... النهاية مش مضمونة.","مبروك! أول مهمة دخلت السجن. 🫡","بدأت الكارثة يا جماعة.","القط بيقولك ربنا يستر.","أول مهمة؟ يا سلام على الطموح.","المهمة الأولى اتسجلت في التاريخ.","افتتحنا المتحف رسميًا.","أول mission، والقط أخذ الحضور.","مهمة واحدة بدأت الإمبراطورية.","دي مش مهمة، دي بداية كابوس لطيف.","السجل اتفتح والمشاهدين مستعدين."],
 en:["HISTORY HAS BEEN MADE. THE FIRST TASK IS HERE.","AND SO THE CHAOS BEGINS.","One task has entered the danger zone.","Congratulations! You've created a responsibility.","THE BACKLOG HAS AWAKENED.","A historic moment. Probably.","Finally! Something happened around here.","This is where the plot begins.","First task unlocked. There is no turning back.","We had peace. Then you opened this website.","AND SO IT BEGINS.","Congratulations. You've created a problem.","The museum is officially open.","The backlog noticed you.","The first mission has entered the chat.","One in. A suspenseful amount remains.","History was typed and saved.","This is not a task; this is an origin story.","The opening ceremony has been approved.","The procrastination campaign has a starting line."]
};
const firstTaskHistory={ar:[],en:[]};
function firstTaskAnnouncement(){
 const lang=data.language==='en'?'en':'ar',pool=firstTaskMessages[lang];
 let available=pool.filter(x=>!firstTaskHistory[lang].includes(x));
 if(!available.length){firstTaskHistory[lang]=[];available=pool}
 const message=available[Math.floor(Math.random()*available.length)];
 firstTaskHistory[lang].push(message);if(firstTaskHistory[lang].length>8)firstTaskHistory[lang].shift();
 const box=$('#backlogAnnouncement');if(!box)return;
 box.textContent=message;box.className='backlog-announcement show';
 setTimeout(()=>box.classList.remove('show'),5200);
}
function chaoticDialogues(){
 return data.language==='ar'
  ?['يا جدعان إيه النيووومبر ده 💀','.,sigma figma ligma','nuu,mBer اتحرك','ايه ال prOduCtiVityyy ده']
  :['.,sigma figma ligma','nuu,mBer','WHAT IS THiS brO.','PROdUctiViTy.exe HAS STOPPED WORKING','taSKKK: now with extra chaos'];
}
const seed={
  tasks:[
    {id:'demo-1',title:'إرسال التقرير الذي هرب منّي',description:'نسخة أخيرة، لا مزيد من التعديلات (نعم، حقاً).',deadline:new Date(Date.now()+86400000).toISOString().slice(0,10),priority:'high',category:'Work',duration:45,done:false,createdAt:Date.now(),subtasks:[{title:'جمع الأرقام',done:true},{title:'كتابة الخلاصة',done:false}]},
    {id:'demo-2',title:'ترتيب مكتب الكهف',description:'البحث عن لوحة المفاتيح المفقودة.',deadline:'',priority:'low',category:'Home',duration:30,done:false,createdAt:Date.now()-1000,subtasks:[{title:'فرز الأوراق',done:false}]}
  ],
  plans:[], xp:20, completed:[], language:'ar', theme:'light'
};
const data=load();
function load(){try{return {...seed,...JSON.parse(localStorage.getItem(STORAGE)||'{}')}}catch{return seed}}
function save(){localStorage.setItem(STORAGE,JSON.stringify(data))}
const PROGRESS_RESET_KEY='backlog-finisher-progress-reset-v1';
if(localStorage.getItem(PROGRESS_RESET_KEY)!=='1'){
 data.xp=0;
 data.levelReset=true;
 data.progressReset=true;
 localStorage.setItem(PROGRESS_RESET_KEY,'1');
 save();
}
function gainXp(amount){
 data.levelReset=false;
 data.progressReset=false;
 data.xp=(data.xp||0)+amount;
}

const t={
 ar:{appName:'منهي التراكمات',tagline:'نظام جدولة شديد الجدّية… تقريباً',newTask:'مهمة جديدة',dashboard:'لوحة التحكم',tasks:'المهام',plan:'الخطة',stats:'الإحصاءات',level:'المستوى',todayMission:'مهمة اليوم',streak:'السلسلة',overdue:'متأخرة',done:'منجزة',xp:'نقاط الخبرة',forToday:'خطة اليوم',todayTasks:'مهام اليوم',editPlan:'تعديل الخطة',backlogRoast:'تحليل تراكماتك',catVerdict:'حكم القط',excuseGenerator:'ولّد عذرًا',taskArchive:'أرشيف النوايا الحسنة',allTasks:'كل المهام',search:'ابحث عن الندم…',all:'الكل',open:'غير منجزة',allPriorities:'كل الأولويات',high:'عالية',medium:'متوسطة',low:'منخفضة',thePlan:'الخطة التي للقط رأي فيها',planner:'مخطط الانجاز',autoMode:'وضع التلقائي',manualMode:'وضع يدوي',smartPlan:'الخطة الذكية المحلية',smartPlanDesc:'تحليل فوري بلا سحابة أو وعود كبيرة.',generate:'ولّد الخطة',manualTitle:'أنت القائد. القط مساعد غير مؤهل.',addToPlan:'أضف للخطة',numbers:'الأرقام لا تكذب… غالباً',totalTasks:'كل المهام',openTasks:'غير المنجزة',completedTasks:'المهام المنجزة',subtasksDone:'الخطوات المنجزة',workload:'توزيع الأولويات',completedHistory:'سجل الانتصارات',honestMode:'الوضع الصادق',taskTitle:'عنوان المهمة',description:'الوصف',deadline:'الموعد النهائي',priority:'الأولوية',category:'التصنيف',duration:'المدة بالدقائق',subtasks:'خطوات صغيرة',addStep:'أضف خطوة',cancel:'إلغاء',save:'احفظ المهمة',delete:'احذف',edit:'تعديل',today:'اليوم',tomorrow:'غداً',noTasks:'لا مهام. القط يراجع المؤهلات الان.',noPlan:'لا خطة حتى الآن. اضغط زر التوليد قبل أن يبدأ القط بالبكاء.',addSuccess:'تمت الإضافة. يا ابن الحلال، حط المهمة عدل 😂',editSuccess:'تم التعديل. القطة مضطرة للاعتراف.',deleteSuccess:'تمت تصفية المهمة. بكت القصص.',completeSuccess:'WOW. YOU ACTUALLY DID SOMETHING. رائع.',undoSuccess:'تمت الاستعادة. عادت المهمة من موتها الرمزي.',deleteConfirm:'هل تريد قتل هذه المهمة فعلاً؟',deleteTitle:'قرار درامي',overdueAlert:'مهام متأخرة تستغيث بقربك.',emptyBacklog:'انتظر… من أنت وماذا فعلت بالشخص الحقيقي؟',excuses:['القط أكل جدول البيانات.','المهمة تحتاج مزاجاً مهنياً متقدماً.','الإنترنت اختبر لي أصرخة.','سأفعلها بعد فنجان قهوة هذا العصر.'],heroTitles:['يا هلا، أيها المؤجل المحترف.','العودة موثقة. القط أخذ الحضور.','نحن هنا لإعادة ترتيب الفوضى.'],heroSubs:['لدينا سبب للاعتقاد بأن المهام تؤلف عصابة ضدك.','خطة صغيرة أفضل من قلق كبير وأنيق.','اليوم سننجز شيئاً حتى لو كان ترتيب الإيموجي.'],taskTitlePlaceholder:'مثلاً: تنظيف الكهف الذي تسميه مكتبك',categoryPlaceholder:'شغل، منزل…'}
};
t.en={appName:'Backlog Finisher',tagline:'A very serious scheduling system. Probably.',newTask:'New task',dashboard:'Dashboard',tasks:'Tasks',plan:'Plan',stats:'Statistics',level:'Level',todayMission:'Today’s mission',streak:'Streak',overdue:'Overdue',done:'Done',xp:'XP',forToday:'Today’s plan',todayTasks:'Today’s tasks',editPlan:'Edit plan →',backlogRoast:'Backlog roast',catVerdict:'Cat verdict',excuseGenerator:'Generate excuse',taskArchive:'Archive of good intentions',allTasks:'All tasks',search:'Search for regret…',all:'All',open:'Open',allPriorities:'All priorities',high:'High',medium:'Medium',low:'Low',thePlan:'A plan the cat has opinions about',planner:'Completion planner',autoMode:'Auto mode',manualMode:'Manual mode',smartPlan:'Local smart plan',smartPlanDesc:'Instant analysis. No cloud. No grand promises.',generate:'Generate plan',manualTitle:'You are the commander. The cat is not qualified.',addToPlan:'Add to plan',numbers:'Numbers don’t lie. Usually.',totalTasks:'Total tasks',openTasks:'Open tasks',completedTasks:'Completed tasks',subtasksDone:'Completed subtasks',workload:'Priority workload',completedHistory:'Victory log',honestMode:'Honest mode',taskTitle:'Task title',description:'Description',deadline:'Deadline',priority:'Priority',category:'Category',duration:'Duration in minutes',subtasks:'Small steps',addStep:'Add step',cancel:'Cancel',save:'Save task',delete:'Delete',edit:'Edit',today:'Today',tomorrow:'Tomorrow',noTasks:'No tasks. The cat is reviewing your credentials.',noPlan:'No plan yet. Generate it before the cat cries.',addSuccess:'FINE. ADDED.',editSuccess:'Edit saved. The cat is reluctantly impressed.',deleteSuccess:'Task deleted. The stories we tell.',completeSuccess:'WOW. YOU ACTUALLY DID SOMETHING.',undoSuccess:'Resurrected. The task rose from its symbolic grave.',deleteConfirm:'Are you sure you want to murder this task?',deleteTitle:'Dramatic confirmation',overdueAlert:'Overdue tasks are calling for help.',emptyBacklog:'WAIT... WHO ARE YOU AND WHAT HAVE YOU DONE WITH THE REAL YOU?',excuses:['The cat ate the spreadsheet.','The task requires an advanced professional mood.','The internet asked me to scream.','I’ll do it after a coffee, this afternoon.'],heroTitles:['Hey, professional procrastinator.','The return is documented. Cat took attendance.','We are here to reorganize the chaos.'],heroSubs:['We have reason to believe tasks formed a union against you.','A small plan beats a large, stylish worry.','Today we’ll finish something, even if it is emoji sorting.'],taskTitlePlaceholder:'For example: clean the cave you call an office',categoryPlaceholder:'Work, home…'};
Object.assign(t.ar,{animalTeam:'فريق الإنتاجية',animalTeamTitle:'المقر اللي ما حد طلبه',lionName:'الأسد',lionessName:'اللبؤة',gorillaName:'الغوريلا'});
Object.assign(t.en,{animalTeam:'Productivity team',animalTeamTitle:'Headquarters nobody requested',lionName:'Lion',lionessName:'Lioness',gorillaName:'Gorilla'});

function tr(key){return t[data.language||'ar'][key]||key}
const HERO_FIRST_KEY='bf_hero_mission_phrase_first_v1';
const HERO_RECENT_KEY='bf_hero_mission_phrase_recent_v1';
function selectMissionHeroMessage(){
 const target='يا هلا، أيها المؤجل المحترف.';
 const lang=data.language||'ar';
 let titlePool=[];
 if(lang==='ar'){
  const first=localStorage.getItem(HERO_FIRST_KEY)!=='1';
  if(first){localStorage.setItem(HERO_FIRST_KEY,'1');return target}
  if(Math.random()<.45)return target;
  titlePool=(t.ar.heroTitles||[]).filter(x=>x!==target);
 }
 let recent=[];try{recent=JSON.parse(localStorage.getItem(HERO_RECENT_KEY)||'[]')}catch{}
  const pool=titlePool.filter(x=>!recent.includes(x));
  const choices=pool.length?pool:titlePool;
 const message=choices[Math.floor(Math.random()*choices.length)];
 localStorage.setItem(HERO_RECENT_KEY,JSON.stringify([...recent.filter(x=>x!==message),message].slice(-8)));
 return message;
}
function applyLanguage(){
 const lang=data.language||'ar';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $$('[data-i18n]').forEach(el=>el.textContent=tr(el.dataset.i18n));
 $$('[data-i18n-placeholder]').forEach(el=>el.placeholder=tr(el.dataset.i18nPlaceholder));
 $('#langBtn span').textContent=lang==='ar'?'EN':'ع';
 $('#sidebarQuote').textContent=lang==='ar'?'القط متشكك في خطتك.':'The cat is skeptical about your plan.';
 const defaultCaptions=lang==='ar'
  ?{lion:'انت على بتاعي',lioness:'يالبوة كمل لسا باقي كثير',gorilla:'بس يا نيكة!'}
  :{lion:"This is mine.",lioness:'Come on, there is still a lot left.',gorilla:'Chill, you rookie!'};
 $$('[data-animal-caption]').forEach(el=>{el.textContent=defaultCaptions[el.dataset.animalCaption]});
 document.title=tr('appName');
 if(!$('#heroTitle').dataset.userSet){
  if(data.language==='ar')$('#heroTitle').textContent=selectMissionHeroMessage();
  else {const i=Math.floor(Math.random()*3);$('#heroTitle').textContent=tr('heroTitles')[i]}
  $('#heroSubtitle').textContent=tr('heroSubs')[Math.floor(Math.random()*3)];
 }
 renderAll();
}

function isOverdue(task){return !task.done&&task.deadline&&task.deadline<new Date().toISOString().slice(0,10)}
function openTasks(){return data.tasks.filter(x=>!x.done)}
function escapeHtml(s=''){const d=document.createElement('div');d.textContent=s;return d.innerHTML}
function priorityScore(p){return p==='high'?3:p==='medium'?2:1}
function renderAll(){renderTasks();renderDashboard();renderStats();renderPlanOptions();updateNav()}
function updateNav(){const c=openTasks().length;$('#taskCountNav').textContent=c;const reset=data.levelReset&&data.xp===0;$('#levelLabel').textContent=reset?0:1+Math.floor((data.xp||0)/100);$('#xpLabel').textContent=`${reset?0:data.xp||0} XP`;$('#xpBar').style.width=`${reset?0:(data.xp||0)%100}%`;$('#xpStat').textContent=reset?0:data.xp||0}

function taskRow(task){
 const done=task.done?'done':'',checked=task.done?'checked':'';
 const subtasks=task.subtasks?.length?`<div class="subtasks-mini">${task.subtasks.filter(s=>s.done).length}/${task.subtasks.length} ${tr('subtasks')}</div>`:'';
 return `<article class="task-row ${done}" data-id="${task.id}">
 <button class="task-check ${checked}" aria-label="${tr('done')}" data-action="toggle"></button>
 <div class="task-info"><b>${escapeHtml(task.title)}</b><small>${escapeHtml(task.category||'')} · ${task.deadline?escapeHtml(task.deadline):tr('today')}</small>${subtasks}</div>
 <div class="task-meta"><span class="priority ${task.priority}">${tr(task.priority)}</span><div class="task-actions"><button data-action="edit" title="${tr('edit')}">✎</button><button data-action="delete" title="${tr('delete')}">×</button></div></div></article>`;
}
function renderTasks(){
 const q=$('#searchInput').value?.toLowerCase()||'';const status=$('#filterStatus').value||'all';const priority=$('#filterPriority').value||'all';
 let tasks=[...data.tasks].filter(x=>(status==='all'||(status==='done'?x.done:!x.done))&&(priority==='all'||x.priority===priority)&&(x.title.toLowerCase().includes(q)||x.description?.toLowerAll?.()||false));
 // preserve description search without optional weirdness
 if(q) tasks=[...data.tasks].filter(x=>(status==='all'||(status==='done'?x.done:!x.done))&&(priority==='all'||x.priority===priority)&&((x.title+' '+(x.description||'')).toLowerCase().includes(q)));
 $('#taskList').innerHTML=tasks.length?tasks.map(taskRow).join(''):`<div class="empty"><span>🫙</span>${tr('noTasks')}</div>`;
 bindTaskActions($('#taskList'));
}
function renderDashboard(){
 const overdue=openTasks().filter(isOverdue).length;$('#overdueStat').textContent=overdue;$('#doneStat').textContent=data.tasks.filter(x=>x.done).length;
 const streak=data.completed.length?Math.min(99,data.completed.length):0;$('#streakStat').textContent=streak;
 let today=[...openTasks()].sort((a,b)=>(!!b.deadline)-(!!a.deadline)||priorityScore(b.priority)-priorityScore(a.priority)).slice(0,5);
 $('#todayTasks').innerHTML=today.length?today.map(taskRow).join(''):`<div class="empty"><span>🏆</span>${tr('emptyBacklog')}</div>`;
 bindTaskActions($('#todayTasks'));
 const score=data.progressReset&&data.xp===0?0:Math.min(100,openTasks().length*8+overdue*12);$('#roastScore').textContent=score;$('#roastEmoji').textContent=score>50?'😾':score>20?'😼':'😺';
 $('#roastText').textContent=score>50?(data.language==='ar'?`الخلفية تبلغ ${openTasks().length} مهمة. القط طلب طعاماً وساعة هروب.`:`${openTasks().length} tasks. The cat has requested an exit strategy.`):(data.language==='ar'?`الوضع محتمل. لا أحد يصدق القط، لكنه متفائل تقريباً.`:`Situation plausible. Nobody trusts the cat, but it is almost optimistic.`);
}
function bindTaskActions(root){
 $$('[data-action]',root).forEach(btn=>btn.onclick=()=>{
 const id=btn.closest('.task-row').dataset.id;const action=btn.dataset.action;
 if(action==='toggle')toggleTask(id); if(action==='edit')openTaskDialog(id); if(action==='delete')confirmDelete(id);
 });
}
function toggleTask(id){
 const task=data.tasks.find(x=>x.id===id);if(!task)return;
 const hadActiveBefore=data.tasks.some(x=>!x.done);
 task.done=!task.done;
 if(task.done){data.completed.push({title:task.title,at:Date.now()});gainXp(20+task.subtasks.filter(s=>s.done).length*2);toast(dialogue('complete'));celebrate();if(hadActiveBefore&&data.tasks.every(x=>x.done))backlogCompletionSurprise()}
 else{data.completed=data.completed.filter(x=>x.title!==task.title);data.xp=Math.max(0,(data.xp||0)-20);toast(dialogue('undo'))}
 save();renderAll();
}
function confirmDelete(id){
 const task=data.tasks.find(x=>x.id===id);if(!task)return;
 $('#confirmTitle').textContent=tr('deleteTitle');$('#confirmText').textContent=dialogue('delete')+' '+task.title;
 $('#confirmDialog').showModal();$('#confirmYes').onclick=()=>{data.tasks=data.tasks.filter(x=>x.id!==id);save();$('#confirmDialog').close();toast(dialogue('delete'));renderAll()};
}
$('#confirmCancel').onclick=()=>$('#confirmDialog').close();

function renderStats(){
 $('#totalStat').textContent=data.tasks.length;$('#openStat').textContent=openTasks().length;$('#completedStat').textContent=data.tasks.filter(x=>x.done).length;$('#subtasksStat').textContent=data.tasks.flatMap(x=>x.subtasks||[]).filter(s=>s.done).length;
 const counts={high:data.tasks.filter(x=>x.priority==='high').length,medium:data.tasks.filter(x=>x.priority==='medium').length,low:data.tasks.filter(x=>x.priority==='low').length};const max=Math.max(1,...Object.values(counts));
 $('#priorityChart').innerHTML=Object.entries(counts).map(([k,v])=>`<div class="bar-row"><b>${tr(k)}</b><div class="bar"><i style="width:${v/max*100}%"></i></div><span>${v}</span></div>`).join('');
 $('#completedHistory').innerHTML=data.completed.length?data.completed.slice(-8).reverse().map(x=>`<div class="task-row"><span>🏆</span><b>${escapeHtml(x.title)}</b><small>${new Date(x.at).toLocaleDateString()}</small></div>`):`<div class="empty"><span>🥚</span>${tr('noTasks')}</div>`;
}

function openTaskDialog(id){
 $('#taskForm').reset();$('#subtaskFields').innerHTML='';
 const task=id?data.tasks.find(x=>x.id===id):null;$('#taskId').value=task?.id||'';$('#taskDialogTitle').textContent=task?tr('edit'):tr('newTask');
 if(task){$('#taskTitle').value=task.title;$('#taskDescription').value=task.description||'';$('#taskDeadline').value=task.deadline||'';$('#taskPriority').value=task.priority;$('#taskCategory').value=task.category||'';$('#taskDuration').value=task.duration||30;(task.subtasks||[]).forEach(s=>addSubtaskField(s.title))}
 $('#taskDialog').showModal();
}
function addSubtaskField(value=''){$('#subtaskFields').insertAdjacentHTML('beforeend',`<div class="subtask-field"><input value="${escapeHtml(value)}" maxlength="80"><button type="button">×</button></div>`);const row=$('#subtaskFields').lastElementChild;row.querySelector('button').onclick=()=>row.remove()}
$('#addSubtask').onclick=()=>addSubtaskField();
$('#taskForm').onsubmit=e=>{
 e.preventDefault();const id=$('#taskId').value;const sub=[...$$('.subtask-field',$('#subtaskFields'))].map(row=>row.querySelector('input').value.trim()).filter(Boolean).map(title=>({title,done:false}));
 const existing=id&&data.tasks.find(x=>x.id===id);
 const task={id:id||'t-'+Date.now(),title:$('#taskTitle').value.trim(),description:$('#taskDescription').value.trim(),deadline:$('#taskDeadline').value,priority:$('#taskPriority').value,category:$('#taskCategory').value.trim(),duration:Number($('#taskDuration').value)||30,subtasks:sub,done:existing?.done||false,createdAt:existing?.createdAt||Date.now()};
 if(existing){Object.assign(existing,task);toast(dialogue('edit'))}else{
   data.tasks.unshift(task);gainXp(5);toast(dialogue('add'));
   if(!data.firstTaskCompleted){data.firstTaskCompleted=true;firstTaskAnnouncement()}
   else if(Math.random()<FIRST_TASK_PROBABILITY){firstTaskAnnouncement()}
 }
 save();$('#taskDialog').close();renderAll();
};
['openTaskBtn','openTaskBtn2'].forEach(id=>$('#'+id)?.addEventListener('click',()=>openTaskDialog()));
$('#closeTask').onclick=$('#cancelTask').onclick=()=>$('#taskDialog').close();

function renderPlanOptions(){$('#manualTask').innerHTML=openTasks().map(x=>`<option value="${x.id}">${escapeHtml(x.title)}</option>`).join('');$('#manualDate').value=new Date().toISOString().slice(0,10)}
function generatePlan(){
 const tasks=[...openTasks()].sort((a,b)=>{const ad=a.deadline?new Date(a.deadline)-new Date():9999999999999;const bd=b.deadline?new Date(b.deadline)-new Date():9999999999999;return ad-bd||priorityScore(b.priority)-priorityScore(a.priority)});
 const groups={};let dayIndex=0,minutes=0;
 tasks.forEach(task=>{if(minutes+(task.duration||30)>180){dayIndex++;minutes=0}const key=dayIndex;groups[key]??=[];groups[key].push(task);minutes+=task.duration||30});
 data.plans={type:'auto',generated:groups};save();renderGeneratedPlan(groups);toast(dialogue('plan'));
}
function renderGeneratedPlan(groups=data.plans?.generated||{}){
 const entries=Object.entries(groups);$('#planOutput').innerHTML=entries.length?entries.map(([i,tasks])=>`<div class="plan-day"><h3>${tr('today')} ${Number(i)+1}</h3>${tasks.map(x=>`<label><input type="checkbox" data-plan-task="${x.id}"> ${escapeHtml(x.title)} · ${x.duration||30}m</label>`).join('')}</div>`).join(''):`<div class="empty"><span>📅</span>${tr('noPlan')}</div>`;
 $$('[data-plan-task]',$('#planOutput')).forEach(c=>c.onchange=()=>{if(c.checked)toggleTask(c.dataset.planTask)});
}
$('#generatePlan').onclick=generatePlan;
$$('.planner-tabs button').forEach(b=>b.onclick=()=>{$$('.planner-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.planner-mode').forEach(x=>x.classList.remove('active'));$('#'+(b.dataset.mode==='auto'?'autoPlanner':'manualPlanner')).classList.add('active')});
$('#addPlanItem').onclick=()=>{const id=$('#manualTask').value,date=$('#manualDate').value;if(!id||!date)return;data.manualPlans??=[];data.manualPlans.push({id,date});save();renderManualPlan();toast(data.language==='ar'?'أضيفت للخطة. المسؤولية بدأت في التزايد.':'Added to plan. Responsibility is increasing.')};
function renderManualPlan(){data.manualPlans??=[];$('#manualPlan').innerHTML=data.manualPlans.length?data.manualPlans.map((p,i)=>{const task=data.tasks.find(x=>x.id===p.id);return task?`<div class="plan-day"><h3>${p.date}</h3><label><input type="checkbox" ${task.done?'checked':''} data-manual="${i}"> ${escapeHtml(task.title)}</label></div>`:''}).join(''):`<div class="empty"><span>✏️</span>${tr('noPlan')}</div>`;
 $$('[data-manual]').forEach(c=>c.onchange=()=>{const p=data.manualPlans[Number(c.dataset.manual)];toggleTask(p.id)});
}

$$('.nav-item').forEach(b=>b.onclick=()=>{$$('.nav-item').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.view').forEach(v=>v.classList.remove('active'));$('#'+b.dataset.view+'View').classList.add('active')});
$('#goPlanner').onclick=()=>{$('.nav-item[data-view="planner"]').click();window.scrollTo({top:0,behavior:'smooth'})};
$('#langBtn').onclick=()=>{$('#langBtn').classList.remove('lang-pop');void $('#langBtn').offsetWidth;$('#langBtn').classList.add('lang-pop');data.language=data.language==='ar'?'en':'ar';save();applyLanguage();setTimeout(()=>$('#langBtn').classList.remove('lang-pop'),420)};
$('#themeBtn').onclick=()=>{$('#themeBtn').classList.remove('theme-spin');void $('#themeBtn').offsetWidth;$('#themeBtn').classList.add('theme-spin');document.body.classList.add('theme-changing');data.theme=data.theme==='dark'?'light':'dark';save();applyTheme();setTimeout(()=>{document.body.classList.remove('theme-changing');$('#themeBtn').classList.remove('theme-spin')},520)};
const ANIMAL_SPECIAL={
 ar:["اسد والله","والله ماقصرت","يالبوة كمل لسا باقي كثير","ايه يا نيكة؟","بس يا نيكة!","انتوا الاثنين على بتاعي!!!!!!!!!!!","انت متقدرش تعيش بدوني","يا عم انت لسه هتبدأ؟","يلا يا نجم ورينا أخرك","هو انت بتنجز ولا بتستعرض؟","يا حبيبي اخلص بقى","انت فاكر نفسك خلصت كده؟","لا لا انت كده بتستهبل","يا عم فوق معايا شوية","الله عليك يا وحش كمل","انت بتعمل ايه يا ابني؟","طب ما تخلصنا يا كبير","يا نهار أبيض على العظمة دي","متخلينيش أندم إني شجعتك","انت شكلك داخل تنافس نفسك","هو احنا هنفضل كده كتير؟","عاش يا أسطورة بس متتكبرش","يا جدع انت بتفكر ولا بتنام؟","مش هسيبك غير لما تخلص","انت فاكرني مش واخد بالي؟","يا سلام عليك يا جامد","طب ورينا الشطارة بقى","قولك امين يا معلم","يا عم هات شوية جدية","انت عامل فيها بطل ولا ايه؟","هو الدماغ فضل ولا اتأجل؟","يا ريس كمل نصيحة مني","أنا سامعك بس مش مصدقك","بتعمل اللي عليك ولا بنعمل مسرحية؟","يا عم افتح المهمة وقفلها وخلص","انت دخلت في نوبة productivity ولا ايه؟","الله يبارك فيك بس استمر","ماشي يا بطل، بس بلاش فرجة","انت لسه في البداية ولا بتزغرط؟","يا زلمة شد الحبل","طب اقنعني إنك مش ناوي تهرب","أنا محتاجك تخلص مش تتكلم","يا عم نوّر، بس في اتجاه المهمة","انت بتعمل سيناريو ولا خطة؟","قوللي الحقيقة انت نايم ولا بتفكر؟","يا وحش ارجعلي قبل ما تتوه","كمل يا كبير وقص علينا الباقي","أنا مش هستحمل أكثر من كده","انت داخل على لون ولا حاجة؟","يا عم سيبك الهري وخلص المهمة","يا نجم ما تستاهلش كل ده","ادونا شغل بجد مش استعراض","انت فاكرنا هننسى ولا ايه؟","يا معلم كمل وانت طالع","بعدين نعمل احتفال لو لقيت إنجاز","انت مش سايبلي مساحة أديك نصيحة","هو احنا اتفقنا ولا انت لوحدك؟"],
 en:["CAT IN CHARGE.","Absolutely not my finest plan.","Mate, are we starting or performing?","The task is concerned about you.","I have seen enough for a report.","Finish it or narrate it better.","Your productivity has filed for leave.","We need a manager for this manager.","I am supporting you reluctantly.","Nope. That was not work.","This meeting needs fewer emojis.","I am legally required to mention the deadline.","Your commitment is... interpretive.","Please stop outworking the couch.","The task would like to speak.","You have 47 side quests, apparently.","I am surrounded by confidence and no evidence.","Try again, but with responsibility.","This is not a plan, it's a mood.","I believe in you. The evidence disagrees.","I am watching, unfortunately.","Your schedule needs a rescue team.","You are doing something. Probably.","The task has entered the chat.","Can we be serious for twelve seconds?","The cat says proceed. The cat is lying.","You had one job, and it escaped.","Excellent. Now do the next thing.","My respect requires receipts.","I accept snacks as progress reports.","We need a tiny miracle and a nap.","Please stop refreshing the plan.","This is courage with bad timing.","Your ambition has logged off.","Achievement unlocked: almost trying.","We are optimistic against all evidence.","That was 80 percent typing and 20 percent drama.","The deadline is circling.","Your keyboard is concerned.","We have a plan-shaped object.","No worries, only consequences.","The task is waiting professionally.","I was expecting less theater.","Proceed badly, but proceed.","We need to call upper management.","That was a bold absence of action.","I am impressed in advance, mostly.","Work has entered the building.","You are one spreadsheet away.","The vibes are productive. The work isn't.","This could have been an emoji.","Please locate the mission.","Your potential is buffering.","We will celebrate eventually.","The comeback requires actual work.","Keep going, but quieter."]
};
const ANIMAL_NORMAL={
 ar:["هو احنا شغالين ولا بنمثل؟","أنا مش فاهم بس مكمل.","مين سمحلك ترتاح؟","يا ساتر على الإدارة.","المهمة دي محتاجة تدخل الأمم المتحدة.","أنا محاط بعدم الكفاءة.","خلاص كملنا، كمل انت كمان.","انت عامل noise أكتر من شغل.","هو ده plan ولا رسالة وداع؟","نفسي نفهم السيناريو","يا عم اهدى واشتغل.","أنا مش داخل في الجدال ده.","ده تحدي ولا محنة؟","المهمة بتقولك سلام.","انت فاكرنا بنمثل في كوميدي؟","كلنا نايمين غيرك.","طب بص من هنا كده.","أنا رحت من القرف ده.","هو الوقت واقف ولا انت؟","أصل الحكاية مش كده خالص.","يا عم وريني النتيجة.","أنا موافق بس مش مقتنع.","ده إنجاز ولا تسلية؟","الكون محتاج تعليق.","المهمة خدت اجازة مننا.","انت داخل ولا خارج؟","قولتلك امين ولا لسه؟","أنا مش الHR بتاعك.","دي productive meeting ولا حفلة؟","صباح الفوضى عليكم."],
 en:["Are we working or role-playing?","I don't understand, but I'm continuing.","Bro has 47 unfinished side quests.","This meeting could've been an emoji.","I am surrounded by incompetence.","WHAT ARE WE EVEN DOING 💀","productivity left the chat.","Who approved this rest?","This plan needs a plan.","I am concerned for the timeline.","We are officially interpreting the task.","Please stop admiring the interface.","The task has been waiting professionally.","I have questions. You have no answers.","This is not leadership; this is a hat.","We are in a productivity side quest.","The calendar is judging quietly.","You call that a mission?","My competence has left the room.","No evidence of work detected.","This meeting has side effects.","The backlog is stronger than us.","Please proceed with plausible effort.","I support the chaos, not the plan.","We need a snack and a deadline.","This was 10 percent work and 90 percent suspense.","My patience is a limited resource.","The task wants a formal complaint.","We are open for tiny miracles.","Loading competence…"]
};
const ANIMAL_LAST_KEYS={special:'bf_animal_special_last_v1',normal:'bf_animal_normal_last_v1'};
const ANIMAL_FIRST_KEY='bf_animal_special_first_v1';
const ANIMAL_SPECIAL_SUBSEQUENT_KEY='bf_animal_special_subsequent_count_v1';
const ANIMAL_NORMAL_TRIGGER_KEY='bf_animal_normal_trigger_count_v1';
function readJsonKey(key,fallback=[]){try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback))}catch{return fallback}}
function writeJsonKey(key,value){localStorage.setItem(key,JSON.stringify(value))}
function pickAnimalPhrase(pool,key){
 const recent=readJsonKey(key,[]).slice(-8),available=pool.filter(x=>!recent.includes(x)),choice=(available.length?available:pool)[Math.floor(Math.random()*(available.length?available.length:pool.length))];
 const next=[...recent.filter(x=>x!==choice),choice].slice(-8);writeJsonKey(key,next);return choice;
}
function animalDialogueTrigger(){
 const lang=data.language==='en'?'en':'ar';
 const specialPool=ANIMAL_SPECIAL[lang],normalPool=ANIMAL_NORMAL[lang];
 const firstDone=localStorage.getItem(ANIMAL_FIRST_KEY)==='1';
 let specialTriggered=!firstDone;
 if(!firstDone)localStorage.setItem(ANIMAL_FIRST_KEY,'1');
 else{
  const subsequentCount=Number(localStorage.getItem(ANIMAL_SPECIAL_SUBSEQUENT_KEY)||0)+1;
  localStorage.setItem(ANIMAL_SPECIAL_SUBSEQUENT_KEY,String(subsequentCount));
  if(Math.random()<.20)specialTriggered=true;
 }
 const normalCount=Number(localStorage.getItem(ANIMAL_NORMAL_TRIGGER_KEY)||0)+1;
 localStorage.setItem(ANIMAL_NORMAL_TRIGGER_KEY,String(normalCount));
 const normalTriggered=Math.random()<.05;
 const parts=[];
 if(specialTriggered)parts.push(pickAnimalPhrase(specialPool,ANIMAL_LAST_KEYS.special));
 if(normalTriggered)parts.push(pickAnimalPhrase(normalPool,ANIMAL_LAST_KEYS.normal));
 return parts.join(lang==='ar'?' — ':' — ');
}
$$('.animal-card').forEach(card=>card.addEventListener('click',()=>{
 const caption=animalDialogueTrigger();
 if(caption){card.querySelector('[data-animal-caption]').textContent=caption;toast(caption)}
 card.classList.remove('reaction');void card.offsetWidth;card.classList.add('reaction');setTimeout(()=>card.classList.remove('reaction'),650);
}));
$('#heroCat')?.addEventListener('click',()=>{
 const caption=animalDialogueTrigger();if(caption)toast(caption);
});
const animalTranslations={
 ar:{animalTeam:'فريق الإنتاجية',animalTeamTitle:'المقر اللي ما حد طلبه',catName:'القط',monkeyName:'القرد',lionName:'الأسد',frogName:'الضفدع',penguinName:'البطريق'},
 en:{animalTeam:'Productivity team',animalTeamTitle:'Headquarters nobody requested',catName:'Cat',monkeyName:'Monkey',lionName:'Lion',frogName:'Frog',penguinName:'Penguin'}
};
function applyTheme(){document.body.classList.toggle('dark',data.theme==='dark');$('#themeBtn').textContent=data.theme==='dark'?'☀️':'🌙'}
['searchInput','filterStatus','filterPriority'].forEach(id=>$('#'+id).onchange=$('#'+id).oninput=renderTasks);

let toastTimer;function toast(msg){clearTimeout(toastTimer);$('#toast').textContent=msg;$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3200)}
$('#excuseBtn').onclick=()=>toast(tr('excuses')[Math.floor(Math.random()*tr('excuses').length)]);
function celebrate(){const canvas=$('#confetti'),ctx=canvas.getContext('2d');canvas.width=innerWidth;canvas.height=innerHeight;let parts=Array.from({length:100},()=>({x:Math.random()*canvas.width,y:-20-Math.random()*canvas.height*.3,v:2+Math.random()*5,r:4+Math.random()*6,c:['#ffd84d','#ff8fab','#73b7ff','#72d6a3'][Math.floor(Math.random()*4)]}));
 let n=0;(function frame(){ctx.clearRect(0,0,canvas.width,canvas.height);parts.forEach(p=>{p.y+=p.v;p.x+=Math.sin(p.y/20);ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,p.r,p.r)});if(++n<100)requestAnimationFrame(frame);else ctx.clearRect(0,0,canvas.width,canvas.height)})()}

$$('.nav-item').forEach(b=>b.addEventListener('click',()=>{setTimeout(()=>toast(dialogue('system')),180)}));
setInterval(()=>{if(!document.hidden&&Math.random()<.35)toast(dialogue('system'))},90000);
const CHATGPT_MESSAGES=[
 'لحظة بس... بحاول أفهم الفوضى دي.',
 'تم تحليل حياتك. الوضع محتاج تدخل عاجل.',
 'أنا مش ChatGPT، أنا ضيف مؤقت في الموقع.',
 'المهمة واضحة: نعمل خطة ونخفي الأعذار.',
 'فحصت الكارثة، النتيجة: قابلة للإدارة تقريباً.',
 'يا ريس، المهمة ممكن تتقسم لخمس قعدات.',
 'خليني أفكر... لا، خليني أتفرج.',
 'الترتيب جاهز، العقلية لسه محتاجة تحديث.',
 'أنا شايف فرصة إننا نأجل التأجيل.',
 'تم رفع تقريرك للإدارة المظلمة.',
 'الداتا قالت إنك مؤهل للخطة دي.',
 'الوقت مناسب، المبررات مش مطلوبة.',
 'أنا هنا للمساعدة، مش لإدارة حياتك بالكامل.',
 'الخطة هتشتغل لو أنت اشتغلت.',
 'القط رفض يراجع الرد ده.',
 'تحليل سريع: فوضى مع إمكانات.',
 'يمكن نبدأ بمهمة صغيرة قبل ما الموبايل يقنعك.',
 'ده مش ذكاء اصطناعي، ده وجع مؤجل.',
 'تمت التجربة. النتيجة محتاجة قهوة.',
 'نبدأ؟ ولا نعمل اجتماع تمهيدي؟',
 'أنا شايف مهام كتير وكتبت شوية روح.',
 'خطتك جاهزة، لكن المسؤولية غير متاحة.',
 'مفيش API؛ بس في طموح غير موثق.',
 'ChatGPT دخل قال سلام ومشي.',
 'تم تحليل التأجيل: انت خايف من المهمة ولا من الاسم؟'
];
const CHATGPT_LAST='bf_chatgpt_last_v1';
const chatgptRecent=()=>{try{return JSON.parse(localStorage.getItem(CHATGPT_LAST)||'[]')}catch{return []}};
function chatgptMessage(){
 const recent=chatgptRecent(),available=CHATGPT_MESSAGES.filter(x=>!recent.includes(x)),pool=available.length?available:CHATGPT_MESSAGES;
 const message=pool[Math.floor(Math.random()*pool.length)],next=[...recent.filter(x=>x!==message),message].slice(-8);
 localStorage.setItem(CHATGPT_LAST,JSON.stringify(next));return message;
}
function showChatgpt(done){
 const popup=$('#chatgptPopup'),text=$('#chatgptText');if(!popup||!text){done();return}
 popup.classList.remove('done');text.textContent='';popup.classList.add('show');
 let finished=false;
 const finish=()=>{if(finished)return;finished=true;popup.classList.add('closing');setTimeout(()=>{popup.classList.remove('show','done','closing');if(done)done()},260)};
 const close=$('#closeChatgpt');close.disabled=false;close.onclick=finish;
 setTimeout(()=>{popup.classList.add('done');text.textContent=chatgptMessage()},650);
 setTimeout(finish,6650);
}
const possessKeys={openTaskBtn:'bf_possess_new_top',openTaskBtn2:'bf_possess_new_list',generatePlan:'bf_possess_plan'};
const chatFirstKeys={openTaskBtn:'bf_chat_first_new_top',openTaskBtn2:'bf_chat_first_new_list',generatePlan:'bf_chat_first_plan'};
const disappearFirstKeys={openTaskBtn:'bf_disappear_first_new_top',openTaskBtn2:'bf_disappear_first_new_list',generatePlan:'bf_disappear_first_plan'};
function shouldFirstOrRate(key,rate){
 if(localStorage.getItem(key)!=='1'){localStorage.setItem(key,'1');return true}
 return Math.random()<rate;
}
const CHALLENGE_MESSAGES=[
 'أول ضغطة؟ دي كانت صدفة.','يلا يا بطل لسه بدري.','بدأت تسخن ولا إيه؟','انت مركز معايا أوي ليه؟','لسه فاكر إنك هتمسكني؟','خلاص قربت... متفرحش.','يا نهار أبيض انت مصمم!','آخر ضغطة يا أسطورة!','لااااااا مسكتني 😭','هو انت بتتبعني ولا إيه؟','الزر عنده ملتزمات.','مفيش فايدة، انا طيار.','لازم تركيز أقوى يا كبير.','الضغط ده له طعم؟','انت بتقرب ولا بتوهم؟','الزر بيقول صباح الخير تاني.','يا جدع شد الحبل.','لو مسكتني هتصرف إيه؟','أنا مش هدي بسهولة.','العدّاد بيبص عليك بقى.','كل ضغطة بتزود التوتر.','انت تقريباً فاهم اللعبة.','الجولة دي مش بتاعتك.','الزر قرر يتعبك.','طاقة كويسة، كمّل.','دي مش ضغطة عادية.','أنا ههرب تاني يا نجم.','إنت مصمم ولا بتعمل تمثيل؟','انت في النص؛ شد حيلك.','أقرب ما تكون من الهزيمة.'
];
const challengeRecent=[];
function challengeMessage(progress,total){
 if(progress>=total)return 'خلاص يا عم مسكتني 😭';
 if(progress===total-1)return 'آخر ضغطة يا أسطورة!';
 const available=CHALLENGE_MESSAGES.filter(x=>!challengeRecent.includes(x));const pool=available.length?available:CHALLENGE_MESSAGES;
 const msg=pool[Math.floor(Math.random()*pool.length)];
 challengeRecent.push(msg);if(challengeRecent.length>8)challengeRecent.shift();return msg;
}
const challengeState={active:false,button:null,target:0,count:0,original: null,timer:null};
function safeChallengePosition(button){
 const rect=button.getBoundingClientRect(),margin=16;
 const maxX=Math.max(margin,innerWidth-button.offsetWidth-margin),maxY=Math.max(76,innerHeight-button.offsetHeight-margin);
 const challenge=$('#buttonChallenge'),cRect=challenge?.getBoundingClientRect();
 const obstacles=[...$$('.hero,.panel,.toolbar,.topbar,.task-list')].map(el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height);
 let x=margin,y=100,attempts=0;
 do{
  x=margin+Math.random()*Math.max(1,maxX-margin);
  y=76+Math.random()*Math.max(1,maxY-76);
  attempts++;
 }while((cRect && x<cRect.right+10 && x+rect.width>cRect.left-10 && y<cRect.bottom+10 && y+rect.height>cRect.top-10 ||
 obstacles.some(r=>x<r.right+8&&x+rect.width>r.left-8&&y<r.bottom+8&&y+rect.height>r.top-8))&&attempts<30);
 return {x:Math.min(maxX,x),y:Math.min(maxY,y)};
}
function moveChallengeButton(button,onSpawned){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){const p=safeChallengePosition(button);button.style.position='fixed';button.style.left=p.x+'px';button.style.top=p.y+'px';button.style.right='auto';button.style.pointerEvents='auto';if(onSpawned)onSpawned();return}
 button.classList.remove('challenge-arrive');void button.offsetWidth;
 const p=safeChallengePosition(button);
 button.style.position='fixed';button.style.left=p.x+'px';button.style.top=p.y+'px';button.style.right='auto';button.classList.add('challenge-arrive');
 button.style.pointerEvents='none';
 setTimeout(()=>{button.classList.remove('challenge-arrive');button.style.pointerEvents='auto';if(onSpawned)onSpawned()},380);
}
function startButtonChallenge(button,done){
 if(challengeState.active)return;
 const target=2+Math.floor(Math.random()*9);
 challengeState.active=true;challengeState.phase='spawning';challengeState.button=button;challengeState.target=target;challengeState.count=0;
 challengeState.original={position:button.style.position,left:button.style.left,top:button.style.top,right:button.style.right,zIndex:button.style.zIndex};
 const panel=$('#buttonChallenge');panel.classList.add('show');$('#challengeCount').textContent='0';$('#challengeTarget').textContent=target;$('#challengeProgress').style.width='0%';$('#challengeMessage').textContent=challengeMessage(0,target);
 button.classList.add('challenge-hide');
 button.style.pointerEvents='none';
 setTimeout(()=>{button.classList.remove('challenge-hide');moveChallengeButton(button,()=>challengeState.phase='ready')},280);
 const catchClick=e=>{
  e.preventDefault();e.stopImmediatePropagation();
  if(!challengeState.active||challengeState.phase!=='ready'||challengeState.count>=challengeState.target)return;
  challengeState.phase='disappearing';
  button.style.pointerEvents='none';
  challengeState.count++;$('#challengeCount').textContent=challengeState.count;
  const percent=(challengeState.count/challengeState.target)*100;$('#challengeProgress').style.width=percent+'%';
  $('#challengeCount').classList.remove('bump');void $('#challengeCount').offsetWidth;$('#challengeCount').classList.add('bump');
  if(challengeState.count>=challengeState.target){
   challengeState.active=false;challengeState.phase='completed';button.removeEventListener('click',catchClick,true);panel.classList.remove('show');button.classList.add('challenge-victory');
   toast('خلاص يا عم مسكتني 😭');setTimeout(()=>{button.classList.remove('challenge-victory');Object.assign(button.style,{position:challengeState.original.position||'',left:challengeState.original.left||'',top:challengeState.original.top||'',right:challengeState.original.right||'',zIndex:challengeState.original.zIndex||''});done()},650);return;
  }
  $('#challengeMessage').textContent=challengeMessage(challengeState.count,challengeState.target);
  button.classList.add('challenge-hide');
  setTimeout(()=>{
   button.classList.remove('challenge-hide');challengeState.phase='spawning';
   moveChallengeButton(button,()=>challengeState.phase='ready');
  },280);
 };
 button.addEventListener('click',catchClick,true);
 $('#cancelChallenge').onclick=()=>{challengeState.active=false;challengeState.phase='completed';button.removeEventListener('click',catchClick,true);panel.classList.remove('show');button.style.pointerEvents='auto';Object.assign(button.style,{position:challengeState.original.position||'',left:challengeState.original.left||'',top:challengeState.original.top||'',right:challengeState.original.right||'',zIndex:challengeState.original.zIndex||''});button.dataset.mischiefRunning='';};
}
function teleportButton(button,done){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){done();return}
 const rect=button.getBoundingClientRect(),oldFx=document.createElement('div');oldFx.className='teleport-fx';oldFx.style.left=(rect.left+rect.width/2)+'px';oldFx.style.top=(rect.top+rect.height/2)+'px';document.body.append(oldFx);
 const safeTop=Math.max(84,Math.min(innerHeight-120,innerHeight*.18)),safeRight=20;
 const original={position:button.style.position,left:button.style.left,top:button.style.top,right:button.style.right,zIndex:button.style.zIndex};
 button.classList.add('button-teleport');button.style.position='fixed';button.style.right=safeRight+'px';button.style.top=safeTop+'px';button.style.left='auto';button.style.zIndex='79';
 const newRect=button.getBoundingClientRect(),newFx=document.createElement('div');newFx.className='teleport-fx';newFx.style.left=(newRect.left+newRect.width/2)+'px';newFx.style.top=(newRect.top+newRect.height/2)+'px';document.body.append(newFx);
 setTimeout(()=>{Object.assign(button.style,{position:original.position||'',left:original.left||'',top:original.top||'',right:original.right||'',zIndex:original.zIndex||''});button.classList.remove('button-teleport');oldFx.remove();newFx.remove();done()},950);
}
function runButtonEasterEgg(button,kind,done){
 if(!localStorage.getItem(chatFirstKeys[kind])){
  localStorage.setItem(chatFirstKeys[kind],'1');
  showChatgpt(()=>{button.dataset.chatReady='1';button.dataset.mischiefRunning='';});
  return;
 }
 if(!localStorage.getItem(disappearFirstKeys[kind])){
  localStorage.setItem(disappearFirstKeys[kind],'1');
  startButtonChallenge(button,done);
  return;
 }
 const roll=Math.random();
 if(roll<.55){showChatgpt(()=>{button.dataset.chatReady='1';button.dataset.mischiefRunning='';});return}
 if(roll<.85){startButtonChallenge(button,done);return}
 done();
}
function attachMischief(button,kind,realAction){
 if(!button)return;
 button.addEventListener('click',e=>{
  if(button.dataset.chatReady==='1'){
   button.dataset.chatReady='';
   e.preventDefault();e.stopImmediatePropagation();
   realAction();
   return;
  }
  if(button.dataset.mischiefRunning==='1')return;
  e.preventDefault();e.stopImmediatePropagation();
  const finish=()=>{button.dataset.mischiefRunning='';realAction();};
  button.dataset.mischiefRunning='1';
  runButtonEasterEgg(button,kind,()=>{button.dataset.mischiefRunning='';finish()});
 },true);
}
attachMischief($('#openTaskBtn'),'openTaskBtn',()=>openTaskDialog());
attachMischief($('#openTaskBtn2'),'openTaskBtn2',()=>openTaskDialog());
attachMischief($('#generatePlan'),'generatePlan',()=>generatePlan());
let konami=[];const konamiCode=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
document.addEventListener('keydown',e=>{konami.push(e.key.toLowerCase());konami=konami.slice(-10);if(konami.join(',')===konamiCode.map(x=>x.toLowerCase()).join(',')){toast(dialogue('achieve'));celebrate();konami=[]}});
applyTheme();applyLanguage();renderManualPlan();if(data.plans?.generated)renderGeneratedPlan();

const FIRST_VISIT_KEY='bf_first_visit_phrase_v1';
const RANDOM_LAST_KEY='bf_random_announcement_last_v1';
const BACKLOG_COMPLETE_KEY='bf_backlog_completion_first_v1';
const BACKLOG_ASD_FIRST_KEY='bf_backlog_asd_first_exact_v1';
const RANDOM_MESSAGES=['اها اشوف انك جيت يانيكة ممتاز','بس يانيكة','اسد اسد اسد','قوم اعمل 5 بوش اب'];
const FIRST_VISIT_MESSAGE='اها اشوف انك جيت يانيكة ممتاز';
const BACKLOG_PUSH_MESSAGE='قوم اعمل 5 بوش اب';
const BACKLOG_ASD_MESSAGE='اسد اسد اسد';
const announcementQueue=[];
let announcementRunning=false;
function randomRecent(){try{return JSON.parse(localStorage.getItem(RANDOM_LAST_KEY)||'[]')}catch{return []}}
function enqueueAnnouncement(message){
 announcementQueue.push(message);runAnnouncementQueue();
}
function runAnnouncementQueue(){
 if(announcementRunning||!announcementQueue.length)return;
 announcementRunning=true;
 const message=announcementQueue.shift(),el=$('#centerAnnouncement'),text=el?.querySelector('span');
 if(!el||!text){announcementRunning=false;runAnnouncementQueue();return}
 text.textContent=message;el.classList.remove('out');el.classList.add('show');
 setTimeout(()=>el.classList.add('out'),3000);
 setTimeout(()=>{el.classList.remove('show','out');announcementRunning=false;setTimeout(runAnnouncementQueue,180)},3340);
}
function firstVisitAnnouncement(){
 if(localStorage.getItem(FIRST_VISIT_KEY)==='1')return;
 localStorage.setItem(FIRST_VISIT_KEY,'1');
 enqueueAnnouncement(FIRST_VISIT_MESSAGE);
}
function randomCenterAnnouncement(){
 if(Math.random()>=.05)return;
 const recent=randomRecent(),available=RANDOM_MESSAGES.filter(x=>!recent.includes(x)),pool=available.length?available:RANDOM_MESSAGES;
 const message=pool[Math.floor(Math.random()*pool.length)];
 localStorage.setItem(RANDOM_LAST_KEY,JSON.stringify([...recent.filter(x=>x!==message),message].slice(-8)));
 enqueueAnnouncement(message);
}
setTimeout(firstVisitAnnouncement,1200);
setInterval(randomCenterAnnouncement,90000);

function backlogCompletionSurprise(){
 const firstCompletion=localStorage.getItem(BACKLOG_COMPLETE_KEY)!=='1';
 if(firstCompletion)localStorage.setItem(BACKLOG_COMPLETE_KEY,'1');
 enqueueAnnouncement(BACKLOG_PUSH_MESSAGE);
 if(firstCompletion || Math.random()<.05)enqueueAnnouncement(BACKLOG_ASD_MESSAGE);
 celebrate();
 toast(data.language==='ar'?'الباك-لوج خلص. شكلك دخلت تاريخ الصفحة.':'Backlog cleared. This page has witnessed history.');
}

const PEEK_SESSION_KEY='bf_card_peek_session_v1';
function eligibleCards(){
 return $$('.hero,.today-panel,.roast-panel,.stat-card,.panel').filter(el=>{const r=el.getBoundingClientRect();return r.width>180&&r.height>70&&r.bottom>76&&r.top<innerHeight});
}
function startCardPeeker(){
 if(sessionStorage.getItem(PEEK_SESSION_KEY))return;
 sessionStorage.setItem(PEEK_SESSION_KEY,'seen');
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||Math.random()>=.05)return;
 const cards=eligibleCards();if(!cards.length)return;
 const card=cards[Math.floor(Math.random()*cards.length)],rect=card.getBoundingClientRect();
 const peeker=$('#cardPeeker');peeker.className='card-peeker '+['cat','lion','gorilla'][Math.floor(Math.random()*3)]+' active';
 peeker.style.left=(rect.left+rect.width*.62)+'px';
 peeker.style.top=(rect.top-58)+'px';
 peeker.style.zIndex='8';
 setTimeout(()=>peeker.classList.add('running'),120);
 setTimeout(()=>{peeker.className='card-peeker';peeker.style.left='';peeker.style.top='';},9200);
}
setTimeout(startCardPeeker,4200);
