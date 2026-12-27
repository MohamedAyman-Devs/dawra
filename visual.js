/* Shared entry for the two apps, owner console and release pages. */
(()=>{
const body=document.body, root=document.documentElement, role=body.dataset.role
const key='dawra.language.'+(body.dataset.pref||role)
const business=role==='business',admin=role==='admin',wallet=role==='wallet'
const read=()=>{try{return localStorage.getItem(key)}catch{return null}}
const save=v=>{try{localStorage.setItem(key,v)}catch{}}
const mark=business?'<path d="M5 12v8h14v-8M3 10l2.5-6h13l2.5 6q-2.25 5-4.5 0-2.25 5-4.5 0-2.25 5-4.5 0-2.25 5-4.5 0ZM10 20v-5h4v5"/>':admin?'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>':'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="M2 10h20M6 15l2 2 4-4"/>'
const pic=svg=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+svg+'</svg>'
const globe=pic('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>')
const label=business?'Business':admin?'Admin':wallet?'Wallet':''
const brand='<span class="dword" dir="ltr"><span>'+pic(mark)+'</span>Dawra'+(label?'<small>'+label+'</small>':'')+'</span>'
const lineArt=Array.from({length:24},(_,i)=>'<ellipse cx="321" cy="91" rx="'+(80+i*6)+'" ry="'+(35+i*5)+'" transform="rotate(-41 321 91)"/>').join('')
const design=`<svg viewBox="0 0 540 390" class="fan" aria-hidden="true" dir="ltr" xmlns="http://www.w3.org/2000/svg">
<defs>
<clipPath id="round"><rect width="326" height="194" rx="23"/></clipPath>
<linearGradient id="moka" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#ffe2b4"/><stop offset="1" stop-color="#ffac72"/></linearGradient>
<linearGradient id="lime" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#dcffad"/><stop offset="1" stop-color="#95e6a4"/></linearGradient>
<g id="check"><circle r="20" fill="#193b34"/><path d="M-8 0l5 5 11-11" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="none"/></g>
</defs>
<g transform="translate(200 20) rotate(16)" fill="#272056">
 <rect width="306" height="185" rx="23" fill="#baafff"/>
 <text x="25" y="46" font-size="23" letter-spacing="3" font-weight="800">BLOOM</text>
 <g transform="translate(264 43)" fill="#493980">${Array.from({length:8},(_,i)=>'<ellipse cx="0" cy="-12" rx="6" ry="12" transform="rotate('+45*i+')"/>').join('')}<circle r="7" fill="#baafff"/></g>
 <path d="M215 80q80-30 90 40v50H180Z" fill="#aea0f7"/>
</g>
<g transform="translate(57 104) rotate(-14 160 97)" fill="#602216">
<rect width="326" height="194" rx="23" fill="#ff8764"/>
<text x="23" y="44" font-size="24" font-weight="800" letter-spacing="-1">Forno.</text>
<g clip-path="url(#round)" fill="none" stroke="#a63a28" opacity=".38">${lineArt}</g>
<path d="M23 151h4v18h-4zM31 151h2v18h-2zM38 151h7v18h-7zM48 151h3v18h-3z"/>
</g>
<g transform="translate(119 144) rotate(5 163 97)">
<rect y="8" width="326" height="194" rx="23" fill="#09151b" opacity=".16"/>
<rect width="326" height="194" rx="23" fill="url(#${business?'moka':'lime'})"/>
<g clip-path="url(#round)" stroke="#19422e" stroke-width="1" fill="none" opacity=".12">${lineArt}</g>
<g fill="#193b34">
<g transform="translate(24 24)"><rect width="47" height="47" rx="15"/><g stroke-linejoin="round" stroke-linecap="round" stroke="#fff8da" fill="none" stroke-width="2.3"><path d="M11 20h21v4q0 9-10 9t-11-9zM32 21c7-1 7 8-1 7M10 36h24M18 15q-3-2 0-5m7 5q-3-2 0-5"/></g></g>
<text x="82" y="47" font-size="28" letter-spacing="-1" font-weight="800">Moka</text><text x="83" y="64" font-size="11" letter-spacing="3" font-weight="700">COFFEE</text>
<text x="300" y="55" text-anchor="end" font-size="18" font-weight="800">3 / 5</text>
</g>
<path d="M24 96H302" stroke="#193b34" opacity=".3" stroke-dasharray="3 4"/>
<use href="#check" x="46" y="144"/><use href="#check" x="104" y="144"/><use href="#check" x="162" y="144"/>
<g fill="none" stroke="#193b34" stroke-width="2"><circle cx="220" cy="144" r="20" stroke-dasharray="4 4" opacity=".68"/><circle cx="278" cy="144" r="20"/><path d="M269 143h18v-5h-18zM271 143v10h14v-10M278 138v15M278 138q-9-1-6-5 3-3 6 5 3-8 6-5 3 4-6 5" stroke-linejoin="round"/></g>
</g></svg>`
const panel='<div class="stage" dir="ltr">'+brand+design+'</div>'
const langButton=(en)=>'<button type="button" class="dlang" data-language="'+(en?'ar':'en')+'" lang="'+(en?'ar':'en')+'">'+globe+'<span>'+(en?'العربية':'English')+'</span></button>'
const gate=()=>`<div id="choose" dir="ltr"><div class="dframe">${panel}<div class="choosetext">
<div class="hello">${globe}</div><h1 lang="ar" dir="rtl">اختار لغتك</h1><p lang="en">Choose your language</p>
<button lang="ar" dir="rtl" data-language="ar"><b aria-hidden="true">ع</b>العربية</button>
<button lang="en" data-language="en"><b aria-hidden="true">A</b>English</button>
</div></div></div>`
window.DawraUI={brand,design,panel,langButton,gate,read,save,role,key}
})()
