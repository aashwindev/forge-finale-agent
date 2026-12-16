/* Copeybara phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var Ge=`{
  "_source": "Three RBI rules that make a lender pay per day of delay: failed payments (RBI/2019-20/67), property papers after a loan is closed (RBI/2023-24/60) credit reports not corrected (RBI/2023-24/72) and credit cards not closed (RBI/2022-23/92). Each law is a rule card entry; the engine has no law-specific numbers.",
  "_how_to_read": "Look up the row channel and direction. owed_to says who receives the compensation: US, PAYEE, PAYER, NOT_NAMED (the rule names no recipient) or FLAG (the combination should not occur). deadline_days is the time allowed in calendar days. A channel without its own law, per_day_inr or effective_from uses the failed-payments circular and compensation_per_day_inr. A row whose deadline falls before effective_from is flagged BEFORE_RULE_IN_FORCE. working_days: the deadline counts Monday to Friday only, skipping the national_holidays.",
  "circular": {
    "id": "RBI/2019-20/67, DPSS.CO.PD No.629/02.01.014/2019-20",
    "date": "2019-09-20",
    "title": "Harmonisation of Turn Around Time (TAT) and customer compensation for failed transactions using authorised Payment Systems",
    "url": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11693",
    "suo_moto": "Para 5: compensation \\"shall be effected to the customer's account suo moto, without waiting for a complaint or claim from the customer.\\""
  },
  "compensation_per_day_inr": 100,
  "national_holidays": ["01-26", "08-15", "10-02"],
  "_national_holidays": "Republic Day, Independence Day and Gandhi Jayanti (month-day). Every bank in India is shut on them, so a working-day deadline skips them as well as weekends. State and regional bank holidays differ by place and are not skipped.",
  "laws": {
    "FAILED_PAYMENTS": {
      "name": "Failed payments",
      "id": "RBI/2019-20/67, DPSS.CO.PD No.629/02.01.014/2019-20",
      "date": "2019-09-20",
      "title": "Harmonisation of Turn Around Time (TAT) and customer compensation for failed transactions using authorised Payment Systems",
      "url": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11693",
      "pays": "the bank",
      "paragraph": "Annex",
      "rule_text": "A failed transaction not resolved within the turnaround time in the Annex attracts compensation of Rs 100 per day of delay. Para 5: compensation \\"shall be effected to the customer's account suo moto, without waiting for a complaint or claim from the customer.\\""
    },
    "PROPERTY_DOCS": {
      "name": "Property papers after a loan is closed",
      "id": "RBI/2023-24/60, DoR.MCS.REC.38/01.01.001/2023-24",
      "date": "2023-09-13",
      "title": "Responsible Lending Conduct - Release of Movable / Immovable Property Documents on Repayment/ Settlement of Personal Loans",
      "url": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12535",
      "now_in": "Carried into the RBI Responsible Business Conduct Directions, 2025 for each type of lender (for commercial banks, paras 354 to 360) when the circular was withdrawn on 28 Nov 2025",
      "pays": "the lender",
      "paragraph": "para",
      "rule_text": "Para 2: the lender shall release all original property documents and remove charges within 30 days after full repayment or settlement. Para 6: where the delay is attributable to the lender, it shall compensate the borrower at Rs 5,000 for each day of delay. Para 7: if the documents are lost or damaged, 30 more days are allowed and the penalty is calculated after a total of 60 days. Para 9: applies where release falls due on or after 1 December 2023."
    },
    "CREDIT_REPORT": {
      "name": "Credit report not corrected",
      "id": "RBI/2023-24/72, DoR.FIN.REC.48/20.16.003/2023-24",
      "date": "2023-10-26",
      "title": "Framework for compensation to customers for delayed updation/ rectification of credit information",
      "url": "https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12554",
      "now_in": "Para 17 of the Master Direction - Credit Information Reporting Directions, 2025 (6 Jan 2025), and since 28 Nov 2025 the consolidated Credit Information Reporting Directions for credit institutions (para 35) and credit information companies (para 41)",
      "pays": "the credit institution or credit bureau the complaint was filed with",
      "paragraph": "para",
      "rule_text": "Para 2(a): a complainant is entitled to compensation of Rs 100 per calendar day if the complaint is not resolved within 30 calendar days from the date of initial filing with a credit institution or credit information company. Para 3: in effect six months from 26 Oct 2023, that is from 26 April 2024."
    },
    "CREDIT_CARD": {
      "name": "Credit card not closed",
      "id": "RBI/2022-23/92, DoR.AUT.REC.No.27/24.01.041/2022-23",
      "date": "2022-04-21",
      "title": "Master Direction - Credit Card and Debit Card - Issuance and Conduct Directions, 2022",
      "url": "https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12300",
      "now_in": "Para 8(a) as amended on 7 March 2024 (RBI/2023-24/132): the penalty is per calendar day",
      "pays": "the card issuer",
      "paragraph": "para",
      "rule_text": "Para 8(a): a request to close a credit card shall be honoured within seven working days, subject to payment of all dues; failure to complete the closure within seven working days results in a penalty of Rs 500 per calendar day of delay payable to the cardholder, till the account is closed, provided there is no outstanding. In force from 1 July 2022."
    }
  },
  "outside_card": [
    "NEFT",
    "RTGS",
    "CHEQUE"
  ],
  "channels": {
    "ATM": {
      "annex": "1a",
      "deadline_days": 5,
      "owed_to": {
        "OUT": "US",
        "IN": "FLAG"
      },
      "basis": "Annex row 1a: \\"Rs 100/- per day of delay beyond T + 5 days, to the credit of the account holder.\\""
    },
    "CARD_TO_CARD": {
      "annex": "2a",
      "deadline_days": 1,
      "owed_to": {
        "OUT": "PAYEE",
        "IN": "US"
      },
      "basis": "General instruction 1: \\"the penalty has to be paid to the beneficiary\\""
    },
    "POS": {
      "annex": "2b (merchant)",
      "deadline_days": 5,
      "owed_to": {
        "OUT": "NOT_NAMED",
        "IN": "NOT_NAMED"
      },
      "basis": "Annex row 2b gives a deadline and an amount but names no recipient"
    },
    "CARD_ONLINE": {
      "annex": "2c (merchant)",
      "deadline_days": 5,
      "owed_to": {
        "OUT": "NOT_NAMED",
        "IN": "NOT_NAMED"
      },
      "basis": "Annex row 2c gives a deadline and an amount but names no recipient"
    },
    "IMPS": {
      "annex": "3a",
      "deadline_days": 1,
      "owed_to": {
        "OUT": "PAYEE",
        "IN": "US"
      },
      "basis": "General instruction 1: \\"the penalty has to be paid to the beneficiary\\""
    },
    "UPI_P2P": {
      "annex": "4a",
      "deadline_days": 1,
      "owed_to": {
        "OUT": "PAYEE",
        "IN": "US"
      },
      "basis": "General instruction 1: \\"the penalty has to be paid to the beneficiary\\""
    },
    "UPI_MERCHANT": {
      "annex": "4b (merchant)",
      "deadline_days": 5,
      "owed_to": {
        "OUT": "NOT_NAMED",
        "IN": "NOT_NAMED"
      },
      "basis": "Annex row 4b gives a deadline and an amount but names no recipient"
    },
    "AEPS_MERCHANT": {
      "annex": "5a (merchant)",
      "deadline_days": 5,
      "owed_to": {
        "OUT": "NOT_NAMED",
        "IN": "NOT_NAMED"
      },
      "basis": "Annex row 5a gives a deadline and an amount but names no recipient"
    },
    "AEPS_TRANSFER": {
      "annex": "5b",
      "deadline_days": 5,
      "owed_to": {
        "OUT": "PAYEE",
        "IN": "US"
      },
      "basis": "General instruction 1: \\"the penalty has to be paid to the beneficiary\\""
    },
    "APBS": {
      "annex": "6a",
      "deadline_days": 1,
      "owed_to": {
        "OUT": "PAYEE",
        "IN": "US"
      },
      "basis": "General instruction 1: \\"the penalty has to be paid to the beneficiary\\""
    },
    "NACH_CREDIT": {
      "annex": "7a",
      "deadline_days": 1,
      "owed_to": {
        "OUT": "PAYEE",
        "IN": "US"
      },
      "basis": "General instruction 1: \\"the penalty has to be paid to the beneficiary\\""
    },
    "NACH_DEBIT_REVOKED": {
      "annex": "7b",
      "deadline_days": 1,
      "owed_to": {
        "OUT": "US",
        "IN": "PAYER"
      },
      "basis": "Annex row 7b: \\"Account debited despite revocation of debit mandate with the bank by the customer\\"; \\"Customer's bank will be responsible for such debit. Resolution to be completed within T + 1 day.\\""
    },
    "WALLET_P2P": {
      "annex": "8b (same issuer)",
      "deadline_days": 1,
      "owed_to": {
        "OUT": "PAYEE",
        "IN": "US"
      },
      "basis": "General instruction 1: \\"the penalty has to be paid to the beneficiary\\""
    },
    "WALLET_MERCHANT": {
      "annex": "8b (merchant)",
      "deadline_days": 1,
      "owed_to": {
        "OUT": "NOT_NAMED",
        "IN": "NOT_NAMED"
      },
      "basis": "The merchant half of Annex row 8b gives a deadline and an amount but names no recipient"
    },
    "PROPERTY_DOCS": {
      "law": "PROPERTY_DOCS",
      "annex": "para 6",
      "deadline_days": 30,
      "per_day_inr": 5000,
      "effective_from": "2023-12-01",
      "owed_to": {
        "OUT": "US",
        "IN": "US"
      },
      "basis": "RBI/2023-24/60 para 6: \\"it shall compensate the borrower at the rate of \u20B95,000/- for each day of delay\\" beyond 30 days after full repayment (para 2)"
    },
    "PROPERTY_DOCS_LOST": {
      "law": "PROPERTY_DOCS",
      "annex": "para 7",
      "deadline_days": 60,
      "per_day_inr": 5000,
      "effective_from": "2023-12-01",
      "owed_to": {
        "OUT": "US",
        "IN": "US"
      },
      "basis": "RBI/2023-24/60 para 7: documents lost or damaged; \\"the delayed period penalty will be calculated thereafter (i.e., after a total period of 60 days)\\""
    },
    "CREDIT_REPORT": {
      "law": "CREDIT_REPORT",
      "annex": "para 2(a)",
      "deadline_days": 30,
      "per_day_inr": 100,
      "effective_from": "2024-04-26",
      "owed_to": {
        "OUT": "US",
        "IN": "US"
      },
      "basis": "RBI/2023-24/72 para 2(a): \\"compensation of \u20B9100 per calendar day in case their complaint is not resolved within a period of thirty (30) calendar days from the date of the initial filing of the complaint\\""
    },
    "CREDIT_CARD_CLOSURE": {
      "law": "CREDIT_CARD",
      "annex": "para 8(a)",
      "deadline_days": 7,
      "working_days": true,
      "per_day_inr": 500,
      "effective_from": "2022-07-01",
      "owed_to": {
        "OUT": "US",
        "IN": "US"
      },
      "basis": "RBI/2022-23/92 para 8(a): \\"Failure on the part of the card-issuers to complete the process of closure within seven working days shall result in a penalty of \u20B9500 per calendar day of delay payable to the cardholder\\""
    }
  }
}
`,oe=()=>Ge;var Re=(...e)=>e.filter(Boolean).join("/"),ie=Re;var Se=2e3;function se(e){let t=[],n=[],a="",r=!1;for(let i=0;i<e.length;i++){let o=e[i];r?o==='"'&&e[i+1]==='"'?(a+='"',i++):o==='"'?r=!1:a+=o:o==='"'?r=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(o==="\r"&&e[i+1]===`
`&&i++,n.push(a),a="",n.some(d=>d.trim()!=="")&&t.push(n),n=[]):a+=o}return n.push(a),n.some(i=>i.trim()!=="")&&t.push(n),t}function q(e){if(e==null)return null;let t=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),n=!1;if(/^\(.*\)$/.test(t)&&(n=!0,t=t.slice(1,-1)),t.startsWith("-")&&(n=!n,t=t.slice(1)),!/^\d+(\.\d{1,2})?$/.test(t))return null;let[a,r=""]=t.split("."),i=Number(a)*100+Number(r.padEnd(2,"0"));return n?-i:i}function z(e){let t=e<0?"-":"",n=Math.abs(e);return`${t}${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`}function le(e,t){let[n,...a]=se(t);if(!n)throw new Error(`${e} is empty.`);if(a.length>Se)throw new Error(`${e} has ${a.length} rows; the limit is ${Se}.`);let r=n.map(d=>d.trim()),i=d=>a.some(p=>(p[d]??"").trim()!=="");for(;r.length&&r.at(-1)===""&&!i(r.length-1);)r.pop();if(!r.length)throw new Error(`${e} has no header row.`);let o=r.length===1&&[[";","semicolons"],["	","tabs"]].find(([d])=>r[0].split(d).length>=3);if(o)throw new Error(`${e} is separated by ${o[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return r.forEach((d,p)=>{if(d==="")throw new Error(`${e}: column ${p+1} has no name in the header row.`);if(r.indexOf(d)!==p)throw new Error(`${e}: the header has two columns named "${d}".`)}),a.forEach((d,p)=>{if(d.length>n.length||d.slice(r.length).some(T=>T.trim()!==""))throw new Error(`${ce(e,p+1)} has more cells than the header has columns (${r.length}). Check for an unquoted comma.`)}),{file:e,header:r,rows:a}}var ce=(e,t)=>`${e}#row=${t}`;var k=JSON.parse(oe(ie("","data/rule-card.json"),"utf8")),ae="FAILED_PAYMENTS",ne=e=>e.law??ae,qe=e=>(e.per_day_inr??k.compensation_per_day_inr)*100,ze=e=>(k.national_holidays??[]).includes(new Date(e*864e5).toISOString().slice(5,10));function Je(e,t){if(!t.working_days)return e+t.deadline_days;let n=e;for(let a=t.deadline_days;a>0;){n+=1;let r=((n+4)%7+7)%7;r!==0&&r!==6&&!ze(n)&&(a-=1)}return n}var de=e=>ne(e)===ae?`Annex ${e.annex}`:`${k.laws[ne(e)].id.split(",")[0]} ${e.annex}`,Ie={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},Ze=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],O=class extends Error{},ue=/^[A-Za-z0-9\-_/]{1,40}$/,Qe=/^[A-Za-z ]{1,40}$/,et=/^[A-Za-z0-9_ \-/.]{1,40}$/,L=e=>et.test(e)?e:"[withheld]",tt=e=>e.trim().toLowerCase().replace(/\s+/g," ");function I(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return null;let[n,a,r]=[Number(t[1]),Number(t[2]),Number(t[3])],i=new Date(Date.UTC(n,a-1,r));return i.getUTCFullYear()!==n||i.getUTCMonth()!==a-1||i.getUTCDate()!==r?null:Math.round(i.getTime()/864e5)}var J=e=>new Date(e*864e5).toISOString().slice(0,10);function nt(e){let t=new Map;for(let[r,i]of Object.entries(Ie))for(let o of i)t.set(o,r);let n={};e.header.forEach((r,i)=>{let o=t.get(tt(r));if(o){if(o in n)throw new O(`two columns hold the same field: ${o} ("${e.header[n[o]]}" and "${r}")`);n[o]=i}});let a=Ze.filter(r=>!(r in n));if(a.length)throw new O(`missing column: ${a.map(r=>`${r} (looked for: ${Ie[r].join(", ")})`).join("; ")}`);return n}function pe(e,t){let n=nt(e);if(e.rows.length===0)throw new O(`${e.file} has a header but no data rows`);let a=e.rows.map((s,b)=>{let m=y=>y in n?(s[n[y]]??"").trim():"";return{row:b+1,ref:m("ref"),date:m("date"),bank:m("bank"),direction:m("direction"),channel:m("channel"),amount:m("amount"),status:m("status"),settled:m("settled_date"),comp:m("compensation_paid"),account:m("account"),note:m("note")}}),r=null;for(let s of a)for(let[b,m]of[["date",s.date],["settled_date",s.settled]]){let y=I(m);y!==null&&(r===null||y>r.day)&&(r={day:y,row:s.row,col:b})}let i,o,d=(t??"").trim();if(d){let s=I(d);if(s===null)throw new O(`as_of "${L(d)}" is not a valid YYYY-MM-DD date`);if(r&&s<r.day)throw new O(`as_of ${d} is before ${J(r.day)} (row ${r.row}, ${r.col})`);i=s,o="instruction"}else{if(!r)throw new O("no as_of was given and the file has no valid date to default to");i=r.day,o=`default: latest date in the file (row ${r.row}, ${r.col})`}let p=new Map;for(let s of a)ue.test(s.ref)&&p.set(s.ref,[...p.get(s.ref)??[],s.row]);let T=[],l=[],w=[],_=[];for(let s of a){let b=ce(e.file,s.row),m=(K,je,Ve=!0)=>_.push({row:s.row,cite:b,ref:ue.test(s.ref)?s.ref:null,code:K,reason:je,left_out:Ve});if(!ue.test(s.ref)){m("BAD_REF",s.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(p.get(s.ref).length>1){m("DUPLICATE_REF",`ref appears on rows ${p.get(s.ref).join(", ")}`);continue}s.note!==""&&m("NOTE_QUARANTINED",`note quarantined: ${s.note.length} characters withheld from the model; rules unchanged`,!1);let y=s.status.toUpperCase();if(y!=="SUCCESS"&&y!=="FAILED"){m("BAD_STATUS",s.status===""?"no status":`status "${L(s.status)}" is not SUCCESS or FAILED`);continue}if(y==="SUCCESS"){w.push({ref:s.ref,row:s.row,cite:b});continue}let v=s.direction.toUpperCase();if(v!=="OUT"&&v!=="IN"){m("BAD_DIRECTION",s.direction===""?"no direction":`direction "${L(s.direction)}" is not OUT or IN`);continue}let f=s.channel.toUpperCase();if(k.outside_card.includes(f)){m("OUTSIDE_RULE_CARD",`channel ${f} is outside the rule card`);continue}let h=k.channels[f];if(!h){m("UNKNOWN_CHANNEL",s.channel===""?"unknown channel: blank":`unknown channel "${L(s.channel)}"; never guessed`);continue}let N=I(s.date);if(N===null){m("BAD_DATE",s.date===""?"date is blank":`date "${L(s.date)}" is not a valid YYYY-MM-DD date`);continue}let x=q(s.amount);if(x===null||x<=0){m("BAD_AMOUNT",`amount "${L(s.amount)}" is not a positive number`);continue}if(!Qe.test(s.bank)){m("BAD_BANK",s.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let A=null;if(s.settled!==""){if(A=I(s.settled),A===null){m("BAD_SETTLED_DATE",`settled_date "${L(s.settled)}" is not a valid YYYY-MM-DD date`);continue}if(A<N){m("SETTLED_BEFORE_TRANSACTION",`settled_date ${s.settled} is before the transaction date ${s.date}`);continue}}let C=0;if(s.comp!==""){let K=q(s.comp);if(K===null||K<0){m("BAD_COMPENSATION_PAID",`compensation_paid "${L(s.comp)}" is not a number of rupees, zero or more`);continue}C=K}let B=s.bank.replace(/\s+/g," ").toUpperCase(),g=h.owed_to[v];if(g==="FLAG"){m("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(g!=="US"){l.push({ref:s.ref,row:s.row,cite:b,bank:B,direction:v,channel:f,owed_to:g,annex:h.annex,clause:de(h),basis:h.basis});continue}let $=Je(N,h);if(h.effective_from&&$<I(h.effective_from)){m("BEFORE_RULE_IN_FORCE",`the deadline ${J($)} falls before ${h.effective_from}, when ${de(h)} came into force`);continue}let Te=ne(h)===ae;if(Te&&A===null&&v==="IN"){m("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let Ae=Math.max(0,(A??i)-$),_e=qe(h),G=Ae*_e,Ye=Math.max(0,G-C),We=C>G?"EXCESS":G===0?"NOTHING OWED":C===G?"MATCHED":C===0?"NOT RECEIVED":"SHORT";T.push({ref:s.ref,row:s.row,cite:b,bank:B,direction:v,channel:f,annex:h.annex,clause:de(h),law:ne(h),basis:h.basis,date:s.date,deadline_days:h.deadline_days,deadline:J($),per_day:_e,settled_date:A===null?null:s.settled,days_late:Ae,earned:G,received:C,due:Ye,principal_stuck:Te&&A===null?x:0,amount:x,status:We,account_last4:/\d{4}$/.test(s.account)?s.account.slice(-4):null})}let D=s=>({earned:s.reduce((b,m)=>b+m.earned,0),received:s.reduce((b,m)=>b+m.received,0),due:s.reduce((b,m)=>b+m.due,0),principal_stuck:s.reduce((b,m)=>b+m.principal_stuck,0)}),R=[...new Set(T.map(s=>s.bank))].sort().map(s=>{let b=T.filter(y=>y.bank===s),m=b.filter(y=>y.due>0);return{bank:s,...D(b),claim_ids:m.map(y=>y.ref),claim_rows:m.map(y=>y.row)}});return{file:e.file,as_of:J(i),as_of_source:o,row_count:a.length,ours:T,not_ours:l,not_failed:w,flags:_,totals:D(T),by_bank:R}}function H(e){let[t,n]=z(Math.abs(e)).split("."),a=t.length<=3?t:`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${t.slice(-3)}`;return`${e<0?"-":""}Rs ${a}${n==="00"?"":`.${n}`}`}var at="https://cms.rbi.org.in",rt=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,ot=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),X=e=>{let t=I(e);return t===null?e:new Date(t*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},it=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function st(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"CARD":return{channel:"CREDIT_CARD_CLOSURE",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function Ce(e){let{channel:t,direction:n}=st(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,ot(e.bank)||"BANK",n,t,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(rt).join(",")}
`}var lt={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report",CARD:"closing your credit card"};function De(e){return e.law==="PROPERTY_DOCS"?"PROPERTY":e.law==="CREDIT_REPORT"?"CREDIT":e.law==="CREDIT_CARD"?"CARD":e.channel==="ATM"?"ATM":e.channel==="NACH_DEBIT_REVOKED"?"MANDATE":e.direction==="IN"?"RECEIVED":"SENT"}function Ne(e,t,n){let a=k.laws[n.law],r={kind:e,today:t},i=n.settled_date===null;return[`To: The Grievance Redressal Officer, ${n.bank}`,`Date: ${X(r.today)}`,`Subject: Compensation due under ${a.id.split(",")[0]} (${a.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${X(n.date)} ${r.kind==="PROPERTY"?"I repaid my loan in full":r.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":r.kind==="CARD"?"I asked you to close my credit card, with no dues outstanding":`${lt[r.kind]} began${n.amount>100?` (amount ${H(n.amount)})`:""}`}. Under ${a.id.split(",")[0]} dated ${X(a.date)}, "${a.title}", ${n.law==="FAILED_PAYMENTS"?`Annex row ${n.annex}`:n.annex}, this had to be put right by ${X(n.deadline)}.`,i?`As of ${X(r.today)} it still has not been.`:`It was put right on ${X(n.settled_date)}.`,`That is ${it(n.days_late,"day")} late. At ${H(n.per_day)} per day the compensation is ${H(n.earned)}${n.received?`, of which ${H(n.received)} has been paid`:""}. I request that you credit ${H(n.due)} to my account${i?`, with ${H(n.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,a===k.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${at}.`,"","Yours faithfully,","[Your name]","[Account or loan number]","","Figures worked out by Copeybara's rule engine from the dates above. Not legal advice."].filter((o,d,p)=>o!==""||p[d-1]!=="").join(`
`)}var me={date:["date","txn date","transaction date","tran date","value date","value dt","posting date"],narration:["narration","description","particulars","remarks","transaction details","details"],ref:["chq./ref.no.","chq/ref no","ref no","reference","ref no./cheque no.","cheque no","utr","chq no"],debit:["withdrawal amt.","withdrawal","withdrawals","debit","debit amount","dr","withdrawal amount (inr)","withdrawal amt"],credit:["deposit amt.","deposit","deposits","credit","credit amount","cr","deposit amount (inr)","deposit amt"]},fe=/\b(REV|REVERSAL|REVERSED|RVSL|RETURN|RET|REFUND|RFND|CHARGEBACK)\b/i,ct=/\b(COMPENSATION|COMP|TAT|PENALTY)\b/i,he=e=>e.trim().toLowerCase().replace(/\s+/g," ");function dt(e){let t=e.trim();if(I(t)!==null)return t;let n=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],a=/^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{2}|\d{4})$/.exec(t),r,i,o;if(a)r=+a[1],i=+a[2],o=+a[3];else if(a=/^(\d{1,2})[\-\s]([A-Za-z]{3})[A-Za-z]*[\-\s,]+(\d{2}|\d{4})$/.exec(t)){if(r=+a[1],i=n.indexOf(a[2].toLowerCase())+1,o=+a[3],!i)return null}else return null;o<100&&(o+=2e3);let d=`${o}-${String(i).padStart(2,"0")}-${String(r).padStart(2,"0")}`;return I(d)===null?null:d}function ut(e){let t=e.toUpperCase();return/\b(ATW|ATM|NWD|EAW|CASH WDL)\b/.test(t)||/ATM\s*W/.test(t)?"ATM":/\bIMPS\b/.test(t)?"IMPS":/\bUPI\b/.test(t)?/\b(MERCHANT|PAY TO MERCHANT|POS|@(PAYTM|YBL|OKAXIS|RAZORPAY|PAYU)\b.*\b(STORE|SHOP|MART|LTD|PVT)\b)/.test(t)?"UPI_MERCHANT":"UPI_P2P":/\bPOS\b/.test(t)?"POS":/\b(ACH|NACH|ECS)\b/.test(t)?"NACH":"UNKNOWN"}var Z=e=>(e.match(/\d{6,}/g)??[]).sort((t,n)=>n.length-t.length)[0]??"";function Q(e,t){let n=se(e.replace(/^﻿/,"")),a=n.findIndex(f=>f.some(h=>me.date.includes(he(h)))&&f.some(h=>me.narration.includes(he(h))));if(a<0)throw new Error("No transaction table found: the statement needs a date column and a narration or description column.");let r=n[a].map(he),i=f=>r.findIndex(h=>me[f].includes(h)),[o,d,p,T,l]=["date","narration","ref","debit","credit"].map(i);if(T<0||l<0)throw new Error("The statement needs separate withdrawal (debit) and deposit (credit) columns.");let w=[],_=[];n.slice(a+1).forEach((f,h)=>{let N=a+h+2,x=dt(f[o]??""),A=g=>{let $=(f[g]??"").trim();return $===""?0:q($)},C=A(T),B=A(l);if(!x){f.some(g=>g.trim())&&_.push({line:N,reason:"no transaction date"});return}if(C===null||B===null){_.push({line:N,reason:"amount is not a number"});return}w.push({line:N,date:x,narration:(f[d]??"").trim(),ref:(p>=0?f[p]??"":"").trim(),debit:C,credit:B})});let D=new Set,R=[],s=[],b=w.filter(f=>f.credit>0&&ct.test(f.narration)&&!fe.test(f.narration));for(let f of w.filter(h=>h.credit>0&&fe.test(h.narration))){let h=Z(`${f.ref} ${f.narration}`),N=w.filter(g=>g.debit===f.credit&&!D.has(g.line)&&I(g.date)<=I(f.date)&&!fe.test(g.narration)),x=h?N.filter(g=>Z(`${g.ref} ${g.narration}`)===h):[],A=(x.length?x:h&&N.some(g=>Z(`${g.ref} ${g.narration}`))?[]:N).sort((g,$)=>I($.date)-I(g.date))[0];if(!A){s.push(f);continue}D.add(A.line);let C=Z(`${A.ref} ${A.narration}`)||`L${A.line}`,B=b.filter(g=>C&&Z(`${g.ref} ${g.narration}`)===C).reduce((g,$)=>g+$.credit,0);R.push({debit:A,reversal:f,channel:ut(A.narration),compensation:B,ref:C})}R.sort((f,h)=>f.debit.line-h.debit.line);let m=f=>`"${f.replace(/"/g,'""')}"`,y=`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
`+R.map(f=>[`S${f.ref}`.slice(0,40),f.debit.date,t.replace(/[^A-Za-z ]+/g," ").trim()||"BANK","OUT",f.channel,z(f.debit.debit),"FAILED",f.reversal.date,f.compensation?z(f.compensation):""].map(m).join(",")).join(`
`)+`
`,v=w.map(f=>f.date).sort().at(-1)??null;return{lines:w.length,last_date:v,pairs:R,unmatched_reversals:s,skipped:_,csv:y}}var ee=e=>Object.fromEntries(Object.entries(e).map(([t,n])=>[t.toLowerCase(),n])),P=e=>(e==null?"":String(e)).trim(),F=e=>/^(\d{4}-\d{2}-\d{2})/.exec(P(e))?.[1]??"";function $e(e){let t=ee(e);return{type:P(t.type).toUpperCase(),mode:P(t.mode).toUpperCase(),amount:P(t.amount),date:F(t.valuedate)||F(t.transactiontimestamp),narration:P(t.narration),reference:P(t.reference),txnId:P(t.txnid)}}function ge(e,t=""){if(Array.isArray(e))return e.flatMap(i=>ge(i,t));if(!e||typeof e!="object")return[];let n=ee(e),a=P(n.fipid)||t,r=n.transactions&&typeof n.transactions=="object"?ee(n.transactions):null;if(r){let i=r.transaction,o=(Array.isArray(i)?i:i?[i]:[]).map(d=>$e(d));return[{masked:P(n.maskedaccnumber),fip:a,bank:"",from:F(r.startdate)||null,to:F(r.enddate)||null,txns:o}]}return Object.values(n).flatMap(i=>ge(i,a))}function pt(e){let t=n=>Object.fromEntries([...n.matchAll(/([A-Za-z:]+)\s*=\s*"([^"]*)"/g)].map(a=>[a[1].replace(/^.*:/,""),a[2].replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">")]));return[...e.matchAll(/<(?:\w+:)?Account\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?Account>/g)].map(n=>{let a=ee(t(n[1])),r=ee(t(/<(?:\w+:)?Transactions\b([^>]*)>/.exec(n[2])?.[1]??"")),i=[...n[2].matchAll(/<(?:\w+:)?Transaction\b([^>]*?)\/?>/g)].map(o=>$e(t(o[1])));return{masked:P(a.maskedaccnumber),fip:"",bank:"",from:F(r.startdate)||null,to:F(r.enddate)||null,txns:i}})}function mt(e){let t=e.replace(/^﻿/,"").trim(),n=t.startsWith("<")?pt(t):ge(JSON.parse(t));if(!n.length)throw new Error("No Account with Transactions found: this does not look like Account Aggregator FI data in the ReBIT deposit schema.");return n}var ft=e=>e.mode==="ATM"&&!/\b(ATM|ATW|NWD|EAW)\b/i.test(e.narration)?`ATM ${e.narration}`:e.mode==="UPI"&&!/\bUPI\b/i.test(e.narration)?`UPI/${e.narration}`:e.narration;function ht(e){let t=a=>`"${a.replace(/"/g,'""')}"`;return`Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.
${e.txns.filter(a=>a.date&&(a.type==="DEBIT"||a.type==="CREDIT")).map(a=>[a.date,ft(a),a.reference||a.txnId,a.type==="DEBIT"?a.amount:"",a.type==="CREDIT"?a.amount:""].map(t).join(",")).join(`
`)}
`}function Oe(e,t){return mt(e).map(n=>({...Q(ht(n),t),account:n}))}function u(e,t="",n=""){let a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a}var te=(e,t)=>fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});function ke(e,t,n){let a=(i,o="")=>{let d=u("p",o,i);return t.append(d),d.scrollIntoView({behavior:"smooth",block:"nearest"}),d},r=new EventSource(`/api/runs/${e}/events`);r.onmessage=i=>{let o=JSON.parse(i.data);if(o.type==="started")a(o.mode==="agent"?`Agent run on TrueForge (${o.model}).`:"Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.");else if(o.type==="session")a(`TrueForge session ${o.id}`,"mono");else if(o.type==="tool")a(`\u2192 ${o.name}`,"mono");else if(o.type==="approval")gt(o,e,t);else if(o.type==="decision")a(o.allow?"\u2713 Allowed":`\u2717 Denied${o.reason?`: ${o.reason}`:""}`,o.allow?"ok":"err");else if(o.type==="done"){r.close();let d=o.cost_usd!=null?` \xB7 model cost $${Number(o.cost_usd).toFixed(4)}`:"";a(o.error?`Stopped: ${o.error}`:`Done in ${Math.round((o.ms??0)/1e3)} s${o.tokens?` \xB7 ${o.tokens.toLocaleString("en-IN")} tokens`:""}${d}. Letters and filings are in the claims desk.`,o.error?"err":"ok"),n?.(o)}}}function gt(e,t,n){let a=u("div","approve"),r=l=>"\u20B9"+Number(l).toLocaleString("en-IN",{maximumFractionDigits:2}),i=e.name==="file_claim"?`File a claim on ${e.args.bank} for ${r(e.args.amount)}`:e.name==="post_ledger_entry"?`Record ${r(e.args.total)} as money owed to you`:e.name;a.append(u("div","tag","Waiting for your approval"),u("b","",i)),e.name==="file_claim"&&e.args.claim_ids&&a.append(u("small","",`Covers ${e.args.claim_ids.join(", ")}`));let o=u("button","btn ok","Allow"),d=u("button","btn deny","Deny"),p=async l=>{o.setAttribute("disabled",""),d.setAttribute("disabled",""),await te(`/api/runs/${t}/approvals/${e.id}`,{allow:l,reason:l?"":"Declined by the account holder"})};o.onclick=()=>p(!0),d.onclick=()=>p(!1);let T=u("div","actions");T.append(o,d),a.append(T),n.append(a),a.scrollIntoView({behavior:"smooth",block:"nearest"})}var xe=`Statement of account (synthetic data)
Account No :,XXXXXXXX4821
Period :,01/11/2026 to 15/12/2026

Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance
01/11/26,SALARY NOV 2026 ACME TRADERS,,01/11/26,,"85,000.00","1,12,400.00"
03/11/26,UPI/631204118812/RAVI KUMAR/ravi@okaxis/rent,631204118812,03/11/26,"18,000.00",,"94,400.00"
04/11/26,ATW-512345XXXXXX1234-S1AN0912-ANDHERI,000411552210,04/11/26,"10,000.00",,"84,400.00"
06/11/26,UPI/631006734512/BIGMART STORE/bigmart@ybl/MERCHANT,631006734512,06/11/26,"2,350.00",,"82,050.00"
07/11/26,IMPS/P2A/631107123456/SUNITA/HDFC,631107123456,07/11/26,"5,000.00",,"77,050.00"
07/11/26,REV-IMPS/P2A/631107123456/SUNITA,631107123456,07/11/26,,"5,000.00","82,050.00"
10/11/26,ACH D- LIC OF INDIA-POLICY 8812,,10/11/26,"4,200.00",,"77,850.00"
12/11/26,ATM WDL REV 000411552210 ANDHERI,000411552210,12/11/26,,"10,000.00","87,850.00"
14/11/26,UPI/631409887766/SHRI GANESH TRADERS/gt@okicici,631409887766,14/11/26,"7,500.00",,"80,350.00"
19/11/26,UPI/REV/631409887766/SHRI GANESH TRADERS,631409887766,19/11/26,,"7,500.00","87,850.00"
20/11/26,UPI/REV/631006734512/BIGMART STORE,631006734512,20/11/26,,"2,350.00","90,200.00"
22/11/26,ATW-512345XXXXXX1234-S1BN0177-POWAI,001122665544,22/11/26,"4,000.00",,"86,200.00"
28/11/26,NWD-512345XXXXXX1234-HDFC0044-BANDRA,002811778899,28/11/26,"2,000.00",,"84,200.00"
29/11/26,ATM WDL REV 002811778899 BANDRA,002811778899,29/11/26,,"2,000.00","86,200.00"
01/12/26,SALARY DEC 2026 ACME TRADERS,,01/12/26,,"85,000.00","1,71,200.00"
03/12/26,ACH D- LIC OF INDIA-POLICY 8812 RETURN,,03/12/26,,"4,200.00","1,75,400.00"
09/12/26,ATM WDL REV 001122665544 POWAI,001122665544,09/12/26,,"4,000.00","1,79,400.00"
12/12/26,TAT COMPENSATION 001122665544,001122665544,12/12/26,,500.00,"1,79,900.00"
`;var Pe=`Statement of account (synthetic data)
Account No :,XXXXXXXX4821
Period :,01/11/2026 to 15/01/2027

Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance
01/11/26,SALARY NOV 2026 ACME TRADERS,,01/11/26,,"85,000.00","1,12,400.00"
03/11/26,UPI/631204118812/RAVI KUMAR/ravi@okaxis/rent,631204118812,03/11/26,"18,000.00",,"94,400.00"
04/11/26,ATW-512345XXXXXX1234-S1AN0912-ANDHERI,000411552210,04/11/26,"10,000.00",,"84,400.00"
06/11/26,UPI/631006734512/BIGMART STORE/bigmart@ybl/MERCHANT,631006734512,06/11/26,"2,350.00",,"82,050.00"
07/11/26,IMPS/P2A/631107123456/SUNITA/HDFC,631107123456,07/11/26,"5,000.00",,"77,050.00"
07/11/26,REV-IMPS/P2A/631107123456/SUNITA,631107123456,07/11/26,,"5,000.00","82,050.00"
10/11/26,ACH D- LIC OF INDIA-POLICY 8812,,10/11/26,"4,200.00",,"77,850.00"
12/11/26,ATM WDL REV 000411552210 ANDHERI,000411552210,12/11/26,,"10,000.00","87,850.00"
14/11/26,UPI/631409887766/SHRI GANESH TRADERS/gt@okicici,631409887766,14/11/26,"7,500.00",,"80,350.00"
19/11/26,UPI/REV/631409887766/SHRI GANESH TRADERS,631409887766,19/11/26,,"7,500.00","87,850.00"
20/11/26,UPI/REV/631006734512/BIGMART STORE,631006734512,20/11/26,,"2,350.00","90,200.00"
22/11/26,ATW-512345XXXXXX1234-S1BN0177-POWAI,001122665544,22/11/26,"4,000.00",,"86,200.00"
28/11/26,NWD-512345XXXXXX1234-HDFC0044-BANDRA,002811778899,28/11/26,"2,000.00",,"84,200.00"
29/11/26,ATM WDL REV 002811778899 BANDRA,002811778899,29/11/26,,"2,000.00","86,200.00"
01/12/26,SALARY DEC 2026 ACME TRADERS,,01/12/26,,"85,000.00","1,71,200.00"
03/12/26,ACH D- LIC OF INDIA-POLICY 8812 RETURN,,03/12/26,,"4,200.00","1,75,400.00"
09/12/26,ATM WDL REV 001122665544 POWAI,001122665544,09/12/26,,"4,000.00","1,79,400.00"
12/12/26,TAT COMPENSATION 001122665544,001122665544,12/12/26,,500.00,"1,79,900.00"
18/12/26,UPI/631812004411/ELECTRICITY BOARD/mseb@okaxis,631812004411,18/12/26,"3,120.00",,"1,76,780.00"
20/12/26,TAT COMPENSATION 000411552210,000411552210,20/12/26,,300.00,"1,77,080.00"
01/01/27,SALARY JAN 2027 ACME TRADERS,,01/01/27,,"85,000.00","2,62,080.00"
15/01/27,ATW-512345XXXXXX1234-S1AN0912-ANDHERI,001501223344,15/01/27,"5,000.00",,"2,57,080.00"
`;var Me={_note:"Synthetic Account Aggregator FI data (ReBIT deposit schema, JSON as an FIU receives it from an AA fetch). Made-up holder, account and transactions; for the Copeybara demo only.",header:{rid:"sandbox-0001",ts:"2026-12-15T09:00:00+05:30",channelId:"copeybara-sandbox"},body:[{fipId:"SBI-FIP-SANDBOX",custId:"demo@sandbox-aa",consentId:"sandbox-consent-0001",fiObjects:[{linkedAccRef:"sandbox-linked-0001",maskedAccNumber:"XXXXXXXX6620",type:"deposit",version:"1.1",Profile:{Holders:{type:"SINGLE",Holder:[{name:"Meera Joshi",nominee:"REGISTERED",ckycCompliance:!0}]}},Summary:{currentBalance:"162201.00",currency:"INR",balanceDateTime:"2026-12-15T09:00:00+05:30",type:"SAVINGS",branch:"PUNE MAIN",status:"ACTIVE"},Transactions:{startDate:"2026-11-01",endDate:"2026-12-15",Transaction:[{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"102000.00",transactionTimestamp:"2026-11-02T10:10:00+05:30",valueDate:"2026-11-02",txnId:"SBI-SBX-0001",narration:"NEFT/SALARY NOV/KESTREL SOFTWARE",reference:"N306260011822"},{type:"DEBIT",mode:"ATM",amount:"5000.00",currentBalance:"97000.00",transactionTimestamp:"2026-11-05T10:11:00+05:30",valueDate:"2026-11-05",txnId:"SBI-SBX-0002",narration:"ATW-416123XXXXXX7788-SBIN0042-PUNE",reference:"000531442290"},{type:"DEBIT",mode:"UPI",amount:"1200.00",currentBalance:"95800.00",transactionTimestamp:"2026-11-09T10:12:00+05:30",valueDate:"2026-11-09",txnId:"SBI-SBX-0003",narration:"UPI/631309221144/ANITA SHAH/anita@oksbi",reference:"631309221144"},{type:"DEBIT",mode:"CARD",amount:"1899.00",currentBalance:"93901.00",transactionTimestamp:"2026-11-12T10:13:00+05:30",valueDate:"2026-11-12",txnId:"SBI-SBX-0004",narration:"POS 416123XXXXXX7788 CROMA KOREGAON",reference:"000412009812"},{type:"CREDIT",mode:"UPI",amount:"1200.00",currentBalance:"95101.00",transactionTimestamp:"2026-11-14T10:14:00+05:30",valueDate:"2026-11-14",txnId:"SBI-SBX-0005",narration:"UPI/REV/631309221144/ANITA SHAH",reference:"631309221144"},{type:"CREDIT",mode:"ATM",amount:"5000.00",currentBalance:"100101.00",transactionTimestamp:"2026-11-18T10:15:00+05:30",valueDate:"2026-11-18",txnId:"SBI-SBX-0006",narration:"ATM WDL REV 000531442290 PUNE",reference:"000531442290"},{type:"DEBIT",mode:"ATM",amount:"3000.00",currentBalance:"97101.00",transactionTimestamp:"2026-11-21T10:16:00+05:30",valueDate:"2026-11-21",txnId:"SBI-SBX-0007",narration:"ATW-416123XXXXXX7788-SBIN0107-BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"159101.00",transactionTimestamp:"2026-12-01T10:17:00+05:30",valueDate:"2026-12-01",txnId:"SBI-SBX-0008",narration:"NEFT/SALARY DEC/KESTREL SOFTWARE",reference:"N335260019034"},{type:"CREDIT",mode:"ATM",amount:"3000.00",currentBalance:"162101.00",transactionTimestamp:"2026-12-02T10:18:00+05:30",valueDate:"2026-12-02",txnId:"SBI-SBX-0009",narration:"ATM WDL REV 000621993310 BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"100.00",currentBalance:"162201.00",transactionTimestamp:"2026-12-04T10:19:00+05:30",valueDate:"2026-12-04",txnId:"SBI-SBX-0010",narration:"TAT COMPENSATION 000621993310",reference:"000621993310"}]}}]}]};var Et={statement:"\u{1F3E6}",aa:"\u{1F517}",loan:"\u{1F3E0}",credit:"\u{1F4CA}",card:"\u{1F4B3}"},re=()=>window.fx,c=e=>document.getElementById(e),Y=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},S=e=>"\u20B9"+(e/100).toLocaleString("en-IN",{maximumFractionDigits:2}),He="ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid",W={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},E=JSON.parse(W.get("copeybara.sources")??"[]"),M=null,j=JSON.parse(W.get("copeybara.filed")??"[]"),V=()=>{W.set("copeybara.sources",JSON.stringify(E)),W.set("copeybara.filed",JSON.stringify(j))},Xe=()=>`${He}
${E.map(e=>e.rows.trim()).filter(Boolean).join(`
`)}
`,Tt={FAILED_PAYMENTS:"\u{1F3E7}",PROPERTY_DOCS:"\u{1F3E0}",CREDIT_REPORT:"\u{1F4CA}",CREDIT_CARD:"\u{1F4B3}"};function ve(e,t,n){let a=Q(e,t);E=E.filter(r=>r.type!=="statement"||r.label.split(" \xB7 ")[0]!==t),E.push({id:`st${Date.now().toString(36)}`,type:"statement",label:`${t} \xB7 ${n} \xB7 ${a.lines} lines, ${a.pairs.length} reversed debits`,rows:a.csv.split(`
`).slice(1).join(`
`)}),V(),U()}function Fe(e,t,n){for(let a of Oe(e,t)){let r=a.account.masked||"account";E=E.filter(i=>!(i.type==="aa"&&i.label.startsWith(`${t} ${r}`))),E.push({id:`aa${Date.now().toString(36)}`,type:"aa",label:`${t} ${r} \xB7 ${n} \xB7 ${a.lines} transactions, ${a.pairs.length} reversed debits`,rows:a.csv.split(`
`).slice(1).join(`
`)})}V(),U()}function we(e,t,n,a,r){let i=`${e==="loan"?"LN":e==="card"?"CC":"CR"}${Date.now().toString(36).toUpperCase()}`,o=Ce({kind:e==="loan"?"PROPERTY":e==="card"?"CARD":"CREDIT",bank:t,date:n,resolved:a,lost:r,today:Y()});c(e).reset(),E.push({id:i,type:e,label:`${t} \xB7 ${e==="loan"?r?"loan closed, papers lost":"loan closed":e==="card"?"card closure asked":"credit report complaint"} ${n}${a?`, put right ${a}`:", not put right yet"}`,rows:o.split(`
`)[1].replace('"CHECK-1"',`"${i}"`)}),V(),U()}function At(){if(!E.length)return"Connect a statement or add a loan or complaint to see what you are owed.";try{return pe(le("my-money.csv",Xe()),Y())}catch(e){if(e instanceof O)return`One of your dates is after today: ${e.message}`;throw e}}function U(){c("sources").replaceChildren(...E.map(l=>{let w=u("li"),_=u("button","x","Remove");return _.onclick=()=>{E=E.filter(D=>D.id!==l.id),V(),U()},w.append(u("span","ic",Et[l.type]??"\u2022"),u("span","",l.label),_),w})),c("nosources").hidden=E.length>0;let t=l=>E.some(w=>l.includes(w.type));for(let[l,w]of[["p-aa",["aa"]],["p-st",["statement"]],["p-docs",["loan","credit","card"]]])document.querySelector(`[data-open="${l}"]`)?.classList.toggle("got",t(w));let n=At(),a=c("found");if(typeof n=="string"){Ue(0),Le(E.length?2:1),c("totalsub").textContent=n,a.replaceChildren(),c("file").hidden=!0,c("others").replaceChildren();return}let r=n.ours.filter(l=>l.due>0),i=r.filter(l=>l.settled_date===null).reduce((l,w)=>l+w.per_day,0);Ue(n.totals.due),c("totalsub").textContent=r.length?`${r.length} claim${r.length===1?"":"s"} on ${new Set(r.map(l=>l.bank)).size===1?"one bank or lender":`${new Set(r.map(l=>l.bank)).size} banks and lenders`}${i?`, growing by ${S(i)} every day`:""}. Worked out on this device by the rule engine.`:"Nothing owed to you in what you connected. Copeybara never claims money that is someone else's.",a.replaceChildren(...[...new Set(r.map(l=>l.bank))].map(l=>{let w=r.filter(R=>R.bank===l),_=u("div","bank"),D=u("div","bt");D.append(u("b","",l),u("span","amt",S(w.reduce((R,s)=>R+s.due,0)))),_.append(D);for(let R of w)_.append(_t(R));return _}));let o=c("others"),d=n.not_ours.map(l=>`${l.ref}: ${l.channel.replace(/_/g," ").toLowerCase()} on ${l.bank}, owed to ${l.owed_to==="PAYEE"?"the person you paid":l.owed_to==="PAYER"?"the payer":"no one the rule names"} (${l.clause}). Not claimed.`),p=n.flags.filter(l=>l.left_out).map(l=>`${l.ref??"a row"}: ${l.code==="UNKNOWN_CHANNEL"?"the statement does not say enough to tell which rule applies (for an auto-debit: was the mandate cancelled first?). Not claimed.":l.reason}`),T=n.ours.filter(l=>l.due===0).map(l=>`${l.ref}: put right in time or already paid. Nothing owed.`);o.replaceChildren(...[...d,...p,...T].map(l=>u("li","",l))),c("others-w").hidden=!o.children.length,c("file").hidden=!r.length,Le(j.length?3:r.length||E.length?2:1),c("file-go").textContent=M?`File ${r.length} claim${r.length===1?"":"s"} with Copeybara`:"Filing runs on the Copeybara server",c("file-go").toggleAttribute("disabled",!M),c("file-note").textContent=M?`${M.model?`The agent runs on TrueForge (${M.model}).`:"TrueForge is not running, so the tools run in order with no model."} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`:"This page is the static version: every figure is real, and each claim has a letter you can send yourself. Run `npm run web` to have the agent file and track them.",Ee()}function Le(e){["fl1","fl2","fl3"].forEach((t,n)=>{let a=document.getElementById(t);a&&(a.classList.toggle("on",n===e-1),a.classList.toggle("done",n<e-1))})}var be=0;function Ue(e){let t=c("total");if(e===be){t.textContent=S(e);return}let n=be,a=performance.now(),r=matchMedia("(prefers-reduced-motion: reduce)").matches;if(e>n&&re()?.play("coin"),be=e,r){t.textContent=S(e);return}let i=o=>{let d=Math.min(1,(o-a)/900),p=1-Math.pow(1-d,3);t.textContent=S(Math.round((n+(e-n)*p)/100)*100),d<1?requestAnimationFrame(i):t.textContent=S(e)};requestAnimationFrame(i)}function _t(e){let t=k.laws[e.law],n=u("div","claim"),a=e.settled_date===null,r=u("div","ch");r.append(u("span","ic",Tt[e.law]??"\u2022"),u("b","",`${t.name}`),u("span","amt",S(e.due))),n.append(r),n.append(u("p","",`${e.ref} \xB7 started ${e.date}, deadline ${e.deadline} \xB7 ${e.days_late} days late \xD7 ${S(e.per_day)}${e.received?`, less ${S(e.received)} paid`:""}${a?" \xB7 still open":""}`)),a&&n.append(u("span","grow",`+${S(e.per_day)} a day`));let i=u("button","link","Letter"),o=u("pre","letter",Ne(De(e),Y(),e));o.hidden=!0,i.onclick=()=>{o.hidden=!o.hidden};let d=u("button","link","Copy");d.onclick=async()=>{try{await navigator.clipboard.writeText(o.textContent??""),d.textContent="Copied"}catch{o.hidden=!1}};let p=u("div","acts");return p.append(i,d),n.append(p,o),n.append(u("small","basis",`${e.clause} \xB7 ${t.id.split(",")[0]} \xB7 source ${e.cite}`)),n}async function Rt(){let e=c("run");e.replaceChildren(),c("file-go").setAttribute("disabled","");let t=`me-${Y()}-${Date.now().toString(36)}.csv`,n=await te("/api/inputs",{name:t,text:Xe()}),a=await n.json();if(!n.ok){e.append(u("p","err",a.error));return}let r=await te("/api/runs",{file:a.file,as_of:Y(),mode:M?.model?"agent":"tools"}),i=await r.json();if(!r.ok){e.append(u("p","err",i.error));return}ke(i.id,e,()=>{j=[...new Set([...j,a.file])],V(),Ee()})}var St=["Filed","Bank has 30 days","Ombudsman open","Paid"];async function Ee(){let e=c("tracker");if(!M){e.replaceChildren(u("p","hint","Claims you file through Copeybara are tracked here: what each bank has paid, what is still owed, and when the RBI Ombudsman route opens."));return}let t=JSON.parse(W.get("copeybara.later")??"null"),n=t?.file??j.at(-1);if(!n){e.replaceChildren(u("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let a=t?t.as_of:Y(),r=await fetch(`/api/followup?file=${encodeURIComponent(n)}${a?`&as_of=${a}`:""}`),i=await r.json();if(i.stop||!r.ok){e.replaceChildren(u("p","err",i.stop??i.error));return}let o=i.cases??[];if(!o.length){e.replaceChildren(u("p","hint","No filed claim matches these records yet."));return}let d=u("p","hint",`As of ${i.as_of}${t?", read from your newer statement":""}: ${S(i.totals.paid_since)} paid since filing, ${S(i.totals.due_now)} still owed.`);e.replaceChildren(d,...o.map(p=>{let T=p.stage==="CLOSED"?3:p.stage==="ESCALATE"||p.stage==="LAPSED"?2:1,l=u("div",`case ${p.stage.toLowerCase()}`),w=u("div","bt");w.append(u("b","",p.bank),u("span","amt",p.stage==="CLOSED"?"Paid":`${S(p.due_now)} owed`));let _=u("ol","steps");return St.forEach((D,R)=>_.append(u("li",R<T?"done":R===T?"now":"",D))),l.append(w,_,u("p","",`Filed ${p.filed_on} (${p.filings.join(", ")}) \xB7 claimed ${S(p.claimed)} \xB7 paid since ${S(p.paid_since)}. ${p.stage==="WAITING"?`Ombudsman route opens ${p.opens}.`:p.stage==="ESCALATE"?`Take it to the RBI Ombudsman by ${p.last_day}: the escalation pack is ready in the claims desk.`:p.stage==="LAPSED"?"The Ombudsman window has passed.":"Closed."}`)),l}))}async function Be(e){let t=Q(e,E.find(o=>o.type==="statement")?.label.split(" \xB7 ")[0]??"BANK"),n=[...t.csv.split(`
`).slice(1).filter(Boolean),...E.filter(o=>o.type!=="statement").map(o=>o.rows)],a=`me-later-${Date.now().toString(36)}.csv`,r=await te("/api/inputs",{name:a,text:`${He}
${n.join(`
`)}
`}),i=await r.json();if(!r.ok){c("tracker").append(u("p","err",i.error));return}W.set("copeybara.later",JSON.stringify({file:i.file,as_of:t.last_date})),Ee()}function ye(e,t){let n=e.files?.[0];n&&(n.text().then(t),e.value="")}function It(){let e=t=>{for(let n=1;n<=4;n++)c(`aa-${n}`).hidden=n!==t};c("aa-otp").onclick=()=>{if(!/^\d{10}$/.test(c("aa-phone").value.trim())){re()?.play("low"),c("aa-phone").focus();return}e(2),c("aa-code").focus()},c("aa-verify").onclick=()=>{if(!/^\d{6}$/.test(c("aa-code").value.trim())){re()?.play("low"),c("aa-code").focus();return}e(3)},c("aa-deny").onclick=()=>{e(1),c("aa-code").value=""},c("aa-allow").onclick=()=>{e(4);let t=c("aa-4"),n=["Consent approved","Statement requested from SBI","Received and read on this device","Checked against the RBI rule card"];t.replaceChildren(),n.forEach((a,r)=>setTimeout(()=>{t.lastElementChild?.classList.add("done"),t.append(u("li","",a)),re()?.play("tick"),r===n.length-1&&setTimeout(()=>{t.lastElementChild?.classList.add("done"),Fe(JSON.stringify(Me),"SBI","Account Aggregator, sandbox"),setTimeout(()=>{e(1),c("aa-code").value="",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},900)},600)},r*550))}}function Ct(){c("st-file").onchange=e=>ye(e.target,t=>{try{ve(t,c("st-bank").value||"My bank","uploaded statement")}catch(n){alert(n.message)}}),c("st-sample").onclick=()=>ve(xe,"HDFC Bank","sample statement, Nov to Dec 2026"),c("loan").onsubmit=e=>{e.preventDefault();let t=n=>c(n).value.trim();we("loan",t("ln-bank"),t("ln-date"),c("ln-open").checked?"":t("ln-done"),c("ln-lost").checked)},c("card").onsubmit=e=>{e.preventDefault();let t=n=>c(n).value.trim();we("card",t("cc-bank"),t("cc-date"),c("cc-open").checked?"":t("cc-done"),!1)};for(let e of document.querySelectorAll(".tile"))e.onclick=()=>{let t=e.dataset.open,n=!c(t).hidden;for(let a of document.querySelectorAll(".panel"))a.hidden=!0;for(let a of document.querySelectorAll(".tile"))a.classList.remove("on");n||(c(t).hidden=!1,e.classList.add("on"))};It(),c("aa-file").onchange=e=>ye(e.target,t=>{try{Fe(t,"My bank","Account Aggregator file")}catch(n){alert(n.message)}}),c("credit").onsubmit=e=>{e.preventDefault();let t=n=>c(n).value.trim();we("credit",t("cr-bank"),t("cr-date"),c("cr-open").checked?"":t("cr-done"),!1)},c("file-go").onclick=Rt,c("later-file").onchange=e=>ye(e.target,Be),c("later-sample").onclick=()=>Be(Pe),c("reset").onclick=()=>{E=[],j=[];try{localStorage.removeItem("copeybara.later")}catch{}V(),U()},c("quick").href=location.pathname.endsWith("/")?"../check/":"/check",fetch("/api/status").then(e=>e.ok?e.json():null).then(e=>{M=e&&"max_rows"in e?{model:e.model}:null,c("later-w").hidden=!M,U()}).catch(()=>U()),U()}Ct();})();
