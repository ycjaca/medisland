/* 骨質疏鬆衛教單張設定。讀 STEP 9 處方產生器的 window.CK_RX（items、codes、drug）與輸入欄位（nT 最低 T 值、lDiet 飲食鈣）。 */
(function(){
const rx=()=>window.CK_RX||{};
const has=c=>(rx().codes||[]).includes(c);
const FOS_ART='<svg viewBox="0 0 320 96" role="img" aria-label="Fosamax 吃法：起床空腹、配一杯白開水、坐直 30 分鐘、之後才吃早餐" style="display:block;width:100%;max-width:360px;height:auto;margin:2px 0 6px">'+
 [["起床空腹","#a0622d",'<circle cx="40" cy="30" r="12" fill="#ffc83d"/><g stroke="#ffb000" stroke-width="3" stroke-linecap="round"><path d="M40 10v5M40 45v5M20 30h5M55 30h5"/></g>'],
  ["白開水一杯","#3c8dbc",'<path d="M28 12h24l-3 40H31z" fill="#dff0fa" stroke="#3c8dbc" stroke-width="3" stroke-linejoin="round"/><path d="M30 26h20" stroke="#3c8dbc" stroke-width="2"/>'],
  ["坐直 30 分","#2f7d55",'<circle cx="40" cy="14" r="7" fill="#f6d2b4"/><path d="M40 22v20M40 28l-9 8M40 28l9 8M40 42h-12v12M40 42l10 12" stroke="#2f7d55" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M24 54h30" stroke="#8a7f70" stroke-width="3"/>'],
  ["再吃早餐","#8f6400",'<ellipse cx="40" cy="38" rx="22" ry="8" fill="#fff" stroke="#c9b68f" stroke-width="2.5"/><circle cx="34" cy="32" r="6" fill="#f7c548"/><rect x="42" y="27" width="12" height="8" rx="2" fill="#e9cf8f"/>']
 ].map((a,i)=>'<g transform="translate('+(i*80)+' 0)"><rect x="4" y="2" width="72" height="90" rx="10" fill="#fff" stroke="#e6e0d4" stroke-width="1.5"/>'+a[2]+'<text x="40" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="'+a[1]+'">'+a[0]+'</text></g>').join("")+'</svg>';
const HOME_ART='<svg viewBox="0 0 320 96" role="img" aria-label="居家防跌：夜燈、扶手、止滑墊、地上不放雜物" style="display:block;width:100%;max-width:360px;height:auto;margin:2px 0 6px">'+
 [["夜燈","#8f6400",'<rect x="30" y="16" width="20" height="26" rx="6" fill="#fff6c7" stroke="#d9a90d" stroke-width="2.5"/><g stroke="#f5c400" stroke-width="2.5" stroke-linecap="round"><path d="M22 20l-6-4M58 20l6-4M22 36l-6 3M58 36l6 3"/></g><rect x="35" y="42" width="10" height="8" fill="#b9b1a4"/>'],
  ["浴室扶手","#4b7f99",'<rect x="16" y="12" width="48" height="40" rx="4" fill="#eef6fa" stroke="#9cc4d6" stroke-width="2"/><path d="M24 30h32" stroke="#4b7f99" stroke-width="6" stroke-linecap="round"/><circle cx="24" cy="30" r="4" fill="#4b7f99"/><circle cx="56" cy="30" r="4" fill="#4b7f99"/>'],
  ["止滑墊","#2f7d55",'<rect x="14" y="26" width="52" height="22" rx="5" fill="#cfe9d5" stroke="#2f7d55" stroke-width="2.5"/><g fill="#2f7d55"><circle cx="24" cy="37" r="2.5"/><circle cx="34" cy="37" r="2.5"/><circle cx="44" cy="37" r="2.5"/><circle cx="54" cy="37" r="2.5"/></g>'],
  ["地上淨空","#b3261e",'<path d="M14 46c10-14 20 6 30-6s16 4 22-4" stroke="#6b645a" stroke-width="3" fill="none"/><circle cx="40" cy="32" r="22" fill="none" stroke="#e2493b" stroke-width="4"/><path d="M24 16l32 32" stroke="#e2493b" stroke-width="4"/>']
 ].map((a,i)=>'<g transform="translate('+(i*80)+' 0)"><rect x="4" y="2" width="72" height="90" rx="10" fill="#fff" stroke="#e6e0d4" stroke-width="1.5"/>'+a[2]+'<text x="40" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="'+a[1]+'">'+a[0]+'</text></g>').join("")+'</svg>';
const LIFT_ART='<svg viewBox="0 0 320 90" role="img" aria-label="搬東西：蹲下、東西靠近身體、背打直；不要彎腰" style="display:block;width:100%;max-width:340px;height:auto;margin:2px 0 6px">'+
 '<g transform="translate(20 4)"><circle cx="40" cy="12" r="8" fill="#f6d2b4"/><path d="M40 20v26M40 30l12 10M40 46l-10 14 6 16M40 46l12 10-2 18" stroke="#2f7d55" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="48" y="38" width="20" height="16" rx="2" fill="#e9cf8f" stroke="#a5835a" stroke-width="2"/><text x="40" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#2f7d55">✓ 蹲下、背打直</text></g>'+
 '<g transform="translate(180 4)"><circle cx="20" cy="22" r="8" fill="#f6d2b4"/><path d="M26 28l28 6M40 30v0M54 34l2 40M54 34l-6 40M30 30l-4 18" stroke="#b3261e" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="14" y="50" width="20" height="16" rx="2" fill="#e9cf8f" stroke="#a5835a" stroke-width="2"/><text x="44" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#b3261e">✗ 彎腰搬</text></g></svg>';
const NAME={FOS4:"Fosamax Plus 福善美保骨",PROI:"Prolia 保骼麗（打針）",ACLC:"Aclasta 骨力強（點滴）",EVEA:"Evenity 益穩挺（打針）",FORE:"Forteo 骨穩（自己打針）",CAL5:"Calwell 鈣片",LIQSC:"維生素 D3 滴劑"};
const HOW={FOS4:"每週 1 次，固定同一天，早上起床空腹",PROI:"每 6 個月打 1 次",ACLC:"每年打 1 次",EVEA:"每月打 1 次（2 支），共 12 個月",FORE:"每天打 1 次",LIQSC:"每天 1 次"};
const addM=(m)=>{const t=new Date();t.setMonth(t.getMonth()+m);return t.getFullYear()+"/"+(t.getMonth()+1);};

window.CK_CONFIG={
  key:"bone", sheetTitle:"護骨計畫單", mascot:"bone", days:90,
  siteUrl:"https://ycjaca.github.io/medisland/clinic/osteoporosis.html",
  inputs:[{k:"t",label:"骨密度 T 值（最低）",src:"nT"},{k:"ca",label:"每天吃進的鈣 mg",src:"lDiet"}],
  numbers(v){
    const out=[];
    if(v.t!=null){const t=v.t;out.push({label:"骨密度 T 值",value:t,unit:"",meter:{min:-4.5,max:1,v:t,zones:[[-4.5,-3,"#e0605a","很高風險"],[-3,-2.5,"#f5a24b","骨鬆"],[-2.5,-1,"#f2d257","骨質變少"],[-1,1,"#7cc47f","正常"]]},
      text:t<=-3?"骨頭很脆，<b>跌倒就可能骨折</b>；照醫師的計畫用藥，同時預防跌倒。":t<=-2.5?"已經是<b>骨質疏鬆症</b>：用藥可以讓骨折少一半以上。":t<-1?"骨質變少了：多吃鈣、多運動，定期追蹤。":"骨密度正常：繼續保持。"});}
    if(v.ca!=null){out.push({label:"每天吃進的鈣",value:Math.round(v.ca),unit:"mg",meter:{min:0,max:1600,v:v.ca,target:1200,targetLabel:"目標 1200",zones:[[0,700,"#e0605a","太少"],[700,1000,"#f2d257","差一點"],[1000,1600,"#7cc47f","夠了"]]},
      text:v.ca>=1000?"飲食的鈣已經夠了，<b>不用多吃鈣片</b>。":"每天再多 <b>"+Math.round(1200-v.ca)+" mg</b>：多一杯牛奶約 250 mg，或照醫師開的鈣片。"});}
    return out;
  },
  meds(){
    const r=rx();if(!r.items||!r.items.length)return {lines:[],note:"這次先不用骨鬆藥：照下面的方法吃鈣、曬太陽、運動、防跌，約 2 年後再測骨密度。"};
    return {lines:r.items.map((it,i)=>{const c=(r.codes||[])[i];const n=NAME[c]||it.name.replace(/^[A-Z0-9]+\s*/,"").replace(/（[^）]*）/g,"").trim();
      let how=HOW[c]||"";if(c==="CAL5")how=(/2 顆/.test(it.dose)?"每天 2 顆，分早晚":"每天 1 顆")+"，和 Fosamax 隔開";if(c==="LIQSC")how=/3–5/.test(it.dose)?"每天 3–5 滴":"每天 2 滴";
      if(/自費/.test(it.dose))how+="（自費）";return n+"｜"+how;})};
  },
  medInfo:[
    [/Fosamax/,"讓骨頭不再流失，也含維生素 D","一定要空腹、配白開水、坐直 30 分鐘；忘了吃就隔天早上補，不要同一天吃兩顆。"],
    [/Prolia/,"讓骨頭不再流失的針","<b>不能自己停、不能拖</b>：停掉骨頭會流失得更快、容易脊椎骨折。先約好下一針。"],
    [/Aclasta/,"一年一次的護骨點滴","打完 1–3 天可能發燒、痠痛，吃普拿疼、多喝水就好；打前後多喝水。"],
    [/Evenity/,"幫骨頭長新骨的針（一年）","打完 12 個月後，要馬上接其他護骨藥。胸痛、單邊無力要馬上就醫。"],
    [/Forteo/,"幫骨頭長新骨的針","打的時候先坐著；冰箱冷藏；用完要接其他護骨藥。"],
    [/鈣片/,"補飲食不夠的鈣","飯後吃；和 Fosamax 隔開（Fosamax 先吃，至少 30 分鐘後）。"],
    [/維生素 D3/,"幫身體吸收鈣","滴在湯匙或食物上吃。"]
  ],
  plate(){return {title:"存骨本：這樣吃",fr:[.5,.25,.25],frLabel:["半盤","1/4 盤","1/4 盤"],proLabel:"豆魚蛋肉",side:["milk","sun","water"],
    tips:["每天<b>牛奶或優酪乳 1.5–2 杯</b>；不喝奶可用起司、板豆腐、豆干","深綠色蔬菜（芥藍、地瓜葉）、小魚乾、黑芝麻也有鈣","嫩豆腐、豆漿的鈣比較少","少喝酒、咖啡一天不超過 3 杯、不抽菸","蛋白質要夠：每餐都有豆魚蛋肉"]};},
  move:["快走、爬樓梯、跳舞：每週加起來 150 分鐘（游泳對骨頭幫助小）","每週 2–3 次肌力：坐站起立、彈力帶","每天練平衡：扶著桌子單腳站、太極拳"],
  panels(v){return [
    {id:"fos",label:"Fosamax 怎麼吃",icon:"pills",title:"Fosamax 這樣吃才有效",on:has("FOS4"),html:FOS_ART,
     items:["每週固定同一天（例如每個星期天）","不能配咖啡、茶、牛奶、果汁，只配白開水","吃完 30 分鐘內不要躺下","鈣片、其他藥都在 30 分鐘後"]},
    {id:"prolia",label:"Prolia 打針",icon:"check",title:"Prolia：每 6 個月一針",on:has("PROI"),
     items:["下一針大約在 <b>"+addM(6)+"</b>；先跟櫃台約好","晚 1 個月以上，骨頭就會開始流失","要換別的藥，醫師會幫你接上，<b>不要自己停</b>"]},
    {id:"aclasta",label:"Aclasta 點滴",icon:"check",title:"Aclasta：一年一次",on:has("ACLC"),
     items:["打的前一天和當天多喝水","打完 1–3 天可能發燒、痠痛，像感冒，吃普拿疼就好","下一次大約在 <b>"+addM(12)+"</b>"]},
    {id:"evenity",label:"Evenity 打針",icon:"check",title:"Evenity：每月一次，共 12 個月",on:has("EVEA"),
     items:["每個月回來打 2 支","打完 12 個月<b>一定要接</b>其他護骨藥","胸痛、冒冷汗、單邊無力、說話不清：打 119"]},
    {id:"fall",label:"居家防跌",icon:"warn",title:"不跌倒，就不會骨折",on:true,html:HOME_ART,
     items:["晚上起來上廁所：先坐一下再站，開夜燈","穿合腳、止滑的鞋，不穿拖鞋走樓梯","吃安眠藥、降壓藥會頭暈的要告訴醫師","視力模糊、白內障要處理"]},
    {id:"back",label:"保護脊椎",icon:"check",title:"保護脊椎：這樣搬東西",on:(v&&v.t!=null&&v.t<=-2.5)||(rx().codes||[]).some(c=>/EVEA|FORE/.test(c)),html:LIFT_ART,
     items:["不要彎腰搬重物、不要做仰臥起坐","不要突然扭轉身體","拿低處東西：蹲下、背打直"]},
    {id:"teeth",label:"牙齒保健",icon:"check",title:"用護骨藥，牙齒也要顧",on:(rx().codes||[]).some(c=>/FOS4|PROI|ACLC/.test(c)),
     items:["每半年看牙醫、洗牙；告訴牙醫你在用骨鬆藥","要拔牙、植牙：先問醫師","牙齦傷口很久不好、下巴痛：回診"]}
  ];},
  warn:["跌倒後髖部或大腿很痛、不能站：<b>去急診</b>","突然很痛的背痛（搬東西、咳嗽後）：可能脊椎骨折，回診照 X 光","大腿或鼠蹊部痠痛好幾週","牙齦傷口不癒合、下巴骨頭露出或痛","手腳、嘴唇發麻、抽筋"],
  bring:["藥袋","骨密度報告","牙科就診紀錄"],
  nextNote(){const r=rx();if(has("PROI"))return "Prolia 下一針約 "+addM(6)+"；中間回診看有沒有不舒服、量身高。";if(has("EVEA"))return "每個月回來打 Evenity；12 個月後接其他護骨藥。";if(has("ACLC"))return "Aclasta 下一劑約 "+addM(12)+"；約 3 個月回診看有沒有不舒服。";if(r.drug==="hol")return "藥物假期中：約 1–2 年後測骨密度。";return "約 3 個月後回診；2 年後再測骨密度。";}
};
})();
