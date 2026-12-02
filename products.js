(() => {
  'use strict';
  const products=window.SENSUS_PRODUCTS_DATA;
  const $=s=>document.querySelector(s);
  let active=0,language='en',opened=null,hovered=false,drag=null,skipClick=false,visible=false;
  const escape=text=>String(text||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tr=text=>escape(window.SensusProductI18n.translate(text,language));
  const words={
    en:{products:'Products',collection:'Wearables, around you.',intro:'Three ways to sense more.',explore:'Explore product',swipe:'Swipe to explore',back:'Back to products',concept:'Sensus / Design concept',film:'In motion',soon:'Product film coming soon',model:'Designed to be worn',note:'Concept design. Dimensions and functions describe the proposed product.'},
    zh:{products:'产品',collection:'围绕你，融入生活。',intro:'三种方式，感知更多。',explore:'探索产品',swipe:'滑动探索',back:'返回产品页面',concept:'Sensus / 设计概念',film:'动态呈现',soon:'产品视频，敬请期待',model:'为佩戴而设计',note:'概念设计。尺寸与功能描述为产品设计方案。'},
    fr:{products:'Produits',collection:'Des objets, autour de vous.',intro:'Trois façons de ressentir plus.',explore:'Découvrir le produit',swipe:'Glissez pour explorer',back:'Retour aux produits',concept:'Sensus / Concept de design',film:'En mouvement',soon:'Film du produit à venir',model:'Conçu pour être porté',note:'Concept de design. Les dimensions et fonctions décrivent le produit proposé.'},
    ja:{products:'製品',collection:'あなたに寄り添うウェアラブル。',intro:'もっと感じる、3つのかたち。',explore:'製品を見る',swipe:'スワイプして探る',back:'製品一覧に戻る',concept:'Sensus / デザインコンセプト',film:'動きで見る',soon:'製品映像は近日公開',model:'身につけるためのデザイン',note:'コンセプトデザイン。寸法と機能は設計案を示しています。'}
  };
  const dimensions={'抠图1.png':[1254,1254],'抠图2.png':[1774,887],'抠图3.png':[1920,819]};
  const detailImages=window.SENSUS_DETAIL_IMAGES||{};
  function image(file,alt,cls='',eager=false){
    if(language!=='en'&&file.startsWith('enam-app-'))return window.SensusAppScreen(file,language);
    const cutout=window.SENSUS_PRODUCT_IMAGES?.[file];
    const base=file.split('?')[0],info=detailImages[base],size=dimensions[file]||(info&&[info.width,info.height]);
    return `<img class="${cls}" src="${cutout?cutout.preview:info?info.preview:'imagines/'+file}" ${cutout?`data-cutout-src="${cutout.src}"`:info?`data-detail-image="${escape(base)}"`:''} alt="${tr(alt)}" ${size?`width="${size[0]}" height="${size[1]}"`:''} loading="${cutout||info||eager?'eager':'lazy'}" decoding="async" draggable="false">`;
  }
  const previewPackets=new Map(),detailSources=new Map(),detailQueue=[];
  let detailDownloads=0;
  function loadDetailPreviews(id){
    if(!previewPackets.has(id)){
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
      const promise=fetch(`imagines/details/${id}.json?v=1`,{signal:controller.signal,cache:'force-cache'})
        .then(response=>{if(!response.ok)throw new Error('Preview unavailable');return response.json();})
        .catch(()=>{previewPackets.delete(id);return {};}).finally(()=>clearTimeout(timer));
      previewPackets.set(id,promise);
    }
    return previewPackets.get(id);
  }
  const imageDistance=img=>{
    if(!img.isConnected||img.closest('[hidden]'))return Infinity;
    const rect=img.getBoundingClientRect();
    return rect.bottom<0?-rect.bottom:rect.top>innerHeight?rect.top-innerHeight:0;
  };
  function pumpDetailImages(){
    const distance=job=>Math.min(...[...job.images].map(imageDistance));
    detailQueue.sort((a,b)=>distance(a)-distance(b));
    while(detailDownloads<2&&detailQueue.length){
      const job=detailQueue.shift();
      if(distance(job)>900){detailSources.delete(job.src);job.resolve(null);continue;}
      detailDownloads++;
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
      (async()=>{
        let url;
        try {
          const response=await fetch(job.src+(job.retry?'?retry=1':''),{signal:controller.signal,cache:'force-cache',priority:'low'});
          if(!response.ok)throw new Error('Image unavailable');
          url=URL.createObjectURL(await response.blob());
          const decoded=new Image();decoded.src=url;await decoded.decode();
          job.resolve(url);
        } catch {
          if(url)URL.revokeObjectURL(url);
          detailSources.delete(job.src);job.resolve(null);
        } finally {clearTimeout(timer);detailDownloads--;pumpDetailImages();}
      })();
    }
  }
  function queueDetailImage(img){
    if(img.dataset.detailLoaded==='full')return;
    const info=detailImages[img.dataset.detailImage];
    const mobile=matchMedia('(max-width:760px), (hover:none) and (pointer:coarse)').matches;
    const src=mobile?info.mobile:info.src;
    let job=detailSources.get(src);
    if(!job){
      let resolve;const promise=new Promise(done=>{resolve=done;});
      job={src,promise,resolve,images:new Set(),retry:!!img.dataset.detailRetry};
      detailSources.set(src,job);detailQueue.push(job);
    }
    if(job.images.has(img))return;
    job.images.add(img);
    job.promise.then(url=>{
      job.images.delete(img);
      if(!img.isConnected)return;
      if(url){img.src=url;img.dataset.detailLoaded='full';detailImageVisibility.unobserve(img);}
      else if(!img.dataset.detailRetry&&imageDistance(img)<=900){
        img.dataset.detailRetry='1';setTimeout(()=>{if(img.isConnected)queueDetailImage(img);},800);
      }
    });
    pumpDetailImages();
  }
  const detailImageVisibility=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting)queueDetailImage(entry.target);
  },{rootMargin:'800px 0px'});
  function prepareDetailImages(id){
    const images=[...detail.querySelectorAll('img[data-detail-image]')];
    images.forEach(img=>detailImageVisibility.observe(img));
    loadDetailPreviews(id).then(previews=>{
      for(const img of images){
        if(img.isConnected&&img.dataset.detailLoaded!=='full'&&previews[img.dataset.detailImage]){
          img.src=previews[img.dataset.detailImage];img.dataset.detailLoaded='preview';
        }
      }
    });
  }
  const cutoutLoads=new Map();
  function upgradeCutouts(root){
    root.querySelectorAll('img[data-cutout-src]').forEach(img=>{
      const src=img.dataset.cutoutSrc;
      if(!cutoutLoads.has(src)){
        cutoutLoads.set(src,new Promise(resolve=>{
          const full=new Image();let retried=false;
          full.decoding='async';full.fetchPriority='high';
          full.onload=()=>resolve(full.currentSrc||full.src);
          full.onerror=()=>{
            if(!retried){retried=true;setTimeout(()=>{full.src=src+'?retry=1';},600);}
            else {cutoutLoads.delete(src);resolve(null);}
          };
          full.src=src;
        }));
      }
      cutoutLoads.get(src).then(loaded=>{
        if(loaded&&img.isConnected){img.src=loaded;img.removeAttribute('data-cutout-src');}
      });
    });
  }
  const cutoutVisibility=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting){upgradeCutouts(entry.target);loadDetailPreviews(products[active].id);cutoutVisibility.unobserve(entry.target);}
    }
  },{rootMargin:'600px 0px'});
  const list=items=>`<dl class="detail-list">${items.map(([title,text])=>`<div><dt>${tr(title)}</dt>${text?`<dd>${tr(text)}</dd>`:''}</div>`).join('')}</dl>`;
  const detail=document.createElement('main');detail.id='product-detail';detail.hidden=true;document.body.insertBefore(detail,$('#brand-transition'));
  function panelMarkup(p,i){
    return `<a class="product-panel ${i===active?'active':''}" href="#product-${p.id}" data-product="${p.id}" data-index="${i}" draggable="false" style="--product-accent:${p.accent}" aria-label="${p.name}: ${words[language].explore}">
      <div class="product-outline" aria-hidden="true"><span>${p.name}</span><span>${p.name}</span><span>${p.name}</span></div>
      ${image(p.cutout,p.name,'product-object',true)}
      <div class="product-panel-caption"><span>${tr('Product')} ${p.number}</span><h3>${p.name}</h3><p>${tr(p.category)}</p><span class="product-enter">${words[language].explore}</span></div>
    </a>`;
  }
  function renderCollection(){
    const t=words[language];
    $('#products').innerHTML=`<div class="products-heading"><p>${t.products}</p><h2>${t.collection}</h2><span>${t.intro}</span></div>
      <div class="product-accordion" role="group" aria-label="${tr('Sensus products')}">${products.map(panelMarkup).join('')}</div>
      <div class="products-bottom"><p>${t.swipe}</p><div class="product-selectors" role="group" aria-label="${tr('Select product')}">${products.map((p,i)=>`<button data-select-product="${i}" aria-pressed="${active===i}" aria-label="${p.name}">${p.name}</button>`).join('')}</div><span>SENSUS</span></div>`;
    const accordion=$('.product-accordion');
    cutoutVisibility.disconnect();cutoutVisibility.observe(accordion);
    accordion.addEventListener('pointerenter',()=>{hovered=true;});
    accordion.addEventListener('pointerleave',()=>{hovered=false;});
    accordion.querySelectorAll('.product-panel').forEach((panel,i)=>{
      panel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!drag)select(i);});
      panel.addEventListener('focus',()=>select(i));
      panel.addEventListener('click',e=>{if(skipClick){e.preventDefault();return;}select(i);});
    });
    accordion.addEventListener('pointerdown',e=>{if(e.button===0)drag={x:e.clientX,y:e.clientY};});
    accordion.addEventListener('pointerup',e=>{
      if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;
      if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){skipClick=true;select((active+(dx<0?1:2))%3);setTimeout(()=>{skipClick=false;},250);}
    });
    accordion.addEventListener('pointercancel',()=>{drag=null;});
    accordion.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>25){e.preventDefault();select((active+(e.deltaX>0?1:2))%3);}},{passive:false});
    accordion.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select((active+(e.key==='ArrowRight'?1:2))%3);accordion.querySelectorAll('a')[active].focus();}});
    $('#products').querySelectorAll('[data-select-product]').forEach(button=>button.addEventListener('click',()=>select(Number(button.dataset.selectProduct))));
  }
  function select(i){
    active=i;
    $('#products').querySelectorAll('.product-panel').forEach((el,j)=>{el.classList.toggle('active',i===j);});
    $('#products').querySelectorAll('[data-select-product]').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
    upgradeCutouts($('#products').querySelector('.product-panel.active'));
    const rect=$('#products').getBoundingClientRect();
    if(rect.top<innerHeight+600&&rect.bottom>-600)loadDetailPreviews(products[i].id);
  }
  function renderSection(section){
    const heading=`${section.label?`<p class="detail-label">${tr(section.label)}</p>`:''}<h2>${tr(section.title)}</h2>${section.intro?`<p class="detail-intro">${tr(section.intro)}</p>`:''}`;
    const note=section.note?`<p class="detail-note">${tr(section.note)}</p>`:'';
    if(section.type==='exploded')return `<section class="detail-exploded"><div class="detail-section-heading">${heading}</div><div class="patch-diagram"><div class="patch-parts" aria-hidden="true">${['sona-image.png','sona-image2.png','sona-image3.png','sona-image4.png','sona-image5.png','sona-image6.png','sona-image7.png'].map((file,i)=>image(file,'',`patch-part part-${i}`)).join('')}</div>${section.items.map(([title],i)=>`<div class="patch-label label-${i}"><span>${tr(title)}</span></div>`).join('')}</div>${note}</section>`;
    if(section.type==='gallery')return `<section class="detail-gallery ${section.variant||''}"><div class="detail-section-heading">${heading}</div><div class="detail-figures" style="--figure-count:${section.items.length}">${section.items.map(([title,text,file])=>`<figure>${image(file,title)}<figcaption><h3>${tr(title)}</h3>${text?`<p>${tr(text)}</p>`:''}</figcaption></figure>`).join('')}</div>${note}</section>`;
    return `<section class="detail-feature ${section.tone||''} ${section.reverse?'reverse':''}"><div class="detail-visual">${image(section.image,section.title)}${section.secondary?image(section.secondary,'Placement close-up','detail-secondary'):''}</div><div class="detail-copy">${heading}${list(section.items)}${note}</div></section>`;
  }
  const filmVisibility = new IntersectionObserver(entries => {
    for (const {target, isIntersecting, intersectionRatio} of entries) {
      if (!isIntersecting || intersectionRatio < .5) target.pause();
    }
  }, {threshold: .5});
  window.addEventListener('sensus:pagestart', ({detail: {top}}) => {
    const film = detail.querySelector('.detail-film video');
    if (!film || film.paused) return;
    const section = film.closest('.detail-film').getBoundingClientRect();
    if (top < scrollY + section.top - 1 || top >= scrollY + section.bottom - 1) {
      film.pause();
    }
  });
  function renderDetail(p){
    filmVisibility.disconnect();
    detailImageVisibility.disconnect();
    const t=words[language];
    detail.style.setProperty('--product-accent',p.accent);
    detail.innerHTML=`<section class="detail-hero" aria-labelledby="detail-product-name"><div class="detail-hero-heading"><a href="#products" class="text-link detail-back">${t.back}</a><h1 id="detail-product-name">${p.name}</h1><h2>${tr(p.title)}</h2><p class="detail-intro">${tr(p.description)}</p></div><div class="detail-hero-object">${image(p.cutout,p.name,'',true)}</div><dl class="detail-specs">${p.specs.map(([value,label])=>`<div><dt>${tr(value)}</dt><dd>${tr(label)}</dd></div>`).join('')}</dl></section>
      ${p.sections.map(renderSection).join('')}
      <section class="detail-film" data-product-film="${p.id}"><div class="detail-section-heading"><p class="detail-label">${p.name}</p><h2>${t.film}</h2></div>${p.film?`<video controls playsinline preload="none" aria-label="${p.name}: ${t.film}"></video>`:`<div class="video-slot" role="img" aria-label="${t.soon}"><span class="film-wordmark">${p.name}</span><p>${t.soon}</p><span class="film-rule" aria-hidden="true"></span></div>`}</section>
      <section class="detail-model" data-model="${p.id}" aria-label="${p.name}">${image(p.model+(p.id==='sona'?'?v=neck-v3':''),p.name)}<div class="detail-model-caption"><span>${p.name}</span></div></section>
      <footer class="detail-footer"><span>SENSUS</span><a href="#products" class="detail-return">${t.back}</a><span>${p.name}</span></footer>`;
    detail.querySelector('.detail-hero-object img').loading='eager';
    upgradeCutouts(detail);
    prepareDetailImages(p.id);
    const film = detail.querySelector('.detail-film video');
    if (film) {
      filmVisibility.observe(film);
      if (window.SensusFilmSource) window.SensusFilmSource(film, p.film);
      else film.src = p.film;
    }
  }
  function closeDetail(){
    if(!opened)return false;
    detailImageVisibility.disconnect();
    detail.querySelector('video')?.pause();
    window.SensusPaging?.reset();
    opened=null;detail.hidden=true;$('#site-main').hidden=false;document.body.classList.remove('product-detail-open');document.title='Sensus — Sense more. Intrude less.';
    window.dispatchEvent(new Event('resize'));return true;
  }
  window.SensusProducts={
    route(page){
      const p=products.find(p=>page==='product-'+p.id);
      if(p){
        window.SensusPaging?.reset();
        select(p.number-1);opened=p.id;renderDetail(p);$('#site-main').hidden=true;detail.hidden=false;document.body.classList.add('product-detail-open');document.title=p.name+' — Sensus';window.scrollTo({top:0,behavior:'instant'});return true;
      }
      const closed=closeDetail();if(closed){const target=document.getElementById(page);if(target)window.scrollTo({top:target.offsetTop,behavior:'instant'});}return false;
    },
    closeDetail,
    setLanguage(lang){
      const sections=[...detail.querySelectorAll(':scope>section')];
      const current=sections.findIndex(el=>el.getBoundingClientRect().bottom>110);
      language=words[lang]?lang:'en';renderCollection();
      if(opened){renderDetail(products.find(p=>p.id===opened));window.SensusPaging?.reset();const target=detail.querySelectorAll(':scope>section')[Math.max(0,current)];if(target)window.scrollTo({top:target.offsetTop,behavior:'instant'});}
    },
    isOpen(){return !!opened;}
  };
  renderCollection();
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{threshold:.4}).observe($('#products'));
  setInterval(()=>{if(visible&&!opened&&!hovered&&!drag&&!document.hidden&&!$('#products').contains(document.activeElement)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)select((active+1)%3);},4500);
})();
