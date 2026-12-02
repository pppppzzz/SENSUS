(() => {
  'use strict';
  const root=document.documentElement;
  root.classList.add('paged-scroll');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=matchMedia('(max-width: 760px), (hover: none) and (pointer: coarse)');
  const nativeScroll=()=>mobile.matches&&document.body.classList.contains('product-detail-open');
  let frame=0,moving=false,run=0,lastWheel=0,wheelTotal=0,wheelUsed=false,touch=null;
  let lastCompanyWheel=-Infinity,companyWheelCanFlip=false;
  const companyScroller=target=>mobile.matches?target.closest('.company-stage'):null;
  const canScrollCompany=(el,delta)=>delta<0?el.scrollTop>1:el.scrollHeight-el.clientHeight-el.scrollTop>1;
  const maxScroll=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
  function stops(){
    const detail=document.querySelector('#product-detail');
    const inDetail=detail&&!detail.hidden;
    const sections=[...(inDetail?detail:document.querySelector('#site-main')).querySelectorAll(':scope > section')];
    const points=[];
    const add=el=>{
      const rect=el.getBoundingClientRect();
      if(!rect.height)return;
      const top=rect.top+scrollY;
      points.push(top);
      // Continue long copy in complete reading screens, with header-sized overlap.
      const overflow=rect.height-innerHeight;
      if(overflow>35){
        const stride=Math.max(200,innerHeight-100);
        for(let offset=stride;offset<overflow;offset+=stride)points.push(top+offset);
        points.push(top+overflow);
      }
    };
    sections.forEach(add);
    const limit=maxScroll();
    points.push(limit);
    return points.map(y=>Math.max(0,Math.min(limit,Math.round(y)))).sort((a,b)=>a-b).filter((y,i,all)=>i===0||y-all[i-1]>8);
  }
  function reset(){run++;cancelAnimationFrame(frame);moving=false;root.dataset.pageMotion='idle';wheelUsed=true;lastWheel=performance.now();wheelTotal=0;}
  function goTo(position){
    reset();
    let target=Math.max(0,Math.min(maxScroll(),position));
    const targetSection=mobile.matches?[...document.querySelectorAll('#site-main > section')].find(el=>!el.closest('[hidden]')&&Math.abs(el.getBoundingClientRect().top+scrollY-target)<2):null;
    const from=scrollY,start=performance.now(),id=run;
    const duration=reduced.matches?0:640;
    moving=true;
    root.dataset.pageMotion='moving';
    window.dispatchEvent(new CustomEvent('sensus:pagestart',{detail:{top:target}}));
    function tick(now){
      if(id!==run)return;
      if(targetSection)target=Math.max(0,Math.min(maxScroll(),targetSection.getBoundingClientRect().top+scrollY));
      const progress=duration?Math.min(1,(now-start)/duration):1;
      const ease=progress<.5?4*progress**3:1-(-2*progress+2)**3/2;
      window.scrollTo({top:from+(target-from)*ease,behavior:'instant'});
      if(progress<1){frame=requestAnimationFrame(tick);return;}
      moving=false;
      root.dataset.pageMotion='idle';
      window.dispatchEvent(new CustomEvent('sensus:pagechange',{detail:{top:target}}));
    }
    frame=requestAnimationFrame(tick);
  }
  function step(direction){
    if(moving)return;
    const pages=stops(),current=scrollY;
    const target=direction>0?pages.find(y=>y>current+18):[...pages].reverse().find(y=>y<current-18);
    if(target!==undefined)goTo(target);
  }
  const inDialog=()=>!!document.querySelector('dialog[open]');
  function canScrollFeed(target,delta){
    const feed=target.closest('.promo-feed');
    return feed && (delta<0 ? feed.scrollTop>1 : delta>0 && feed.scrollHeight-feed.clientHeight-feed.scrollTop>1);
  }
  function onWheel(event){
    if(nativeScroll()||event.defaultPrevented||event.ctrlKey||event.metaKey||inDialog()||document.fullscreenElement)return;
    if(Math.abs(event.deltaX)>Math.abs(event.deltaY))return;
    if(canScrollFeed(event.target,event.deltaY))return;
    const company=companyScroller(event.target);
    if(company){
      const now=performance.now();
      if(now-lastCompanyWheel>200)companyWheelCanFlip=!canScrollCompany(company,event.deltaY);
      lastCompanyWheel=now;
      if(canScrollCompany(company,event.deltaY))return;
      if(!companyWheelCanFlip){event.preventDefault();return;}
      companyWheelCanFlip=false;
    }
    event.preventDefault();
    const now=performance.now();
    if(now-lastWheel>200){wheelUsed=false;wheelTotal=0;}
    lastWheel=now;
    if(moving||wheelUsed)return;
    const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
    if(Math.sign(delta)!==Math.sign(wheelTotal))wheelTotal=0;
    wheelTotal+=delta;
    if(Math.abs(wheelTotal)>=32){const direction=Math.sign(wheelTotal);wheelUsed=true;step(direction);}
  }
  function onTouchStart(event){
    if(nativeScroll()||event.touches.length!==1||inDialog()||document.fullscreenElement){touch=null;return;}
    const p=event.touches[0],company=companyScroller(event.target);
    touch={x:p.clientX,y:p.clientY,company,atTop:company?company.scrollTop<=1:false,atBottom:company?!canScrollCompany(company,1):false};
  }
  function onTouchMove(event){
    if(nativeScroll()){touch=null;return;}
    if(!touch||event.touches.length!==1)return;
    const p=event.touches[0],dx=p.clientX-touch.x,dy=p.clientY-touch.y;
    if(touch.company&&!(dy>0&&touch.atTop||dy<0&&touch.atBottom))return;
    if(Math.abs(dy)>4&&canScrollFeed(event.target,-dy)){touch=null;return;}
    if(Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx))event.preventDefault();
  }
  function onTouchEnd(event){
    if(nativeScroll()){touch=null;return;}
    if(!touch)return;
    const p=event.changedTouches[0],dx=p.clientX-touch.x,dy=p.clientY-touch.y;
    const canFlip=!touch.company||(dy>0?touch.atTop:touch.atBottom);touch=null;
    // Reaching the Company edge during a swipe only finishes that reading gesture.
    if(!canFlip)return;
    if(Math.abs(dy)>45&&Math.abs(dy)>Math.abs(dx)){event.preventDefault();step(dy<0?1:-1);}
  }
  const onTouchCancel=()=>{touch=null;};
  const gestureHandlers=[
    ['wheel',onWheel,{passive:false}],
    ['touchstart',onTouchStart,{passive:true}],
    ['touchmove',onTouchMove,{passive:false}],
    ['touchend',onTouchEnd,{passive:false}],
    ['touchcancel',onTouchCancel,{passive:true}]
  ];
  let gesturesEnabled=false;
  function syncScrollMode(){
    const native=nativeScroll();
    root.classList.toggle('native-mobile-scroll',native);
    // Let the browser handle momentum without waiting for paging gesture listeners.
    const enabled=!native;
    if(enabled===gesturesEnabled)return;
    gesturesEnabled=enabled;
    reset();touch=null;
    for(const [type,handler,options] of gestureHandlers){
      if(enabled)document.addEventListener(type,handler,options);
      else document.removeEventListener(type,handler,options);
    }
  }
  document.addEventListener('keydown',event=>{
    if(nativeScroll()||event.defaultPrevented||inDialog()||document.fullscreenElement||event.ctrlKey||event.metaKey||event.altKey)return;
    if(event.target.closest('input,textarea,select,video,[contenteditable="true"]'))return;
    if(event.key===' '&&event.target.closest('button'))return;
    if(['ArrowUp','PageUp','Home','ArrowDown','PageDown','End',' '].includes(event.key)&&canScrollFeed(event.target,['ArrowUp','PageUp','Home'].includes(event.key)||event.shiftKey?-1:1))return;
    if(['ArrowDown','PageDown','ArrowUp','PageUp',' ','Home','End'].includes(event.key)){
      event.preventDefault();
      if(event.key==='Home')goTo(0);
      else if(event.key==='End')goTo(maxScroll());
      else step(['ArrowUp','PageUp'].includes(event.key)||event.shiftKey&&event.key===' '?-1:1);
    }
  });
  window.SensusPaging={goTo,reset,isMoving:()=>moving,isHoldingGesture:()=>moving||wheelUsed&&performance.now()-lastWheel<200,stops};
  window.addEventListener('hashchange',()=>{reset();syncScrollMode();});
  let viewportWidth=innerWidth;
  window.addEventListener('resize',()=>{
    const widthChanged=innerWidth!==viewportWidth;viewportWidth=innerWidth;
    // Mobile browser chrome can resize the height during an active page turn.
    if(!mobile.matches||widthChanged||!moving)reset();
    syncScrollMode();
  });
  window.addEventListener('sensus:pagechange',syncScrollMode);
  mobile.addEventListener('change',syncScrollMode);
  syncScrollMode();
  const anchor=document.getElementById(location.hash.slice(1));
  if(anchor&&!document.querySelector('#product-detail:not([hidden])'))window.scrollTo({top:anchor.offsetTop,behavior:'instant'});
  window.dispatchEvent(new Event('resize'));
})();
