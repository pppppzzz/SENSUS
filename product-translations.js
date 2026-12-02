// Source English remains the canonical copy. Each row is English | Chinese | French | Japanese.
(() => {
  const rows = `
Meal tracking & oral health|饮食记录与口腔健康|Suivi des repas et santé buccale|食事記録と口腔の健康
Product Overview|产品概览|Présentation du produit|製品概要
A transparent, ultra-thin tooth patch that seamlessly fits on the tooth side surface.|透明、超薄的牙齿贴片，无缝贴合牙齿侧面。|Un patch dentaire transparent et ultrafin qui épouse parfaitement la surface latérale de la dent.|歯の側面に自然にフィットする、透明で極薄の歯用パッチ。
Width|宽度|Largeur|幅
Height|高度|Hauteur|高さ
Thickness|厚度|Épaisseur|厚さ
Structure & Materials|结构与材料|Structure et matériaux|構造と素材
Multi-layer design for comfortable wear.|多层设计，舒适佩戴。|Une conception multicouche pour un port confortable.|快適な装着のための多層設計。
Biomimetic Enamel Layer|仿生牙釉质层|Couche d’émail biomimétique|生体模倣エナメル層
Wear-resistant, smooth and stain-resistant|耐磨、光滑、抗污|Résistante à l’usure, lisse et antitache|耐摩耗性があり、滑らかで汚れにくい
Sensing Layer|传感层|Couche de détection|センシング層
Chemical signals (e.g., glucose, salt, pH)|化学信号（如葡萄糖、盐、pH）|Signaux chimiques (glucose, sel, pH, par exemple)|化学信号（グルコース、塩分、pHなど）
Microchip & Wireless Module|微芯片与无线模块|Micropuce et module sans fil|マイクロチップと無線モジュール
Data processing and low-power transmission|数据处理与低功耗传输|Traitement des données et transmission à faible consommation|データ処理と低消費電力通信
Flexible Substrate|柔性基底|Substrat souple|柔軟な基材
Ultra-thin, flexible material|超薄柔性材料|Matériau souple et ultrafin|極薄で柔軟な素材
Dental Adhesive Layer|牙科粘接层|Couche d’adhésif dentaire|歯科用接着層
Removable attachment concept|可移除的贴附概念|Concept de fixation amovible|取り外し可能な接着の構想
Form Options|形态选项|Options de forme|形状の選択肢
Minimal forms for different needs and preferences.|简约形态，适应不同需求与偏好。|Des formes épurées pour différents besoins et préférences.|さまざまなニーズや好みに応えるミニマルな形状。
Standard Patch|标准贴片|Patch standard|標準パッチ
Low profile & invisible|低轮廓、隐形|Discret et invisible|目立たず見えにくい形状
Contour Patch|轮廓贴片|Patch profilé|輪郭パッチ
Natural tooth fit|自然贴合牙齿|Épouse naturellement la dent|歯に自然にフィット
Indicator Patch|指示贴片|Patch indicateur|インジケーターパッチ
Status indication concept|状态指示概念|Concept d’indication d’état|状態表示の構想
Size & Placement|尺寸与佩戴位置|Dimensions et positionnement|サイズと装着位置
Outer surface of a single molar or premolar — away from the biting area.|单颗磨牙或前磨牙的外侧表面，避开咬合区域。|Surface externe d’une molaire ou prémolaire, à l’écart de la zone de mastication.|奥歯または小臼歯1本の外側表面に、噛み合わせの部分を避けて装着。
Typical size|典型尺寸|Dimensions typiques|標準サイズ
Placement|佩戴位置|Positionnement|装着位置
non-biting area|非咬合区域|zone hors mastication|噛み合わせ以外の部分
Upper dental arch|上牙弓|Arcade dentaire supérieure|上顎歯列弓
Cheek-facing tooth surface|朝向脸颊的牙面|Surface de la dent côté joue|頬側の歯の表面
Personalized Use Cases|个性化使用场景|Usages personnalisés|利用者に応じた使用例
Adapts to different life stages and daily needs.|适应不同人生阶段与日常需求。|S’adapte aux différentes étapes de la vie et aux besoins quotidiens.|ライフステージや日々のニーズに対応。
Students & Young Adults|学生与年轻人|Étudiants et jeunes adultes|学生と若年成人
Explore new foods|探索新食物|Découvrir de nouveaux aliments|新しい食べ物を探索
Learn nutrition knowledge|学习营养知识|Acquérir des connaissances en nutrition|栄養の知識を学ぶ
Build personal flavor profile|建立个人口味档案|Créer un profil gustatif personnel|自分の味覚プロフィールを作る
Adults|成年人|Adultes|成人
Manage daily diet|管理日常饮食|Gérer l’alimentation quotidienne|日々の食生活を管理
Get food safety alerts|接收食品安全提醒|Recevoir des alertes de sécurité alimentaire|食品安全の通知を受け取る
Maintain oral health|维护口腔健康|Préserver la santé buccale|口腔の健康を維持
Seniors|老年人|Seniors|高齢者
Review diet and medication interactions|查看饮食与药物的相互作用|Examiner les interactions entre alimentation et médicaments|食事と薬の相互作用を確認
Receive easy-to-read guidance|接收易读的指引|Recevoir des conseils faciles à lire|読みやすい案内を受け取る
Support long-term oral care|支持长期口腔护理|Soutenir les soins buccaux à long terme|長期的な口腔ケアを支える
Companion App|配套应用|Application compagnon|連携アプリ
App concept · Sample data|应用概念 · 示例数据|Concept d’application · Données d’exemple|アプリの構想 · サンプルデータ
Today|今日|Aujourd’hui|今日
Review new meals at a glance|一目了然地查看新餐食|Consulter les nouveaux repas en un coup d’œil|新しい食事をひと目で確認
Meal details|餐食详情|Détails du repas|食事の詳細
Review the signal and confirm what you ate|查看信号并确认吃下的食物|Examiner le signal et confirmer les aliments consommés|信号を確認し、食べたものを確定
Reminders|提醒|Rappels|リマインダー
Set a schedule for meals and oral care|设置餐食与口腔护理的时间安排|Programmer les repas et les soins buccaux|食事と口腔ケアの予定を設定
Food preferences|食物偏好|Préférences alimentaires|食の好み
Set weekly goals and track your progress|设置每周目标并追踪进度|Fixer des objectifs hebdomadaires et suivre les progrès|週ごとの目標を設定し、進捗を確認
Oral health|口腔健康|Santé buccale|口腔の健康
Follow pH trends and save dental checkup results|查看 pH 趋势并保存牙科检查结果|Suivre les tendances du pH et enregistrer les bilans dentaires|pHの傾向を確認し、歯科検診の結果を保存
Key Benefits|核心优势|Principaux avantages|主な利点
Beyond Every Bite.|不止于每一口。|Au-delà de chaque bouchée.|一口の、その先へ。
Effortless diet management|轻松管理饮食|Gestion simple de l’alimentation|手軽な食生活の管理
Personalized and science-based insights|个性化且基于科学的洞察|Analyses personnalisées fondées sur la science|科学に基づく個別の知見
Discover and learn about food|发现并了解食物|Découvrir et mieux connaître les aliments|食べ物を発見し、学ぶ
Proactive oral health management|主动管理口腔健康|Gestion proactive de la santé buccale|口腔の健康を主体的に管理
Discreet, comfortable for a wide age range|隐蔽、舒适，适合广泛年龄人群|Discret et confortable pour une large tranche d’âge|幅広い年齢層に適した、目立たず快適な設計
Safety Monitoring Lens|安全监测镜片|Verres de surveillance de sécurité|安全モニタリングレンズ
AXIS is a smart wearable system designed specifically for examination environments (available in smart glasses and detachable clip-on forms, with future exploration into soft contact lenses).|AXIS 是一款专为考试场景设计的智能穿戴系统（形态包括智能眼镜与可拆卸夹片，未来可探索软式隐形眼镜形态）。|AXIS est un système intelligent portable conçu spécifiquement pour les examens (lunettes intelligentes et clips amovibles, avec une exploration future des lentilles de contact souples).|AXISは試験環境のために設計されたスマートウェアラブルシステムです（スマートグラスと着脱式クリップオンに対応し、将来的にはソフトコンタクトレンズの形態も探索します）。
Glasses/Clip-ons|眼镜／夹片|Lunettes/clips|眼鏡／クリップオン
current viable solution|当前可落地方案|solution actuellement réalisable|現在実現可能な方式
contact lenses|隐形眼镜|lentilles de contact|コンタクトレンズ
long-term conceptual form|长期概念形态|forme conceptuelle à long terme|長期的な構想段階の形態
Overview|概览|Présentation|概要
Unlike traditional anti-cheating devices that emphasize "surveillance and prevention," AXIS's product philosophy starts from "fairness"—true exam fairness means not only reducing violations but also ensuring that every student taking the exam seriously is not hastily suspected due to nervousness, physical characteristics, accessibility needs, or device errors.|不同于传统防作弊设备强调“监控与防范”，AXIS 的产品逻辑从“公平”出发：真正的考试公平，不仅意味着减少违规，也意味着每一位认真应考的学生，不会因为紧张、生理特征、无障碍需求或设备误差而被草率怀疑。|Contrairement aux dispositifs anti-triche traditionnels axés sur la « surveillance et la prévention », AXIS part de l’« équité » : l’équité des examens consiste à réduire les infractions, mais aussi à éviter de soupçonner hâtivement un étudiant sérieux en raison du stress, de caractéristiques physiques, de besoins d’accessibilité ou d’erreurs de l’appareil.|従来の不正防止機器が「監視と予防」を重視するのに対し、AXISの製品理念は「公平性」から始まります。真の試験の公平性とは、違反を減らすだけでなく、真剣に受験する学生が緊張、身体的特徴、アクセシビリティのニーズ、機器の誤差を理由に性急に疑われないことも意味します。
Technology only provides clues; conclusions are made by humans.|技术只提供线索，结论交由人判断。|La technologie ne fournit que des indices ; les conclusions sont prises par des humains.|技術は手がかりのみを提供し、結論は人が判断します。
Health information is used solely for care and never enters grading.|健康信息只用于关怀，绝不进入考试评分。|Les informations de santé servent uniquement à prendre soin des personnes et n’interviennent jamais dans la notation.|健康情報はケアのみに使用され、採点には一切関与しません。
Two Data Streams|两条数据流|Deux flux de données|2つのデータ系統
Exam management data and personal health data.|考试管理数据与个人健康数据。|Données de gestion des examens et données de santé personnelles.|試験管理データと個人の健康データ。
Three Lines of Defense|三道防线|Trois lignes de défense|3段階の防御策
Device self-check, manual review, and appeal mechanism, jointly preventing algorithmic prompts from directly becoming penalties.|设备自检、人工复核与申诉机制，共同防止算法提示直接变成处罚。|L’autocontrôle de l’appareil, l’examen humain et le mécanisme de recours empêchent ensemble que les alertes algorithmiques deviennent directement des sanctions.|機器の自己点検、人による確認、異議申立ての仕組みにより、アルゴリズムの通知がそのまま処罰になることを防ぎます。
Lightweight Transparent Frame|轻量透明镜架|Monture transparente et légère|軽量で透明なフレーム
Highly integrated transparent materials minimize visual pressure and foreign body sensation for examinees.|高度集成的透明材质，最大限度降低考生的视觉压迫感与异物感。|Des matériaux transparents hautement intégrés réduisent au minimum la pression visuelle et la sensation de corps étranger pour les candidats.|高度に統合された透明素材により、受験者の視覚的圧迫感と異物感を最小限に抑えます。
Precise Modular Structure|精密模块化结构|Structure modulaire de précision|精密なモジュール構造
The temples integrate sophisticated micro motherboards (PCB), batteries, sensors, and micro camera modules.|镜腿内集成精密微型主板（PCB）、电池、传感器与微型相机模块。|Les branches intègrent des microcartes électroniques (PCB), des batteries, des capteurs et des modules de microcaméra sophistiqués.|テンプルに精密な小型基板（PCB）、バッテリー、センサー、小型カメラモジュールを統合しています。
Dual-Form Adaptability|双形态适配|Adaptabilité à deux formes|2形態への対応
In addition to all-in-one glasses, a "clip-on" form is provided for examinees to use with their own prescription glasses, reflecting personalized care.|除一体式眼镜外，还提供“夹片”形态，方便考生搭配自备处方眼镜使用，体现个性化关怀。|Outre les lunettes tout-en-un, une forme « clip » permet aux candidats d’utiliser leurs propres lunettes correctrices, dans une démarche de soin personnalisé.|一体型眼鏡に加え、受験者自身の度付き眼鏡に装着できる「クリップオン」形態を用意し、個々に配慮しています。
Three Forms|三种形态|Trois formes|3つの形態
Glasses/Clip-ons (current viable solution) and contact lenses (long-term conceptual form).|眼镜／夹片（当前可落地方案）与隐形眼镜（长期概念形态）。|Lunettes/clips (solution actuellement réalisable) et lentilles de contact (forme conceptuelle à long terme).|眼鏡／クリップオン（現在実現可能な方式）とコンタクトレンズ（長期的な構想段階の形態）。
Glasses|眼镜|Lunettes|眼鏡
Clip-ons|夹片|Clips|クリップオン
Health Care & Visual Assistance (Valuable to Examinees)|健康关怀与视觉辅助（对考生有价值）|Santé et assistance visuelle (utiles aux candidats)|健康ケアと視覚支援（受験者にとっての価値）
Proactive Health Assistance|主动健康求助|Demande proactive d’assistance santé|自発的な健康支援の要請
Long-press the temple to trigger a silent assistance request, selecting states such as dizziness, anxiety, or eye discomfort. Value: Helps examinees who find it inconvenient to raise their hands or need timely assistance. Boundary: Responded to only by exam staff; health content absolutely does not enter exam evaluations.|长按镜腿触发静默求助，选择头晕、焦虑、眼部不适等状态。价值：帮助不便举手或需要及时协助的考生。边界：仅由考务人员响应；健康内容绝不进入考试评价。|Un appui long sur la branche déclenche une demande silencieuse, en précisant vertiges, anxiété ou gêne oculaire. Intérêt : aider les candidats qui ne peuvent pas facilement lever la main ou ont besoin d’une aide rapide. Limite : seul le personnel d’examen répond ; le contenu de santé n’entre jamais dans l’évaluation.|テンプルを長押しして、めまい、不安、目の不快感などを選び、無音で支援を要請します。価値：挙手が難しい、または迅速な支援を必要とする受験者を助けます。境界：試験担当者のみが対応し、健康情報は試験評価に一切使用されません。
Visual Fatigue & Eye Comfort|视疲劳与眼部舒适|Fatigue visuelle et confort oculaire|視覚疲労と目の快適さ
Monitors blinking and wearing trends, self-assessments of dryness, and lens wearing duration reminders. Value: Visual comfort management during long exams and screen-based exams. Boundary: Only provides trends and rest suggestions; does not make ophthalmic diagnoses.|监测眨眼与佩戴趋势，提供干涩自评和镜片佩戴时长提醒。价值：管理长时间考试及屏幕考试中的视觉舒适度。边界：只提供趋势与休息建议，不作眼科诊断。|Suit les tendances de clignement et de port, les autoévaluations de sécheresse et les rappels de durée de port. Intérêt : gérer le confort visuel lors d’examens longs ou sur écran. Limite : fournit seulement des tendances et des conseils de repos, sans diagnostic ophtalmologique.|まばたきや装着の傾向、乾燥の自己評価、レンズ装着時間の通知を扱います。価値：長時間の試験や画面を使う試験中の視覚的快適さを管理します。境界：傾向と休憩の提案のみを提供し、眼科診断は行いません。
Emergency Assistance|突发状况辅助|Assistance d’urgence|緊急時の補助
Inertial sensors in the frame detect significant drops or abnormal stillness. Value: A secondary alert during sudden physical discomfort. Boundary: Only a risk warning; cannot replace medical judgment.|镜架内惯性传感器识别明显跌落或异常静止。价值：突发身体不适时的第二道提醒。边界：仅作风险提示，不能替代医疗判断。|Les capteurs inertiels de la monture détectent les chutes importantes ou une immobilité anormale. Intérêt : une alerte secondaire en cas de malaise soudain. Limite : simple avertissement de risque, sans remplacer le jugement médical.|フレーム内の慣性センサーが大きな落下や異常な静止を検出します。価値：突然の体調不良時の補助的な通知。境界：危険の通知に限られ、医療的判断の代わりにはなりません。
Personalization & Accessibility|个性化与无障碍|Personnalisation et accessibilité|個別対応とアクセシビリティ
Adaptation of fonts/reminder methods, accessibility modes, and equivalent manual procedures. Value: Accommodates examinees with different physical conditions and wearing habits. Boundary: Reasonable accommodation arrangements are not flagged as anomalies.|适配字体与提醒方式，提供无障碍模式和等效人工流程。价值：照顾不同身体条件和佩戴习惯的考生。边界：合理便利安排不会被标为异常。|Adaptation des polices et des rappels, modes d’accessibilité et procédures manuelles équivalentes. Intérêt : répondre aux différentes conditions physiques et habitudes de port. Limite : les aménagements raisonnables ne sont pas signalés comme anomalies.|フォントや通知方法の調整、アクセシビリティモード、同等の手動手順を用意します。価値：身体条件や装着習慣の異なる受験者に対応します。境界：合理的配慮を異常として扱いません。
Future Scenario Expansion|未来场景拓展|Extension à de futurs contextes|将来の利用場面の拡張
Beyond exams, AXIS will expand along four paths:|除考试外，AXIS 将沿四条路径拓展：|Au-delà des examens, AXIS se développera selon quatre axes :|試験以外にも、AXISは4つの方向へ拡張します：
Professional qualification exams and remote authentication|职业资格考试与远程认证|Examens de qualification professionnelle et authentification à distance|職業資格試験と遠隔認証
Continuing to use device integrity, event logging, and manual review.|继续使用设备完整性、事件留痕与人工复核。|Poursuivre l’usage de l’intégrité de l’appareil, de la journalisation des événements et de l’examen humain.|機器の完全性、イベント記録、人による確認を引き続き利用します。
Laboratories, practical training, and industrial training|实验室、实训与工业培训|Laboratoires, formation pratique et formation industrielle|実験室、実習、産業研修
Converting the frame into safety goggles for wearing compliance and proactive assistance.|将镜架转化为安全护目镜，用于佩戴合规与主动求助。|Transformer la monture en lunettes de protection pour la conformité du port et l’assistance proactive.|フレームを保護眼鏡へ展開し、適切な装着と自発的な支援要請に対応します。
Long-duration screen learning and digital health|长时屏幕学习与数字健康|Apprentissage prolongé sur écran et santé numérique|長時間の画面学習とデジタルヘルス
User self-use mode providing eye rhythm trends, disconnected from any exam system.|用户自用模式，提供用眼节律趋势，不连接任何考试系统。|Mode personnel fournissant des tendances du rythme oculaire, déconnecté de tout système d’examen.|試験システムとは接続せず、目の使用リズムの傾向を示す個人利用モード。
Driving fatigue and visual safety in special positions|驾驶疲劳与特殊岗位视觉安全|Fatigue au volant et sécurité visuelle dans les postes particuliers|運転疲労と特殊な職務での視覚安全
Continuously explored as independently verified new scenarios.|作为独立验证的新场景持续探索。|Exploration continue de nouveaux contextes validés indépendamment.|独立した検証を行う新しい場面として、継続的に探索します。
Voice-care patch|嗓音护理贴片|Patch de soin vocal|音声ケアパッチ
SONA patch|SONA 贴片|Patch SONA|SONAパッチ
The design follows the curve at the front of the neck, slightly to one side.|设计沿颈部前方的曲线贴合，位置略偏一侧。|La conception suit la courbe de l’avant du cou, légèrement sur le côté.|首の前面のカーブに沿い、少し片側に寄せた設計です。
Proposed dimensions|设计方案尺寸|Dimensions proposées|提案寸法
Adhesive bandage|创可贴|Pansement adhésif|絆創膏
Inside the voice-care patch|嗓音护理贴片内部|À l’intérieur du patch de soin vocal|音声ケアパッチの内部
Clear silicone cover|透明硅胶外壳|Coque en silicone transparent|透明シリコーンカバー
Twin vibration modules|双振动模块|Deux modules vibrants|2つの振動モジュール
Flexible control circuit|柔性控制电路|Circuit de commande souple|柔軟な制御回路
Adhesive contact wings|粘接接触翼|Ailettes de contact adhésives|接着用接触ウイング
Microphone|麦克风|Microphone|マイク
Speaker|扬声器|Haut-parleur|スピーカー
Temperature-control layer|温控层|Couche de régulation thermique|温度制御層
Massage contact pads|按摩接触垫|Coussinets de contact pour massage|マッサージ用接触パッド
Concept layout. Internal parts are shown for illustration.|概念布局，内部部件仅作示意。|Disposition conceptuelle. Les éléments internes sont présentés à titre d’illustration.|構想上の配置です。内部部品は説明用の図示です。
How the patch works|贴片如何工作|Fonctionnement du patch|パッチの仕組み
Soft silicone wings|柔软的硅胶翼|Ailettes souples en silicone|柔らかなシリコーンウイング
The thin, clear wings flex with the neck. A breathable adhesive area is the design goal, and a small tab makes the patch easy to peel off.|轻薄透明的翼片随颈部弯曲。透气的粘接区域是设计目标，小拉片便于揭下贴片。|Les ailettes fines et transparentes suivent les mouvements du cou. La conception vise une zone adhésive respirante ; une petite languette facilite le retrait.|薄く透明なウイングが首に合わせて曲がります。通気性のある接着部分を目指し、小さなタブで剥がしやすくしています。
Temperature and massage|温度与按摩|Température et massage|温度とマッサージ
The design pairs adjustable temperature with microcurrent massage. Flexible traces link the contact area to the control circuit.|设计结合可调温度与微电流按摩，柔性线路将接触区域连接至控制电路。|La conception associe une température réglable à un massage par microcourant. Des pistes souples relient la zone de contact au circuit de commande.|温度調節とマイクロカレントマッサージを組み合わせます。柔軟な配線が接触部分と制御回路をつなぎます。
Quiet reminders|轻柔提醒|Rappels discrets|静かなリマインダー
The two gold modules give a gentle buzz when it is time to drink water or when the wearer has been speaking for too long.|到饮水时间或佩戴者说话过久时，两个金色模块发出轻柔振动。|Les deux modules dorés émettent une légère vibration lorsqu’il est temps de boire ou lorsque la personne parle depuis trop longtemps.|水を飲む時間や長く話し続けたときに、2つの金色モジュールが穏やかに振動します。
Who uses SONA?|谁使用 SONA？|Qui utilise SONA ?|SONAを使う人
Teachers in class|课堂上的教师|Enseignants en classe|授業中の教師
During back-to-back lessons, a gentle buzz can remind a teacher to pause for water.|连续授课时，轻柔振动可提醒教师暂停并喝水。|Pendant des cours consécutifs, une légère vibration peut rappeler à l’enseignant de faire une pause pour boire.|授業が続くとき、穏やかな振動で教師に水分補給の休憩を促します。
Singers in rehearsal|排练中的歌手|Chanteurs en répétition|リハーサル中の歌手
Between songs, a gentle buzz reminds the singer to take a water break.|歌曲间隙，轻柔振动提醒歌手休息并喝水。|Entre les chansons, une légère vibration rappelle au chanteur de faire une pause pour boire.|曲と曲の間に、穏やかな振動で歌手に水分補給の休憩を促します。
Tour guides at work|工作中的导游|Guides au travail|仕事中の観光ガイド
After a long stretch of talking, the guide feels a reminder to rest their voice while the group explores.|长时间讲解后，导游收到提醒，可在游客探索时让嗓音休息。|Après une longue période de parole, le guide reçoit un rappel pour reposer sa voix pendant que le groupe explore.|長時間話した後、観光客が見学している間に声を休めるようガイドに通知します。
Where the patch sits|贴片佩戴位置|Position du patch|パッチの装着位置
Clear adhesive wings|透明粘接翼|Ailettes adhésives transparentes|透明な接着ウイング
The soft ends hold the patch close to the skin.|柔软的两端让贴片紧贴皮肤。|Les extrémités souples maintiennent le patch près de la peau.|柔らかな両端がパッチを肌に密着させます。
Low-profile modules|低轮廓模块|Modules discrets|薄型モジュール
The microphone and speaker face outward. A slim vibration module sits on either side.|麦克风与扬声器朝外，两侧各设一个纤薄振动模块。|Le microphone et le haut-parleur sont orientés vers l’extérieur. Un module vibrant fin se trouve de chaque côté.|マイクとスピーカーは外側を向き、両側に薄い振動モジュールを配置しています。
Peel tab|揭除拉片|Languette de retrait|取り外し用タブ
A small clear tab at the edge helps lift the patch away.|边缘的小型透明拉片便于揭下贴片。|Une petite languette transparente au bord facilite le retrait du patch.|縁の小さな透明タブでパッチを剥がしやすくしています。
Patch size|贴片尺寸|Dimensions du patch|パッチのサイズ
SONA is about 4 mm longer and 8 mm wider than the bandage shown.|SONA 比图示创可贴约长 4 mm、宽 8 mm。|SONA est environ 4 mm plus long et 8 mm plus large que le pansement présenté.|SONAは図の絆創膏より約4 mm長く、8 mm幅広です。
Both shown at the same scale. SONA dimensions are proposed and include the peel tab.|两者按相同比例展示。SONA 尺寸为设计方案尺寸，包含揭除拉片。|Les deux sont présentés à la même échelle. Les dimensions proposées de SONA incluent la languette de retrait.|両方を同じ縮尺で表示しています。SONAの寸法は提案値で、取り外し用タブを含みます。
Product|产品|Produit|製品
Select product|选择产品|Choisir un produit|製品を選ぶ
Sensus products|Sensus 产品|Produits Sensus|Sensusの製品
Placement close-up|佩戴位置特写|Gros plan du positionnement|装着位置の詳細
Change language|切换语言|Changer de langue|言語を変更
Choose language|选择语言|Choisir la langue|言語を選ぶ
Languages|语言|Langues|言語
Main navigation|主导航|Navigation principale|メインナビゲーション
Skip to content|跳至正文|Aller au contenu|本文へ移動
Replay opening animation|重播开场动画|Revoir l’animation d’ouverture|オープニングを再生
Close page|关闭页面|Fermer la page|ページを閉じる
Sensus home|Sensus 首页|Accueil Sensus|Sensusホーム
Page navigation|页面导航|Navigation des pages|ページナビゲーション
Brand philosophy|品牌理念|Philosophie de marque|ブランド理念
Brand images|品牌图片|Images de marque|ブランド画像
Click for the next brand principle.|点击查看下一个品牌理念。|Cliquez pour le principe suivant.|クリックして次のブランド理念へ。
An open book with Sensus particle details|带有 Sensus 粒子细节的书|Livre ouvert aux détails de particules Sensus|Sensusの粒子模様がある開いた本
The Sensus team working together, 2026|2026 年的 Sensus 团队|L’équipe Sensus au travail, 2026|共同作業するSensusチーム、2026年
Wearable eyewear design references|可穿戴眼镜设计参考|Références de lunettes portables|ウェアラブル眼鏡のデザイン参考
Oral health wearable design references|口腔健康可穿戴设计参考|Références de dispositifs de santé buccale|口腔ケアウェアラブルのデザイン参考
Vocal health wearable design references|嗓音健康可穿戴设计参考|Références de dispositifs de santé vocale|音声ケアウェアラブルのデザイン参考
`;
  const dictionary = Object.fromEntries(rows.trim().split('\n').map(row => {const [en,zh,fr,ja]=row.split('|'); return [en,{zh,fr,ja}];}));
  const translate = (text,lang='en') => !text ? '' : lang==='en' ? text : text.split('\n').map(line=>dictionary[line]?.[lang]||line).join('\n');
  window.SensusProductI18n={translate,dictionary};
})();
