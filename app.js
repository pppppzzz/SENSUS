(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const assets = window.SENSUS_ASSETS;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 760px), (hover: none) and (pointer: coarse)');
  $('#intro-logo').src = assets.logo;
  $('#story-image').src = assets.story;
  $('#book-image').src = assets.book;
  const original = Object.fromEntries($$('[data-i18n]').map(el => [el.dataset.i18n, el.innerHTML]));
  const originalAttributes = $$('[aria-label],img[alt]').map(el=>({el,attribute:el.hasAttribute('aria-label')?'aria-label':'alt',text:el.getAttribute(el.hasAttribute('aria-label')?'aria-label':'alt')}));
  const descriptions = [
    'Minimal, restrained, and quietly futuristic, with the precision of medical design. Our wearables blend into the body.',
    'Gentle, reassuring, and welcoming. Our technology feels like a quiet companion, with room for people to feel at ease.',
    'Our technology works quietly in the background. It offers guidance without judgment and leaves the choice to you.'
  ];
  const translations = {
    en: {...original, descriptions},
    zh: {
      company:'公司',brand:'品牌',products:'产品',promotion:'推广',sense:'感知更多。',intrude:'打扰更少。',discover:'了解 Sensus',quiet:'科技，静静关怀。',story:'我们的故事',body:'身体的声音，<br>往往很轻。',
      story1:'疲惫藏在一次眨眼里，负担藏在教师课后的沙哑嗓音里，习惯藏在我们吃下的每一口食物里。',
      story2:'Sensus 的起点，是教室里这些微小的瞬间。SONA 帮助教师呵护嗓音；AXIS 在守护考试公平的同时关照学生；ENAM 将这份关怀延伸至日常饮食与口腔健康。',
      story3:'我们希望科技能更早理解人们的需要，而非更密切地监视他们。教育是我们的起点。我们希望将这份安静的关怀，带入更多日常生活。',
      about:'关于 Sensus',aboutText:'Sensus 围绕人类感官设计可穿戴技术。我们的工作始于教育。如今，我们灵活、轻巧的产品连接营养、视觉与嗓音健康。我们让产品安静地融入日常生活，让人们始终能够自主选择。',
      thinking:'思考的起点',behind:'品牌的背后',explore:'探索我们的设计理念',look:'我们的外观',feel:'我们的感受',act:'我们的行动',click:'点击图片探索',next:'下一篇章',soon:'更多内容，敬请期待。',back:'返回品牌',
      descriptions:['简约、克制，带着安静的未来感与医疗设计的精准。我们的可穿戴产品自然融入身体。','温和、安心、亲切。我们的技术像一位安静的伙伴，让人自在放松。','我们的技术在后台安静运行。它提供不带评判的指引，把选择留给你。']
    },
    fr: {
      company:'Entreprise',brand:'Marque',products:'Produits',promotion:'Promotion',sense:'RESSENTIR PLUS.',intrude:'INTERVENIR MOINS.',discover:'Découvrir Sensus',quiet:'La technologie, discrètement humaine.',story:'Notre histoire',body:'Le corps parle<br>souvent tout bas.',
      story1:'La fatigue se révèle dans un clignement des yeux, l’effort dans la voix rauque d’un enseignant après les cours, et les habitudes dans chaque bouchée.',
      story2:'Sensus est né de ces petits instants en classe. SONA aide les enseignants à prendre soin de leur voix. AXIS préserve l’équité des examens tout en veillant sur les élèves. ENAM prolonge cette attention à l’alimentation quotidienne et à la santé buccale.',
      story3:'Nous souhaitons que la technologie reconnaisse plus tôt les besoins de chacun, sans les surveiller davantage. L’éducation est notre point de départ. Nous voulons apporter cette attention discrète à davantage de moments du quotidien.',
      about:'À propos de Sensus',aboutText:'Sensus conçoit des technologies portables autour des sens humains. Notre travail a commencé dans l’éducation. Aujourd’hui, nos produits souples et légers réunissent nutrition, vision et santé vocale. Nous les concevons pour s’intégrer discrètement au quotidien, afin que chacun garde toujours le choix.',
      thinking:'La réflexion',behind:'Derrière la marque',explore:'Explorer notre philosophie',look:'Notre apparence',feel:'Notre ressenti',act:'Notre approche',click:'Cliquez sur l’image pour explorer',next:'Le prochain chapitre',soon:'La suite, bientôt.',back:'Retour à la marque',
      descriptions:['Minimaliste, sobre et discrètement futuriste, avec la précision du design médical. Nos dispositifs portables se fondent dans le corps.','Douce, rassurante et accueillante. Notre technologie est une présence discrète, qui laisse à chacun l’espace de se sentir à l’aise.','Notre technologie agit discrètement en arrière-plan. Elle guide sans juger et vous laisse le choix.']
    },
    ja: {
      company:'会社',brand:'ブランド',products:'製品',promotion:'プロモーション',sense:'もっと感じる。',intrude:'そっと寄り添う。',discover:'Sensusについて',quiet:'人に寄り添う、静かなテクノロジー。',story:'私たちの物語',body:'身体はいつも、<br>静かに語る。',
      story1:'まばたきに現れる疲れ、授業後の先生のかすれた声に現れる負担、そして一口ごとの食事に現れる習慣。',
      story2:'Sensusは、教室でのこうした小さな瞬間から生まれました。SONAは先生の声のケアを支え、AXISは生徒を見守りながら試験の公平性を守ります。ENAMは、そのケアを毎日の食事と口腔の健康へと広げます。',
      story3:'人々をより細かく監視することなく、そのニーズに早く気づくテクノロジーを目指しています。教育は私たちの原点です。この静かなケアを、より多くの日常へ届けたいと考えています。',
      about:'Sensusについて',aboutText:'Sensusは人間の感覚を中心にウェアラブル技術を設計しています。私たちの取り組みは教育から始まりました。今では、柔軟で軽量な製品が栄養、視覚、声の健康を結びます。日常に静かに溶け込み、一人ひとりが自分で選べることを大切にしています。',
      thinking:'私たちの思想',behind:'ブランドの背景',explore:'デザインの思想を探る',look:'見た目',feel:'感じ方',act:'ふるまい',click:'画像をクリックして探る',next:'次のチャプター',soon:'近日公開。',back:'ブランドに戻る',
      descriptions:['ミニマルで控えめ、そして静かな未来感。医療デザインの精密さとともに、ウェアラブルが身体に溶け込みます。','優しく、安心でき、温かい。私たちの技術は静かなパートナーのように、心地よく過ごすための余白をつくります。','私たちの技術は背景で静かに働きます。判断を押しつけずにガイドし、選択はあなたに委ねます。']
    }
  };
  let language = 'en', slide = 0, busy = false, introTimer;
  let introStartedAt = -Infinity, introRunning = false;
  let introAnimations = [];
  let brandPlaying = false, brandRun = 0, brandAnimations = [];
  let suppressBrandUntil = 0, manualScrollTimer;
  function setLanguage(lang) {
    language = translations[lang] ? lang : 'en';
    const t = translations[language];
    $$('[data-i18n]').forEach(el => { el.innerHTML = t[el.dataset.i18n]; });
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    $('#language-label').textContent = {en:'EN',zh:'中文',fr:'FR',ja:'日本語'}[language];
    $$('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === language)));
    $('#value-title').textContent = t[['look','feel','act'][slide]];
    $('#value-description').textContent = t.descriptions[slide];
    originalAttributes.forEach(({el,attribute,text})=>el.setAttribute(attribute,window.SensusProductI18n.translate(text,language)));
    $$('.image-card').forEach((el,i)=>el.setAttribute('aria-label',t[['look','feel','act'][i]]+'. '+window.SensusProductI18n.translate('Click for the next brand principle.',language)));
    $('.skip-link').textContent=window.SensusProductI18n.translate('Skip to content',language);
    $('meta[name="description"]').content=t.aboutText;
    window.SensusPromotion.setLanguage(language);
    window.SensusProducts?.setLanguage(language);
    try { localStorage.setItem('sensus-language', language); } catch {}
  }
  $('#language-toggle').addEventListener('click', () => {
    const open = $('#languages').hidden;
    $('#languages').hidden = !open;
    $('#language-toggle').setAttribute('aria-expanded', String(open));
  });
  $$('[data-lang]').forEach(el => el.addEventListener('click', () => {
    setLanguage(el.dataset.lang); $('#languages').hidden = true;
    $('#language-toggle').setAttribute('aria-expanded','false'); $('#language-toggle').focus();
  }));
  document.addEventListener('click', e => {if (!e.target.closest('.language-wrap')) {$('#languages').hidden = true;$('#language-toggle').setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown', e => {if(e.key === 'Escape'){$('#languages').hidden=true;$('#language-toggle').setAttribute('aria-expanded','false');}});
  try { setLanguage(localStorage.getItem('sensus-language') || 'en'); } catch { setLanguage('en'); }

  function finishIntro() {
    clearTimeout(introTimer);introRunning=false;
    introAnimations.forEach(animation=>animation.cancel());introAnimations=[];
    document.body.classList.remove('is-intro');$('.intro').classList.add('finished');
  }
  function playIntro() {
    clearTimeout(introTimer);
    if (reduced.matches) {finishIntro();return;}
    window.scrollTo({top:0,behavior:'instant'});
    introAnimations.forEach(animation=>animation.cancel());introAnimations=[];
    introStartedAt=performance.now();introRunning=true;
    document.body.classList.add('is-intro');$('.intro').classList.remove('finished');
    introAnimations.push($('.intro-lockup').animate([
      {opacity:0,transform:'translateX(0) rotate(0deg) scale(.94)'},
      {opacity:1,transform:'translateX(0) rotate(0deg) scale(1)',offset:.18},
      {opacity:1,transform:'translateX(0) rotate(0deg) scale(1)',offset:.27},
      {opacity:1,transform:'translateX(0) rotate(180deg) scale(1)',offset:.57},
      {opacity:1,transform:'translateX(-38vw) rotate(180deg) scale(.94)',offset:.86},
      {opacity:0,transform:'translateX(-70vw) rotate(180deg) scale(.9)'}
    ],{duration:5200,easing:'cubic-bezier(.45,0,.3,1)',fill:'forwards'}));
    introAnimations.push($('.hero h1').animate([{opacity:0},{opacity:1}],{delay:4200,duration:1500,fill:'both'}));
    const titles=$$('.hero h1 span');
    titles.forEach((el,i)=>{
      const base=el.getBoundingClientRect();
      const dx=innerWidth/2-base.left-base.width/2;
      const dy=innerHeight*(i?.53:.47)-base.top-base.height/2;
      introAnimations.push(el.animate([{transform:`translate(${dx}px,${dy}px) scale(.58)`},{transform:'translate(0,0) scale(1)'}],{delay:4200,duration:2400,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'}));
    });
    introTimer = setTimeout(finishIntro,6800);
  }
  $('#replay').addEventListener('click',playIntro);
  if (location.hash && location.hash !== '#home') finishIntro(); else playIntro();
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', () => finishIntro()));

  function positionCards() {
    $$('[data-card]').forEach(el => {
      const depth = (Number(el.dataset.card) - slide + 3) % 3;
      el.dataset.depth = depth;
      el.tabIndex = depth === 0 ? 0 : -1;
      el.setAttribute('aria-hidden',String(depth !== 0));
    });
    $$('[data-slide]').forEach(el => el.setAttribute('aria-pressed',String(Number(el.dataset.slide)===slide)));
  }
  function showSlide(next) {
    if (busy || next === slide) return;
    busy = true;
    const outgoing = $(`[data-card="${slide}"]`);
    outgoing.classList.add('departing');
    const text = $('#value-text');
    const out = text.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-30px)'}],{duration:reduced.matches?1:240,easing:'ease-in',fill:'forwards'});
    out.finished.then(() => {
      slide = next;positionCards();
      $('#value-title').textContent = translations[language][['look','feel','act'][slide]];
      $('#value-description').textContent = translations[language].descriptions[slide];
      text.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'translateY(0)'}],{duration:reduced.matches?1:650,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
    });
    setTimeout(() => {outgoing.classList.remove('departing');busy=false;},reduced.matches?30:850);
  }
  $$('[data-card]').forEach(el => el.addEventListener('click',() => showSlide((slide+1)%3)));
  $$('[data-slide]').forEach(el => el.addEventListener('click',() => showSlide(Number(el.dataset.slide))));
  $('.card-stack').addEventListener('keydown', e => {if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showSlide((slide+(e.key==='ArrowRight'?1:2))%3);}});
  let touchX = 0;
  $('.card-stack').addEventListener('touchstart', e => {touchX=e.changedTouches[0].clientX;},{passive:true});
  $('.card-stack').addEventListener('touchend', e => {const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>45)showSlide((slide+(dx<0?1:2))%3);},{passive:true});
  positionCards();

  function route() {
    const page = location.hash.slice(1);
    if(brandPlaying && page!=='brand') cancelBrand();
    if(page!=='brand')suppressBrandUntil=performance.now()+1800;
    if(window.SensusProducts?.route(page)){
      finishIntro();return;
    }
    if(page==='promotion')finishIntro();
  }
  window.addEventListener('hashchange',route);route();

  const clamp = x => Math.max(0,Math.min(1,x));
  function brandAnimate(el, frames, duration, easing='cubic-bezier(.22,1,.36,1)') {
    const animation=el.animate(frames,{duration,easing,fill:'forwards'});
    brandAnimations.push(animation);
    if(document.hidden)animation.pause();
    return animation.finished;
  }
  function cancelBrand() {
    brandRun++;brandPlaying=false;
    brandAnimations.forEach(animation=>animation.cancel());brandAnimations=[];
    document.documentElement.classList.remove('brand-playing');
    $('#brand-transition').hidden=true;$('#brand-transition').replaceChildren();
    $('#brand').dataset.state='complete';$('#brand').dataset.phase='interrupted';
  }
  async function playBrand() {
    if(brandPlaying||reduced.matches)return;
    brandPlaying=true;const run=++brandRun;
    const brand=$('#brand'),stage=$('.brand-stage'),book=$('.book'),heading=$('#brand-title');
    const titles=$$('#brand-title span'),shift=innerWidth<=760?'5vw':'15vw';
    brand.dataset.state='playing';brand.dataset.phase='moving';
    window.scrollTo({top:brand.offsetTop,behavior:'instant'});
    const topSettle=`translate(calc(-50% - ${shift}),-22vh)`;
    const bottomSettle=`translate(calc(-50% + ${shift}),16vh)`;
    try {
      await Promise.all([
        brandAnimate(book,[{opacity:1,transform:'translate(calc(-50% - 85vw),-50%) rotate(-22deg)'},{opacity:1,transform:'translate(-50%,-50%) rotate(0deg)'}],2100),
        brandAnimate(titles[0],[{transform:'translate(calc(-50% + 85vw),-22vh)'},{transform:topSettle}],2100),
        brandAnimate(titles[1],[{transform:'translate(calc(-50% - 85vw),16vh)'},{transform:bottomSettle}],2100)
      ]);
      brand.dataset.phase='settled';
      if(mobile.matches){
        // Keep the mobile opening on this page until the next paging gesture.
        brandPlaying=false;brand.dataset.state='complete';
        brandAnimations.forEach(animation=>animation.cancel());brandAnimations=[];
        return;
      }
      await brandAnimate(stage,[{opacity:1},{opacity:1}],600,'linear');
      brand.dataset.phase='gathering';
      await Promise.all([
        brandAnimate(book,[{opacity:1,transform:'translate(-50%,-50%) rotate(0deg)'},{opacity:0,transform:'translate(65vw,-50%) rotate(18deg) scale(.55)'}],1100),
        brandAnimate(titles[0],[{transform:topSettle},{transform:'translate(-50%,-112%)'}],1100),
        brandAnimate(titles[1],[{transform:bottomSettle},{transform:'translate(-50%,12%)'}],1100)
      ]);
      brand.dataset.phase='zooming';
      await brandAnimate(heading,[{transform:'scale(1)'},{transform:'scale(1.35)'}],850);
      if(run!==brandRun)return;
      brand.dataset.phase='transition';
      const transition=$('#brand-transition');
      const preview=$('#philosophy').cloneNode(true);
      preview.removeAttribute('id');preview.removeAttribute('aria-labelledby');
      preview.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
      preview.classList.add('brand-preview');
      transition.replaceChildren(preview);transition.hidden=false;
      await Promise.all([
        brandAnimate(transition,[{clipPath:'ellipse(0% 0% at 50% 50%)',transform:'scale(.88)'},{clipPath:'ellipse(16% 22% at 50% 50%)',transform:'scale(.94)',offset:.35},{clipPath:'ellipse(80% 100% at 50% 50%)',transform:'scale(1)'}],1450),
        brandAnimate(heading,[{opacity:1,transform:'scale(1.35)'},{opacity:0,transform:'scale(2.5)'}],1450)
      ]);
      if(run!==brandRun)return;
      window.scrollTo({top:$('#philosophy').offsetTop,behavior:'instant'});
      history.replaceState(null,'','#philosophy');returnHash='#philosophy';
      transition.hidden=true;transition.replaceChildren();
      document.documentElement.classList.remove('brand-playing');
      brandPlaying=false;brand.dataset.state='complete';brand.dataset.phase='complete';
      brandAnimations.forEach(animation=>animation.cancel());brandAnimations=[];
      updateScroll();
    } catch(error) {
      if(run===brandRun)cancelBrand();
    }
  }
  document.addEventListener('click',event=>{
    const el=event.target.closest('a[href^="#"]');
    if(!el)return;
    const target=$(el.hash);
    if(!target)return;
    event.preventDefault();
    finishIntro();
    if(brandPlaying)cancelBrand();
    suppressBrandUntil=el.hash==='#brand'?0:performance.now()+1800;
    const closedProductDetail = window.SensusProducts?.closeDetail();
    if(el.hash==='#brand')$('#brand').dataset.state='idle';
    if(location.hash!==el.hash)history.pushState(null,'',el.hash);
    if(closedProductDetail && el.hash === '#products'){
      window.scrollTo({top:target.offsetTop,behavior:'instant'});
    } else if(window.SensusPaging)window.SensusPaging.goTo(target.offsetTop);
    else window.scrollTo({top:target.offsetTop,behavior:reduced.matches?'instant':'smooth'});
    requestAnimationFrame(updateScroll);
  });
  function releaseForManualScroll(){
    suppressBrandUntil=performance.now()+300;
    clearTimeout(manualScrollTimer);manualScrollTimer=setTimeout(updateScroll,350);
    if(introRunning)finishIntro();
    if(brandPlaying)cancelBrand();
  }
  document.addEventListener('wheel',()=>{if(!window.SensusPaging?.isHoldingGesture())releaseForManualScroll();},{passive:true});
  document.addEventListener('touchmove',releaseForManualScroll,{passive:true});
  document.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)&&!e.target.closest('button,a,input'))releaseForManualScroll();});
  document.addEventListener('visibilitychange',()=>{
    brandAnimations.forEach(animation=>{if(document.hidden)animation.pause();else animation.play();});
  });
  let scrollPending = false;
  function updateScroll() {
    scrollPending=false;
    if(window.SensusProducts?.isOpen()){
      $$('.header nav a').forEach(el=>{if(el.hash==='#products')el.setAttribute('aria-current','location');else el.removeAttribute('aria-current');});return;
    }
    const company = $('#company'), brand = $('#brand');
    const cr=company.getBoundingClientRect(),br=brand.getBoundingClientRect(),vh=innerHeight;
    if(introRunning&&scrollY>30)finishIntro();
    if(brandPlaying&&Math.abs(br.top)>vh*.2)cancelBrand();
    const wipe=clamp((vh*.8-cr.top)/(vh*.62));
    company.style.setProperty('--wipe',wipe);
    company.style.setProperty('--photo',clamp((vh*.4-cr.top)/(vh*.5)));
    if(!brandPlaying&&!window.SensusPaging?.isMoving()&&performance.now()>=suppressBrandUntil&&br.top<=vh*.12&&br.top>=-vh*.15&&br.bottom>vh*.6){
      if(brand.dataset.state!=='complete')playBrand();
    }
    const productRect=$('#products').getBoundingClientRect();
    const promotion=$('#promotion'), promotionTop=promotion.getBoundingClientRect().top;
    if(promotionTop<vh)promotion.style.setProperty('--rise',clamp(promotionTop/vh)*24+'vh');
    const current = promotionTop<vh*.45?'promotion':productRect.top<vh*.45?'products':br.top<vh*.45?'brand':cr.top<vh*.45?'company':'';
    $$('.header nav a').forEach(el=>{if(el.hash==='#'+current)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current');});
  }
  window.addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateScroll);}},{passive:true});
  window.addEventListener('resize',updateScroll);updateScroll();
  window.addEventListener('sensus:pagechange',updateScroll);

  const canvas = $('#particles'),ctx=canvas.getContext('2d');
  let width=0,height=0,dpr=1,visible=true,mx=0,my=0,px=0,py=0,pointer=false,last=0;
  function resize() {width=canvas.clientWidth;height=canvas.clientHeight;dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  resize();window.addEventListener('resize',resize);
  $('.hero').addEventListener('pointermove',e=>{mx=e.clientX-width/2;my=e.clientY-height/2;pointer=true;},{passive:true});
  $('.hero').addEventListener('pointerleave',()=>{mx=0;my=0;pointer=false;});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{threshold:0}).observe(canvas);
  function draw(time) {
    requestAnimationFrame(draw);
    if(!visible||document.hidden||time-last<30)return;last=time;
    px+=(mx-px)*.045;py+=(my-py)*.045;
    ctx.clearRect(0,0,width,height);
    const scale=width<760?Math.min(width*2.05,height*1.22):Math.min(width,height*1.85);
    const t=reduced.matches?0:time*.00035;
    const elapsed=introRunning?time-introStartedAt:10000;
    const gather=reduced.matches?1:clamp((elapsed-2700)/3900);
    const hash=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
    // Sparse ambient points stay visible through the logo and aggregation phases.
    for(let i=0;i<180;i++){
      const ax=hash(i+7)*width+Math.sin(t+hash(i+12)*6)*9;
      const ay=hash(i+81)*height+Math.cos(t*.7+hash(i+4)*6)*7;
      const alpha=(.08+hash(i+39)*.27)*(1-.7*gather);
      ctx.fillStyle=`rgba(225,231,234,${alpha})`;
      ctx.beginPath();ctx.arc(ax,ay,.45+hash(i+92)*.65,0,Math.PI*2);ctx.fill();
    }
    for(let i=0;i<assets.particles.length;i++){
      const p=assets.particles[i];
      const z=Math.sin(p[0]*12+p[1]*5)*.5;
      const wave=reduced.matches?0:Math.sin(t+p[1]*7+p[0]*6)*2.5;
      let x=width/2+p[0]*scale+px*.065*z+wave;
      let y=height/2+p[1]*scale*.563+py*.045*z;
      if(gather<1){
        const local=clamp((gather-hash(i+19)*.1)/.9);
        const blend=local*local*(3-2*local);
        const sx=hash(i+1)*width+Math.sin(t+hash(i+23)*6)*18;
        const sy=hash(i+42)*height+Math.cos(t+hash(i+9)*6)*18;
        x=sx+(x-sx)*blend+Math.sin(local*Math.PI)*Math.cos(hash(i+8)*6)*width*.08;
        y=sy+(y-sy)*blend+Math.sin(local*Math.PI)*Math.sin(hash(i+8)*6)*height*.08;
      }
      if(pointer&&!reduced.matches){const dx=x-(width/2+px),dy=y-(height/2+py),dist=Math.hypot(dx,dy);if(dist<145&&dist>0){const force=(1-dist/145)**2*24;x+=dx/dist*force;y+=dy/dist*force;}}
      const alpha=Math.min(.98,Math.sqrt(p[2])*(.78+.16*Math.sin(t+p[3]*6)))*(.13+.87*gather);
      ctx.fillStyle=`rgba(225,231,234,${alpha})`;
      ctx.beginPath();ctx.arc(x,y,Math.max(.55,p[2]*1.6*scale/1672),0,Math.PI*2);ctx.fill();
    }
  }
  requestAnimationFrame(draw);
})();
