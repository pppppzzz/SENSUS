(() => {
  'use strict';
  const copy = (en, zh, fr, ja) => ({en, zh, fr, ja});
  const headlines = [
    copy('Sensus University Co-Creation Program','Sensus 森思高校共创公益计划','Programme de co-création universitaire Sensus','Sensus 大学共創プログラム'),
    copy('The official SENSUS account','SENSUS 官方账号','Le compte officiel SENSUS','SENSUS 公式アカウント'),
    copy('Expert reviews × celebrity experiences','专业测评 × 名人体验','Essais d’experts et expériences de personnalités','専門家のレビューと著名人の体験'),
    copy('SENSUS Open Lab','SENSUS 无感体验站','Le laboratoire ouvert SENSUS','SENSUS オープンラボ')
  ];
  const posts = [
    {cover:'campus-sona', summary:copy('Free trials, fitting guidance and feedback support for students and faculty.','为师生提供免费试用、佩戴指导和反馈支持。','Essais gratuits, aide à l’ajustement et suivi pour les étudiants et les enseignants.','学生と教員に無料体験、装着指導、フィードバックの支援を提供します。'),
      blocks:[
        copy('Participation is voluntary. Participants can withdraw at any time. Co-creation journals document the issues they report and the changes the team makes.','参与者自愿报名，可随时退出。品牌定期发布「共创日志」，公开用户发现的问题和团队的改进。','La participation est volontaire. Chacun peut se retirer à tout moment. Les journaux de co-création présentent les difficultés signalées et les améliorations apportées.','参加は任意で、いつでも取りやめられます。共創日誌には参加者が気づいた問題とチームによる改善を記録します。'),
        {heading:'SONA'},copy('In everyday teaching and vocal training, participants assess comfort, voice logging and reminders.','在日常授课与教学训练中，重点收集舒适度、用声记录和提醒体验。','En cours et en formation vocale, les participants évaluent le confort, le suivi de la voix et les rappels.','日々の授業や発声練習を通じ、装着感、声の使用記録、通知の使い心地を確かめます。'),
        {photo:'campus-instruction'},
        {heading:'AXIS'}, {photo:'campus-axis'},copy('Trials begin with mock exams and low-stakes assessments. They examine false alarms, how to ask for help and whether the experience adds to stress.','先用于模拟考试和低风险测评，重点检验误报、求助流程及是否增加紧张感。','Les essais commencent lors d’examens blancs et d’évaluations à faible enjeu. Ils portent sur les fausses alertes, les demandes d’aide et le stress éventuel.','模擬試験と低リスクの評価から始め、誤報、助けを求める手順、緊張感への影響を確認します。'),
        {heading:'ENAM'}, {photo:'campus-enam'},copy('Adult volunteers take part in dietary education sessions to test how easy it is to log meals and understand trends.','面向成年志愿者开展饮食教育体验，重点验证记录是否方便、趋势是否易懂。','Des adultes volontaires participent à des séances d’éducation alimentaire pour évaluer la facilité de saisie des repas et la lisibilité des tendances.','成人のボランティアが食育体験に参加し、食事の記録しやすさと傾向の読み取りやすさを確かめます。'),
        {photo:'campus-poster', layout:'poster'}]},
    {cover:'social',summary:copy('A simulated social media profile for the overseas campaign.','用于海外传播方案演示的模拟社交账号主页。','Un profil de démonstration pour la campagne internationale.','海外向け広報案を紹介する模擬アカウントです。'),
      blocks:[copy('This virtual account introduces AXIS and the brand slogan “Perceive More. Interfere Less.” The profile is a campaign presentation only. It is not a real public account.','该虚拟账号展示核心产品 AXIS 以及品牌标语「感知更多，更少打扰」。该页面仅用于方案演示，并非真实公开账号。','Ce profil virtuel présente AXIS et la devise « Percevoir davantage. Interférer moins. » Il s’agit d’une démonstration de campagne et non d’un compte public en activité.','この仮想アカウントでは、主力製品 AXIS と「より多くを感じ、干渉を減らす」というブランドメッセージを紹介します。企画説明用の画面で、実在する公開アカウントではありません。'),
        copy('The proposed channels are Xiaohongshu, Bilibili and Douyin in China, and Instagram, YouTube, TikTok and X internationally.','国内传播渠道包括小红书、哔哩哔哩和抖音；海外渠道包括 Instagram、YouTube、TikTok 和 X。','Les canaux envisagés sont Xiaohongshu, Bilibili et Douyin en Chine, ainsi qu’Instagram, YouTube, TikTok et X à l’international.','想定する国内チャネルは小紅書、Bilibili、抖音、海外チャネルは Instagram、YouTube、TikTok、X です。'),
        {platforms:[['xiaohongshu','小红书'],['bilibili','Bilibili'],['douyin','抖音'],['instagram','Instagram'],['youtube','YouTube'],['tiktok','TikTok'],['x','X']]}]},
    {cover:'reviews',articleCover:false,summary:copy('Different people answer different questions about the three wearables.','让不同的人回答关于三款产品的不同问题。','Des regards différents sur les trois dispositifs portables.','異なる立場から、3つのウェアラブルに関する問いに答えます。'),
      blocks:[
        {heading:copy('Creator reviews','博主测评','Essais par les créateurs','クリエイターのレビュー')},copy('Chinese and international technology and science creators test all three products and share their first-hand experiences.','国内外科技、科普博主实测三款产品，以真实体验建立口碑。','Des créateurs spécialisés en sciences et en technologies, en Chine et à l’étranger, testent les trois produits et partagent leur expérience.','国内外のテクノロジー・科学分野のクリエイターが3製品を試し、実体験を伝えます。'),
        {gallery:['reviews','reviews-channel']},
        {gallery:['creators-channel','creators-huge','creators-red'], layout:'banners'},
        {heading:copy('Celebrity campaign references','明星推广案例','Exemples de campagnes avec des célébrités','著名人を起用したキャンペーン事例')},copy('Selected figures from technology, sports, music and film wear the products in their own settings, introducing them to different audiences.','精选科技、运动、音乐、影视等领域的契合名人，自然佩戴、跨圈传播。','Des personnalités de la technologie, du sport, de la musique et du cinéma portent les produits dans leur propre environnement pour les faire découvrir à différents publics.','テクノロジー、スポーツ、音楽、映像などの分野から選んだ人々が自然な場面で装着し、それぞれの層に体験を伝えます。'),
        {gallery:['reviews-social','reviews-field','creators'], layout:'banners'},
        copy('The campaign prioritizes selective partnerships and quality content over mass placements and excessive commercialization.','少而精，拒绝铺量与过度商业化，以优质内容维护品牌专业形象。','La campagne privilégie des partenariats ciblés et des contenus de qualité, en évitant les placements massifs et la commercialisation excessive.','大量露出や過度な商業化を避け、厳選した協業と質の高いコンテンツを重視します。')]},
    {cover:'lab',summary:copy('See the campaign, try the products, share feedback and see what changes.','看广告、试产品、留反馈、看改进。','Découvrir la campagne, essayer les produits, partager un avis et suivre les améliorations.','広告を見て、製品を試し、感想を伝え、改善を確かめる。'),
      blocks:[copy('The open body-sensing lab invites visitors to approach, touch and test three wearables. A blink, a bite or a period of vocal use can become gentle, readable feedback.','在开放的身体感知实验室里，访客可以走近、触摸和体验三款可穿戴设备。一次眨眼、一口食物、一段用声，都可以转化为温和、易懂的反馈。','Ce laboratoire ouvert invite à découvrir, toucher et tester trois dispositifs. Un clignement d’œil, une bouchée ou un moment de parole peuvent devenir des indications discrètes et lisibles.','身体感知のオープンラボで、3種類の機器に近づき、触れ、試せます。まばたき、一口の食事、声を使う時間を、穏やかで読み取りやすいフィードバックに変えます。'),
        {heading:'AXIS'},{photo:'vision'},copy('The vision area includes a layered contact-lens display, transparent smart glasses and an interactive screen.','视觉体验区展示隐形眼镜分层装置、透明智能眼镜和功能互动屏。','L’espace vision présente une lentille en couches, des lunettes intelligentes transparentes et un écran interactif.','視覚体験エリアにはコンタクトレンズの層構造、透明なスマートグラス、体験用スクリーンがあります。'),
        {heading:'ENAM / SONA'},{photo:'patches'},copy('The product wall brings together the tooth patch and flexible neck patch, gold and warm coral lighting, and a sound-wave installation.','产品墙展示牙贴与柔性颈贴，配以釉光金和暖珊瑚灯带及声音波形装置。','Le mur présente le patch dentaire et le patch cervical souple, des lumières or et corail et une installation d’ondes sonores.','製品壁には歯のパッチと柔軟な首のパッチを展示し、金色とコーラルの照明、音声波形の装置を組み合わせます。'),
        {photo:'open-table'},copy('A double-S sculpture, a circular trial table and material samples occupy the central open lab.','中央开放实验室设有双 S 品牌雕塑、圆形体验台、感知波纹背景与材料样本。','Une sculpture à double S, une table d’essai ronde et des échantillons de matériaux occupent le laboratoire central.','中央にはダブルSの彫刻、円形の体験テーブル、素材サンプルを配置します。'),
        {photo:'materials'},copy('At the privacy and materials wall, visitors can explore permissions, transparent materials and flexible circuits. They can revoke permission and erase their trial data at any time.','隐私互动与材料展墙展示授权与数据互动、透明材料和柔性线路样本。访客可随时撤回授权并删除体验数据。','Le mur des matériaux et de la confidentialité présente les autorisations, les matériaux transparents et les circuits souples. Chacun peut retirer son autorisation et effacer ses données d’essai à tout moment.','プライバシーと素材の展示では、データ利用の許可、透明素材、柔軟な回路を紹介します。体験者はいつでも許可を取り消し、体験データを消去できます。')]}
  ];
  const labels = {
    left:copy('Promotion','推广','Actions','プロモーション'),
    right:copy('Activities','活动','de promotion','活動'),
    back:copy('Back to Promotion','返回推广页面','Retour aux actions','プロモーションに戻る'),
    close:copy('Close','关闭','Fermer','閉じる'),
    language:copy('Language','语言','Langue','言語')
  };
  const scene = document.querySelector('#promotion');
  const feed = scene.querySelector('.promo-feed');
  const dialog = document.querySelector('#promotion-reader');
  const article = dialog.querySelector('article');
  const select = dialog.querySelector('select');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const messageInterval = 260;
  let lang = 'en', reading = null, sceneActive = false, messageTimer;
  function node(tag, text, style) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (style) el.className = style;
    return el;
  }
  function photo(name, alt = '', extension = 'jpg') {
    const img = node('img');
    img.src = 'imagines/promotion-' + name + '.' + extension;
    img.alt = alt;
    return img;
  }
  function addMessage(index, animate) {
    const post = posts[index], message = node('div', '', 'promo-message' + (animate ? ' arrive' : ''));
    const avatar = node('img', '', 'promo-avatar');
    avatar.src = document.querySelector('#intro-logo').src || 'imagines/品牌logo黑.jpg';
    avatar.alt = '';
    const bubble = node('button', '', 'promo-bubble');
    bubble.type = 'button';
    bubble.setAttribute('aria-haspopup','dialog');
    bubble.append(node('strong',headlines[index][lang]),node('small',post.summary[lang]),photo(post.cover),node('footer','SENSUS'));
    bubble.addEventListener('click', () => openPost(index,bubble));
    message.append(avatar,bubble);
    feed.append(message);
    if (animate && !dialog.open) feed.scrollTo({top:feed.scrollHeight,behavior:'smooth'});
  }
  function revealMessages() {
    if (reduced.matches) {
      for (let index = feed.childElementCount; index < posts.length; index++) {
        addMessage(index, false);
      }
      return;
    }
    addMessage(feed.childElementCount, true);
    if (feed.childElementCount < posts.length) {
      messageTimer = setTimeout(revealMessages, messageInterval);
    }
  }
  function renderPost() {
    const post = posts[reading], title = node('h2',headlines[reading][lang]);
    title.id = 'post-title';
    article.replaceChildren(title,node('span','SENSUS','promo-byline'));
    if (post.articleCover !== false) article.append(photo(post.cover));
    article.append(node('p',post.summary[lang]));
    for (const block of post.blocks) {
      if (block.photo) {
        const img = photo(block.photo);
        if (block.layout) img.classList.add(block.layout);
        article.append(img);
      } else if (block.gallery) {
        const gallery = node('div', '', 'promo-gallery' + (block.layout ? ' ' + block.layout : ''));
        gallery.append(...block.gallery.map(name => photo(name)));
        article.append(gallery);
      } else if (block.platforms) {
        const platforms = node('ul', '', 'promo-platforms');
        for (const [name, label] of block.platforms) {
          const item = node('li');
          item.append(photo(name, label, 'png'));
          platforms.append(item);
        }
        article.append(platforms);
      } else if (block.heading) article.append(node('h3',block.heading[lang] || block.heading));
      else article.append(node('p',block[lang]));
    }
    const back = node('button','←  ' + labels.back[lang],'article-return');
    back.type = 'button';
    back.addEventListener('click', () => dialog.close());
    article.append(back);
  }
  function openPost(index, bubble) {
    reading = index;
    renderPost();
    const rect = bubble.getBoundingClientRect();
    dialog.showModal();
    dialog.scrollTop = 0;
    if (!reduced.matches) dialog.animate([{transform:'scale(.16)',opacity:.2},{transform:'scale(1)',opacity:1}],{
      duration:440,easing:'cubic-bezier(.2,.8,.25,1)'
    });
    dialog.style.transformOrigin = (rect.left+rect.width/2)+'px '+(rect.top+rect.height/2)+'px';
  }
  dialog.querySelector('.reader-close').addEventListener('click', () => dialog.close());
  select.addEventListener('change', () => document.querySelector('#languages [data-lang="'+select.value+'"]').click());
  new IntersectionObserver(entries => {
    const ratio = entries.at(-1).intersectionRatio;
    if (!sceneActive && ratio >= .6) {
      sceneActive = true;
      revealMessages();
    } else if (sceneActive && ratio < .05) {
      sceneActive = false;
      clearTimeout(messageTimer);
      feed.replaceChildren();
      feed.scrollTo({top:0,behavior:'instant'});
    }
  },{threshold:[.05,.6]}).observe(scene);
  window.SensusPromotion = {setLanguage(language) {
    lang = language;
    const [left,right] = scene.querySelectorAll('h2 span');
    left.textContent=labels.left[lang]; right.textContent=labels.right[lang];
    dialog.querySelector('.reader-close').textContent='‹  '+labels.close[lang];
    select.setAttribute('aria-label',labels.language[lang]); select.value=lang;
    feed.querySelectorAll('.promo-bubble').forEach((bubble, index) => {
      bubble.querySelector('strong').textContent = headlines[index][lang];
      bubble.querySelector('small').textContent = posts[index].summary[lang];
    });
    if (dialog.open) renderPost();
  }};
})();
