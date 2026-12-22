(() => {
  'use strict';
  const series=[[1000000,1025182,1043725,1044052,1077393,1146304,1122118,1170625,1199578,1181542,1104771,1092958,1008443,1513497,1771571,2930894,3181255,3266357,3199222,3211930,3147749,3619572,3621104,3680872,3708386],[1000000,1022643,1040180,1047136,1191483,1229028,1200390,1266839,1290872,1287607,1079663,955604,1006171,1642720,2220021,2975148,3143672,3828045,3755435,3391977,3066138,5121301,4433137,4860091,5181078]];
  const el=id=>document.getElementById(id);
  const input=el('month'), plot=el('plot'), cursor=el('cursor');
  const yen=n=>n.toLocaleString('ja-JP')+'円';
  const showMonth=i=>{
    i=Math.max(0,Math.min(24,i));
    input.value=String(i);
    const title=i===0?'開始時':(2025+Math.floor((i-1)/12))+'年'+((i-1)%12+1)+'月';
    el('mName').textContent=title;
    el('prev').disabled=i===0;
    el('next').disabled=i===24;
    cursor.style.left=(100*i/24)+'%';
    const values=series.map((r,k)=>{
      cursor.children[k].style.top=(100*(5500000-r[i])/5000000)+'%';
      return yen(r[i]);
    });
    el('vFixed').textContent=values[0];
    el('vCompound').textContent=values[1];
    input.setAttribute('aria-valuetext',title+'、単利'+values[0]+'、複利'+values[1]);
  };
  input.addEventListener('input',()=>showMonth(Number(input.value)));
  el('prev').addEventListener('click',()=>showMonth(Number(input.value)-1));
  el('next').addEventListener('click',()=>showMonth(Number(input.value)+1));
  plot.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse'&&!e.buttons){
      const b=plot.getBoundingClientRect();
      const index=Math.round(24*(e.clientX-b.left)/b.width);
      if(index!==Number(input.value))showMonth(index);
    }
  });
  showMonth(24);
  const viewer=el('viewer'), picture=el('evidence'), lens=viewer.querySelector('.lens'), scale=el('scale');
  const zoom=on=>{
    lens.classList.toggle('fullsize',on);
    scale.querySelector('span').textContent=on?'全体':'拡大';
    scale.setAttribute('aria-label',on?'画像全体を表示':'画像を拡大する');
    lens.scrollTop=0;
    lens.scrollLeft=on?(lens.scrollWidth-lens.clientWidth)/2:0;
  };
  const toggle=()=>zoom(!lens.classList.contains('fullsize'));
  if(typeof viewer.showModal==='function'){
    document.querySelectorAll('.screenshot').forEach(link=>link.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      el('viewer-title').textContent=link.dataset.label+'のテスト結果';
      el('original').href=link.href;
      picture.src=link.href;
      picture.alt=link.querySelector('img').alt;
      document.documentElement.classList.add('viewing');
      viewer.showModal();
      zoom(false);
    }));
    picture.addEventListener('click',toggle);
    scale.addEventListener('click',toggle);
    el('close').addEventListener('click',()=>viewer.close());
    viewer.addEventListener('close',()=>document.documentElement.classList.remove('viewing'));
    viewer.addEventListener('click',e=>{
      if(e.target===viewer){
        const b=viewer.getBoundingClientRect();
        if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)viewer.close();
      }
    });
  }
  const bar=document.querySelector('.float');
  const hero=document.querySelector('.hero-copy .actions');
  const invite=el('join');
  const footer=document.querySelector('footer');
  function adjust(){
    const h=window.innerHeight, rect=invite.getBoundingClientRect();
    const active=hero.getBoundingClientRect().bottom<0 && (rect.top>h-130 || rect.bottom<45) && footer.getBoundingClientRect().top>h-10;
    bar.classList.toggle('on',active);
    bar.inert=!active;
  }
  window.addEventListener('scroll',adjust,{passive:true});
  window.addEventListener('resize',adjust);
  adjust();
})();
