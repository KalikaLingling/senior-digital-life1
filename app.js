/*
  第一课互动脚本：繁體版
  修改教学内容：编辑下方 CONTENT 内的文字、情境（scenarios）与测验（quiz）。
  修改交互功能：编辑后面的 render...、redraw、事件监听函数。
  本页不请求账户登录，不向服务器上传答案。
*/
(()=>{
'use strict';
const LOCALE="zh-Hant";
const SPEECH_LOCALE="zh-TW";
const CONTENT={
  "brand": "銀髮數位生活學堂",
  "brandSub": "生活情境互動學習 · 第一課",
  "skip": "跳至主要內容",
  "contrast": "高對比",
  "normalContrast": "標準配色",
  "speech": "朗讀本頁",
  "stopSpeech": "停止朗讀",
  "speechUnsupported": "目前瀏覽器不支援語音朗讀。",
  "eyebrow": "第一課 · 認識數位生活與網路安全",
  "title": "跟著林阿姨，安心過好數位生活的一天",
  "subtitle": "從打電話、看訊息開始，陪林阿姨處理醫院掛號、網購包裹、家人借錢和社區活動訊息。跟著故事一步一步練習，學會遇事先查證。",
  "chips": [
    "約45分鐘",
    "5個學習環節",
    "四個日常故事",
    "不必登入"
  ],
  "navTitle": "今天的學習路線",
  "nav": [
    "認識林阿姨的一天",
    "動手認識手機",
    "四個生活情境",
    "安全處理四步驟",
    "生活安全測驗"
  ],
  "navTime": [
    "5分鐘",
    "10分鐘",
    "12分鐘",
    "10分鐘",
    "8分鐘"
  ],
  "teacherTitle": "給帶課老師的小提醒",
  "teacherDesc": "人物和訊息都是教學虛構。建議兩人一組：先讓學員說出自己會怎麼做，再點選選項。無須輸入個人資料。",
  "progress": "課程位置",
  "part": "環節",
  "previous": "上一環節",
  "next": "進入下一環節",
  "finish": "查看學習成果",
  "introTitle": "今天，陪林阿姨過一天",
  "introLead": "林阿姨準備去醫院複診，下午還要留意網購包裹，晚上要和家人聊天、查看社區群組。手機能幫很多忙，也可能出現讓人分不清真假的訊息。",
  "introTiles": [
    [
      "上午 · 去醫院",
      "收到「掛號要重新確認」的簡訊，是真的通知嗎？"
    ],
    [
      "下午 · 收包裹",
      "宅配說要補繳小額費用，能直接點連結嗎？"
    ],
    [
      "傍晚 · 找家人",
      "有人說自己是家人，換了新號碼，還急著借錢。"
    ],
    [
      "晚上 · 看群組",
      "社區群組有人轉傳「免費健康禮包」活動。"
    ]
  ],
  "introTipTitle": "林阿姨記住的安全口訣",
  "introTip": "先停一停 → 自己查證 → 確認後再行動。不著急、不點陌生連結、不透露驗證碼。",
  "introActivity": "課堂聊一聊：你有沒有遇過類似的掛號、包裹或家人訊息？分享經驗時，請不要說出真實號碼、地址或驗證碼。",
  "phoneTitle": "林阿姨打開手機，先來認識四個功能",
  "phoneLead": "下面是一部模擬手機。輕點圖示，看看它在日常生活中能幫林阿姨做什麼。這裡不會真的打電話或傳送訊息。",
  "phoneScreen": "林阿姨的手機",
  "apps": [
    [
      "☎",
      "電話",
      "如果收到「家人換號碼、急著借錢」的訊息，可以用原來儲存的電話號碼打給家人，先問清楚。",
      "小練習：在自己的通訊錄裡找到一位熟悉的聯絡人，不需要撥打電話。"
    ],
    [
      "✉",
      "訊息",
      "醫院、親友或社區群組的通知，都可能出現在簡訊或通訊軟體裡。看到陌生連結先不要點。",
      "小練習：指出手機裡的簡訊或常用通訊軟體圖示，不必開啟私人聊天內容。"
    ],
    [
      "▣",
      "相機",
      "可以拍下活動通知或物品資訊，方便自己日後查看；拍到別人的臉，公開前要先徵詢同意。",
      "小練習：對著桌上的水杯拍一張照片，練習查看照片。"
    ],
    [
      "⚙",
      "設定",
      "字太小、聲音太低，都可以到設定裡調整；不同品牌手機的選單可能不一樣。",
      "小練習：開啟「設定」，找找「顯示」「文字大小」或「輔助使用」。"
    ]
  ],
  "phonePlaceholder": "請輕點左側的一個手機圖示",
  "phonePlaceholderDesc": "這裡會說明它能幫林阿姨完成什麼生活小事，並給你一個安全的小練習。",
  "phoneDone": "你已認識四項手機功能！",
  "phoneCount": "已認識的功能",
  "phoneTip": "實際練習只需要在自己的手機上操作，不要輸入密碼、驗證碼，也不用給老師看私人聊天紀錄。",
  "scamTitle": "四個生活情境，陪林阿姨做決定",
  "scamLead": "請把自己想成林阿姨：看見訊息時先不要急。閱讀「她遇到什麼事」，再選最穩妥的處理方法。所有訊息均為虛構示範。",
  "scenarios": [
    {
      "tag": "上午 · 醫院掛號",
      "title": "複診預約突然要重新確認",
      "context": "林阿姨下週準備去醫院複診。早上，她收到一則自稱「醫院掛號處」傳來的簡訊。",
      "sender": "陌生簡訊 · 自稱醫院掛號處",
      "message": "「您的複診預約即將失效！請在15分鐘內點選訊息裡的連結，填入身分證字號與簡訊驗證碼，才能保留名額。」",
      "question": "林阿姨現在怎麼做比較安全？",
      "choices": [
        "先點開訊息裡的連結，看看寫什麼",
        "自行開啟醫院官方App或撥打醫院官網公布的電話查證",
        "把簡訊驗證碼回覆給對方，免得掛號取消"
      ],
      "correct": 1,
      "good": "答對了！掛號是否有變化，應從醫院自己公布的管道查證；不使用訊息附帶的陌生連結，也不交出驗證碼。",
      "bad": "「15分鐘內處理」和「提供驗證碼」都是警訊。不要透過這則訊息操作，改從醫院官網、官方App或可信電話查證。",
      "takeaway": "生活提醒：醫院預約的具體流程可能不同，收到不明訊息時，先從官方管道確認。"
    },
    {
      "tag": "下午 · 網購包裹",
      "title": "宅配說還差5元才能送到",
      "context": "林阿姨在網路上買了一雙舒服的鞋子，下午收到一則包裹通知。",
      "sender": "陌生簡訊 · 自稱宅配人員",
      "message": "「您的包裹已到站，因地址有誤無法配送。請立即點連結補繳5元配送費，不然包裹會退回。」",
      "question": "怎樣確認包裹是不是真的有問題？",
      "choices": [
        "點選連結繳5元，金額小應該沒關係",
        "在原購物平台查看物流，或用官方管道聯絡宅配公司",
        "把自己的銀行卡資訊傳給簡訊裡的號碼"
      ],
      "correct": 1,
      "good": "答對了！金額小也可能是詐騙開頭。直接開啟原購物平台查看訂單和物流最穩妥。",
      "bad": "不要因為只要5元就降低警覺。可能的風險不只是5元，還可能是金融卡或帳號資料外洩。",
      "takeaway": "生活提醒：查詢訂單，要自己開啟平常使用的購物平台，不從陌生簡訊進入。"
    },
    {
      "tag": "傍晚 · 家人聯絡",
      "title": "「孫子」換了號碼，突然要借錢",
      "context": "傍晚，林阿姨收到陌生通訊帳號傳來的訊息，頭像看起來很像孫子。",
      "sender": "陌生帳號 · 自稱小孫子",
      "message": "「奶奶，我手機掉了，現在用朋友的帳號。臨時要借3000元，先幫我轉帳！別打電話，我正在忙。」",
      "question": "林阿姨最適合先做哪件事？",
      "choices": [
        "用原來儲存的號碼打給孫子或其他家人確認",
        "對方叫奶奶，一定是本人，馬上轉帳",
        "直接傳金融卡資料，問他要怎麼收錢"
      ],
      "correct": 0,
      "good": "答對了！熟悉的稱呼和頭像都可能被模仿。用原本可信的電話聯繫本人或其他家人確認身分。",
      "bad": "這是常見的冒充熟人話術。聽到「別打電話、快轉帳」，更應該暫停並打電話查證。",
      "takeaway": "生活提醒：家人突然要求匯款，先用原有管道找到本人確認。"
    },
    {
      "tag": "晚上 · 社區群組",
      "title": "社區免費健康禮包可以領嗎？",
      "context": "晚餐後，社區LINE群組裡有人轉傳「長者專屬健康禮包」通知。",
      "sender": "群組轉傳 · 活動來源未查證",
      "message": "「社區福利限量領取！今天登記才有名額。請上傳證件照片、金融卡資料及簡訊驗證碼，馬上領取免費禮包！」",
      "question": "看到群組訊息，林阿姨應該怎麼做？",
      "choices": [
        "群裡熟人都在轉傳，跟著填寫",
        "先撥打社區活動中心的公開電話詢問活動是否存在",
        "轉傳給所有鄰居，越多人知道越好"
      ],
      "correct": 1,
      "good": "答對了！群組有人轉傳不代表已經查證。可先聯絡社區活動中心，不提供證件、金融資料及驗證碼。",
      "bad": "免費贈品也可能是假藉口。先查主辦單位是否真的舉辦活動，不要把不明連結轉給他人。",
      "takeaway": "生活提醒：免費、限時、要個人資料的活動，尤其需要先查證。"
    }
  ],
  "scamCount": "已經練習的情境",
  "scamTip": "認清重點：熟悉的頭像、群組朋友轉傳、少量手續費，都不能證明一則訊息是真的。",
  "practiceTitle": "陪林阿姨練一遍：四步安全處理法",
  "practiceLead": "想像手機又響了。請你用自己的話說出下一步，再勾選對應動作。這裡不會聯絡陌生人或開啟可疑網頁。",
  "practices": [
    [
      "先停一停",
      "看到「馬上」「最後機會」「不准打電話」，先放下手機，不要著急回應。"
    ],
    [
      "不點陌生連結",
      "不用訊息裡的網址付錢，也不傳身分證照片、金融資料或驗證碼。"
    ],
    [
      "自己找原來的聯絡方式",
      "例如：從通訊錄打給家人、從原購物App查包裹、從醫院官網找電話。"
    ],
    [
      "問問可信的人",
      "不確定時可以請熟悉的人陪同查證；在臺灣可撥165反詐騙諮詢專線。"
    ]
  ],
  "practiceCount": "已練習",
  "practiceDone": "四步安全處理法已練習完成。",
  "practiceTip": "課堂小練習：請說出自己最容易用到的一個查證管道（如家人原號碼、醫院官方網站或社區中心電話）。不要在網頁上輸入真實資料。",
  "quizTitle": "最後測驗：如果你是林阿姨，會怎麼做？",
  "quizLead": "五道日常情境題，選出最安全的做法。答錯可以再試，沒有時間限制。",
  "quiz": [
    {
      "q": "醫院簡訊說複診要重新登記，還要求驗證碼。應該先做什麼？",
      "opts": [
        "從醫院官網或官方App確認",
        "先把驗證碼交給對方",
        "點選簡訊裡的網址填寫資料"
      ],
      "correct": 0,
      "why": "掛號變動可以從醫院原本公開的管道查證，切勿向不明人士提供驗證碼。"
    },
    {
      "q": "收到「補繳5元運費」的簡訊，怎樣處理？",
      "opts": [
        "金額小，立即付費",
        "開啟原購物平台查看訂單和物流",
        "把金融卡照片傳過去"
      ],
      "correct": 1,
      "why": "小額費用也可能是誘餌，先透過原平台確認。"
    },
    {
      "q": "有人說是孫子，換了新帳號，急需轉帳。先做什麼？",
      "opts": [
        "相信頭像與稱呼",
        "在群組公開自己的金融卡號碼",
        "用原來儲存的號碼聯繫孫子確認"
      ],
      "correct": 2,
      "why": "陌生帳號可能冒充親友，先透過原有聯絡方式查證。"
    },
    {
      "q": "手機字體太小看不清，應該先找哪項功能？",
      "opts": [
        "設定／顯示或輔助使用",
        "相機拍照",
        "瀏覽器刪除所有紀錄"
      ],
      "correct": 0,
      "why": "許多手機可以在「設定」中調整字體大小；不同品牌選單名稱略有不同。"
    },
    {
      "q": "社區群組轉傳「免費禮包」，還要上傳證件和驗證碼。怎麼辦？",
      "opts": [
        "跟著群友一起填寫",
        "先向社區活動中心的公開電話確認",
        "先轉傳給更多人"
      ],
      "correct": 1,
      "why": "群組轉傳不是官方證明，先確認活動真實性，再決定是否參加。"
    }
  ],
  "quizSubmit": "檢查答案",
  "quizRetry": "重新挑戰",
  "quizNeed": "請先回答全部5道題，再檢查答案。",
  "quizAll": "全部答對！你已經能應對這幾種常見的生活情境。",
  "quizPass": "完成測驗！記住「先停、再查、後行動」。",
  "quizImprove": "可以再練一次。多練幾次，就會更熟悉安全處理方法。",
  "quizScore": "你的成績",
  "quizOutOf": "／5題",
  "correctLabel": "正確",
  "wrongLabel": "再想一想",
  "quizPrint": "列印學習成果",
  "quizReminder": "這是課堂模擬測驗，無須姓名或帳號。答案僅保留在目前頁面，重新整理後會重設。",
  "footer": "本課程為教學模擬，不提供真實金融或通訊服務。相關防詐資訊：",
  "source165": "165全民防騙網",
  "sourceGov": "資通安全署防詐提醒",
  "sourceA11y": "W3C高齡友善設計參考",
  "footerNote": "本網頁可離線學習；外部參考網址需要連網。故事人物和訊息均為虛構，請勿將其當成真實通知。",
  "storyName": "今天的故事主角：林阿姨",
  "storyPreface": "這是一位虛構的長者。今天她要做幾件常見的小事，我們一起幫她做判斷。"
};
const state={step:0,font:20,contrast:false,selectedApp:-1,visitedApps:new Set(),scenarioAnswers:{},practice:new Set(),quizAnswers:{},quizSubmitted:false,notice:''};
const q=(s)=>document.querySelector(s);const d=()=>CONTENT;
function button(action,value,label,cls='outline-action',attrs=''){return `<button type="button" class="${cls}" data-act="${action}" data-val="${value}" ${attrs}>${label}</button>`;}
function redraw(){
  const x=d();document.documentElement.lang=LOCALE;document.title=x.brand+'｜'+x.eyebrow;
  q('#brand-name').textContent=x.brand;q('#brand-sub').textContent=x.brandSub;q('#skip-link').textContent=x.skip;
  q('#contrast-btn').textContent=state.contrast?x.normalContrast:x.contrast;q('#speech-btn').textContent=x.speech;
  document.documentElement.style.setProperty('--fsize',state.font+'px');document.body.classList.toggle('highcontrast',state.contrast);
  q('#hero').innerHTML=`<div class="eyebrow">${x.eyebrow}</div><h1>${x.title}</h1><p>${x.subtitle}</p><div class="chips">${x.chips.map(a=>`<span class="chip">${a}</span>`).join('')}</div>`;
  q('#aside').innerHTML=`<div class="side-box"><p class="side-top">${x.navTitle}</p><nav class="side-nav" aria-label="${x.navTitle}">${x.nav.map((title,i)=>`<button type="button" class="side-button ${state.step===i?'active':''}" data-act="step" data-val="${i}" ${state.step===i?'aria-current="step"':''}><span class="stepno">${i+1}</span><span>${title}<span class="steps-count" style="display:block">${x.navTime[i]}</span></span></button>`).join('')}</nav><div class="teacher-note"><strong>${x.teacherTitle}</strong>${x.teacherDesc}</div></div>`;
  q('#progress').innerHTML=`<div class="progress-line"><span>${x.progress}：${state.step+1} / 5</span><span>${x.nav[state.step]} · ${x.navTime[state.step]}</span></div><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${state.step+1}" aria-label="${x.progress}"><div class="fill" style="width:${(state.step+1)*20}%"></div></div>`;
  let inside='';
  if(state.step===0)inside=renderIntro(x);
  if(state.step===1)inside=renderPhone(x);
  if(state.step===2)inside=renderScams(x);
  if(state.step===3)inside=renderPractice(x);
  if(state.step===4)inside=renderQuiz(x);
  let nav=`<div class="lesson-actions">${state.step>0?button('step',state.step-1,'← '+x.previous):'<span></span>'}${state.step<4?button('step',state.step+1,x.next+' →','big-action'):''}</div>`;
  q('#main').innerHTML=`<div class="sec-index"><span>${x.part} ${state.step+1}</span><span>${x.navTime[state.step]}</span></div>${inside}${nav}`;
  q('#footer').innerHTML=`<div>${x.footer}</div><a href="https://165.npa.gov.tw/" target="_blank" rel="noopener noreferrer">${x.source165}</a><a href="https://moda.gov.tw/ACS/press/news/press/21422" target="_blank" rel="noopener noreferrer">${x.sourceGov}</a><a href="https://www.w3.org/WAI/older-users/developing/" target="_blank" rel="noopener noreferrer">${x.sourceA11y}</a><div>${x.footerNote}</div>`;
}
function renderIntro(x){return `<div class="story-opening"><div class="story-avatar" aria-hidden="true">☀</div><div><strong>${x.storyName}</strong><p>${x.storyPreface}</p></div></div><h2>${x.introTitle}</h2><p class="lede">${x.introLead}</p><div class="tiles">${x.introTiles.map((a,i)=>`<div class="tile"><span class="num">0${i+1}</span><b>${a[0]}</b><p>${a[1]}</p></div>`).join('')}</div><div class="callout"><strong>${x.introTipTitle}</strong>${x.introTip}</div><p class="small-caption">${x.introActivity}</p>`}
function renderPhone(x){let a=state.selectedApp>=0?x.apps[state.selectedApp]:null;return `<h2>${x.phoneTitle}</h2><p class="lede">${x.phoneLead}</p><div class="columns"><div class="phone" aria-label="${x.phoneScreen}"><div class="phone-top"></div><div class="screen"><div class="screen-head">${x.phoneScreen}</div><div class="app-grid">${x.apps.map((it,i)=>`<button type="button" class="app-icon ${state.selectedApp===i?'chosen':''} ${state.visitedApps.has(i)?'visited':''}" data-act="app" data-val="${i}" aria-pressed="${state.selectedApp===i}"><span class="symbol" aria-hidden="true">${it[0]}</span>${it[1]}</button>`).join('')}</div></div></div><div><p class="helper-note">${x.phoneCount}：${state.visitedApps.size} / 4</p><div class="result" aria-live="polite"><h3>${a?a[1]:x.phonePlaceholder}</h3><p>${a?a[2]:x.phonePlaceholderDesc}</p>${a&&a[3]?`<div class="exercise-note">${a[3]}</div>`:''}</div>${state.visitedApps.size===4?`<div class="callout"><strong>✓ ${x.phoneDone}</strong></div>`:''}<div class="callout warning"><strong>${x.introTipTitle}</strong>${x.phoneTip}</div></div></div>`}
function renderScams(x){return `<h2>${x.scamTitle}</h2><p class="lede">${x.scamLead}</p><p class="helper-note">${x.scamCount}：${Object.keys(state.scenarioAnswers).length} / ${x.scenarios.length}</p>${x.scenarios.map((sc,i)=>{let answer=state.scenarioAnswers[i];let answered=answer!==undefined;return `<section class="scenario"><div class="scenario-title"><span class="scenario-tag">${sc.tag}</span><span>${sc.title}</span></div><div class="scenario-context">${sc.context}</div><div class="message-bubble"><span class="msg-from">${sc.sender}</span>${sc.message}</div><p class="question-prompt">${sc.question}</p><div class="answer-options">${sc.choices.map((c,j)=>button('scenario',i+'-'+j,`${String.fromCharCode(65+j)}. ${c}`,'answer-button '+(answer===j?'picked':''),`aria-pressed="${answer===j}"`)).join('')}</div>${answered?`<div class="feedback ${answer===sc.correct?'correct':''}" role="status"><strong>${answer===sc.correct?'✓ '+x.correctLabel:x.wrongLabel}：</strong>${answer===sc.correct?sc.good:sc.bad}<div class="takeaway">${sc.takeaway}</div></div>`:''}</section>`}).join('')}<div class="callout warning">${x.scamTip}</div>`}
function renderPractice(x){return `<h2>${x.practiceTitle}</h2><p class="lede">${x.practiceLead}</p><p class="helper-note">${x.practiceCount}：${state.practice.size} / 4</p><div class="steps">${x.practices.map((p,i)=>`<label class="practice-step ${state.practice.has(i)?'done':''}"><input type="checkbox" data-act="practice" data-val="${i}" ${state.practice.has(i)?'checked':''}><span><strong>${i+1}. ${p[0]}</strong><p>${p[1]}</p></span></label>`).join('')}</div>${state.practice.size===4?`<div class="callout"><strong>✓ ${x.practiceDone}</strong></div>`:''}<div class="callout warning">${x.practiceTip}</div>`}
function renderQuiz(x){const count=Object.keys(state.quizAnswers).length;let result='';if(state.quizSubmitted){let score=x.quiz.filter((qu,i)=>state.quizAnswers[i]===qu.correct).length;result=`<div class="quiz-score" role="status" aria-live="polite"><strong>${x.quizScore}：${score} ${x.quizOutOf}</strong><p>${score===5?x.quizAll:score>=4?x.quizPass:x.quizImprove}</p>${button('retry','','↻ '+x.quizRetry)} ${button('print','',x.quizPrint)}</div>`}
return `<h2>${x.quizTitle}</h2><p class="lede">${x.quizLead}</p><p class="helper-note">${count} / 5</p>${x.quiz.map((qu,i)=>{let ans=state.quizAnswers[i];return `<section class="quiz-question"><h3>${i+1}. ${qu.q}</h3><div class="answer-options">${qu.opts.map((o,j)=>button('quiz',i+'-'+j,`${String.fromCharCode(65+j)}. ${o}`,'answer-button '+(ans===j?'picked':''),`aria-pressed="${ans===j}"`)).join('')}</div>${state.quizSubmitted?`<div class="feedback ${ans===qu.correct?'correct':''}"><strong>${ans===qu.correct?x.correctLabel:x.wrongLabel}：</strong>${qu.why}</div>`:''}</section>`}).join('')}<div style="margin-top:20px">${button('submit','',x.quizSubmit,'big-action')}${state.notice?`<p class="feedback" role="alert">${state.notice}</p>`:''}</div>${result}<p class="small-caption">${x.quizReminder}</p>`}
function speak(){if(!('speechSynthesis' in window)){alert(d().speechUnsupported);return;}const synth=window.speechSynthesis;if(synth.speaking){synth.cancel();q('#speech-btn').textContent=d().speech;return;}const speech=new SpeechSynthesisUtterance(q('#main').innerText);speech.lang=SPEECH_LOCALE;speech.rate=.88;speech.onend=()=>q('#speech-btn').textContent=d().speech;speech.onerror=()=>q('#speech-btn').textContent=d().speech;synth.speak(speech);q('#speech-btn').textContent=d().stopSpeech;}
function navigate(n){state.step=Math.min(4,Math.max(0,n));state.notice='';if('speechSynthesis' in window)window.speechSynthesis.cancel();redraw();window.scrollTo({top:0,behavior:'smooth'});}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(!b)return;const act=b.dataset.act,val=b.dataset.val;
switch(act){case 'contrast':state.contrast=!state.contrast;break;case 'font':state.font=Math.max(18,Math.min(40,state.font+(val==='up'?2:-2)));break;case 'speech':speak();return;case 'step':navigate(Number(val));return;case 'app':state.selectedApp=Number(val);state.visitedApps.add(Number(val));break;case 'scenario':{const [i,j]=val.split('-').map(Number);state.scenarioAnswers[i]=j;break;}case 'quiz':{const [i,j]=val.split('-').map(Number);state.quizAnswers[i]=j;state.quizSubmitted=false;state.notice='';break;}case 'submit':if(Object.keys(state.quizAnswers).length<5){state.notice=d().quizNeed}else{state.quizSubmitted=true;state.notice=''}break;case 'retry':state.quizAnswers={};state.quizSubmitted=false;state.notice='';break;case 'print':window.print();return;default:return;}
if('speechSynthesis' in window)window.speechSynthesis.cancel();redraw();});
document.addEventListener('change',e=>{const a=e.target;if(a.matches('input[data-act="practice"]')){const id=Number(a.dataset.val);if(a.checked)state.practice.add(id);else state.practice.delete(id);redraw();}});
redraw();
})();
