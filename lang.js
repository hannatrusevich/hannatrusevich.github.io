const language = new URLSearchParams(location.search).get('lang')==='ru'?'ru':'en'
const ru = language==='ru'
const tr=(en,rus)=>ru?rus:en
document.documentElement.lang=language
for(const link of document.querySelectorAll('[data-lang]')){
 link.href='?lang='+link.dataset.lang
 if(link.dataset.lang===language)link.setAttribute('aria-current','true')
}
if(ru){
 for(const el of document.querySelectorAll('[data-ru]'))el.textContent=el.dataset.ru
 for(const a of document.querySelectorAll('[data-page]'))a.href+='?lang=ru'
}
function copyEmail(button){
 let timer
 const original=button.innerHTML,email='anni12121988@gmail.com'
 button.title=tr('Copy email address','Скопировать почту')
 button.onclick=async()=>{
  clearTimeout(timer)
  try{
   await navigator.clipboard.writeText(email)
   button.textContent=tr('Copied ✓','Скопировано ✓')
   timer=setTimeout(()=>button.innerHTML=original,2000)
  }catch{window.prompt(tr('Copy email address','Скопируй адрес'),email)}
 }
}
