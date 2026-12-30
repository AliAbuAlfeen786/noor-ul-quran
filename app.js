const API='https://api.alquran.cloud/v1';
const listEl=document.getElementById('surahList'), statusEl=document.getElementById('status');
const reader=document.getElementById('reader'), versesEl=document.getElementById('verses');
let surahs=[], activeSurah=null;
const saved=()=>JSON.parse(localStorage.getItem('noorBookmarks')||'[]');
function setSaved(v){localStorage.setItem('noorBookmarks',JSON.stringify(v))}
function showStatus(t){statusEl.textContent=t}
async function loadSurahs(){
 try{
  const r=await fetch(API+'/surah'); const j=await r.json();
  if(j.code!==200) throw Error('API error');
  surahs=j.data; renderSurahs(surahs); showStatus('الحمدللہ! سورتوں کی فہرست تیار ہے۔');
 }catch(e){showStatus('سورتیں لوڈ نہیں ہو سکیں۔ انٹرنیٹ چیک کرکے دوبارہ صفحہ کھولیں۔')}
}
function renderSurahs(items){
 listEl.innerHTML='';
 items.forEach(s=>{
  const b=document.createElement('button'); b.className='surah-card';
  b.innerHTML=`<span class="number">${s.number}</span><span class="surah-info"><b>${s.englishName}</b><small>${s.englishNameTranslation} • ${s.numberOfAyahs} آیات</small></span><span class="arabic-name">${s.name}</span>`;
  b.addEventListener('click',()=>openSurah(s.number)); listEl.appendChild(b);
 });
}
async function openSurah(n){
 const s=surahs.find(x=>x.number===n); if(!s)return;
 activeSurah=s; reader.classList.remove('hidden'); document.getElementById('bookmarks').classList.add('hidden');
 document.getElementById('surahSection').classList.add('hidden'); document.getElementById('searchInput').classList.add('hidden'); listEl.classList.add('hidden'); statusEl.classList.add('hidden');
 document.getElementById('readerTitle').textContent=s.name+' — '+s.englishName;
 document.getElementById('readerMeta').textContent=`سورت نمبر ${s.number} • ${s.numberOfAyahs} آیات`;
 versesEl.innerHTML='<div class="empty">آیات لوڈ ہو رہی ہیں…</div>';
 window.scrollTo({top:0,behavior:'smooth'});
 try{
  const r=await fetch(`${API}/surah/${n}/editions/quran-uthmani,ur.jalandhry`); const j=await r.json();
  const ar=j.data[0].ayahs, ur=j.data[1].ayahs;
  versesEl.innerHTML='';
  ar.forEach((a,i)=>{
   const box=document.createElement('article');box.className='verse';
   const isSaved=saved().some(x=>x.key===`${n}:${a.numberInSurah}`);
   box.innerHTML=`<div class="verse-ar">${a.text}</div><div class="verse-tools"><span>آیت ${a.numberInSurah}</span><button class="save-btn">${isSaved?'★ محفوظ':'☆ محفوظ کریں'}</button></div><div class="translation">${ur[i]?.text||'ترجمہ دستیاب نہیں'}</div>`;
   box.querySelector('button').addEventListener('click',()=>toggleBookmark(n,a.numberInSurah,a.text,ur[i]?.text||'',s.name));
   versesEl.appendChild(box);
  });
 }catch(e){versesEl.innerHTML='<div class="empty">آیات حاصل نہیں ہو سکیں۔ براہ کرم انٹرنیٹ چیک کریں۔</div>'}
}
function toggleBookmark(n,a,arabic,translation,name){
 let arr=saved(),key=`${n}:${a}`;
 if(arr.some(x=>x.key===key)) arr=arr.filter(x=>x.key!==key);
 else arr.push({key,arabic,translation,name,ayah:a,surah:n});
 setSaved(arr); if(activeSurah)openSurah(activeSurah.number);
}
function showBookmarks(){
 document.getElementById('surahSection').classList.add('hidden');document.getElementById('searchInput').classList.add('hidden');listEl.classList.add('hidden');reader.classList.add('hidden');statusEl.classList.add('hidden');
 const sec=document.getElementById('bookmarks');sec.classList.remove('hidden');const out=document.getElementById('bookmarkList');out.innerHTML='';
 const arr=saved();
 if(!arr.length){out.innerHTML='<div class="empty">ابھی کوئی آیت محفوظ نہیں کی گئی۔</div>';return}
 arr.forEach(x=>{const d=document.createElement('article');d.className='verse';d.innerHTML=`<div class="verse-ar">${x.arabic}</div><div class="verse-tools"><span>${x.name} • آیت ${x.ayah}</span><button class="save-btn">حذف کریں</button></div><div class="translation">${x.translation}</div>`;d.querySelector('button').onclick=()=>{setSaved(saved().filter(y=>y.key!==x.key));showBookmarks()};out.appendChild(d)});
}
function home(){document.getElementById('surahSection').classList.remove('hidden');document.getElementById('searchInput').classList.remove('hidden');listEl.classList.remove('hidden');statusEl.classList.remove('hidden');reader.classList.add('hidden');document.getElementById('bookmarks').classList.add('hidden');window.scrollTo({top:0,behavior:'smooth'})}
document.getElementById('searchInput').addEventListener('input',e=>{const q=e.target.value.toLowerCase();renderSurahs(surahs.filter(s=>s.englishName.toLowerCase().includes(q)||s.name.includes(q)||String(s.number)===q))});
document.getElementById('backBtn').onclick=home;
document.getElementById('continueBtn').onclick=()=>openSurah(1);
document.getElementById('surahShortcut').onclick=home;
document.getElementById('bookmarkShortcut').onclick=showBookmarks;
document.getElementById('searchShortcut').onclick=()=>{home();document.getElementById('searchInput').focus()};
document.getElementById('themeBtn').onclick=()=>document.body.classList.toggle('dark');
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
loadSurahs();