(()=>{let t;try{t=localStorage.getItem('dbms-theme')}catch(e){}
document.documentElement.dataset.theme=t||'light';
addEventListener('DOMContentLoaded',()=>{document.getElementById('theme').onclick=()=>{
  const d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark';
  try{localStorage.setItem('dbms-theme',d.theme)}catch(e){}
}})})();
