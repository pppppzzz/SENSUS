// Localized, code-rendered equivalents of the five supplied ENAM app images.
// English always displays the original high-resolution files; sample values are unchanged.
(() => {
  const rows=`
Patch synced|贴片已同步|Patch synchronisé|パッチ同期済み
3:12 PM|下午 3:12|15:12|午後3:12
Mon, Nov 30|11月30日，周一|Lun. 30 nov.|11月30日（月）
Pending review|待确认|À vérifier|確認待ち
1 new meal to review|1 份新餐食待确认|1 nouveau repas à vérifier|新しい食事1件を確認
Afternoon snack|下午加餐|Collation de l’après-midi|午後の間食
Review meal|确认餐食|Vérifier le repas|食事を確認
Meal timeline|餐食时间线|Historique des repas|食事の履歴
All entries|全部记录|Toutes les entrées|すべての記録
To review|待确认|À vérifier|確認待ち
Lunch|午餐|Déjeuner|昼食
Breakfast|早餐|Petit-déjeuner|朝食
Confirmed|已确认|Confirmé|確認済み
Oral care|口腔护理|Soins buccaux|口腔ケア
Tonight at 21:30|今晚 21:30|Ce soir à 21:30|今夜21:30
Log|记录|Journal|記録
Profile|个人资料|Profil|プロフィール
Meal photo added by you|你添加的餐食照片|Photo du repas ajoutée par vous|自分で追加した食事写真
Food name|食物名称|Nom de l’aliment|食品名
Edit|编辑|Modifier|編集
Plain yogurt, blueberries|原味酸奶、蓝莓|Yaourt nature, myrtilles|プレーンヨーグルト、ブルーベリー
Tooth patch data|牙齿贴片数据|Données du patch dentaire|歯用パッチのデータ
Eating event|进食事件|Prise alimentaire|食事イベント
Sugar-related signal|糖相关信号|Signal lié au sucre|糖に関連する信号
Needs review|需要确认|À vérifier|確認が必要
Learn about these ingredients|了解这些食材|Découvrir ces ingrédients|これらの食材について学ぶ
Confirm and save|确认并保存|Confirmer et enregistrer|確認して保存
Next reminder · Today|下一条提醒 · 今日|Prochain rappel · Aujourd’hui|次のリマインダー · 今日
Manage reminders|管理提醒|Gérer les rappels|リマインダーの管理
Meal review|餐食确认|Vérification des repas|食事の確認
When a new meal is logged|记录新餐食时|Lorsqu’un repas est enregistré|新しい食事を記録したとき
Every day at 21:30|每天 21:30|Chaque jour à 21:30|毎日21:30
Mealtime|用餐时间|Heure du repas|食事の時間
Weekdays at 12:30|工作日 12:30|En semaine à 12:30|平日12:30
Manage food preferences|管理食物偏好|Gérer les préférences alimentaires|食の好みを管理
Choose a food and set a weekly goal|选择一种食物并设置每周目标|Choisir un aliment et fixer un objectif hebdomadaire|食べ物を選び、週ごとの目標を設定
This week’s goal|本周目标|Objectif de la semaine|今週の目標
Apples|苹果|Pommes|りんご
2 of 4 logged|已记录 2 / 4|2 sur 4 enregistrées|4個中2個を記録
Counts apples in confirmed meal entries|统计已确认餐食记录中的苹果|Compte les pommes dans les repas confirmés|確認済みの食事記録にあるりんごを集計
Edit goal|编辑目标|Modifier l’objectif|目標の編集
Goal quantity|目标数量|Quantité cible|目標数
Tracking period|追踪周期|Période de suivi|記録期間
Weekly · Starts Mon|每周 · 周一开始|Hebdomadaire · Dès lundi|週ごと · 月曜開始
Progress reminder|进度提醒|Rappel de progression|進捗のリマインダー
Sun, 18:00|周日 18:00|Dim. 18:00|日曜18:00
Add another food goal|添加其他食物目标|Ajouter un objectif alimentaire|別の食べ物の目標を追加
Save food preferences|保存食物偏好|Enregistrer les préférences|食の好みを保存
Track pH around the tooth patch|追踪牙齿贴片周围的 pH|Suivre le pH autour du patch dentaire|歯用パッチ周辺のpHを記録
Last reading · 16:00|最近读数 · 16:00|Dernière mesure · 16:00|前回の測定 · 16:00
Near the patch site|贴片部位附近|Près du patch|パッチの付近
pH trends|pH 趋势|Tendances du pH|pHの傾向
7 days|7 天|7 jours|7日間
pH shows acidity. A dentist checks for cavities.|pH 反映酸碱度。蛀牙需由牙医检查。|Le pH indique l’acidité. Un dentiste recherche les caries.|pHは酸性度を示します。虫歯は歯科医が確認します。
Dental checkup|牙科检查|Bilan dentaire|歯科検診
No results added|尚未添加结果|Aucun résultat ajouté|結果は未追加
Add|添加|Ajouter|追加
View pH history|查看 pH 历史|Voir l’historique du pH|pHの履歴を見る
`;
  for(const row of rows.trim().split('\n')){const [en,zh,fr,ja]=row.split('|');window.SensusProductI18n.dictionary[en]={zh,fr,ja};}
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.SensusAppScreen=(file,lang)=>{
    const t=s=>escape(window.SensusProductI18n.translate(s,lang));
    const label=s=>`<strong>${t(s)}</strong>`;
    const chip=s=>`<span class="app-chip">${t(s)}</span>`;
    const row=(a,b,cls='')=>`<div class="app-row ${cls}"><span>${t(a)}</span><span>${b}</span></div>`;
    const box=s=>`<div class="app-box">${s}</div>`;
    const pink=s=>`<div class="app-pink">${s}</div>`;
    const button=s=>`<span class="app-action">${t(s)}</span>`;
    const toggle=on=>`<i class="app-toggle ${on?'on':''}" aria-hidden="true"></i>`;
    const bottom=selected=>`<div class="app-bottom">${['Today','Log','Reminders','Profile'].map((s,i)=>`<div class="${selected===i?'selected':''}"><i aria-hidden="true">${['⌂','▤','♧','♙'][i]}</i><span>${t(s)}</span></div>`).join('')}</div>`;
    let title,content,footer;
    if(file==='enam-app-today.png'){
      title='Today';content=`${row('ENAM','<span class="app-synced">'+t('Patch synced')+'</span>','app-brand')}${row('Today',t('Mon, Nov 30'),'app-title')} ${pink(label('Pending review')+'<h4>'+t('1 new meal to review')+'</h4><p>'+t('3:12 PM')+' · '+t('Afternoon snack')+'</p>'+button('Review meal'))}<div class="app-subheading">${row('Meal timeline',t('All entries'))}</div>${box(['Afternoon snack','Lunch','Breakfast'].map((s,i)=>`<div class="app-row app-meal-row"><span>${['15:12','12:24','08:10'][i]}</span>${label(s)}${i?t('Confirmed'):chip('To review')}</div>`).join(''))}<div class="app-oral-reminder">${row('Oral care',t('Oral health'))}<p>${t('Tonight at 21:30')}</p></div>`;footer=bottom(0);
    }else if(file==='enam-app-meal.png'){
      title='Meal details';content=`<div class="app-back">‹ ${t('Today')}</div><h4 class="app-title">${t(title)}</h4>${row('Afternoon snack','<span>'+t('Today')+', 15:12</span>')}<div class="app-photo"></div><p class="app-small">${t('Meal photo added by you')}</p><div class="app-subheading">${row('Food name',t('Edit'))}</div>${box(label('Plain yogurt, blueberries'))}${box('<h5>'+t('Tooth patch data')+'</h5>'+row('Eating event','15:12')+row('Sugar-related signal',label('Needs review')))}<p class="app-textlink">${t('Learn about these ingredients')} ›</p>`;footer=`<div class="app-bottom-action">${button('Confirm and save')}</div>`;
    }else if(file==='enam-app-reminders.png'){
      title='Reminders';content=`<div class="app-brand">ENAM</div><h4 class="app-title">${t(title)}</h4>${pink(label('Next reminder · Today')+'<div class="app-time">21:30</div><h5>'+t('Oral care')+'</h5>')}<h5 class="app-subheading">${t('Manage reminders')}</h5>${box([['Meal review','When a new meal is logged',true],['Oral care','Every day at 21:30',true],['Mealtime','Weekdays at 12:30',false]].map(([a,b,on])=>row(a,toggle(on),'app-setting')+`<p class="app-setting-note">${t(b)}</p>`).join(''))}${box(label('Manage food preferences')+'<span class="app-chevron">›</span>')}`;footer=bottom(2);
    }else if(file==='enam-app-preferences.jpg'){
      title='Food preferences';content=`<div class="app-back">‹ ${t('Reminders')}</div><h4 class="app-title">${t(title)}</h4><p>${t('Choose a food and set a weekly goal')}</p>${pink(label('This week’s goal')+'<div class="app-apple"></div><h4>'+t('Apples')+'</h4>'+label('2 of 4 logged')+'<div class="app-progress"><i></i><i></i><i></i><i></i></div><p class="app-small">'+t('Counts apples in confirmed meal entries')+'</p>')}<h5 class="app-subheading">${t('Edit goal')}</h5>${box(row('Goal quantity','−　4　+','app-setting')+row('Tracking period',t('Weekly · Starts Mon'),'app-setting')+row('Progress reminder',t('Sun, 18:00')+' '+toggle(true),'app-setting'))}${box(label('Add another food goal'))}`;footer=`<div class="app-bottom-action">${button('Save food preferences')}</div>`;
    }else if(file==='enam-app-oral.png'){
      title='Oral health';content=`<div class="app-back">‹ ${t('Today')}</div><h4 class="app-title">${t(title)}</h4><p>${t('Track pH around the tooth patch')}</p>${pink(label('Last reading · 16:00')+'<div class="app-time">6.7 <small>pH</small></div><p>'+t('Near the patch site')+'</p>')}${box(row('pH trends',chip('Today')+'　'+t('7 days'))+`<svg class="app-chart" viewBox="0 0 620 320" aria-hidden="true"><g fill="none" stroke="#ded3d3"><path d="M65 40H600M65 140H600M65 240H600"/></g><path d="M65 80L305 240L355 140L535 190L600 100V280H65Z" fill="#f4e7ec"/><path d="M65 80L305 240L355 140L535 190L600 100" fill="none" stroke="#87566d" stroke-width="5"/><g fill="#fff" stroke="#87566d" stroke-width="3">${[[65,80],[305,240],[355,140],[535,190],[600,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g><g fill="#746b6b" font-size="20"><text x="0" y="45">7.0</text><text x="0" y="145">6.5</text><text x="0" y="245">6.0</text><text x="40" y="315">09:30</text><text x="265" y="315">12:24</text><text x="535" y="315">16:00</text></g></svg>`)}<p class="app-small">${t('pH shows acidity. A dentist checks for cavities.')}</p>${box(row('Dental checkup','+ '+t('Add'))+'<p class="app-small">'+t('No results added')+'</p>')}`;footer=`<div class="app-bottom-action">${button('View pH history')}</div>`;
    }else return '';
    return `<div class="phone-localization" role="group" aria-label="${t(title)}"><div class="phone-surface app-${file.split('-').pop().split('.')[0]}"><div class="app-status"><b>${file.includes('preferences')||file.includes('oral')?'16:10':'9:41'}</b><span aria-hidden="true">▮▮▮ ▰</span></div><div class="app-content">${content}</div>${footer}</div></div>`;
  };
})();
