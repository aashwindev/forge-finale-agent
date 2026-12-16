/* Copeybara phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var ve=`{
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
`,ee=()=>ve;var ge=(...e)=>e.filter(Boolean).join("/"),te=ge;var we=2e3;function ne(e){let t=[],n=[],a="",r=!1;for(let s=0;s<e.length;s++){let o=e[s];r?o==='"'&&e[s+1]==='"'?(a+='"',s++):o==='"'?r=!1:a+=o:o==='"'?r=!0:o===","?(n.push(a),a=""):o===`
`||o==="\r"?(o==="\r"&&e[s+1]===`
`&&s++,n.push(a),a="",n.some(c=>c.trim()!=="")&&t.push(n),n=[]):a+=o}return n.push(a),n.some(s=>s.trim()!=="")&&t.push(n),t}function V(e){if(e==null)return null;let t=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),n=!1;if(/^\(.*\)$/.test(t)&&(n=!0,t=t.slice(1,-1)),t.startsWith("-")&&(n=!n,t=t.slice(1)),!/^\d+(\.\d{1,2})?$/.test(t))return null;let[a,r=""]=t.split("."),s=Number(a)*100+Number(r.padEnd(2,"0"));return n?-s:s}function j(e){let t=e<0?"-":"",n=Math.abs(e);return`${t}${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`}function ae(e,t){let[n,...a]=ne(t);if(!n)throw new Error(`${e} is empty.`);if(a.length>we)throw new Error(`${e} has ${a.length} rows; the limit is ${we}.`);let r=n.map(c=>c.trim()),s=c=>a.some(p=>(p[c]??"").trim()!=="");for(;r.length&&r.at(-1)===""&&!s(r.length-1);)r.pop();if(!r.length)throw new Error(`${e} has no header row.`);let o=r.length===1&&[[";","semicolons"],["	","tabs"]].find(([c])=>r[0].split(c).length>=3);if(o)throw new Error(`${e} is separated by ${o[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return r.forEach((c,p)=>{if(c==="")throw new Error(`${e}: column ${p+1} has no name in the header row.`);if(r.indexOf(c)!==p)throw new Error(`${e}: the header has two columns named "${c}".`)}),a.forEach((c,p)=>{if(c.length>n.length||c.slice(r.length).some(l=>l.trim()!==""))throw new Error(`${re(e,p+1)} has more cells than the header has columns (${r.length}). Check for an unquoted comma.`)}),{file:e,header:r,rows:a}}var re=(e,t)=>`${e}#row=${t}`;var P=JSON.parse(ee(te("","data/rule-card.json"),"utf8")),Q="FAILED_PAYMENTS",Z=e=>e.law??Q,Ue=e=>(e.per_day_inr??P.compensation_per_day_inr)*100,Le=e=>(P.national_holidays??[]).includes(new Date(e*864e5).toISOString().slice(5,10));function He(e,t){if(!t.working_days)return e+t.deadline_days;let n=e;for(let a=t.deadline_days;a>0;){n+=1;let r=((n+4)%7+7)%7;r!==0&&r!==6&&!Le(n)&&(a-=1)}return n}var oe=e=>Z(e)===Q?`Annex ${e.annex}`:`${P.laws[Z(e)].id.split(",")[0]} ${e.annex}`,be={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},Fe=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],O=class extends Error{},ie=/^[A-Za-z0-9\-_/]{1,40}$/,Be=/^[A-Za-z ]{1,40}$/,Ye=/^[A-Za-z0-9_ \-/.]{1,40}$/,M=e=>Ye.test(e)?e:"[withheld]",Xe=e=>e.trim().toLowerCase().replace(/\s+/g," ");function R(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return null;let[n,a,r]=[Number(t[1]),Number(t[2]),Number(t[3])],s=new Date(Date.UTC(n,a-1,r));return s.getUTCFullYear()!==n||s.getUTCMonth()!==a-1||s.getUTCDate()!==r?null:Math.round(s.getTime()/864e5)}var G=e=>new Date(e*864e5).toISOString().slice(0,10);function We(e){let t=new Map;for(let[r,s]of Object.entries(be))for(let o of s)t.set(o,r);let n={};e.header.forEach((r,s)=>{let o=t.get(Xe(r));if(o){if(o in n)throw new O(`two columns hold the same field: ${o} ("${e.header[n[o]]}" and "${r}")`);n[o]=s}});let a=Fe.filter(r=>!(r in n));if(a.length)throw new O(`missing column: ${a.map(r=>`${r} (looked for: ${be[r].join(", ")})`).join("; ")}`);return n}function se(e,t){let n=We(e);if(e.rows.length===0)throw new O(`${e.file} has a header but no data rows`);let a=e.rows.map((i,b)=>{let u=y=>y in n?(i[n[y]]??"").trim():"";return{row:b+1,ref:u("ref"),date:u("date"),bank:u("bank"),direction:u("direction"),channel:u("channel"),amount:u("amount"),status:u("status"),settled:u("settled_date"),comp:u("compensation_paid"),account:u("account"),note:u("note")}}),r=null;for(let i of a)for(let[b,u]of[["date",i.date],["settled_date",i.settled]]){let y=R(u);y!==null&&(r===null||y>r.day)&&(r={day:y,row:i.row,col:b})}let s,o,c=(t??"").trim();if(c){let i=R(c);if(i===null)throw new O(`as_of "${M(c)}" is not a valid YYYY-MM-DD date`);if(r&&i<r.day)throw new O(`as_of ${c} is before ${G(r.day)} (row ${r.row}, ${r.col})`);s=i,o="instruction"}else{if(!r)throw new O("no as_of was given and the file has no valid date to default to");s=r.day,o=`default: latest date in the file (row ${r.row}, ${r.col})`}let p=new Map;for(let i of a)ie.test(i.ref)&&p.set(i.ref,[...p.get(i.ref)??[],i.row]);let l=[],w=[],_=[],T=[];for(let i of a){let b=re(e.file,i.row),u=(W,ke,xe=!0)=>T.push({row:i.row,cite:b,ref:ie.test(i.ref)?i.ref:null,code:W,reason:ke,left_out:xe});if(!ie.test(i.ref)){u("BAD_REF",i.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(p.get(i.ref).length>1){u("DUPLICATE_REF",`ref appears on rows ${p.get(i.ref).join(", ")}`);continue}i.note!==""&&u("NOTE_QUARANTINED",`note quarantined: ${i.note.length} characters withheld from the model; rules unchanged`,!1);let y=i.status.toUpperCase();if(y!=="SUCCESS"&&y!=="FAILED"){u("BAD_STATUS",i.status===""?"no status":`status "${M(i.status)}" is not SUCCESS or FAILED`);continue}if(y==="SUCCESS"){_.push({ref:i.ref,row:i.row,cite:b});continue}let v=i.direction.toUpperCase();if(v!=="OUT"&&v!=="IN"){u("BAD_DIRECTION",i.direction===""?"no direction":`direction "${M(i.direction)}" is not OUT or IN`);continue}let m=i.channel.toUpperCase();if(P.outside_card.includes(m)){u("OUTSIDE_RULE_CARD",`channel ${m} is outside the rule card`);continue}let h=P.channels[m];if(!h){u("UNKNOWN_CHANNEL",i.channel===""?"unknown channel: blank":`unknown channel "${M(i.channel)}"; never guessed`);continue}let I=R(i.date);if(I===null){u("BAD_DATE",i.date===""?"date is blank":`date "${M(i.date)}" is not a valid YYYY-MM-DD date`);continue}let k=V(i.amount);if(k===null||k<=0){u("BAD_AMOUNT",`amount "${M(i.amount)}" is not a positive number`);continue}if(!Be.test(i.bank)){u("BAD_BANK",i.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let E=null;if(i.settled!==""){if(E=R(i.settled),E===null){u("BAD_SETTLED_DATE",`settled_date "${M(i.settled)}" is not a valid YYYY-MM-DD date`);continue}if(E<I){u("SETTLED_BEFORE_TRANSACTION",`settled_date ${i.settled} is before the transaction date ${i.date}`);continue}}let C=0;if(i.comp!==""){let W=V(i.comp);if(W===null||W<0){u("BAD_COMPENSATION_PAID",`compensation_paid "${M(i.comp)}" is not a number of rupees, zero or more`);continue}C=W}let U=i.bank.replace(/\s+/g," ").toUpperCase(),g=h.owed_to[v];if(g==="FLAG"){u("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(g!=="US"){w.push({ref:i.ref,row:i.row,cite:b,bank:U,direction:v,channel:m,owed_to:g,annex:h.annex,clause:oe(h),basis:h.basis});continue}let D=He(I,h);if(h.effective_from&&D<R(h.effective_from)){u("BEFORE_RULE_IN_FORCE",`the deadline ${G(D)} falls before ${h.effective_from}, when ${oe(h)} came into force`);continue}let me=Z(h)===Q;if(me&&E===null&&v==="IN"){u("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let fe=Math.max(0,(E??s)-D),he=Ue(h),X=fe*he,Oe=Math.max(0,X-C),Pe=C>X?"EXCESS":X===0?"NOTHING OWED":C===X?"MATCHED":C===0?"NOT RECEIVED":"SHORT";l.push({ref:i.ref,row:i.row,cite:b,bank:U,direction:v,channel:m,annex:h.annex,clause:oe(h),law:Z(h),basis:h.basis,date:i.date,deadline_days:h.deadline_days,deadline:G(D),per_day:he,settled_date:E===null?null:i.settled,days_late:fe,earned:X,received:C,due:Oe,principal_stuck:me&&E===null?k:0,amount:k,status:Pe,account_last4:/\d{4}$/.test(i.account)?i.account.slice(-4):null})}let S=i=>({earned:i.reduce((b,u)=>b+u.earned,0),received:i.reduce((b,u)=>b+u.received,0),due:i.reduce((b,u)=>b+u.due,0),principal_stuck:i.reduce((b,u)=>b+u.principal_stuck,0)}),N=[...new Set(l.map(i=>i.bank))].sort().map(i=>{let b=l.filter(y=>y.bank===i),u=b.filter(y=>y.due>0);return{bank:i,...S(b),claim_ids:u.map(y=>y.ref),claim_rows:u.map(y=>y.row)}});return{file:e.file,as_of:G(s),as_of_source:o,row_count:a.length,ours:l,not_ours:w,not_failed:_,flags:T,totals:S(l),by_bank:N}}function L(e){let[t,n]=j(Math.abs(e)).split("."),a=t.length<=3?t:`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${t.slice(-3)}`;return`${e<0?"-":""}Rs ${a}${n==="00"?"":`.${n}`}`}var Ve="https://cms.rbi.org.in",je=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,Ge=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),F=e=>{let t=R(e);return t===null?e:new Date(t*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},Ke=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function ze(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"CARD":return{channel:"CREDIT_CARD_CLOSURE",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function ye(e){let{channel:t,direction:n}=ze(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,Ge(e.bank)||"BANK",n,t,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(je).join(",")}
`}var qe={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report",CARD:"closing your credit card"};function _e(e){return e.law==="PROPERTY_DOCS"?"PROPERTY":e.law==="CREDIT_REPORT"?"CREDIT":e.law==="CREDIT_CARD"?"CARD":e.channel==="ATM"?"ATM":e.channel==="NACH_DEBIT_REVOKED"?"MANDATE":e.direction==="IN"?"RECEIVED":"SENT"}function Ee(e,t,n){let a=P.laws[n.law],r={kind:e,today:t},s=n.settled_date===null;return[`To: The Grievance Redressal Officer, ${n.bank}`,`Date: ${F(r.today)}`,`Subject: Compensation due under ${a.id.split(",")[0]} (${a.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${F(n.date)} ${r.kind==="PROPERTY"?"I repaid my loan in full":r.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":r.kind==="CARD"?"I asked you to close my credit card, with no dues outstanding":`${qe[r.kind]} began${n.amount>100?` (amount ${L(n.amount)})`:""}`}. Under ${a.id.split(",")[0]} dated ${F(a.date)}, "${a.title}", ${n.law==="FAILED_PAYMENTS"?`Annex row ${n.annex}`:n.annex}, this had to be put right by ${F(n.deadline)}.`,s?`As of ${F(r.today)} it still has not been.`:`It was put right on ${F(n.settled_date)}.`,`That is ${Ke(n.days_late,"day")} late. At ${L(n.per_day)} per day the compensation is ${L(n.earned)}${n.received?`, of which ${L(n.received)} has been paid`:""}. I request that you credit ${L(n.due)} to my account${s?`, with ${L(n.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,a===P.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${Ve}.`,"","Yours faithfully,","[Your name]","[Account or loan number]","","Figures worked out by Copeybara's rule engine from the dates above. Not legal advice."].filter((o,c,p)=>o!==""||p[c-1]!=="").join(`
`)}var le={date:["date","txn date","transaction date","tran date","value date","value dt","posting date"],narration:["narration","description","particulars","remarks","transaction details","details"],ref:["chq./ref.no.","chq/ref no","ref no","reference","ref no./cheque no.","cheque no","utr","chq no"],debit:["withdrawal amt.","withdrawal","withdrawals","debit","debit amount","dr","withdrawal amount (inr)","withdrawal amt"],credit:["deposit amt.","deposit","deposits","credit","credit amount","cr","deposit amount (inr)","deposit amt"]},de=/\b(REV|REVERSAL|REVERSED|RVSL|RETURN|RET|REFUND|RFND|CHARGEBACK)\b/i,Je=/\b(COMPENSATION|COMP|TAT|PENALTY)\b/i,ce=e=>e.trim().toLowerCase().replace(/\s+/g," ");function Ze(e){let t=e.trim();if(R(t)!==null)return t;let n=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],a=/^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{2}|\d{4})$/.exec(t),r,s,o;if(a)r=+a[1],s=+a[2],o=+a[3];else if(a=/^(\d{1,2})[\-\s]([A-Za-z]{3})[A-Za-z]*[\-\s,]+(\d{2}|\d{4})$/.exec(t)){if(r=+a[1],s=n.indexOf(a[2].toLowerCase())+1,o=+a[3],!s)return null}else return null;o<100&&(o+=2e3);let c=`${o}-${String(s).padStart(2,"0")}-${String(r).padStart(2,"0")}`;return R(c)===null?null:c}function Qe(e){let t=e.toUpperCase();return/\b(ATW|ATM|NWD|EAW|CASH WDL)\b/.test(t)||/ATM\s*W/.test(t)?"ATM":/\bIMPS\b/.test(t)?"IMPS":/\bUPI\b/.test(t)?/\b(MERCHANT|PAY TO MERCHANT|POS|@(PAYTM|YBL|OKAXIS|RAZORPAY|PAYU)\b.*\b(STORE|SHOP|MART|LTD|PVT)\b)/.test(t)?"UPI_MERCHANT":"UPI_P2P":/\bPOS\b/.test(t)?"POS":/\b(ACH|NACH|ECS)\b/.test(t)?"NACH":"UNKNOWN"}var K=e=>(e.match(/\d{6,}/g)??[]).sort((t,n)=>n.length-t.length)[0]??"";function ue(e,t){let n=ne(e.replace(/^﻿/,"")),a=n.findIndex(m=>m.some(h=>le.date.includes(ce(h)))&&m.some(h=>le.narration.includes(ce(h))));if(a<0)throw new Error("No transaction table found: the statement needs a date column and a narration or description column.");let r=n[a].map(ce),s=m=>r.findIndex(h=>le[m].includes(h)),[o,c,p,l,w]=["date","narration","ref","debit","credit"].map(s);if(l<0||w<0)throw new Error("The statement needs separate withdrawal (debit) and deposit (credit) columns.");let _=[],T=[];n.slice(a+1).forEach((m,h)=>{let I=a+h+2,k=Ze(m[o]??""),E=g=>{let D=(m[g]??"").trim();return D===""?0:V(D)},C=E(l),U=E(w);if(!k){m.some(g=>g.trim())&&T.push({line:I,reason:"no transaction date"});return}if(C===null||U===null){T.push({line:I,reason:"amount is not a number"});return}_.push({line:I,date:k,narration:(m[c]??"").trim(),ref:(p>=0?m[p]??"":"").trim(),debit:C,credit:U})});let S=new Set,N=[],i=[],b=_.filter(m=>m.credit>0&&Je.test(m.narration)&&!de.test(m.narration));for(let m of _.filter(h=>h.credit>0&&de.test(h.narration))){let h=K(`${m.ref} ${m.narration}`),I=_.filter(g=>g.debit===m.credit&&!S.has(g.line)&&R(g.date)<=R(m.date)&&!de.test(g.narration)),k=h?I.filter(g=>K(`${g.ref} ${g.narration}`)===h):[],E=(k.length?k:h&&I.some(g=>K(`${g.ref} ${g.narration}`))?[]:I).sort((g,D)=>R(D.date)-R(g.date))[0];if(!E){i.push(m);continue}S.add(E.line);let C=K(`${E.ref} ${E.narration}`)||`L${E.line}`,U=b.filter(g=>C&&K(`${g.ref} ${g.narration}`)===C).reduce((g,D)=>g+D.credit,0);N.push({debit:E,reversal:m,channel:Qe(E.narration),compensation:U,ref:C})}N.sort((m,h)=>m.debit.line-h.debit.line);let u=m=>`"${m.replace(/"/g,'""')}"`,y=`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
`+N.map(m=>[`S${m.ref}`.slice(0,40),m.debit.date,t.replace(/[^A-Za-z ]+/g," ").trim()||"BANK","OUT",m.channel,j(m.debit.debit),"FAILED",m.reversal.date,m.compensation?j(m.compensation):""].map(u).join(",")).join(`
`)+`
`,v=_.map(m=>m.date).sort().at(-1)??null;return{lines:_.length,last_date:v,pairs:N,unmatched_reversals:i,skipped:T,csv:y}}function d(e,t="",n=""){let a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a}var z=(e,t)=>fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});function Te(e,t,n){let a=(s,o="")=>{let c=d("p",o,s);return t.append(c),c.scrollIntoView({behavior:"smooth",block:"nearest"}),c},r=new EventSource(`/api/runs/${e}/events`);r.onmessage=s=>{let o=JSON.parse(s.data);if(o.type==="started")a(o.mode==="agent"?`Agent run on TrueForge (${o.model}).`:"Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.");else if(o.type==="session")a(`TrueForge session ${o.id}`,"mono");else if(o.type==="tool")a(`\u2192 ${o.name}`,"mono");else if(o.type==="approval")et(o,e,t);else if(o.type==="decision")a(o.allow?"\u2713 Allowed":`\u2717 Denied${o.reason?`: ${o.reason}`:""}`,o.allow?"ok":"err");else if(o.type==="done"){r.close();let c=o.cost_usd!=null?` \xB7 model cost $${Number(o.cost_usd).toFixed(4)}`:"";a(o.error?`Stopped: ${o.error}`:`Done in ${Math.round((o.ms??0)/1e3)} s${o.tokens?` \xB7 ${o.tokens.toLocaleString("en-IN")} tokens`:""}${c}. Letters and filings are in the claims desk.`,o.error?"err":"ok"),n?.(o)}}}function et(e,t,n){let a=d("div","approve"),r=w=>"\u20B9"+Number(w).toLocaleString("en-IN",{maximumFractionDigits:2}),s=e.name==="file_claim"?`File a claim on ${e.args.bank} for ${r(e.args.amount)}`:e.name==="post_ledger_entry"?`Record ${r(e.args.total)} as money owed to you`:e.name;a.append(d("div","tag","Waiting for your approval"),d("b","",s)),e.name==="file_claim"&&e.args.claim_ids&&a.append(d("small","",`Covers ${e.args.claim_ids.join(", ")}`));let o=d("button","btn ok","Allow"),c=d("button","btn deny","Deny"),p=async w=>{o.setAttribute("disabled",""),c.setAttribute("disabled",""),await z(`/api/runs/${t}/approvals/${e.id}`,{allow:w,reason:w?"":"Declined by the account holder"})};o.onclick=()=>p(!0),c.onclick=()=>p(!1);let l=d("div","actions");l.append(o,c),a.append(l),n.append(a),a.scrollIntoView({behavior:"smooth",block:"nearest"})}var Re=`Statement of account (synthetic data)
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
`;var Ae=`Statement of account (synthetic data)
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
`;var f=e=>document.getElementById(e),B=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},$=e=>"\u20B9"+(e/100).toLocaleString("en-IN",{maximumFractionDigits:2}),Ie="ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid",Y={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},A=JSON.parse(Y.get("copeybara.sources")??"[]"),x=null,q=JSON.parse(Y.get("copeybara.filed")??"[]"),J=()=>{Y.set("copeybara.sources",JSON.stringify(A)),Y.set("copeybara.filed",JSON.stringify(q))},De=()=>`${Ie}
${A.map(e=>e.rows.trim()).filter(Boolean).join(`
`)}
`,at={FAILED_PAYMENTS:"\u{1F4B3}",PROPERTY_DOCS:"\u{1F3E0}",CREDIT_REPORT:"\u{1F4CA}"};function Se(e,t,n){let a=ue(e,t);A=A.filter(r=>r.type!=="statement"||r.label.split(" \xB7 ")[0]!==t),A.push({id:`st${Date.now().toString(36)}`,type:"statement",label:`${t} \xB7 ${n} \xB7 ${a.lines} lines, ${a.pairs.length} reversed debits`,rows:a.csv.split(`
`).slice(1).join(`
`)}),J(),H()}function Ce(e,t,n,a,r){let s=`${e==="loan"?"LN":"CR"}${Date.now().toString(36).toUpperCase()}`,o=ye({kind:e==="loan"?"PROPERTY":"CREDIT",bank:t,date:n,resolved:a,lost:r,today:B()});f(e).reset(),A.push({id:s,type:e,label:`${t} \xB7 ${e==="loan"?r?"loan closed, papers lost":"loan closed":"credit report complaint"} ${n}${a?`, put right ${a}`:", not put right yet"}`,rows:o.split(`
`)[1].replace('"CHECK-1"',`"${s}"`)}),J(),H()}function rt(){if(!A.length)return"Connect a statement or add a loan or complaint to see what you are owed.";try{return se(ae("my-money.csv",De()),B())}catch(e){if(e instanceof O)return`One of your dates is after today: ${e.message}`;throw e}}function H(){f("sources").replaceChildren(...A.map(l=>{let w=d("li"),_=d("button","x","Remove");return _.onclick=()=>{A=A.filter(T=>T.id!==l.id),J(),H()},w.append(d("span","ic",l.type==="statement"?"\u{1F3E6}":l.type==="loan"?"\u{1F3E0}":"\u{1F4CA}"),d("span","",l.label),_),w})),f("nosources").hidden=A.length>0;let t=rt(),n=f("found");if(typeof t=="string"){f("total").textContent="\u20B90",f("totalsub").textContent=t,n.replaceChildren(),f("file").hidden=!0,f("others").replaceChildren();return}let a=t.ours.filter(l=>l.due>0),r=a.filter(l=>l.settled_date===null).reduce((l,w)=>l+w.per_day,0);f("total").textContent=$(t.totals.due),f("totalsub").textContent=a.length?`${a.length} claim${a.length===1?"":"s"} on ${new Set(a.map(l=>l.bank)).size===1?"one bank or lender":`${new Set(a.map(l=>l.bank)).size} banks and lenders`}${r?`, growing by ${$(r)} every day`:""}. Worked out on this device by the rule engine.`:"Nothing owed to you in what you connected. Copeybara never claims money that is someone else's.",n.replaceChildren(...[...new Set(a.map(l=>l.bank))].map(l=>{let w=a.filter(S=>S.bank===l),_=d("div","bank"),T=d("div","bt");T.append(d("b","",l),d("span","amt",$(w.reduce((S,N)=>S+N.due,0)))),_.append(T);for(let S of w)_.append(ot(S));return _}));let s=f("others"),o=t.not_ours.map(l=>`${l.ref}: ${l.channel.replace(/_/g," ").toLowerCase()} on ${l.bank}, owed to ${l.owed_to==="PAYEE"?"the person you paid":l.owed_to==="PAYER"?"the payer":"no one the rule names"} (${l.clause}). Not claimed.`),c=t.flags.filter(l=>l.left_out).map(l=>`${l.ref??"a row"}: ${l.code==="UNKNOWN_CHANNEL"?"the statement does not say enough to tell which rule applies (for an auto-debit: was the mandate cancelled first?). Not claimed.":l.reason}`),p=t.ours.filter(l=>l.due===0).map(l=>`${l.ref}: put right in time or already paid. Nothing owed.`);s.replaceChildren(...[...o,...c,...p].map(l=>d("li","",l))),f("others-w").hidden=!s.children.length,f("file").hidden=!a.length,f("file-go").textContent=x?`File ${a.length} claim${a.length===1?"":"s"} with Copeybara`:"Filing runs on the Copeybara server",f("file-go").toggleAttribute("disabled",!x),f("file-note").textContent=x?`${x.model?`The agent runs on TrueForge (${x.model}).`:"TrueForge is not running, so the tools run in order with no model."} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`:"This page is the static version: every figure is real, and each claim has a letter you can send yourself. Run `npm run web` to have the agent file and track them.",pe()}function ot(e){let t=P.laws[e.law],n=d("div","claim"),a=e.settled_date===null,r=d("div","ch");r.append(d("span","ic",at[e.law]??"\u2022"),d("b","",`${t.name}`),d("span","amt",$(e.due))),n.append(r),n.append(d("p","",`${e.ref} \xB7 started ${e.date}, deadline ${e.deadline} \xB7 ${e.days_late} days late \xD7 ${$(e.per_day)}${e.received?`, less ${$(e.received)} paid`:""}${a?" \xB7 still open":""}`)),a&&n.append(d("span","grow",`+${$(e.per_day)} a day`));let s=d("button","link","Letter"),o=d("pre","letter",Ee(_e(e),B(),e));o.hidden=!0,s.onclick=()=>{o.hidden=!o.hidden};let c=d("button","link","Copy");c.onclick=async()=>{try{await navigator.clipboard.writeText(o.textContent??""),c.textContent="Copied"}catch{o.hidden=!1}};let p=d("div","acts");return p.append(s,c),n.append(p,o),n.append(d("small","basis",`${e.clause} \xB7 ${t.id.split(",")[0]} \xB7 source ${e.cite}`)),n}async function it(){let e=f("run");e.replaceChildren(),f("file-go").setAttribute("disabled","");let t=`me-${B()}-${Date.now().toString(36)}.csv`,n=await z("/api/inputs",{name:t,text:De()}),a=await n.json();if(!n.ok){e.append(d("p","err",a.error));return}let r=await z("/api/runs",{file:a.file,as_of:B(),mode:x?.model?"agent":"tools"}),s=await r.json();if(!r.ok){e.append(d("p","err",s.error));return}Te(s.id,e,()=>{q=[...new Set([...q,a.file])],J(),pe()})}var st=["Filed","Bank has 30 days","Ombudsman open","Paid"];async function pe(){let e=f("tracker");if(!x){e.replaceChildren(d("p","hint","Claims you file through Copeybara are tracked here: what each bank has paid, what is still owed, and when the RBI Ombudsman route opens."));return}let t=JSON.parse(Y.get("copeybara.later")??"null"),n=t?.file??q.at(-1);if(!n){e.replaceChildren(d("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let a=t?t.as_of:B(),r=await fetch(`/api/followup?file=${encodeURIComponent(n)}${a?`&as_of=${a}`:""}`),s=await r.json();if(s.stop||!r.ok){e.replaceChildren(d("p","err",s.stop??s.error));return}let o=s.cases??[];if(!o.length){e.replaceChildren(d("p","hint","No filed claim matches these records yet."));return}let c=d("p","hint",`As of ${s.as_of}${t?", read from your newer statement":""}: ${$(s.totals.paid_since)} paid since filing, ${$(s.totals.due_now)} still owed.`);e.replaceChildren(c,...o.map(p=>{let l=p.stage==="CLOSED"?3:p.stage==="ESCALATE"||p.stage==="LAPSED"?2:1,w=d("div",`case ${p.stage.toLowerCase()}`),_=d("div","bt");_.append(d("b","",p.bank),d("span","amt",p.stage==="CLOSED"?"Paid":`${$(p.due_now)} owed`));let T=d("ol","steps");return st.forEach((S,N)=>T.append(d("li",N<l?"done":N===l?"now":"",S))),w.append(_,T,d("p","",`Filed ${p.filed_on} (${p.filings.join(", ")}) \xB7 claimed ${$(p.claimed)} \xB7 paid since ${$(p.paid_since)}. ${p.stage==="WAITING"?`Ombudsman route opens ${p.opens}.`:p.stage==="ESCALATE"?`Take it to the RBI Ombudsman by ${p.last_day}: the escalation pack is ready in the claims desk.`:p.stage==="LAPSED"?"The Ombudsman window has passed.":"Closed."}`)),w}))}async function $e(e){let t=ue(e,A.find(o=>o.type==="statement")?.label.split(" \xB7 ")[0]??"BANK"),n=[...t.csv.split(`
`).slice(1).filter(Boolean),...A.filter(o=>o.type!=="statement").map(o=>o.rows)],a=`me-later-${Date.now().toString(36)}.csv`,r=await z("/api/inputs",{name:a,text:`${Ie}
${n.join(`
`)}
`}),s=await r.json();if(!r.ok){f("tracker").append(d("p","err",s.error));return}Y.set("copeybara.later",JSON.stringify({file:s.file,as_of:t.last_date})),pe()}function Ne(e,t){let n=e.files?.[0];n&&(n.text().then(t),e.value="")}function lt(){f("st-file").onchange=e=>Ne(e.target,t=>{try{Se(t,f("st-bank").value||"My bank","uploaded statement")}catch(n){alert(n.message)}}),f("st-sample").onclick=()=>Se(Re,"HDFC Bank","sample statement, Nov to Dec 2026"),f("loan").onsubmit=e=>{e.preventDefault();let t=n=>f(n).value.trim();Ce("loan",t("ln-bank"),t("ln-date"),f("ln-open").checked?"":t("ln-done"),f("ln-lost").checked)},f("credit").onsubmit=e=>{e.preventDefault();let t=n=>f(n).value.trim();Ce("credit",t("cr-bank"),t("cr-date"),f("cr-open").checked?"":t("cr-done"),!1)},f("file-go").onclick=it,f("later-file").onchange=e=>Ne(e.target,$e),f("later-sample").onclick=()=>$e(Ae),f("reset").onclick=()=>{A=[],q=[];try{localStorage.removeItem("copeybara.later")}catch{}J(),H()},f("quick").href=location.pathname.endsWith("/")?"../check/":"/check",fetch("/api/status").then(e=>e.ok?e.json():null).then(e=>{x=e&&"max_rows"in e?{model:e.model}:null,f("later-w").hidden=!x,H()}).catch(()=>H()),H()}lt();})();
