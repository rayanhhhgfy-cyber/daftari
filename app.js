'use strict';
/* دفتري Daftari — invoicing & small-business accounting, local-first */
const LS_KEY='daftari_v1';
const VAT_RATE=0.16;
let lang=localStorage.getItem('daftari_lang')||'ar';
let view='dashboard';
let invFilter='all', invSearch='', expMonth='';

const T={
ar:{appName:'دفتري',localNote:'بياناتك محفوظة على جهازك',newInvoice:'+ فاتورة جديدة',dashboard:'لوحة التحكم',invoices:'الفواتير',clients:'العملاء',expenses:'المصروفات',reports:'التقارير',settings:'الإعدادات',
dashSub:'نظرة سريعة على شغل هذا الشهر',invSub:'كل فواتيرك: مسودات، مرسلة، مدفوعة ومتأخرة',cliSub:'عملاؤك وأرصدتهم وسجل تعاملاتهم',expSub:'مصروفات الشغل مصنّفة بالشهر',repSub:'أرباح وخسائر، أفضل العملاء، وضريبة المبيعات',setSub:'بيانات منشأتك والنسخ الاحتياطي',
revMonth:'إيرادات هذا الشهر',outstanding:'فواتير بانتظار الدفع',expMonth:'مصروفات هذا الشهر',profit:'صافي الربح هذا الشهر',jod:'د.أ',vsLast:'مقارنة بالشهر الماضي',
chartTitle:'الإيرادات والمصروفات',last6:'آخر 6 أشهر',revenue:'إيرادات',expense:'مصروفات',recent:'أحدث النشاطات',topClients:'أفضل العملاء',paidTotal:'إجمالي المدفوع',
invoice:'فاتورة',client:'العميل',date:'التاريخ',due:'الاستحقاق',amount:'المبلغ',status:'الـحالة',actions:'إجراءات',
draft:'مسودة',sent:'مرسلة',paid:'مدفوعة',overdue:'متأخرة',all:'الكل',search:'ابحث برقم الفاتورة أو العميل…',
markPaid:'تسجيل كمدفوعة',send:'إرسال',edit:'تعديل',print:'طباعة / PDF',del:'حذف',view:'عرض',
newClient:'+ عميل جديد',balance:'الرصيد المستحق',invoicesCount:'فاتورة',phone:'الهاتف',email:'البريد',city:'المدينة',notes:'ملاحظات',name:'الاسم',
newExpense:'+ مصروف جديد',category:'التصنيف',desc:'الوصف',total:'المجموع',
editInvoice:'تعديل فاتورة',issueDate:'تاريخ الإصدار',dueDate:'تاريخ الاستحقاق',items:'البنود',itemDesc:'وصف البند',qty:'الكمية',price:'السعر',lineTotal:'الإجمالي',addItem:'+ إضافة بند',
discount:'خصم ٪',vat:'ضريبة مبيعات 16٪',subtotal:'المجموع الفرعي',discountAmt:'الخصم',vatAmt:'الضريبة',grand:'الإجمالي المستحق',
saveDraft:'حفظ كمسودة',saveSend:'حفظ وإرسال',save:'حفظ',cancel:'إلغاء',
plTitle:'الأرباح والخسائر الشهرية',month:'الشهر',net:'الصافي',vatSummary:'ملخص ضريبة المبيعات',vatCollected:'ضريبة محصّلة من فواتير مدفوعة',vatOnSent:'ضريبة على فواتير مرسلة غير مدفوعة',
bizName:'اسم المنشأة',owner:'اسم المالك',export:'تصدير نسخة احتياطية JSON',import:'استيراد نسخة احتياطية',reset:'إعادة تعيين البيانات التجريبية',
saved:'تم الحفظ ✓',paidMsg:'تم تسجيل الفاتورة كمدفوعة 🎉',deleted:'تم الحذف',confirmDel:'متأكد من الحذف؟ لا يمكن التراجع.',
noData:'لا توجد بيانات بعد',noInvoices:'لا توجد فواتير مطابقة',expByCat:'المصروفات حسب التصنيف',history:'سجل الفواتير',
cats:{rent:'إيجار',internet:'إنترنت واتصالات',software:'برامج واشتراكات',transport:'مواصلات',marketing:'تسويق',supplies:'لوازم',salaries:'رواتب',other:'أخرى'},
backupNote:'النسخة الاحتياطية تحفظ كل بياناتك في ملف واحد. صدّرها بانتظام واحتفظ بها بمكان آمن.',
resetNote:'يعيد البيانات التجريبية الأصلية ويمسح تعديلاتك الحالية.',imported:'تم استيراد النسخة الاحتياطية ✓',badFile:'ملف غير صالح',
collected:'محصّل',pending:'بانتظار الدفع',thisMonth:'هذا الشهر',avgInvoice:'متوسط قيمة الفاتورة',collectionRate:'نسبة التحصيل'},
en:{appName:'Daftari',localNote:'Your data stays on your device',newInvoice:'+ New invoice',dashboard:'Dashboard',invoices:'Invoices',clients:'Clients',expenses:'Expenses',reports:'Reports',settings:'Settings',
dashSub:'A quick look at this month',invSub:'All invoices: draft, sent, paid, overdue',cliSub:'Clients, balances and history',expSub:'Business expenses by month',repSub:'P&L, top clients and VAT',setSub:'Business profile and backup',
revMonth:'Revenue this month',outstanding:'Awaiting payment',expMonth:'Expenses this month',profit:'Net profit this month',jod:'JOD',vsLast:'vs last month',
chartTitle:'Revenue vs expenses',last6:'Last 6 months',revenue:'Revenue',expense:'Expenses',recent:'Recent activity',topClients:'Top clients',paidTotal:'Total paid',
invoice:'Invoice',client:'Client',date:'Date',due:'Due',amount:'Amount',status:'Status',actions:'Actions',
draft:'Draft',sent:'Sent',paid:'Paid',overdue:'Overdue',all:'All',search:'Search invoice # or client…',
markPaid:'Mark paid',send:'Send',edit:'Edit',print:'Print / PDF',del:'Delete',view:'View',
newClient:'+ New client',balance:'Outstanding balance',invoicesCount:'invoices',phone:'Phone',email:'Email',city:'City',notes:'Notes',name:'Name',
newExpense:'+ New expense',category:'Category',desc:'Description',total:'Total',
editInvoice:'Edit invoice',issueDate:'Issue date',dueDate:'Due date',items:'Items',itemDesc:'Item description',qty:'Qty',price:'Price',lineTotal:'Total',addItem:'+ Add item',
discount:'Discount %',vat:'VAT 16%',subtotal:'Subtotal',discountAmt:'Discount',vatAmt:'VAT',grand:'Total due',
saveDraft:'Save draft',saveSend:'Save & send',save:'Save',cancel:'Cancel',
plTitle:'Monthly profit & loss',month:'Month',net:'Net',vatSummary:'VAT summary',vatCollected:'VAT collected (paid invoices)',vatOnSent:'VAT on sent unpaid invoices',
bizName:'Business name',owner:'Owner name',export:'Export JSON backup',import:'Import backup',reset:'Reset demo data',
saved:'Saved ✓',paidMsg:'Invoice marked as paid 🎉',deleted:'Deleted',confirmDel:'Delete permanently?',
noData:'Nothing here yet',noInvoices:'No matching invoices',expByCat:'Expenses by category',history:'Invoice history',
cats:{rent:'Rent',internet:'Internet & telecom',software:'Software',transport:'Transport',marketing:'Marketing',supplies:'Supplies',salaries:'Salaries',other:'Other'},
backupNote:'A backup saves all your data in one file. Export regularly and keep it safe.',
resetNote:'Restores the original demo data and clears your changes.',imported:'Backup imported ✓',badFile:'Invalid file',
collected:'Collected',pending:'Pending',thisMonth:'This month',avgInvoice:'Average invoice',collectionRate:'Collection rate'}
};
const t=k=>T[lang][k]||k;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'<span class="num">'+Number(n||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</span> '+t('jod');
const fmtN=n=>'<span class="num">'+Number(n||0).toLocaleString('en-US',{maximumFractionDigits:0})+'</span>';
const uid=()=> 'id'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const iso=d=>d.toISOString().slice(0,10);
const daysAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};
const daysAhead=n=>daysAgo(-n);
const monthKey=d=>String(d).slice(0,7);
const thisMonthKey=()=>iso(new Date()).slice(0,7);
function monthLabel(mk){const[y,m]=mk.split('-');const names=lang==='ar'?['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return names[+m-1]+' '+y}

/* ---------- seed ---------- */
function seed(){
  const clients=[
    {id:'c1',name:'مطعم دار الياسمين',phone:'0795550142',email:'info@daryasmin.jo',city:'عمّان',notes:'عميل شهري — إدارة حسابات التواصل'},
    {id:'c2',name:'عيادة الابتسامة لطب الأسنان',phone:'0788112233',email:'clinic@ibtisama.jo',city:'إربد',notes:'موقع + نظام حجز مواعيد'},
    {id:'c3',name:'صالون لمسة للتجميل',phone:'0799887766',email:'',city:'إربد',notes:''},
    {id:'c4',name:'متجر النور للإلكترونيات',phone:'0777001122',email:'sales@alnoor.jo',city:'الزرقاء',notes:'متجر إلكتروني قيد التطوير'},
    {id:'c5',name:'كافيه ركن القهوة',phone:'0791234567',email:'hello@rukncoffee.jo',city:'عمّان',notes:''},
    {id:'c6',name:'شركة البناء الحديث',phone:'065001234',email:'projects@modernbuild.jo',city:'عمّان',notes:'هوية بصرية + موقع تعريفي'},
    {id:'c7',name:'أكاديمية المستقبل للتدريب',phone:'0788559900',email:'info@future-academy.jo',city:'إربد',notes:''}
  ];
  const inv=(n,c,issued,due,status,items,discount=0,vat=true)=>({id:'inv'+n,number:'INV-'+new Date().getFullYear()+'-'+String(n).padStart(3,'0'),clientId:c,issueDate:issued,dueDate:due,status,items:items.map(i=>({desc:i[0],qty:i[1],price:i[2]})),discount,vat,paidDate:status==='paid'?due:null});
  const invoices=[
    inv(1,'c6',daysAgo(148),daysAgo(134),'paid',[['تصميم هوية بصرية كاملة',1,450],['تصميم شعار',1,180]]),
    inv(2,'c1',daysAgo(140),daysAgo(126),'paid',[['إدارة حسابات التواصل — شهر',1,300]]),
    inv(3,'c2',daysAgo(125),daysAgo(111),'paid',[['تصميم وتطوير موقع عيادة',1,850],['استضافة ودومين سنة',1,60]]),
    inv(4,'c5',daysAgo(112),daysAgo(98),'paid',[['تصوير منتجات — جلسة',1,220],['تصميم منيو رقمي QR',1,90]]),
    inv(5,'c1',daysAgo(108),daysAgo(94),'paid',[['إدارة حسابات التواصل — شهر',1,300],['حملة إعلانية ممولة',1,150]]),
    inv(6,'c3',daysAgo(96),daysAgo(82),'paid',[['موقع حجز مواعيد للصالون',1,520]]),
    inv(7,'c7',daysAgo(84),daysAgo(70),'paid',[['صفحة هبوط دورات تدريبية',1,260]]),
    inv(8,'c1',daysAgo(76),daysAgo(62),'paid',[['إدارة حسابات التواصل — شهر',1,300]]),
    inv(9,'c4',daysAgo(68),daysAgo(54),'paid',[['دراسة وتصميم متجر إلكتروني',1,400]]),
    inv(10,'c2',daysAgo(55),daysAgo(41),'paid',[['صيانة وتحديثات موقع — ربع سنة',1,180]]),
    inv(11,'c6',daysAgo(47),daysAgo(33),'paid',[['موقع تعريفي للشركة',1,700],['كتابة محتوى صفحات',5,40]]),
    inv(12,'c1',daysAgo(44),daysAgo(30),'paid',[['إدارة حسابات التواصل — شهر',1,300],['تصوير ريلز — 4 فيديوهات',4,45]]),
    inv(13,'c5',daysAgo(20),daysAgo(8),'paid',[['تجديد هوية الكافيه',1,350]]),
    inv(14,'c4',daysAgo(30),daysAgo(16),'sent',[['تطوير متجر إلكتروني — دفعة أولى',1,900]],5),
    inv(15,'c3',daysAgo(15),daysAgo(3),'paid',[['إدارة حجوزات وتسويق — شهر',1,200]]),
    inv(16,'c7',daysAgo(20),daysAgo(6),'sent',[['نظام تسجيل دورات أونلاين',1,640]]),
    inv(17,'c1',daysAgo(13),daysAhead(1),'sent',[['إدارة حسابات التواصل — شهر',1,300],['حملة رمضان الإعلانية',1,200]]),
    inv(18,'c2',daysAgo(9),daysAhead(5),'sent',[['إضافة حجز أونلاين للموقع',1,380]]),
    inv(19,'c6',daysAgo(6),daysAhead(8),'draft',[['تقرير أداء الموقع وتحسين SEO',1,240]]),
    inv(20,'c5',daysAgo(3),daysAhead(11),'sent',[['تصميم عروض موسمية — 6 تصاميم',6,25]])
  ];
  const exp=(n,d,cat,desc,amount)=>({id:'exp'+n,date:d,category:cat,desc,amount});
  const expenses=[
    exp(1,daysAgo(145),'rent','إيجار مكتب — شهر',250),exp(2,daysAgo(140),'internet','إنترنت فايبر + خط هاتف',45),
    exp(3,daysAgo(132),'software','اشتراك أدوات تصميم',38),exp(4,daysAgo(115),'rent','إيجار مكتب — شهر',250),
    exp(5,daysAgo(110),'transport','مواصلات اجتماعات عملاء',60),exp(6,daysAgo(98),'marketing','إعلانات ممولة لخدماتي',90),
    exp(7,daysAgo(85),'rent','إيجار مكتب — شهر',250),exp(8,daysAgo(80),'software','اشتراك أدوات تصميم + استضافة',55),
    exp(9,daysAgo(70),'supplies','لوازم مكتبية وطباعة',35),exp(10,daysAgo(56),'rent','إيجار مكتب — شهر',250),
    exp(11,daysAgo(50),'internet','إنترنت فايبر + خط هاتف',45),exp(12,daysAgo(42),'transport','مواصلات اجتماعات عملاء',75),
    exp(13,daysAgo(28),'rent','إيجار مكتب — شهر',250),exp(14,daysAgo(24),'software','اشتراك أدوات تصميم',38),
    exp(15,daysAgo(18),'marketing','إعلانات ممولة لخدماتي',120),exp(16,daysAgo(10),'internet','إنترنت فايبر + خط هاتف',45),
    exp(17,daysAgo(5),'supplies','قهوة وضيافة مكتب',28),exp(18,daysAgo(2),'transport','مواصلات — زيارة عميل بإربد',40)
  ];
  return {clients,invoices,expenses,seq:21,settings:{business:'استوديو الأفق الرقمي',owner:'ريان الجمل',phone:'0788809843',email:'rayanaljamal550@gmail.com',city:'إربد، الأردن'}};
}
let db;
try{db=JSON.parse(localStorage.getItem(LS_KEY))||null}catch(e){db=null}
if(!db||!db.clients){db=seed();save()}
function save(){localStorage.setItem(LS_KEY,JSON.stringify(db))}

/* ---------- calculations ---------- */
const clientById=id=>db.clients.find(c=>c.id===id);
function invTotals(inv){
  const sub=inv.items.reduce((s,i)=>s+(+i.qty||0)*(+i.price||0),0);
  const disc=sub*(+inv.discount||0)/100;
  const taxable=sub-disc;
  const vat=inv.vat?taxable*VAT_RATE:0;
  return{sub,disc,taxable,vat,total:taxable+vat};
}
function invStatus(inv){
  if(inv.status==='sent'&&inv.dueDate<iso(new Date()))return'overdue';
  return inv.status;
}
const paidInMonth=mk=>db.invoices.filter(i=>i.status==='paid'&&monthKey(i.paidDate||i.dueDate)===mk).reduce((s,i)=>s+invTotals(i).total,0);
const expInMonth=mk=>db.expenses.filter(e=>monthKey(e.date)===mk).reduce((s,e)=>s+ +e.amount,0);
function lastMonths(n){const out=[];const d=new Date();d.setDate(1);for(let i=n-1;i>=0;i--){const x=new Date(d.getFullYear(),d.getMonth()-i,1);out.push(iso(x).slice(0,7))}return out}
const COLORS=['#059669','#d97706','#0284c7','#7c3aed','#db2777','#0891b2','#65a30d'];
const avatarColor=name=>COLORS[[...String(name)].reduce((s,c)=>s+c.charCodeAt(0),0)%COLORS.length];
const pill=st=>'<span class="pill '+st+'">'+t(st)+'</span>';
function toast(msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;document.getElementById('toastRoot').appendChild(el);setTimeout(()=>el.remove(),2800)}

/* ---------- shell ---------- */
const NAV=[['dashboard','📊'],['invoices','🧾'],['clients','👥'],['expenses','💸'],['reports','📈'],['settings','⚙️']];
function renderShell(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.getElementById('bizNameSide').textContent=db.settings.business;
  document.getElementById('langToggle').textContent=lang==='ar'?'English':'العربية';
  document.querySelector('[data-i18n="appName"]').textContent=t('appName');
  document.querySelector('[data-i18n="localNote"]').textContent=t('localNote');
  document.getElementById('quickInvoice').textContent=t('newInvoice');
  const overdue=db.invoices.filter(i=>invStatus(i)==='overdue').length;
  document.getElementById('mainNav').innerHTML=NAV.map(([v,ic])=>
    '<button class="nav-item'+(view===v?' active':'')+'" data-nav="'+v+'"><span class="ic">'+ic+'</span>'+t(v)+
    (v==='invoices'&&overdue?'<span class="nav-badge">'+overdue+'</span>':'')+'</button>').join('');
  document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{view=b.dataset.nav;render()});
  const subs={dashboard:'dashSub',invoices:'invSub',clients:'cliSub',expenses:'expSub',reports:'repSub',settings:'setSub'};
  document.getElementById('pageTitle').textContent=t(view);
  document.getElementById('pageSub').textContent=t(subs[view]);
}
function render(){renderShell();({dashboard:vDashboard,invoices:vInvoices,clients:vClients,expenses:vExpenses,reports:vReports,settings:vSettings}[view])()}

/* ---------- dashboard ---------- */
function chartSVG(){
  const months=lastMonths(6);
  const data=months.map(m=>({m,rev:paidInMonth(m),exp:expInMonth(m)}));
  const max=Math.max(100,...data.flatMap(d=>[d.rev,d.exp]));
  const W=640,H=230,pad=34,bw=26,gap=(W-pad*2)/6;
  let bars='',labels='';
  data.forEach((d,i)=>{
    const x=pad+i*gap+gap/2;
    const rh=(d.rev/max)*(H-60), eh=(d.exp/max)*(H-60);
    bars+='<rect x="'+(x-bw-3)+'" y="'+(H-34-rh)+'" width="'+bw+'" height="'+rh+'" rx="6" fill="url(#gRev)"><title>'+monthLabel(d.m)+' — '+t('revenue')+': '+d.rev.toFixed(0)+'</title></rect>';
    bars+='<rect x="'+(x+3)+'" y="'+(H-34-eh)+'" width="'+bw+'" height="'+eh+'" rx="6" fill="#f59e0b" opacity=".85"><title>'+monthLabel(d.m)+' — '+t('expense')+': '+d.exp.toFixed(0)+'</title></rect>';
    labels+='<text x="'+x+'" y="'+(H-12)+'" text-anchor="middle" fill="#9db8a9" font-size="12">'+monthLabel(d.m).split(' ')[0]+'</text>';
  });
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img"><defs><linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#047857"/></linearGradient></defs>'+bars+labels+'</svg>'+
    '<div class="legend"><span><i style="background:#10b981"></i>'+t('revenue')+'</span><span><i style="background:#f59e0b"></i>'+t('expense')+'</span></div>';
}
function vDashboard(){
  const mk=thisMonthKey(), prev=lastMonths(2)[0];
  const rev=paidInMonth(mk), revPrev=paidInMonth(prev);
  const exp=expInMonth(mk), expPrev=expInMonth(prev);
  const outstanding=db.invoices.filter(i=>['sent','overdue'].includes(invStatus(i)));
  const outSum=outstanding.reduce((s,i)=>s+invTotals(i).total,0);
  const delta=(a,b)=>b?(((a-b)/b*100).toFixed(0))+'%': '—';
  const kpi=(label,val,ic,color,foot)=>'<div class="card kpi"><div class="label">'+label+'<span class="kpi-ic" style="background:'+color+'26">'+ic+'</span></div><div class="value">'+val+'</div><div class="delta">'+foot+'</div></div>';
  const recent=[...db.invoices].sort((a,b)=>b.issueDate.localeCompare(a.issueDate)).slice(0,6);
  const top=db.clients.map(c=>({c,sum:db.invoices.filter(i=>i.clientId===c.id&&i.status==='paid').reduce((s,i)=>s+invTotals(i).total,0)}))
    .filter(x=>x.sum>0).sort((a,b)=>b.sum-a.sum).slice(0,5);
  const topMax=top.length?top[0].sum:1;
  document.getElementById('view').innerHTML=
  '<div class="grid kpis">'+
    kpi(t('revMonth'),fmt(rev),'💰','#10b981','<span class="'+(rev>=revPrev?'up':'down')+' num">'+delta(rev,revPrev)+'</span> <span class="muted">'+t('vsLast')+'</span>')+
    kpi(t('outstanding'),fmt(outSum),'⏳','#38bdf8','<span class="muted"><span class="num">'+outstanding.length+'</span> '+t('invoicesCount')+'</span>')+
    kpi(t('expMonth'),fmt(exp),'💸','#f59e0b','<span class="'+(exp<=expPrev?'up':'down')+' num">'+delta(exp,expPrev)+'</span> <span class="muted">'+t('vsLast')+'</span>')+
    kpi(t('profit'),fmt(rev-exp),'📈','#a78bfa','<span class="muted">'+t('thisMonth')+'</span>')+
  '</div>'+
  '<div class="grid cols2"><div class="card"><h3>'+t('chartTitle')+'<span class="hint">'+t('last6')+'</span></h3>'+chartSVG()+'</div>'+
  '<div class="card"><h3>'+t('topClients')+'</h3>'+(top.length?top.map(x=>
    '<div style="margin-bottom:15px"><div class="row-flex" style="justify-content:space-between"><span class="row-flex"><span class="avatar" style="background:'+avatarColor(x.c.name)+'">'+esc(x.c.name[0])+'</span><b>'+esc(x.c.name)+'</b></span><b>'+fmt(x.sum)+'</b></div>'+
    '<div class="progress" style="margin-top:8px"><div style="width:'+Math.round(x.sum/topMax*100)+'%"></div></div></div>').join(''):'<div class="empty">'+t('noData')+'</div>')+'</div></div>'+
  '<div class="card" style="margin-top:16px"><h3>'+t('recent')+'</h3>'+invTable(recent)+'</div>';
  bindInvActions();
}
function invTable(list){
  if(!list.length)return '<div class="empty"><div class="big">🧾</div>'+t('noInvoices')+'</div>';
  return '<div style="overflow-x:auto"><table><thead><tr><th>'+t('invoice')+'</th><th>'+t('client')+'</th><th class="hide-m">'+t('date')+'</th><th class="hide-m">'+t('due')+'</th><th>'+t('amount')+'</th><th>'+t('status')+'</th><th>'+t('actions')+'</th></tr></thead><tbody>'+
  list.map(inv=>{const c=clientById(inv.clientId)||{name:'—'};const st=invStatus(inv);
    return '<tr><td><b class="num">'+esc(inv.number)+'</b></td>'+
    '<td><span class="row-flex"><span class="avatar" style="background:'+avatarColor(c.name)+'">'+esc(c.name[0]||'?')+'</span>'+esc(c.name)+'</span></td>'+
    '<td class="hide-m num">'+inv.issueDate+'</td><td class="hide-m num">'+inv.dueDate+'</td>'+
    '<td><b>'+fmt(invTotals(inv).total)+'</b></td><td>'+pill(st)+'</td>'+
    '<td><div style="display:flex;gap:6px;flex-wrap:wrap">'+
      (st!=='paid'?'<button class="btn sm primary" data-pay="'+inv.id+'">✓ '+t('markPaid')+'</button>':'')+
      (st==='draft'?'<button class="btn sm" data-send="'+inv.id+'">'+t('send')+'</button>':'')+
      '<button class="btn sm ghost" data-edit-inv="'+inv.id+'">'+t('edit')+'</button>'+
      '<button class="btn sm ghost" data-print="'+inv.id+'">🖨</button>'+
      '<button class="btn sm danger" data-del-inv="'+inv.id+'">'+t('del')+'</button>'+
    '</div></td></tr>'}).join('')+'</tbody></table></div>';
}
function bindInvActions(){
  document.querySelectorAll('[data-pay]').forEach(b=>b.onclick=()=>{const i=db.invoices.find(x=>x.id===b.dataset.pay);i.status='paid';i.paidDate=iso(new Date());save();toast(t('paidMsg'));render()});
  document.querySelectorAll('[data-send]').forEach(b=>b.onclick=()=>{const i=db.invoices.find(x=>x.id===b.dataset.send);i.status='sent';save();toast(t('saved'));render()});
  document.querySelectorAll('[data-edit-inv]').forEach(b=>b.onclick=()=>openInvoiceEditor(db.invoices.find(x=>x.id===b.dataset.editInv)));
  document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>printInvoice(db.invoices.find(x=>x.id===b.dataset.print)));
  document.querySelectorAll('[data-del-inv]').forEach(b=>b.onclick=()=>{if(confirm(t('confirmDel'))){db.invoices=db.invoices.filter(x=>x.id!==b.dataset.delInv);save();toast(t('deleted'));render()}});
}

/* ---------- invoices ---------- */
function vInvoices(){
  const counts={all:db.invoices.length};
  ['draft','sent','paid','overdue'].forEach(s=>counts[s]=db.invoices.filter(i=>invStatus(i)===s).length);
  let list=[...db.invoices].sort((a,b)=>b.issueDate.localeCompare(a.issueDate));
  if(invFilter!=='all')list=list.filter(i=>invStatus(i)===invFilter);
  if(invSearch){const q=invSearch.toLowerCase();list=list.filter(i=>i.number.toLowerCase().includes(q)||(clientById(i.clientId)||{}).name?.toLowerCase().includes(q))}
  document.getElementById('view').innerHTML=
  '<div class="toolbar">'+['all','draft','sent','paid','overdue'].map(s=>'<button class="chip'+(invFilter===s?' active':'')+'" data-filter="'+s+'">'+t(s)+' <span class="num">('+counts[s]+')</span></button>').join('')+
  '<div class="spacer"></div><div style="min-width:230px"><input id="invSearch" placeholder="'+t('search')+'" value="'+esc(invSearch)+'"></div>'+
  '<button class="btn primary" id="newInv2">'+t('newInvoice')+'</button></div>'+
  '<div class="card">'+invTable(list)+'</div>';
  document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{invFilter=b.dataset.filter;render()});
  const s=document.getElementById('invSearch');s.oninput=()=>{invSearch=s.value;const pos=s.selectionStart;render();const n=document.getElementById('invSearch');n.focus();n.setSelectionRange(pos,pos)};
  document.getElementById('newInv2').onclick=()=>openInvoiceEditor(null);
  bindInvActions();
}
function openInvoiceEditor(inv){
  const isNew=!inv;
  const d=inv?JSON.parse(JSON.stringify(inv)):{id:uid(),number:'INV-'+new Date().getFullYear()+'-'+String(db.seq).padStart(3,'0'),
    clientId:db.clients[0]?.id||'',issueDate:iso(new Date()),dueDate:daysAhead(14),status:'draft',items:[{desc:'',qty:1,price:0}],discount:0,vat:true,paidDate:null};
  const root=document.getElementById('modalRoot');
  function draw(){
    const tt=invTotals(d);
    root.innerHTML='<div class="modal-back"><div class="modal"><h2>'+(isNew?t('newInvoice').replace('+ ',''):t('editInvoice')+' <span class="num">'+esc(d.number)+'</span>')+'<button class="x" id="mClose">✕</button></h2>'+
    '<div class="form-grid">'+
      '<div><label class="fl">'+t('client')+'</label><select id="fClient">'+db.clients.map(c=>'<option value="'+c.id+'"'+(c.id===d.clientId?' selected':'')+'>'+esc(c.name)+'</option>').join('')+'</select></div>'+
      '<div><label class="fl">'+t('invoice')+' #</label><input id="fNumber" class="num" value="'+esc(d.number)+'"></div>'+
      '<div><label class="fl">'+t('issueDate')+'</label><input type="date" id="fIssue" value="'+d.issueDate+'"></div>'+
      '<div><label class="fl">'+t('dueDate')+'</label><input type="date" id="fDue" value="'+d.dueDate+'"></div>'+
    '</div>'+
    '<div class="items-head"><span>'+t('itemDesc')+'</span><span>'+t('qty')+'</span><span>'+t('price')+' ('+t('jod')+')</span><span>'+t('lineTotal')+'</span><span></span></div>'+
    d.items.map((it,i)=>'<div class="item-row"><input data-it="'+i+'" data-k="desc" value="'+esc(it.desc)+'" placeholder="'+t('itemDesc')+'">'+
      '<input type="number" min="0" step="any" class="num" data-it="'+i+'" data-k="qty" value="'+it.qty+'">'+
      '<input type="number" min="0" step="any" class="num" data-it="'+i+'" data-k="price" value="'+it.price+'">'+
      '<b class="line-total">'+fmt((+it.qty||0)*(+it.price||0))+'</b>'+
      '<button class="x" data-del-item="'+i+'">✕</button></div>').join('')+
    '<button class="btn sm ghost" id="addItem">'+t('addItem')+'</button>'+
    '<div class="form-grid" style="margin-top:16px"><div><label class="fl">'+t('discount')+'</label><input type="number" min="0" max="100" step="any" class="num" id="fDiscount" value="'+d.discount+'"></div>'+
    '<div style="display:flex;align-items:flex-end;padding-bottom:10px"><label class="switch"><input type="checkbox" id="fVat"'+(d.vat?' checked':'')+'> '+t('vat')+'</label></div></div>'+
    '<div class="totals"><div class="trow"><span>'+t('subtotal')+'</span><span>'+fmt(tt.sub)+'</span></div>'+
    (tt.disc?'<div class="trow"><span>'+t('discountAmt')+'</span><span>− '+fmt(tt.disc)+'</span></div>':'')+
    (d.vat?'<div class="trow"><span>'+t('vatAmt')+' (16٪)</span><span>'+fmt(tt.vat)+'</span></div>':'')+
    '<div class="trow grand"><span>'+t('grand')+'</span><span>'+fmt(tt.total)+'</span></div></div>'+
    '<div class="modal-actions"><button class="btn" id="saveDraft">'+t('saveDraft')+'</button><button class="btn primary" id="saveSend">'+t('saveSend')+'</button>'+
    '<button class="btn ghost" id="mCancel">'+t('cancel')+'</button></div></div></div>';
    const sync=()=>{d.clientId=document.getElementById('fClient').value;d.number=document.getElementById('fNumber').value;
      d.issueDate=document.getElementById('fIssue').value;d.dueDate=document.getElementById('fDue').value;
      d.discount=+document.getElementById('fDiscount').value||0;d.vat=document.getElementById('fVat').checked;
      document.querySelectorAll('[data-it]').forEach(inp=>{const it=d.items[+inp.dataset.it];it[inp.dataset.k]=inp.dataset.k==='desc'?inp.value:+inp.value||0})};
    root.querySelectorAll('input,select').forEach(inp=>inp.onchange=()=>sync());
    root.querySelectorAll('input').forEach(inp=>inp.oninput=()=>{sync();
      root.querySelectorAll('.item-row').forEach((row,i)=>{const lt=row.querySelector('.line-total');if(lt&&d.items[i])lt.innerHTML=fmt((+d.items[i].qty||0)*(+d.items[i].price||0))});
      const t2=invTotals(d);
      const el=root.querySelector('.totals');if(el)el.innerHTML='<div class="trow"><span>'+t('subtotal')+'</span><span>'+fmt(t2.sub)+'</span></div>'+
      (t2.disc?'<div class="trow"><span>'+t('discountAmt')+'</span><span>− '+fmt(t2.disc)+'</span></div>':'')+
      (d.vat?'<div class="trow"><span>'+t('vatAmt')+' (16٪)</span><span>'+fmt(t2.vat)+'</span></div>':'')+
      '<div class="trow grand"><span>'+t('grand')+'</span><span>'+fmt(t2.total)+'</span></div>'});
    document.getElementById('mClose').onclick=closeModal;document.getElementById('mCancel').onclick=closeModal;
    document.getElementById('addItem').onclick=()=>{sync();d.items.push({desc:'',qty:1,price:0});draw()};
    root.querySelectorAll('[data-del-item]').forEach(b=>b.onclick=()=>{sync();d.items.splice(+b.dataset.delItem,1);if(!d.items.length)d.items.push({desc:'',qty:1,price:0});draw()});
    const persist=status=>{sync();d.status=status;d.items=d.items.filter(i=>i.desc.trim()||i.price>0);if(!d.items.length)d.items=[{desc:'خدمة',qty:1,price:0}];
      if(isNew){db.invoices.push(d);db.seq++}else{const ix=db.invoices.findIndex(x=>x.id===d.id);db.invoices[ix]=d}
      save();closeModal();toast(t('saved'));render()};
    document.getElementById('saveDraft').onclick=()=>persist(d.status==='paid'?'paid':'draft');
    document.getElementById('saveSend').onclick=()=>persist(d.status==='paid'?'paid':'sent');
  }
  draw();
}
function closeModal(){document.getElementById('modalRoot').innerHTML=''}
function printInvoice(inv){
  if(!inv)return;const c=clientById(inv.clientId)||{};const tt=invTotals(inv);const s=db.settings;
  document.getElementById('printRoot').innerHTML=
  '<div class="p-head"><div><h1>'+esc(s.business)+'</h1><div>'+esc(s.owner)+' — '+esc(s.city)+'</div><div class="num">'+esc(s.phone)+' · '+esc(s.email)+'</div></div>'+
  '<div style="text-align:end"><h2>'+t('invoice')+'</h2><div class="num"><b>'+esc(inv.number)+'</b></div><div>'+t('date')+': <span class="num">'+inv.issueDate+'</span></div><div>'+t('due')+': <span class="num">'+inv.dueDate+'</span></div></div></div>'+
  '<p style="margin-bottom:14px"><b>'+t('client')+':</b> '+esc(c.name||'')+(c.city?' — '+esc(c.city):'')+(c.phone?' · <span class="num">'+esc(c.phone)+'</span>':'')+'</p>'+
  '<table><thead><tr><th>'+t('itemDesc')+'</th><th>'+t('qty')+'</th><th>'+t('price')+'</th><th>'+t('lineTotal')+'</th></tr></thead><tbody>'+
  inv.items.map(i=>'<tr><td>'+esc(i.desc)+'</td><td class="num">'+i.qty+'</td><td>'+fmt(i.price)+'</td><td>'+fmt(i.qty*i.price)+'</td></tr>').join('')+'</tbody></table>'+
  '<div class="p-totals"><div class="trow"><span>'+t('subtotal')+'</span><span>'+fmt(tt.sub)+'</span></div>'+
  (tt.disc?'<div class="trow"><span>'+t('discountAmt')+'</span><span>− '+fmt(tt.disc)+'</span></div>':'')+
  (inv.vat?'<div class="trow"><span>'+t('vatAmt')+' 16٪</span><span>'+fmt(tt.vat)+'</span></div>':'')+
  '<div class="trow grand"><span>'+t('grand')+'</span><span>'+fmt(tt.total)+'</span></div></div>'+
  '<p style="margin-top:26px;color:#555">شكراً لتعاملكم معنا — '+esc(s.business)+'</p>';
  window.print();
}

/* ---------- clients ---------- */
function vClients(){
  const rows=db.clients.map(c=>{
    const invs=db.invoices.filter(i=>i.clientId===c.id);
    const bal=invs.filter(i=>['sent','overdue'].includes(invStatus(i))).reduce((s,i)=>s+invTotals(i).total,0);
    const paid=invs.filter(i=>i.status==='paid').reduce((s,i)=>s+invTotals(i).total,0);
    return{c,count:invs.length,bal,paid};
  }).sort((a,b)=>b.bal-a.bal);
  document.getElementById('view').innerHTML=
  '<div class="toolbar"><div class="spacer"></div><button class="btn primary" id="newClient">'+t('newClient')+'</button></div>'+
  '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">'+rows.map(r=>
    '<div class="card"><div class="row-flex"><span class="avatar" style="background:'+avatarColor(r.c.name)+';width:46px;height:46px;font-size:19px">'+esc(r.c.name[0])+'</span>'+
    '<div><b style="font-size:16.5px">'+esc(r.c.name)+'</b><div class="muted">'+esc(r.c.city||'')+(r.c.phone?' · <span class="num">'+esc(r.c.phone)+'</span>':'')+'</div></div></div>'+
    '<div style="display:flex;justify-content:space-between;margin-top:16px;font-size:14px"><span class="muted">'+t('balance')+'</span><b style="color:'+(r.bal>0?'var(--accent2)':'var(--muted)')+'">'+fmt(r.bal)+'</b></div>'+
    '<div style="display:flex;justify-content:space-between;margin-top:6px;font-size:14px"><span class="muted">'+t('paidTotal')+'</span><b>'+fmt(r.paid)+'</b></div>'+
    '<div style="display:flex;justify-content:space-between;margin-top:6px;font-size:14px"><span class="muted">'+t('invoices')+'</span><b class="num">'+r.count+'</b></div>'+
    '<div style="display:flex;gap:7px;margin-top:16px;flex-wrap:wrap"><button class="btn sm" data-cli-hist="'+r.c.id+'">'+t('history')+'</button>'+
    '<button class="btn sm ghost" data-cli-edit="'+r.c.id+'">'+t('edit')+'</button>'+
    '<button class="btn sm danger" data-cli-del="'+r.c.id+'">'+t('del')+'</button></div></div>').join('')+'</div>';
  document.getElementById('newClient').onclick=()=>openClientEditor(null);
  document.querySelectorAll('[data-cli-edit]').forEach(b=>b.onclick=()=>openClientEditor(clientById(b.dataset.cliEdit)));
  document.querySelectorAll('[data-cli-del]').forEach(b=>b.onclick=()=>{if(confirm(t('confirmDel'))){db.clients=db.clients.filter(c=>c.id!==b.dataset.cliDel);save();toast(t('deleted'));render()}});
  document.querySelectorAll('[data-cli-hist]').forEach(b=>b.onclick=()=>{const c=clientById(b.dataset.cliHist);
    const list=db.invoices.filter(i=>i.clientId===c.id).sort((x,y)=>y.issueDate.localeCompare(x.issueDate));
    document.getElementById('modalRoot').innerHTML='<div class="modal-back"><div class="modal"><h2>'+esc(c.name)+' — '+t('history')+'<button class="x" onclick="closeModal()">✕</button></h2>'+invTable(list)+'</div></div>';
    bindInvActions();});
}
function openClientEditor(c){
  const d=c?{...c}:{id:uid(),name:'',phone:'',email:'',city:'',notes:''};
  document.getElementById('modalRoot').innerHTML='<div class="modal-back"><div class="modal"><h2>'+(c?t('edit'):t('newClient').replace('+ ',''))+'<button class="x" onclick="closeModal()">✕</button></h2>'+
  '<div class="form-grid"><div class="full"><label class="fl">'+t('name')+' *</label><input id="cName" value="'+esc(d.name)+'"></div>'+
  '<div><label class="fl">'+t('phone')+'</label><input id="cPhone" class="num" value="'+esc(d.phone)+'"></div>'+
  '<div><label class="fl">'+t('city')+'</label><input id="cCity" value="'+esc(d.city)+'"></div>'+
  '<div class="full"><label class="fl">'+t('email')+'</label><input id="cEmail" class="num" value="'+esc(d.email)+'"></div>'+
  '<div class="full"><label class="fl">'+t('notes')+'</label><textarea id="cNotes" rows="2">'+esc(d.notes)+'</textarea></div></div>'+
  '<div class="modal-actions"><button class="btn primary" id="cSave">'+t('save')+'</button><button class="btn ghost" onclick="closeModal()">'+t('cancel')+'</button></div></div></div>';
  document.getElementById('cSave').onclick=()=>{d.name=document.getElementById('cName').value.trim();if(!d.name)return;
    d.phone=document.getElementById('cPhone').value;d.city=document.getElementById('cCity').value;
    d.email=document.getElementById('cEmail').value;d.notes=document.getElementById('cNotes').value;
    if(c){Object.assign(c,d)}else db.clients.push(d);save();closeModal();toast(t('saved'));render()};
}

/* ---------- expenses ---------- */
function vExpenses(){
  if(!expMonth)expMonth=thisMonthKey();
  const months=[...new Set(db.expenses.map(e=>monthKey(e.date)).concat(thisMonthKey()))].sort().reverse();
  const list=db.expenses.filter(e=>monthKey(e.date)===expMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const total=list.reduce((s,e)=>s+ +e.amount,0);
  const byCat={};list.forEach(e=>byCat[e.category]=(byCat[e.category]||0)+ +e.amount);
  const catMax=Math.max(1,...Object.values(byCat));
  document.getElementById('view').innerHTML=
  '<div class="toolbar"><div style="min-width:190px"><select id="expMonthSel">'+months.map(m=>'<option value="'+m+'"'+(m===expMonth?' selected':'')+'>'+monthLabel(m)+'</option>').join('')+'</select></div>'+
  '<div class="spacer"></div><b>'+t('total')+': '+fmt(total)+'</b><button class="btn primary" id="newExp">'+t('newExpense')+'</button></div>'+
  '<div class="grid cols2" style="margin-top:0"><div class="card">'+(list.length?
    '<div style="overflow-x:auto"><table><thead><tr><th>'+t('date')+'</th><th>'+t('desc')+'</th><th>'+t('category')+'</th><th>'+t('amount')+'</th><th></th></tr></thead><tbody>'+
    list.map(e=>'<tr><td class="num">'+e.date+'</td><td>'+esc(e.desc)+'</td><td><span class="pill sent">'+esc(t('cats')[e.category]||e.category)+'</span></td><td><b>'+fmt(e.amount)+'</b></td>'+
    '<td><div style="display:flex;gap:6px"><button class="btn sm ghost" data-exp-edit="'+e.id+'">'+t('edit')+'</button><button class="btn sm danger" data-exp-del="'+e.id+'">'+t('del')+'</button></div></td></tr>').join('')+
    '</tbody></table></div>':'<div class="empty"><div class="big">💸</div>'+t('noData')+'</div>')+'</div>'+
  '<div class="card"><h3>'+t('expByCat')+'</h3>'+(Object.keys(byCat).length?Object.entries(byCat).sort((a,b)=>b[1]-a[1]).map(([cat,sum])=>
    '<div style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;font-size:14px"><span>'+esc(t('cats')[cat]||cat)+'</span><b>'+fmt(sum)+'</b></div>'+
    '<div class="progress" style="margin-top:7px"><div style="width:'+Math.round(sum/catMax*100)+'%"></div></div></div>').join(''):'<div class="empty">'+t('noData')+'</div>')+'</div></div>';
  document.getElementById('expMonthSel').onchange=e=>{expMonth=e.target.value;render()};
  document.getElementById('newExp').onclick=()=>openExpenseEditor(null);
  document.querySelectorAll('[data-exp-edit]').forEach(b=>b.onclick=()=>openExpenseEditor(db.expenses.find(e=>e.id===b.dataset.expEdit)));
  document.querySelectorAll('[data-exp-del]').forEach(b=>b.onclick=()=>{if(confirm(t('confirmDel'))){db.expenses=db.expenses.filter(e=>e.id!==b.dataset.expDel);save();toast(t('deleted'));render()}});
}
function openExpenseEditor(e){
  const d=e?{...e}:{id:uid(),date:iso(new Date()),category:'other',desc:'',amount:''};
  document.getElementById('modalRoot').innerHTML='<div class="modal-back"><div class="modal" style="max-width:520px"><h2>'+(e?t('edit'):t('newExpense').replace('+ ',''))+'<button class="x" onclick="closeModal()">✕</button></h2>'+
  '<div class="form-grid"><div class="full"><label class="fl">'+t('desc')+' *</label><input id="eDesc" value="'+esc(d.desc)+'"></div>'+
  '<div><label class="fl">'+t('amount')+' ('+t('jod')+')</label><input type="number" min="0" step="any" class="num" id="eAmount" value="'+d.amount+'"></div>'+
  '<div><label class="fl">'+t('date')+'</label><input type="date" id="eDate" value="'+d.date+'"></div>'+
  '<div class="full"><label class="fl">'+t('category')+'</label><select id="eCat">'+Object.keys(T.ar.cats).map(k=>'<option value="'+k+'"'+(k===d.category?' selected':'')+'>'+esc(t('cats')[k])+'</option>').join('')+'</select></div></div>'+
  '<div class="modal-actions"><button class="btn primary" id="eSave">'+t('save')+'</button><button class="btn ghost" onclick="closeModal()">'+t('cancel')+'</button></div></div></div>';
  document.getElementById('eSave').onclick=()=>{d.desc=document.getElementById('eDesc').value.trim();d.amount=+document.getElementById('eAmount').value||0;
    if(!d.desc||d.amount<=0)return;d.date=document.getElementById('eDate').value;d.category=document.getElementById('eCat').value;
    if(e)Object.assign(e,d);else db.expenses.push(d);save();closeModal();toast(t('saved'));render()};
}

/* ---------- reports ---------- */
function vReports(){
  const months=lastMonths(6);
  const rows=months.map(m=>({m,rev:paidInMonth(m),exp:expInMonth(m)}));
  const paid=db.invoices.filter(i=>i.status==='paid');
  const vatCollected=paid.reduce((s,i)=>s+invTotals(i).vat,0);
  const vatSent=db.invoices.filter(i=>['sent','overdue'].includes(invStatus(i))).reduce((s,i)=>s+invTotals(i).vat,0);
  const issued=db.invoices.filter(i=>i.status!=='draft');
  const avg=issued.length?issued.reduce((s,i)=>s+invTotals(i).total,0)/issued.length:0;
  const collRate=issued.length?paid.reduce((s,i)=>s+invTotals(i).total,0)/issued.reduce((s,i)=>s+invTotals(i).total,0)*100:0;
  const top=db.clients.map(c=>({c,sum:db.invoices.filter(i=>i.clientId===c.id&&i.status==='paid').reduce((s,i)=>s+invTotals(i).total,0),n:db.invoices.filter(i=>i.clientId===c.id).length}))
    .filter(x=>x.sum>0).sort((a,b)=>b.sum-a.sum).slice(0,5);
  document.getElementById('view').innerHTML=
  '<div class="grid kpis">'+
    '<div class="card kpi"><div class="label">'+t('avgInvoice')+'</div><div class="value">'+fmt(avg)+'</div></div>'+
    '<div class="card kpi"><div class="label">'+t('collectionRate')+'</div><div class="value"><span class="num">'+collRate.toFixed(0)+'%</span></div><div class="progress" style="margin-top:10px"><div style="width:'+Math.min(100,collRate)+'%"></div></div></div>'+
    '<div class="card kpi"><div class="label">'+t('vatCollected')+'</div><div class="value">'+fmt(vatCollected)+'</div></div>'+
    '<div class="card kpi"><div class="label">'+t('vatOnSent')+'</div><div class="value">'+fmt(vatSent)+'</div></div>'+
  '</div>'+
  '<div class="grid cols2"><div class="card"><h3>'+t('plTitle')+'</h3><div style="overflow-x:auto"><table><thead><tr><th>'+t('month')+'</th><th>'+t('revenue')+'</th><th>'+t('expense')+'</th><th>'+t('net')+'</th></tr></thead><tbody>'+
  rows.map(r=>'<tr><td><b>'+monthLabel(r.m)+'</b></td><td>'+fmt(r.rev)+'</td><td>'+fmt(r.exp)+'</td><td><b style="color:'+(r.rev-r.exp>=0?'#34d399':'var(--danger)')+'">'+fmt(r.rev-r.exp)+'</b></td></tr>').join('')+
  '<tr><td><b>'+t('total')+'</b></td><td><b>'+fmt(rows.reduce((s,r)=>s+r.rev,0))+'</b></td><td><b>'+fmt(rows.reduce((s,r)=>s+r.exp,0))+'</b></td><td><b>'+fmt(rows.reduce((s,r)=>s+r.rev-r.exp,0))+'</b></td></tr>'+
  '</tbody></table></div></div>'+
  '<div class="card"><h3>'+t('topClients')+'</h3>'+(top.length?'<table><tbody>'+top.map((x,i)=>'<tr><td class="num" style="color:var(--accent2);font-weight:700">'+(i+1)+'</td><td><span class="row-flex"><span class="avatar" style="background:'+avatarColor(x.c.name)+'">'+esc(x.c.name[0])+'</span>'+esc(x.c.name)+'</span></td><td class="muted"><span class="num">'+x.n+'</span> '+t('invoicesCount')+'</td><td><b>'+fmt(x.sum)+'</b></td></tr>').join('')+'</tbody></table>':'<div class="empty">'+t('noData')+'</div>')+
  '<h3 style="margin-top:22px">'+t('vatSummary')+'</h3><p class="muted" style="line-height:1.9">'+t('vatCollected')+': <b style="color:var(--text)">'+fmt(vatCollected)+'</b><br>'+t('vatOnSent')+': <b style="color:var(--text)">'+fmt(vatSent)+'</b></p></div></div>';
}

/* ---------- settings ---------- */
function vSettings(){
  const s=db.settings;
  document.getElementById('view').innerHTML=
  '<div class="grid cols2" style="margin-top:0"><div class="card"><h3>'+t('settings')+'</h3><div class="form-grid">'+
  '<div class="full"><label class="fl">'+t('bizName')+'</label><input id="sBiz" value="'+esc(s.business)+'"></div>'+
  '<div><label class="fl">'+t('owner')+'</label><input id="sOwner" value="'+esc(s.owner)+'"></div>'+
  '<div><label class="fl">'+t('city')+'</label><input id="sCity" value="'+esc(s.city)+'"></div>'+
  '<div><label class="fl">'+t('phone')+'</label><input id="sPhone" class="num" value="'+esc(s.phone)+'"></div>'+
  '<div><label class="fl">'+t('email')+'</label><input id="sEmail" class="num" value="'+esc(s.email)+'"></div></div>'+
  '<div class="modal-actions"><button class="btn primary" id="sSave">'+t('save')+'</button></div></div>'+
  '<div class="card"><h3>💾 '+t('export').split(' ')[0]+' / '+t('import').split(' ')[0]+'</h3>'+
  '<p class="muted" style="line-height:1.8;margin-bottom:16px">'+t('backupNote')+'</p>'+
  '<div style="display:flex;flex-direction:column;gap:10px"><button class="btn gold" id="btnExport">⬇ '+t('export')+'</button>'+
  '<label class="btn" style="text-align:center;cursor:pointer">⬆ '+t('import')+'<input type="file" id="fileImport" accept=".json,application/json" style="display:none"></label></div>'+
  '<hr style="border:none;border-top:1px solid var(--line);margin:22px 0"><p class="muted" style="margin-bottom:12px">'+t('resetNote')+'</p>'+
  '<button class="btn danger" id="btnReset">↺ '+t('reset')+'</button></div></div>';
  document.getElementById('sSave').onclick=()=>{s.business=document.getElementById('sBiz').value;s.owner=document.getElementById('sOwner').value;
    s.city=document.getElementById('sCity').value;s.phone=document.getElementById('sPhone').value;s.email=document.getElementById('sEmail').value;
    save();toast(t('saved'));render()};
  document.getElementById('btnExport').onclick=()=>{
    const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='daftari-backup-'+iso(new Date())+'.json';a.click();URL.revokeObjectURL(a.href)};
  document.getElementById('fileImport').onchange=e=>{const f=e.target.files[0];if(!f)return;
    f.text().then(txt=>{try{const data=JSON.parse(txt);if(!data.clients||!data.invoices||!data.expenses)throw 0;db=data;save();toast(t('imported'));render()}catch(_){toast(t('badFile'))}})};
  document.getElementById('btnReset').onclick=()=>{if(confirm(t('confirmDel'))){db=seed();save();toast(t('saved'));render()}};
}

/* ---------- boot ---------- */
document.getElementById('quickInvoice').onclick=()=>openInvoiceEditor(null);
document.getElementById('langToggle').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem('daftari_lang',lang);render()};
document.getElementById('modalRoot').addEventListener('click',e=>{if(e.target.classList.contains('modal-back'))closeModal()});
render();
