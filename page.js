(() => {
  'use strict';
  const series=[[1000000, 1003419, 990104, 1002647, 999036, 1004740, 979364, 965974, 963832, 968404, 971170, 953282, 952563, 966430, 971519, 977365, 968581, 972771, 973889, 969902, 967871, 969166, 961987, 952388, 937709, 923554, 918577, 987904, 977334, 1002566, 1006831, 1014843, 1028903, 1055056, 1073607, 1066448, 1055922, 1061761, 1064767, 1077132, 1257291, 1399584, 1390055, 1396905, 1380288, 1424914, 1458798, 1417995, 1414745, 1580880, 2163789, 2800487, 2933301, 2966056, 2945589, 3104108, 3355324, 3553945, 3666857, 3805092, 3983974], [1000000, 1002808, 990465, 1001947, 998212, 1003430, 980146, 968094, 966166, 970279, 972769, 956672, 956023, 968503, 973083, 978345, 970441, 974212, 975219, 971630, 969802, 970967, 964505, 955868, 942658, 929917, 925437, 987831, 978316, 1000906, 1004456, 1012468, 1026528, 1052681, 1071232, 1064073, 1053547, 1059386, 1062392, 1074757, 1269757, 1454535, 1441198, 1450790, 1427524, 1489998, 1526923, 1467794, 1462827, 1684490, 2870526, 5205479, 5897204, 6051369, 5878011, 6838210, 8732498, 10515801, 11744389, 13414615, 15941136]];
  const el=id=>document.getElementById(id);
  const input=el('month'), plot=el('plot'), cursor=el('cursor');
  const yen=n=>n.toLocaleString('ja-JP')+'円';
  const showMonth=i=>{
    i=Math.max(0,Math.min(60,i));
    input.value=String(i);
    const title=i===0?'開始時':(2022+Math.floor((i-1)/12))+'年'+((i-1)%12+1)+'月';
    el('mName').textContent=title;
    el('prev').disabled=i===0;
    el('next').disabled=i===60;
    cursor.style.left=(100*i/60)+'%';
    const values=series.map((r,k)=>{
      cursor.children[k].style.top=(100*(18000000-r[i])/18000000)+'%';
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
      const index=Math.round(60*(e.clientX-b.left)/b.width);
      if(index!==Number(input.value))showMonth(index);
    }
  });
  showMonth(60);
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
