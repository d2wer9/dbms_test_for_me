const $=id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
const Q=window.POOL;let done,right;
function update(){
  $('score').textContent=`Отвечено ${done} из ${Q.length}, верно ${right}`;
  $('line').style.width=done/Q.length*100+'%';
  $('result').textContent=done===Q.length?`Тест пройден: ${right} из ${Q.length} (${Math.round(right/Q.length*100)}%)`:'';
}
function start(){
  done=right=0;$('quiz').replaceChildren();
  shuffle(Q).forEach((item,i)=>{
    const card=el('section','');card.style.animationDelay=Math.min(i,6)*70+'ms';card.append(el('h2',`${i+1}. ${item.q}`));
    shuffle([item.c,...item.w]).forEach(answer=>{
      const b=el('button',answer,'answer');
      b.onclick=()=>{
        card.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.textContent===item.c)x.classList.add('good')});
        done++;if(answer===item.c)right++;else b.classList.add('bad');update();
      };
      card.append(b);
    });
    $('quiz').append(card);
  });
  update();
}
if($('quiz')){
  $('reset').onclick=()=>{
    $('quiz').classList.add('out');$('reset').disabled=true;
    setTimeout(()=>{scrollTo({top:0,behavior:'smooth'});$('quiz').classList.remove('out');$('reset').disabled=false;start()},300);
  };
  start();
}else{
  const mode=document.body.dataset.page;
  const d=el('details','');d.open=true;const head=el('summary',`Все вопросы (${Q.length})`);d.append(head);
  const box=el('div','','fold');d.append(box);
  Q.forEach((item,i)=>{const s=el('section','');s.append(el('h2',`${i+1}. ${item.q}`),el('p',item.c,'ans'));
    if(mode==='explain')s.append(el('p',item.e,'note'));
    box.append(s)});
  $('list').append(d);
  let anim,opening=true;
  head.onclick=e=>{
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    e.preventDefault();
    const from=d.open?box.getBoundingClientRect().height:0;
    if(anim)anim.cancel();
    opening=!opening;d.open=true;
    const to=opening?box.scrollHeight:0;
    anim=box.animate([{height:from+'px',opacity:from?1:0},{height:to+'px',opacity:to?1:0}],{duration:450,easing:'ease'});
    anim.onfinish=()=>{d.open=opening};
  };
}
