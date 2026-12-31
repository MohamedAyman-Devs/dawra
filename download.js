(()=>{
const ui=DawraUI,role=ui.role,home=role==='downloads',business=role==='business',policy=role==='privacy'||role==='delete',prefix=home||policy?'':'../'
const render=lang=>{
 if(!['ar','en'].includes(lang)){document.body.innerHTML=ui.gate();return}
 const en=lang==='en',t=(a,b)=>en?b:a
 document.documentElement.lang=lang;document.documentElement.dir=en?'ltr':'rtl'
 const wallet=t('محفظة العميل','Dawra Wallet'),store=t('تطبيق المحل','Dawra Business')
 let inner=''
 if(policy){
  document.body.innerHTML='<main class="page"><div class="bar"><a href="./">Dawra</a>'+ui.langButton(en)+'</div>'+window.texts[lang]+'</main>'
  return
 }
 if(home){
  const option=(url,title,copy)=>'<a class="opt" href="'+url+'/"><img alt="" src="'+url+'/icon.png"><div><strong>'+title+'</strong><small>'+copy+'</small></div></a>'
  inner='<h1>'+t('اختار تطبيقك','Choose your app')+'</h1>'+option('wallet',wallet,t('اجمع النقاط واستبدل مكافآتك','Collect points and redeem rewards'))+option('business',store,t('صمّم كارت المحل وسجّل الفواتير','Design cards and record sales'))
 }else{
  const title=business?store:wallet
  const description=business?t('ارفع اللوجو لتصميم الكارت بألوانه، وامسح كود العميل. كل فاتورة بتاخد رقمها تلقائيًا.','Design a card with your logo colors and scan customer codes. Each receipt gets its own number automatically.'):t('اجمع كروت محلاتك المفضلة، واعرف فاضل لك كام على المكافأة الجاية.','Keep your loyalty cards together and see how close you are to your next reward.')
  const file='Dawra-'+(business?'Business':'Wallet')+'-5.2.2.apk'
  inner='<h1>'+title+'</h1><p>'+description+'</p><a class="sign web" href="https://dawra-api.ma1641379.workers.dev/'+(business?'shop':'wallet')+'/?lang='+lang+'">'+t('فتح على الآيفون أو الويب','Open on iPhone or web')+'</a><small>'+t('على آيفون افتح في Safari، ومن مشاركة اختار إضافة إلى الشاشة الرئيسية.','On iPhone, use Safari → Share → Add to Home Screen.')+'</small><a class="sign apk" href="https://github.com/MohamedAyman-Devs/dawra/releases/download/v5.2.2/Dawra-'+(business?'Business':'Wallet')+'-5.2.2.apk" download="'+file+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17v4h18v-4M12 3v12m-5-5 5 5 5-5"/></svg>'+t('تحميل للأندرويد','Download for Android')+'</a><small>'+t('حدّث فوق إصدار 5.2 مباشرةً. لو التحميل مش شغال، نزّل ملف ZIP وفكّ الضغط.','Install over 5.2. If the APK download fails, download and extract the ZIP.')+'</small><a class="sign apk" href="https://github.com/MohamedAyman-Devs/dawra/releases/download/v5.2.2/Dawra-'+(business?'Business':'Wallet')+'-Android-5.2.2.zip">'+t('تنزيل ZIP','Download ZIP')+'</a>'
 }
 inner+='<div class="meta">'+t('دورة 5.2.2 · آيفون والويب وأندرويد 8 فأحدث','Dawra 5.2.2 · iPhone, web and Android 8+')+'</div><div class="navs">'+(home?'':'<a href="../'+(business?'wallet/':'business/')+'">'+(business?wallet:store)+'</a>')+'<a href="'+prefix+'privacy.html">'+t('الخصوصية','Privacy')+'</a><a href="'+prefix+'account.html">'+t('حذف الحساب','Delete account')+'</a></div>'
 document.body.innerHTML='<main class="access"><div class="dframe">'+ui.panel+'<div class="ownerAccess">'+ui.langButton(en)+inner+'</div></div></main>'
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-language]');if(!b)return;ui.save(b.dataset.language);render(b.dataset.language)})
render(ui.read())
})()
