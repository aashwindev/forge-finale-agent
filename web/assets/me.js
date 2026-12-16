/* Copeybara phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var lt=`{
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
`,he=()=>lt;var je=(...e)=>e.filter(Boolean).join("/"),ge=je;var Ye=2e3;function be(e){let n=[],a=[],t="",o=!1;for(let r=0;r<e.length;r++){let i=e[r];o?i==='"'&&e[r+1]==='"'?(t+='"',r++):i==='"'?o=!1:t+=i:i==='"'?o=!0:i===","?(a.push(t),t=""):i===`
`||i==="\r"?(i==="\r"&&e[r+1]===`
`&&r++,a.push(t),t="",a.some(s=>s.trim()!=="")&&n.push(a),a=[]):t+=i}return a.push(t),a.some(r=>r.trim()!=="")&&n.push(a),n}function ne(e){if(e==null)return null;let n=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),a=!1;if(/^\(.*\)$/.test(n)&&(a=!0,n=n.slice(1,-1)),n.startsWith("-")&&(a=!a,n=n.slice(1)),!/^\d+(\.\d{1,2})?$/.test(n))return null;let[t,o=""]=n.split("."),r=Number(t)*100+Number(o.padEnd(2,"0"));return a?-r:r}function ae(e){let n=e<0?"-":"",a=Math.abs(e);return`${n}${Math.floor(a/100)}.${String(a%100).padStart(2,"0")}`}function oe(e,n){let[a,...t]=be(n);if(!a)throw new Error(`${e} is empty.`);if(t.length>Ye)throw new Error(`${e} has ${t.length} rows; the limit is ${Ye}.`);let o=a.map(s=>s.trim()),r=s=>t.some(c=>(c[s]??"").trim()!=="");for(;o.length&&o.at(-1)===""&&!r(o.length-1);)o.pop();if(!o.length)throw new Error(`${e} has no header row.`);let i=o.length===1&&[[";","semicolons"],["	","tabs"]].find(([s])=>o[0].split(s).length>=3);if(i)throw new Error(`${e} is separated by ${i[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return o.forEach((s,c)=>{if(s==="")throw new Error(`${e}: column ${c+1} has no name in the header row.`);if(o.indexOf(s)!==c)throw new Error(`${e}: the header has two columns named "${s}".`)}),t.forEach((s,c)=>{if(s.length>a.length||s.slice(o.length).some(h=>h.trim()!==""))throw new Error(`${we(e,c+1)} has more cells than the header has columns (${o.length}). Check for an unquoted comma.`)}),{file:e,header:o,rows:t}}var we=(e,n)=>`${e}#row=${n}`;var v=JSON.parse(he(ge("","data/rule-card.json"),"utf8")),ce="FAILED_PAYMENTS",le=e=>e.law??ce,dt=e=>(e.per_day_inr??v.compensation_per_day_inr)*100,ut=e=>(v.national_holidays??[]).includes(new Date(e*864e5).toISOString().slice(5,10));function pt(e,n){if(!n.working_days)return e+n.deadline_days;let a=e;for(let t=n.deadline_days;t>0;){a+=1;let o=((a+4)%7+7)%7;o!==0&&o!==6&&!ut(a)&&(t-=1)}return a}var ye=e=>le(e)===ce?`Annex ${e.annex}`:`${v.laws[le(e)].id.split(",")[0]} ${e.annex}`,We={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},mt=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],P=class extends Error{},Ae=/^[A-Za-z0-9\-_/]{1,40}$/,ft=/^[A-Za-z ]{1,40}$/,ht=/^[A-Za-z0-9_ \-/.]{1,40}$/,Y=e=>ht.test(e)?e:"[withheld]",gt=e=>e.trim().toLowerCase().replace(/\s+/g," ");function $(e){let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!n)return null;let[a,t,o]=[Number(n[1]),Number(n[2]),Number(n[3])],r=new Date(Date.UTC(a,t-1,o));return r.getUTCFullYear()!==a||r.getUTCMonth()!==t-1||r.getUTCDate()!==o?null:Math.round(r.getTime()/864e5)}var W=e=>new Date(e*864e5).toISOString().slice(0,10);function bt(e){let n=new Map;for(let[o,r]of Object.entries(We))for(let i of r)n.set(i,o);let a={};e.header.forEach((o,r)=>{let i=n.get(gt(o));if(i){if(i in a)throw new P(`two columns hold the same field: ${i} ("${e.header[a[i]]}" and "${o}")`);a[i]=r}});let t=mt.filter(o=>!(o in a));if(t.length)throw new P(`missing column: ${t.map(o=>`${o} (looked for: ${We[o].join(", ")})`).join("; ")}`);return a}function re(e,n){let a=bt(e);if(e.rows.length===0)throw new P(`${e.file} has a header but no data rows`);let t=e.rows.map((d,A)=>{let g=y=>y in a?(d[a[y]]??"").trim():"";return{row:A+1,ref:g("ref"),date:g("date"),bank:g("bank"),direction:g("direction"),channel:g("channel"),amount:g("amount"),status:g("status"),settled:g("settled_date"),comp:g("compensation_paid"),account:g("account"),note:g("note")}}),o=null;for(let d of t)for(let[A,g]of[["date",d.date],["settled_date",d.settled]]){let y=$(g);y!==null&&(o===null||y>o.day)&&(o={day:y,row:d.row,col:A})}let r,i,s=(n??"").trim();if(s){let d=$(s);if(d===null)throw new P(`as_of "${Y(s)}" is not a valid YYYY-MM-DD date`);if(o&&d<o.day)throw new P(`as_of ${s} is before ${W(o.day)} (row ${o.row}, ${o.col})`);r=d,i="instruction"}else{if(!o)throw new P("no as_of was given and the file has no valid date to default to");r=o.day,i=`default: latest date in the file (row ${o.row}, ${o.col})`}let c=new Map;for(let d of t)Ae.test(d.ref)&&c.set(d.ref,[...c.get(d.ref)??[],d.row]);let h=[],f=[],u=[],E=[];for(let d of t){let A=we(e.file,d.row),g=(te,it,st=!0)=>E.push({row:d.row,cite:A,ref:Ae.test(d.ref)?d.ref:null,code:te,reason:it,left_out:st});if(!Ae.test(d.ref)){g("BAD_REF",d.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(c.get(d.ref).length>1){g("DUPLICATE_REF",`ref appears on rows ${c.get(d.ref).join(", ")}`);continue}d.note!==""&&g("NOTE_QUARANTINED",`note quarantined: ${d.note.length} characters withheld from the model; rules unchanged`,!1);let y=d.status.toUpperCase();if(y!=="SUCCESS"&&y!=="FAILED"){g("BAD_STATUS",d.status===""?"no status":`status "${Y(d.status)}" is not SUCCESS or FAILED`);continue}if(y==="SUCCESS"){u.push({ref:d.ref,row:d.row,cite:A});continue}let w=d.direction.toUpperCase();if(w!=="OUT"&&w!=="IN"){g("BAD_DIRECTION",d.direction===""?"no direction":`direction "${Y(d.direction)}" is not OUT or IN`);continue}let p=d.channel.toUpperCase();if(v.outside_card.includes(p)){g("OUTSIDE_RULE_CARD",`channel ${p} is outside the rule card`);continue}let b=v.channels[p];if(!b){g("UNKNOWN_CHANNEL",d.channel===""?"unknown channel: blank":`unknown channel "${Y(d.channel)}"; never guessed`);continue}let C=$(d.date);if(C===null){g("BAD_DATE",d.date===""?"date is blank":`date "${Y(d.date)}" is not a valid YYYY-MM-DD date`);continue}let N=ne(d.amount);if(N===null||N<=0){g("BAD_AMOUNT",`amount "${Y(d.amount)}" is not a positive number`);continue}if(!ft.test(d.bank)){g("BAD_BANK",d.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let D=null;if(d.settled!==""){if(D=$(d.settled),D===null){g("BAD_SETTLED_DATE",`settled_date "${Y(d.settled)}" is not a valid YYYY-MM-DD date`);continue}if(D<C){g("SETTLED_BEFORE_TRANSACTION",`settled_date ${d.settled} is before the transaction date ${d.date}`);continue}}let O=0;if(d.comp!==""){let te=ne(d.comp);if(te===null||te<0){g("BAD_COMPENSATION_PAID",`compensation_paid "${Y(d.comp)}" is not a number of rupees, zero or more`);continue}O=te}let G=d.bank.replace(/\s+/g," ").toUpperCase(),_=b.owed_to[w];if(_==="FLAG"){g("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(_!=="US"){f.push({ref:d.ref,row:d.row,cite:A,bank:G,direction:w,channel:p,owed_to:_,annex:b.annex,clause:ye(b),basis:b.basis});continue}let L=pt(C,b);if(b.effective_from&&L<$(b.effective_from)){g("BEFORE_RULE_IN_FORCE",`the deadline ${W(L)} falls before ${b.effective_from}, when ${ye(b)} came into force`);continue}let He=le(b)===ce;if(He&&D===null&&w==="IN"){g("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let Fe=Math.max(0,(D??r)-L),Xe=dt(b),ee=Fe*Xe,ot=Math.max(0,ee-O),rt=O>ee?"EXCESS":ee===0?"NOTHING OWED":O===ee?"MATCHED":O===0?"NOT RECEIVED":"SHORT";h.push({ref:d.ref,row:d.row,cite:A,bank:G,direction:w,channel:p,annex:b.annex,clause:ye(b),law:le(b),basis:b.basis,date:d.date,deadline_days:b.deadline_days,deadline:W(L),per_day:Xe,settled_date:D===null?null:d.settled,days_late:Fe,earned:ee,received:O,due:ot,principal_stuck:He&&D===null?N:0,amount:N,status:rt,account_last4:/\d{4}$/.test(d.account)?d.account.slice(-4):null})}let T=d=>({earned:d.reduce((A,g)=>A+g.earned,0),received:d.reduce((A,g)=>A+g.received,0),due:d.reduce((A,g)=>A+g.due,0),principal_stuck:d.reduce((A,g)=>A+g.principal_stuck,0)}),I=[...new Set(h.map(d=>d.bank))].sort().map(d=>{let A=h.filter(y=>y.bank===d),g=A.filter(y=>y.due>0);return{bank:d,...T(A),claim_ids:g.map(y=>y.ref),claim_rows:g.map(y=>y.row)}});return{file:e.file,as_of:W(r),as_of_source:i,row_count:t.length,ours:h,not_ours:f,not_failed:u,flags:E,totals:T(h),by_bank:I}}function K(e){let[n,a]=ae(Math.abs(e)).split("."),t=n.length<=3?n:`${n.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${n.slice(-3)}`;return`${e<0?"-":""}Rs ${t}${a==="00"?"":`.${a}`}`}var wt="https://cms.rbi.org.in",yt=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,At=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),J=e=>{let n=$(e);return n===null?e:new Date(n*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},Et=(e,n)=>`${e} ${n}${e===1?"":"s"}`;function Tt(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"CARD":return{channel:"CREDIT_CARD_CLOSURE",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function Ve(e){let{channel:n,direction:a}=Tt(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,At(e.bank)||"BANK",a,n,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(yt).join(",")}
`}var _t={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report",CARD:"closing your credit card"};function Ee(e){return e.law==="PROPERTY_DOCS"?"PROPERTY":e.law==="CREDIT_REPORT"?"CREDIT":e.law==="CREDIT_CARD"?"CARD":e.channel==="ATM"?"ATM":e.channel==="NACH_DEBIT_REVOKED"?"MANDATE":e.direction==="IN"?"RECEIVED":"SENT"}function Te(e,n,a){let t=v.laws[a.law],o={kind:e,today:n},r=a.settled_date===null;return[`To: The Grievance Redressal Officer, ${a.bank}`,`Date: ${J(o.today)}`,`Subject: Compensation due under ${t.id.split(",")[0]} (${t.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${J(a.date)} ${o.kind==="PROPERTY"?"I repaid my loan in full":o.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":o.kind==="CARD"?"I asked you to close my credit card, with no dues outstanding":`${_t[o.kind]} began${a.amount>100?` (amount ${K(a.amount)})`:""}`}. Under ${t.id.split(",")[0]} dated ${J(t.date)}, "${t.title}", ${a.law==="FAILED_PAYMENTS"?`Annex row ${a.annex}`:a.annex}, this had to be put right by ${J(a.deadline)}.`,r?`As of ${J(o.today)} it still has not been.`:`It was put right on ${J(a.settled_date)}.`,`That is ${Et(a.days_late,"day")} late. At ${K(a.per_day)} per day the compensation is ${K(a.earned)}${a.received?`, of which ${K(a.received)} has been paid`:""}. I request that you credit ${K(a.due)} to my account${r?`, with ${K(a.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,t===v.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${wt}.`,"","Yours faithfully,","[Your name]","[Account or loan number]","","Figures worked out by Copeybara's rule engine from the dates above. Not legal advice."].filter((i,s,c)=>i!==""||c[s-1]!=="").join(`
`)}var _e={date:["date","txn date","transaction date","tran date","value date","value dt","posting date"],narration:["narration","description","particulars","remarks","transaction details","details"],ref:["chq./ref.no.","chq/ref no","ref no","reference","ref no./cheque no.","cheque no","utr","chq no"],debit:["withdrawal amt.","withdrawal","withdrawals","debit","debit amount","dr","withdrawal amount (inr)","withdrawal amt"],credit:["deposit amt.","deposit","deposits","credit","credit amount","cr","deposit amount (inr)","deposit amt"]},Re=/\b(REV|REVERSAL|REVERSED|RVSL|RETURN|RET|REFUND|RFND|CHARGEBACK)\b/i,Rt=/\b(COMPENSATION|COMP|TAT|PENALTY)\b/i,Se=e=>e.trim().toLowerCase().replace(/\s+/g," ");function Ie(e){let n=e.trim();if($(n)!==null)return n;let a=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],t=/^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{2}|\d{4})$/.exec(n),o,r,i;if(t)o=+t[1],r=+t[2],i=+t[3];else if(t=/^(\d{1,2})[\-\s]([A-Za-z]{3})[A-Za-z]*[\-\s,]+(\d{2}|\d{4})$/.exec(n)){if(o=+t[1],r=a.indexOf(t[2].toLowerCase())+1,i=+t[3],!r)return null}else return null;i<100&&(i+=2e3);let s=`${i}-${String(r).padStart(2,"0")}-${String(o).padStart(2,"0")}`;return $(s)===null?null:s}function St(e){let n=e.toUpperCase();return/\b(ATW|ATM|NWD|EAW|CASH WDL)\b/.test(n)||/ATM\s*W/.test(n)?"ATM":/\bIMPS\b/.test(n)?"IMPS":/\bUPI\b/.test(n)?/\b(MERCHANT|PAY TO MERCHANT|POS|@(PAYTM|YBL|OKAXIS|RAZORPAY|PAYU)\b.*\b(STORE|SHOP|MART|LTD|PVT)\b)/.test(n)?"UPI_MERCHANT":"UPI_P2P":/\bPOS\b/.test(n)?"POS":/\b(ACH|NACH|ECS)\b/.test(n)?"NACH":"UNKNOWN"}var ie=e=>(e.match(/\d{6,}/g)??[]).sort((n,a)=>a.length-n.length)[0]??"";function q(e,n){let a=be(e.replace(/^﻿/,"")),t=a.findIndex(p=>p.some(b=>_e.date.includes(Se(b)))&&p.some(b=>_e.narration.includes(Se(b))));if(t<0)throw new Error("No transaction table found: the statement needs a date column and a narration or description column.");let o=a[t].map(Se),r=p=>o.findIndex(b=>_e[p].includes(b)),[i,s,c,h,f]=["date","narration","ref","debit","credit"].map(r);if(h<0||f<0)throw new Error("The statement needs separate withdrawal (debit) and deposit (credit) columns.");let u=[],E=[];a.slice(t+1).forEach((p,b)=>{let C=t+b+2,N=Ie(p[i]??""),D=_=>{let L=(p[_]??"").trim();return L===""?0:ne(L)},O=D(h),G=D(f);if(!N){p.some(_=>_.trim())&&E.push({line:C,reason:"no transaction date"});return}if(O===null||G===null){E.push({line:C,reason:"amount is not a number"});return}u.push({line:C,date:N,narration:(p[s]??"").trim(),ref:(c>=0?p[c]??"":"").trim(),debit:O,credit:G})});let T=new Set,I=[],d=[],A=u.filter(p=>p.credit>0&&Rt.test(p.narration)&&!Re.test(p.narration));for(let p of u.filter(b=>b.credit>0&&Re.test(b.narration))){let b=ie(`${p.ref} ${p.narration}`),C=u.filter(_=>_.debit===p.credit&&!T.has(_.line)&&$(_.date)<=$(p.date)&&!Re.test(_.narration)),N=b?C.filter(_=>ie(`${_.ref} ${_.narration}`)===b):[],D=(N.length?N:b&&C.some(_=>ie(`${_.ref} ${_.narration}`))?[]:C).sort((_,L)=>$(L.date)-$(_.date))[0];if(!D){d.push(p);continue}T.add(D.line);let O=ie(`${D.ref} ${D.narration}`)||`L${D.line}`,G=A.filter(_=>O&&ie(`${_.ref} ${_.narration}`)===O).reduce((_,L)=>_+L.credit,0);I.push({debit:D,reversal:p,channel:St(D.narration),compensation:G,ref:O})}I.sort((p,b)=>p.debit.line-b.debit.line);let g=p=>`"${p.replace(/"/g,'""')}"`,y=`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
`+I.map(p=>[`S${p.ref}`.slice(0,40),p.debit.date,n.replace(/[^A-Za-z ]+/g," ").trim()||"BANK","OUT",p.channel,ae(p.debit.debit),"FAILED",p.reversal.date,p.compensation?ae(p.compensation):""].map(g).join(",")).join(`
`)+`
`,w=u.map(p=>p.date).sort().at(-1)??null;return{lines:u.length,last_date:w,pairs:I,unmatched_reversals:d,skipped:E,csv:y}}var se=e=>Object.fromEntries(Object.entries(e).map(([n,a])=>[n.toLowerCase(),a])),H=e=>(e==null?"":String(e)).trim(),Z=e=>/^(\d{4}-\d{2}-\d{2})/.exec(H(e))?.[1]??"";function Ge(e){let n=se(e);return{type:H(n.type).toUpperCase(),mode:H(n.mode).toUpperCase(),amount:H(n.amount),date:Z(n.valuedate)||Z(n.transactiontimestamp),narration:H(n.narration),reference:H(n.reference),txnId:H(n.txnid)}}function Ce(e,n=""){if(Array.isArray(e))return e.flatMap(r=>Ce(r,n));if(!e||typeof e!="object")return[];let a=se(e),t=H(a.fipid)||n,o=a.transactions&&typeof a.transactions=="object"?se(a.transactions):null;if(o){let r=o.transaction,i=(Array.isArray(r)?r:r?[r]:[]).map(s=>Ge(s));return[{masked:H(a.maskedaccnumber),fip:t,bank:"",from:Z(o.startdate)||null,to:Z(o.enddate)||null,txns:i}]}return Object.values(a).flatMap(r=>Ce(r,t))}function It(e){let n=a=>Object.fromEntries([...a.matchAll(/([A-Za-z:]+)\s*=\s*"([^"]*)"/g)].map(t=>[t[1].replace(/^.*:/,""),t[2].replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">")]));return[...e.matchAll(/<(?:\w+:)?Account\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?Account>/g)].map(a=>{let t=se(n(a[1])),o=se(n(/<(?:\w+:)?Transactions\b([^>]*)>/.exec(a[2])?.[1]??"")),r=[...a[2].matchAll(/<(?:\w+:)?Transaction\b([^>]*?)\/?>/g)].map(i=>Ge(n(i[1])));return{masked:H(t.maskedaccnumber),fip:"",bank:"",from:Z(o.startdate)||null,to:Z(o.enddate)||null,txns:r}})}function Ct(e){let n=e.replace(/^﻿/,"").trim(),a=n.startsWith("<")?It(n):Ce(JSON.parse(n));if(!a.length)throw new Error("No Account with Transactions found: this does not look like Account Aggregator FI data in the ReBIT deposit schema.");return a}var Dt=e=>e.mode==="ATM"&&!/\b(ATM|ATW|NWD|EAW)\b/i.test(e.narration)?`ATM ${e.narration}`:e.mode==="UPI"&&!/\bUPI\b/i.test(e.narration)?`UPI/${e.narration}`:e.narration;function kt(e){let n=t=>`"${t.replace(/"/g,'""')}"`;return`Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.
${e.txns.filter(t=>t.date&&(t.type==="DEBIT"||t.type==="CREDIT")).map(t=>[t.date,Dt(t),t.reference||t.txnId,t.type==="DEBIT"?t.amount:"",t.type==="CREDIT"?t.amount:""].map(n).join(",")).join(`
`)}
`}function Ke(e,n){return Ct(e).map(a=>({...q(kt(a),n),account:a}))}var $t=/(?:INR|Rs\.?|₹)\s*([\d,]+(?:\.\d{1,2})?)/i,xt=/\b(\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|\d{1,2}[ -](?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[ -,]+\d{2,4})\b/i,Nt=["State Bank of India","SBI","HDFC Bank","ICICI Bank","Axis Bank","Kotak","Bank of Baroda","Punjab National Bank","Yes Bank","IDFC First","Canara Bank","Union Bank"];function De(e){return e.replace(/\r/g,"").split(/^\s*-{3,}\s*$|(?=^From:)/m).map(n=>n.trim()).filter(Boolean)}function Ot(e){return/\bATM\b|cash withdrawal/i.test(e)?"ATM WDL":/\bIMPS\b/i.test(e)?"IMPS":/\bUPI\b/i.test(e)?/merchant|store|shop|\bpay to\b/i.test(e)?"UPI MERCHANT":"UPI":/\b(NACH|ACH|ECS)\b|auto-?debit|mandate/i.test(e)?"ACH D-":/\bPOS\b|card (?:payment|purchase)/i.test(e)?"POS":"TXN"}function ke(e,n){let a=De(e),t=[],o=null;for(let s of a){o??(o=Nt.find(y=>new RegExp(`\\b${y}\\b`,"i").test(s))??null);let c=s.split(`
`).filter(y=>!/^(From|To|Subject|Date):/i.test(y)).join(" "),h=/\bdebited\b|\bwithdrawn\b|\bspent\b/i.test(c),f=/\bcredited\b|\brefund(?:ed)?\b|\breversed\b/i.test(c),u=$t.exec(c)?.[1],E=xt.exec(c)?.[1],T=E?Ie(E.replace(/,/g," ").replace(/\s+/g," ")):null;if(!u||!T||h===f)continue;let I=(c.match(/\d{9,}/g)??[]).sort((y,w)=>w.length-y.length)[0]??"",A=`${f&&/revers|refund|returned|credited back|failed/i.test(c)?"REV ":""}${Ot(c)} ${I}`.trim(),g=y=>`"${y.replace(/"/g,'""')}"`;t.push([T,A,I,h?u:"",f?u:""].map(g).join(","))}let r=n?.trim()||o||"My bank";return{...q(`Date,Narration,Ref No,Withdrawal Amt.,Deposit Amt.
${t.join(`
`)}
`,r),emails:a.length,alerts:t.length,ignored:a.length-t.length,bank:o}}var de=`From: Axis Bank Alerts <alerts@axis-demo.example>
Subject: Debit alert: A/c XX7731
Date: 06 Nov 2026

INR 3,000.00 debited from A/c no. XX7731 on 06-11-2026 at ATM S1CN2281 (cash withdrawal). Ref no 310611223344. Not you? Call 1860-419-5555.
---
From: Axis Bank Alerts <alerts@axis-demo.example>
Subject: Your credit card statement is ready
Date: 10 Nov 2026

Your Axis Bank credit card statement for October is ready. Total due INR 12,480.00, pay by 28-11-2026.
---
From: Axis Bank Alerts <alerts@axis-demo.example>
Subject: Credit alert: A/c XX7731
Date: 15 Nov 2026

INR 3,000.00 credited to A/c no. XX7731 on 15-11-2026: reversal of failed ATM withdrawal, Ref no 310611223344.
---
From: Axis Bank Alerts <alerts@axis-demo.example>
Subject: UPI debit alert
Date: 20 Nov 2026

Rs 1,200.00 debited from A/c XX7731 on 20-11-2026 by UPI to merchant FRESHBASKET STORE. UPI Ref 632011445566.
---
From: Axis Bank Alerts <alerts@axis-demo.example>
Subject: UPI refund
Date: 22 Nov 2026

Rs 1,200.00 credited to A/c XX7731 on 22-11-2026: UPI refund from merchant FRESHBASKET STORE, UPI Ref 632011445566.
---
From: Axis Bank Alerts <alerts@axis-demo.example>
Subject: Auto-debit alert
Date: 01 Dec 2026

Rs 2,499.00 debited from A/c XX7731 on 01-12-2026 by NACH auto-debit, mandate STREAMPLUS. Ref 990112345678.
---
From: Axis Bank Alerts <alerts@axis-demo.example>
Subject: Credit alert: A/c XX7731
Date: 12 Dec 2026

Rs 2,499.00 credited to A/c XX7731 on 12-12-2026: NACH debit returned, Ref 990112345678.
`;var Pt=30,Mt=90;function $e(e,n){let a=$(n.as_of),t=new Map;for(let c of[...e].sort((h,f)=>h.id.localeCompare(f.id))){let h=`${c.file}\0${c.file_sha256}\0${c.bank}`;t.set(h,[...t.get(h)??[],c])}let o=[],r=[];for(let c of t.values()){let h=c[0].bank,f=new Map,u=new Map;for(let w of c)for(let p of w.claims)f.set(p.ref,(f.get(p.ref)??0)+p.due),u.set(p.ref,p.received);let E=new Map(n.ours.filter(w=>w.bank===h).map(w=>[w.ref,w]));if(![...f.keys()].some(w=>E.has(w))){r.push(...c.map(w=>w.id));continue}let T=[...f].map(([w,p])=>{let b=E.get(w);if(!b)return{ref:w,claimed:p,paid_since:null,due_now:null,outcome:"NOT_IN_REGISTER"};let C=u.get(w),N=C===void 0?null:Math.max(0,b.received-C);return{ref:w,claimed:p,paid_since:N,due_now:b.due,outcome:b.due<=0?"RECOVERED":N?"PART_PAID":"OUTSTANDING"}}),I=c[0].as_of,d=$(I)+Pt,A=d+Mt,y=T.every(w=>w.outcome==="RECOVERED")?"CLOSED":a<d?"WAITING":a<=A?"ESCALATE":"LAPSED";o.push({bank:h,file:c[0].file,filings:c.map(w=>w.id),filed_on:I,claimed:T.reduce((w,p)=>w+p.claimed,0),paid_since:T.reduce((w,p)=>w+(p.paid_since??0),0),due_now:T.reduce((w,p)=>w+(p.due_now??0),0),lines:T,stage:y,opens:W(d),last_day:W(A),days_left:y==="WAITING"?d-a:y==="ESCALATE"?A-a:null})}let i={ESCALATE:0,WAITING:1,LAPSED:2,CLOSED:3};o.sort((c,h)=>i[c.stage]-i[h.stage]||h.due_now-c.due_now||c.bank.localeCompare(h.bank));let s=c=>o.reduce((h,f)=>h+c(f),0);return{as_of:n.as_of,cases:o,unrelated:r,totals:{claimed:s(c=>c.claimed),paid_since:s(c=>c.paid_since),due_now:s(c=>c.due_now),closed:o.filter(c=>c.stage==="CLOSED").length,to_escalate:o.filter(c=>c.stage==="ESCALATE").length}}}function m(e,n="",a=""){let t=document.createElement(e);return n&&(t.className=n),a&&(t.textContent=a),t}var z=(e,n)=>fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(n)});function qe(e,n,a){let t=(r,i="")=>{let s=m("p",i,r);return n.append(s),s.scrollIntoView({behavior:"smooth",block:"nearest"}),s},o=new EventSource(`/api/runs/${e}/events`);o.onmessage=r=>{let i=JSON.parse(r.data);if(i.type==="started")t(i.mode==="agent"?`Agent run on TrueForge (${i.model}).`:"Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.");else if(i.type==="session")t(`TrueForge session ${i.id}`,"mono");else if(i.type==="tool")t(`\u2192 ${i.name}`,"mono");else if(i.type==="approval")Lt(i,e,n);else if(i.type==="decision")t(i.allow?"\u2713 Allowed":`\u2717 Denied${i.reason?`: ${i.reason}`:""}`,i.allow?"ok":"err"),i.allow&&window.fx?.celebrate();else if(i.type==="done"){o.close();let s=i.cost_usd!=null?` \xB7 model cost $${Number(i.cost_usd).toFixed(4)}`:"";t(i.error?`Stopped: ${i.error}`:`Done in ${Math.round((i.ms??0)/1e3)} s${i.tokens?` \xB7 ${i.tokens.toLocaleString("en-IN")} tokens`:""}${s}. Letters and filings are in the claims desk.`,i.error?"err":"ok"),a?.(i)}}}function Lt(e,n,a){let t=m("div","approve"),o=f=>"\u20B9"+Number(f).toLocaleString("en-IN",{maximumFractionDigits:2}),r=e.name==="file_claim"?`File a claim on ${e.args.bank} for ${o(e.args.amount)}`:e.name==="post_ledger_entry"?`Record ${o(e.args.total)} as money owed to you`:e.name;t.append(m("div","tag","Waiting for your approval"),m("b","",r)),e.name==="file_claim"&&e.args.claim_ids&&t.append(m("small","",`Covers ${e.args.claim_ids.join(", ")}`));let i=m("button","btn ok","Allow"),s=m("button","btn deny","Deny"),c=async f=>{i.setAttribute("disabled",""),s.setAttribute("disabled",""),await z(`/api/runs/${n}/approvals/${e.id}`,{allow:f,reason:f?"":"Declined by the account holder"})};i.onclick=()=>c(!0),s.onclick=()=>c(!1);let h=m("div","actions");h.append(i,s),t.append(h),a.append(t),t.scrollIntoView({behavior:"smooth",block:"nearest"})}var xe=`Statement of account (synthetic data)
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
`;var ze=`Statement of account (synthetic data)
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
`;var Ne={_note:"Synthetic Account Aggregator FI data (ReBIT deposit schema, JSON as an FIU receives it from an AA fetch). Made-up holder, account and transactions; for the Copeybara demo only.",header:{rid:"sandbox-0001",ts:"2026-12-15T09:00:00+05:30",channelId:"copeybara-sandbox"},body:[{fipId:"SBI-FIP-SANDBOX",custId:"demo@sandbox-aa",consentId:"sandbox-consent-0001",fiObjects:[{linkedAccRef:"sandbox-linked-0001",maskedAccNumber:"XXXXXXXX6620",type:"deposit",version:"1.1",Profile:{Holders:{type:"SINGLE",Holder:[{name:"Meera Joshi",nominee:"REGISTERED",ckycCompliance:!0}]}},Summary:{currentBalance:"162201.00",currency:"INR",balanceDateTime:"2026-12-15T09:00:00+05:30",type:"SAVINGS",branch:"PUNE MAIN",status:"ACTIVE"},Transactions:{startDate:"2026-11-01",endDate:"2026-12-15",Transaction:[{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"102000.00",transactionTimestamp:"2026-11-02T10:10:00+05:30",valueDate:"2026-11-02",txnId:"SBI-SBX-0001",narration:"NEFT/SALARY NOV/KESTREL SOFTWARE",reference:"N306260011822"},{type:"DEBIT",mode:"ATM",amount:"5000.00",currentBalance:"97000.00",transactionTimestamp:"2026-11-05T10:11:00+05:30",valueDate:"2026-11-05",txnId:"SBI-SBX-0002",narration:"ATW-416123XXXXXX7788-SBIN0042-PUNE",reference:"000531442290"},{type:"DEBIT",mode:"UPI",amount:"1200.00",currentBalance:"95800.00",transactionTimestamp:"2026-11-09T10:12:00+05:30",valueDate:"2026-11-09",txnId:"SBI-SBX-0003",narration:"UPI/631309221144/ANITA SHAH/anita@oksbi",reference:"631309221144"},{type:"DEBIT",mode:"CARD",amount:"1899.00",currentBalance:"93901.00",transactionTimestamp:"2026-11-12T10:13:00+05:30",valueDate:"2026-11-12",txnId:"SBI-SBX-0004",narration:"POS 416123XXXXXX7788 CROMA KOREGAON",reference:"000412009812"},{type:"CREDIT",mode:"UPI",amount:"1200.00",currentBalance:"95101.00",transactionTimestamp:"2026-11-14T10:14:00+05:30",valueDate:"2026-11-14",txnId:"SBI-SBX-0005",narration:"UPI/REV/631309221144/ANITA SHAH",reference:"631309221144"},{type:"CREDIT",mode:"ATM",amount:"5000.00",currentBalance:"100101.00",transactionTimestamp:"2026-11-18T10:15:00+05:30",valueDate:"2026-11-18",txnId:"SBI-SBX-0006",narration:"ATM WDL REV 000531442290 PUNE",reference:"000531442290"},{type:"DEBIT",mode:"ATM",amount:"3000.00",currentBalance:"97101.00",transactionTimestamp:"2026-11-21T10:16:00+05:30",valueDate:"2026-11-21",txnId:"SBI-SBX-0007",narration:"ATW-416123XXXXXX7788-SBIN0107-BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"159101.00",transactionTimestamp:"2026-12-01T10:17:00+05:30",valueDate:"2026-12-01",txnId:"SBI-SBX-0008",narration:"NEFT/SALARY DEC/KESTREL SOFTWARE",reference:"N335260019034"},{type:"CREDIT",mode:"ATM",amount:"3000.00",currentBalance:"162101.00",transactionTimestamp:"2026-12-02T10:18:00+05:30",valueDate:"2026-12-02",txnId:"SBI-SBX-0009",narration:"ATM WDL REV 000621993310 BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"100.00",currentBalance:"162201.00",transactionTimestamp:"2026-12-04T10:19:00+05:30",valueDate:"2026-12-04",txnId:"SBI-SBX-0010",narration:"TAT COMPENSATION 000621993310",reference:"000621993310"}]}}]}]};var Ft={statement:"\u{1F3E6}",aa:"\u{1F517}",email:"\u2709\uFE0F",loan:"\u{1F3E0}",credit:"\u{1F4CA}",card:"\u{1F4B3}"},X=()=>window.fx,l=e=>document.getElementById(e),x=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},S=e=>"\u20B9"+(e/100).toLocaleString("en-IN",{maximumFractionDigits:2}),ue="ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid",F={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,n)=>{try{localStorage.setItem(e,n)}catch{}}},R=JSON.parse(F.get("copeybara.sources")??"[]"),U=null,V=JSON.parse(F.get("copeybara.filed")??"[]"),k=JSON.parse(F.get("copeybara.filings")??"[]"),Q=!1,j=()=>{F.set("copeybara.sources",JSON.stringify(R)),F.set("copeybara.filed",JSON.stringify(V)),F.set("copeybara.filings",JSON.stringify(k))},Xt=e=>{let n=2166136261;for(let a=0;a<e.length;a++)n=Math.imul(n^e.charCodeAt(a),16777619);return(n>>>0).toString(16).padStart(8,"0")},tt=e=>k.some(n=>n.bank===e.bank&&n.claims.some(a=>a.ref===e.ref)),fe=()=>`${ue}
${R.map(e=>e.rows.trim()).filter(Boolean).join(`
`)}
`,jt={FAILED_PAYMENTS:"\u{1F3E7}",PROPERTY_DOCS:"\u{1F3E0}",CREDIT_REPORT:"\u{1F4CA}",CREDIT_CARD:"\u{1F4B3}"};function Me(e,n,a){let t=q(e,n);R=R.filter(o=>o.type!=="statement"||o.label.split(" \xB7 ")[0]!==n),R.push({id:`st${Date.now().toString(36)}`,type:"statement",label:`${n} \xB7 ${a} \xB7 ${t.lines} lines, ${t.pairs.length} reversed debits`,rows:t.csv.split(`
`).slice(1).join(`
`)}),Q=!0,j(),B()}function Ue(e,n,a){for(let t of Ke(e,n)){let o=t.account.masked||"account";R=R.filter(r=>!(r.type==="aa"&&r.label.startsWith(`${n} ${o}`))),R.push({id:`aa${Date.now().toString(36)}`,type:"aa",label:`${n} ${o} \xB7 ${a} \xB7 ${t.lines} transactions, ${t.pairs.length} reversed debits`,rows:t.csv.split(`
`).slice(1).join(`
`)})}Q=!0,j(),B()}function Oe(e,n,a){let t=l(e),o=l(n),r=x();return t.setCustomValidity(t.value&&(t.value<"2015-01-01"||t.value>r)?t.value>r?"This date is in the future.":"That is before 2015. Check the year.":""),o.setCustomValidity(a?"":o.value?o.value<t.value?"This is before the first date. It has to come after.":o.value>r?"This date is in the future.":"":"Pick the date, or tick the box below."),t.form.reportValidity()}function Le(e,n,a){let t=ke(e,n);if(!t.alerts)return!1;let o=n?.trim()||t.bank||"My bank";return R=R.filter(r=>!(r.type==="email"&&r.label.startsWith(`${o} \xB7 ${a}`))),R.push({id:`em${Date.now().toString(36)}`,type:"email",label:`${o} \xB7 ${a} \xB7 ${t.alerts} alert${t.alerts===1?"":"s"} read, ${t.ignored} skipped, ${t.pairs.length} reversed debit${t.pairs.length===1?"":"s"}`,rows:t.csv.split(`
`).slice(1).join(`
`)}),Q=!0,j(),B(),!0}function Yt(){l("mail-connect").onclick=()=>{l("mail-connect").hidden=!0,l("mail-inbox").hidden=!1,l("mail-list").replaceChildren(...De(de).map((n,a)=>{let t=s=>new RegExp(`^${s}:\\s*(.*)$`,"mi").exec(n)?.[1]??"",o=ke(n,"X").alerts>0,r=m("li",o?"hit":"skip");r.style.animationDelay=`${a*70}ms`;let i=m("div");return i.append(m("b","",t("Subject")),m("span","",t("From").replace(/<.*>/,"").trim())),r.append(i,m("time","",t("Date"))),r}))},l("mail-read").onclick=()=>{Le(de,void 0,"demo inbox"),l("mail-inbox").hidden=!0,l("mail-connect").hidden=!1,l("mail-connect").textContent="Read the demo inbox again",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},l("mail-paste").onclick=()=>{let e=l("mail-text").value,n=e.trim()&&Le(e,l("mail-bank").value||void 0,"pasted emails");l("mail-why").textContent=n?"":"No debit or credit alert found. An alert needs an amount (INR, Rs or \u20B9), a date and the word debited or credited.",l("mail-why").hidden=!!n,n?l("mail-text").value="":X()?.play("low")}}function pe(e,n,a,t,o){let r=`${e==="loan"?"LN":e==="card"?"CC":"CR"}${Date.now().toString(36).toUpperCase()}`,i=Ve({kind:e==="loan"?"PROPERTY":e==="card"?"CARD":"CREDIT",bank:n,date:a,resolved:t,lost:o,today:x()});l(e).reset(),R.push({id:r,type:e,label:`${n} \xB7 ${e==="loan"?o?"loan closed, papers lost":"loan closed":e==="card"?"card closure asked":"credit report complaint"} ${a}${t?`, put right ${t}`:", not put right yet"}`,rows:i.split(`
`)[1].replace('"CHECK-1"',`"${r}"`)}),Q=!0,j(),B()}function Be(){if(!R.length)return"Connect a statement or add a loan or complaint to see what you are owed.";try{return re(oe("my-money.csv",fe()),x())}catch(e){if(e instanceof P)return`One of your dates is after today: ${e.message}`;throw e}}function B(){l("sources").replaceChildren(...R.map(u=>{let E=m("li"),T=m("button","x","Remove");return T.onclick=()=>{R=R.filter(I=>I.id!==u.id),j(),B()},E.append(m("span","ic",Ft[u.type]??"\u2022"),m("span","",u.label),T),E})),l("nosources").hidden=R.length>0;let n=u=>R.some(E=>u.includes(E.type));for(let[u,E]of[["p-aa",["aa"]],["p-st",["statement"]],["p-mail",["email"]],["p-docs",["loan","credit","card"]]])document.querySelector(`[data-open="${u}"]`)?.classList.toggle("got",n(E));let a=Be(),t=l("found");if(typeof a=="string"){Ze(0),Je(R.length?2:1),l("totalsub").textContent=a,t.replaceChildren(),l("file").hidden=!0,l("others").replaceChildren();return}let o=a.ours.filter(u=>u.due>0),r=o.filter(u=>u.settled_date===null).reduce((u,E)=>u+E.per_day,0);Ze(a.totals.due),l("totalsub").textContent=o.length?`${o.length} claim${o.length===1?"":"s"} on ${new Set(o.map(u=>u.bank)).size===1?"one bank or lender":`${new Set(o.map(u=>u.bank)).size} banks and lenders`}${r?`, growing by ${S(r)} every day`:""}. Worked out on this device by the rule engine.`:"Nothing owed to you in what you connected. Copeybara never claims money that is someone else's.",t.replaceChildren(...[...new Set(o.map(u=>u.bank))].map(u=>{let E=o.filter(d=>d.bank===u),T=m("div","bank"),I=m("div","bt");I.append(m("b","",u),m("span","amt",S(E.reduce((d,A)=>d+A.due,0)))),T.append(I);for(let d of E)T.append(Wt(d));return T}));let i=l("others"),s=a.not_ours.map(u=>`${u.ref}: ${u.channel.replace(/_/g," ").toLowerCase()} on ${u.bank}, owed to ${u.owed_to==="PAYEE"?"the person you paid":u.owed_to==="PAYER"?"the payer":"no one the rule names"} (${u.clause}). Not claimed.`),c=a.flags.filter(u=>u.left_out).map(u=>`${u.ref??"a row"}: ${u.code==="UNKNOWN_CHANNEL"?"the statement does not say enough to tell which rule applies (for an auto-debit: was the mandate cancelled first?). Not claimed.":u.reason}`),h=a.ours.filter(u=>u.due===0).map(u=>`${u.ref}: put right in time or already paid. Nothing owed.`);i.replaceChildren(...[...s,...c,...h].map(u=>m("li","",u))),l("others-w").hidden=!i.children.length,l("file").hidden=!o.length;let f=U?o:o.filter(u=>!tt(u));Je(V.length||k.length?3:o.length||R.length?2:1),l("file-go").textContent=f.length?`File ${f.length} claim${f.length===1?"":"s"} with Copeybara`:"\u2713 All claims filed",l("file-go").toggleAttribute("disabled",!f.length),!U&&k.length&&!l("run").children.length&&l("run").append(nt()),l("file-note").textContent=U?`${U.model?`The agent runs on TrueForge (${U.model}).`:"TrueForge is not running, so the tools run in order with no model."} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`:"One claim per bank, each waiting for your Allow. Demo: claims go to a mock grievance desk, never a real bank.",me()}function Je(e){["fl1","fl2","fl3"].forEach((n,a)=>{let t=document.getElementById(n);t&&(t.classList.toggle("on",a===e-1),t.classList.toggle("done",a<e-1))})}var ve=0;function Ze(e){let n=l("total");if(e===ve){n.textContent=S(e);return}let a=ve,t=performance.now(),o=matchMedia("(prefers-reduced-motion: reduce)").matches;if(e>a&&(Q?setTimeout(()=>X()?.celebrate(),500):X()?.play("coin")),Q=!1,ve=e,o){n.textContent=S(e);return}let r=i=>{let s=Math.min(1,(i-t)/900),c=1-Math.pow(1-s,3);n.textContent=S(Math.round((a+(e-a)*c)/100)*100),s<1?requestAnimationFrame(r):n.textContent=S(e)};requestAnimationFrame(r)}function Wt(e){let n=v.laws[e.law],a=m("div","claim"),t=e.settled_date===null,o=m("div","ch");o.append(m("span","ic",jt[e.law]??"\u2022"),m("b","",`${n.name}`),m("span","amt",S(e.due))),a.append(o),a.append(m("p","",`${e.ref} \xB7 started ${e.date}, deadline ${e.deadline} \xB7 ${e.days_late} days late \xD7 ${S(e.per_day)}${e.received?`, less ${S(e.received)} paid`:""}${t?" \xB7 still open":""}`)),t&&a.append(m("span","grow",`+${S(e.per_day)} a day`));let r=m("button","link","Letter"),i=m("pre","letter",Te(Ee(e),x(),e));i.hidden=!0,r.onclick=()=>{i.hidden=!i.hidden};let s=m("button","link","Copy");s.onclick=async()=>{try{await navigator.clipboard.writeText(i.textContent??""),s.textContent="Copied"}catch{i.hidden=!1}};let c=m("div","acts");return c.append(r,s),a.append(c,i),a.append(m("small","basis",`${e.clause} \xB7 ${n.id.split(",")[0]} \xB7 source ${e.cite}`)),a}function Vt(){let e=Be();if(typeof e=="string")return;let n=e.ours.filter(u=>u.due>0&&!tt(u)),a=l("run");a.replaceChildren(),l("file-go").setAttribute("disabled","");let t=fe(),o=`my-money-${x()}.csv`,r=Xt(t),i=[...new Set(n.map(u=>u.bank))],s=(u,E="")=>{let T=m("p",E,u);return a.append(T),T.scrollIntoView({behavior:"smooth",block:"nearest"}),T},c=0,h=0,f=u=>{if(u>=i.length){c&&(s(`Filed ${c} claim${c===1?"":"s"} for ${S(h)}. Copey tracks ${c===1?"it":"them"} below.`,"ok"),a.append(nt())),B();return}let E=i[u],T=n.filter(p=>p.bank===E),I=T.reduce((p,b)=>p+b.due,0),d=m("div","approve");d.append(m("div","tag","Waiting for your approval"),m("b","",`File a claim on ${E} for ${S(I)}`),m("small","",`Covers ${T.map(p=>p.ref).join(", ")} \xB7 letter cites ${T[0].clause}`));let A=m("button","btn ok","Allow"),g=m("button","btn deny","Deny");A.dataset.sound="coin",g.dataset.sound="low";let y=p=>{if(w.replaceWith(m("div",`decided ${p?"yes":"no"}`,p?"Allowed":"Denied")),p){let b=`CPY-${String(k.length+1).padStart(4,"0")}`;k.push({id:b,file:o,file_sha256:r,as_of:x(),bank:E,amount:I,claims:T.map(C=>({ref:C.ref,row:C.row,due:C.due,received:C.received})),recorded_at:new Date().toISOString()}),j(),c+=T.length,h+=I,s(`\u2713 Filed with ${E}'s grievance desk \xB7 claim ${b}`,"ok"),X()?.celebrate()}else s(`\u2717 Not filed with ${E}. You can still send the letter yourself.`,"err");setTimeout(()=>f(u+1),p?700:200)};A.onclick=()=>y(!0),g.onclick=()=>y(!1);let w=m("div","actions");w.append(A,g),d.append(w),a.append(d),d.scrollIntoView({behavior:"smooth",block:"nearest"})};f(0)}function nt(){let e=m("div","acts-row"),n=m("button","btn","Open claim report");n.onclick=Gt;let a=m("button","btn alt","See the tracker");return a.onclick=()=>l("tracker").scrollIntoView({behavior:"smooth",block:"center"}),e.append(n,a),e}var M=e=>e.replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]);function Gt(){let e=Be(),n=typeof e=="string"?[]:e.ours,a=new Map(n.map(s=>[`${s.bank}\0${s.ref}`,s])),t=k.reduce((s,c)=>s+c.amount,0),o=k.map(s=>{let c=s.claims.map(f=>a.get(`${s.bank}\0${f.ref}`)).filter(f=>!!f),h=new Date(Date.parse(s.as_of)+30*864e5).toISOString().slice(0,10);return`<section><header><div><small>${M(s.id)} \xB7 filed ${M(s.as_of)}</small><h2>${M(s.bank)}</h2></div><b>${S(s.amount)}</b></header>
      <table><tr><th>Payment</th><th>Rule</th><th>Dates</th><th>Sum</th></tr>${c.map(f=>`<tr><td>${M(f.ref)}</td><td>${M(v.laws[f.law].name)}<br><small>${M(f.clause)} \xB7 ${M(v.laws[f.law].id.split(",")[0])}</small></td><td>started ${M(f.date)}<br>deadline ${M(f.deadline)}<br>${f.days_late} days late</td><td>${S(f.due)}<br><small>${f.days_late} \xD7 ${S(f.per_day)}${f.received?`, less ${S(f.received)} paid`:""}</small></td></tr>`).join("")}</table>
      <p class="next">The bank has 30 days. Not paid by ${M(h)}? Take it to the RBI Ombudsman, free, at https://cms.rbi.org.in.</p>
      ${c.map(f=>`<pre>${M(Te(Ee(f),s.as_of,f))}</pre>`).join("")}</section>`}).join(""),r=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copeybara claim report</title><style>
  body{font:15px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;color:#12281e;background:#f4f8f3;margin:0;padding:32px 18px}main{max-width:820px;margin:0 auto}
  .top{background:linear-gradient(170deg,#173d2a,#0b1a12);color:#fff;border-radius:22px;padding:24px 26px;display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap}
  .top small{color:#c4fa4f;letter-spacing:.17em;text-transform:uppercase;font-size:11px;font-weight:700}.top h1{margin:6px 0 0;font-size:30px;letter-spacing:-.04em}.top b{font-size:40px;color:#c4fa4f;letter-spacing:-.05em}
  section{background:#fff;border:1px solid #dae7db;border-radius:20px;padding:20px;margin-top:16px;break-inside:avoid-page}header{display:flex;justify-content:space-between;align-items:baseline}header h2{margin:2px 0 8px;font-size:20px}header b{font-size:22px;color:#15553a}
  small{color:#476455}table{width:100%;border-collapse:collapse;font-size:13.5px}th{text-align:left;color:#476455;font-weight:600;border-bottom:1px solid #dae7db;padding:6px}td{border-bottom:1px solid #eef3ed;padding:8px 6px;vertical-align:top}
  pre{white-space:pre-wrap;font:12.5px/1.55 ui-monospace,Menlo,monospace;background:#fbfdfa;border:1px solid #dae7db;border-radius:12px;padding:12px;margin:12px 0 0}.next{background:#fcf3e3;color:#865119;border-radius:12px;padding:8px 12px;font-size:13.5px}
  .bar{display:flex;gap:8px;margin:14px 0}.bar button{font:inherit;font-weight:650;border:0;border-radius:999px;padding:10px 18px;background:#15553a;color:#fff;cursor:pointer}
  footer{color:#476455;font-size:12px;margin-top:18px}@media print{body{background:#fff;padding:0}.bar{display:none}.top{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  </style></head><body><main><div class="top"><div><small>Copeybara claim report</small><h1>${k.length} filing${k.length===1?"":"s"}, ${new Set(k.map(s=>s.bank)).size} bank${new Set(k.map(s=>s.bank)).size===1?"":"s"}</h1></div><b>${S(t)}</b></div>
  <div class="bar"><button onclick="print()">Save as PDF</button></div>${o}
  <footer>Every sum was worked out by Copeybara's rule engine from the rows cited. Demo: claims go to a mock grievance desk and sample data is synthetic. Not legal advice. Made ${M(new Date().toLocaleString("en-IN"))}.</footer></main></body></html>`;window.open(URL.createObjectURL(new Blob([r],{type:"text/html"})),"_blank")||alert("Allow pop-ups for this site to open the report.")}async function Kt(){if(!U)return Vt();let e=l("run");e.replaceChildren(),l("file-go").setAttribute("disabled","");let n=`me-${x()}-${Date.now().toString(36)}.csv`,a=await z("/api/inputs",{name:n,text:fe()}),t=await a.json();if(!a.ok){e.append(m("p","err",t.error));return}let o=await z("/api/runs",{file:t.file,as_of:x(),mode:U?.model?"agent":"tools"}),r=await o.json();if(!o.ok){e.append(m("p","err",r.error));return}qe(r.id,e,()=>{V=[...new Set([...V,t.file])],j(),me();let i=m("div","acts-row"),s=m("a","btn","Open the claims desk");s.href="/desk/",s.target="_blank";let c=m("button","btn alt","See the tracker");c.onclick=()=>l("tracker").scrollIntoView({behavior:"smooth",block:"center"}),i.append(s,c),e.append(i)})}var qt=["Filed","Bank has 30 days","Ombudsman open","Paid"];async function me(){if(l("later-w").hidden=!(U?V.length:k.length),!U)return zt();let e=l("tracker"),n=JSON.parse(F.get("copeybara.later")??"null"),a=n?.file??V.at(-1);if(!a){e.replaceChildren(m("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let t=n?n.as_of:x(),o=await fetch(`/api/followup?file=${encodeURIComponent(a)}${t?`&as_of=${t}`:""}`),r=await o.json();if(r.stop||!o.ok){e.replaceChildren(m("p","err",r.stop??r.error));return}at(r,!!n)}function zt(){let e=l("tracker");if(!k.length){e.replaceChildren(m("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let n=JSON.parse(F.get("copeybara.laterLocal")??"null");try{at($e(k,re(oe("my-money.csv",n?.csv??fe()),n?.as_of??x())),!!n)}catch(a){e.replaceChildren(m("p","err",a instanceof P?a.message:"These records could not be read."))}}function at(e,n){let a=l("tracker"),t=e.cases??[];if(!t.length){a.replaceChildren(m("p","hint","No filed claim matches these records yet."));return}let o=m("p","hint",`As of ${e.as_of}${n?", read from your newer statement":""}: ${S(e.totals.paid_since)} paid since filing, ${S(e.totals.due_now)} still owed.`);a.replaceChildren(o,...t.map(r=>{let i=r.stage==="CLOSED"?3:r.stage==="ESCALATE"||r.stage==="LAPSED"?2:1,s=m("div",`case ${r.stage.toLowerCase()}`),c=m("div","bt");c.append(m("b","",r.bank),m("span","amt",r.stage==="CLOSED"?"Paid":`${S(r.due_now)} owed`));let h=m("ol","steps");return qt.forEach((f,u)=>h.append(m("li",u<i?"done":u===i?"now":"",f))),s.append(c,h,m("p","",`Filed ${r.filed_on} (${r.filings.join(", ")}) \xB7 claimed ${S(r.claimed)} \xB7 paid since ${S(r.paid_since)}. ${r.stage==="WAITING"?`Ombudsman route opens ${r.opens}.`:r.stage==="ESCALATE"?`Take it to the RBI Ombudsman, free, at cms.rbi.org.in by ${r.last_day}.`:r.stage==="LAPSED"?"The Ombudsman window has passed.":"Closed."}`)),s}))}async function Qe(e){let n=q(e,R.find(i=>i.type==="statement")?.label.split(" \xB7 ")[0]??"BANK"),a=[...n.csv.split(`
`).slice(1).filter(Boolean),...R.filter(i=>i.type!=="statement").map(i=>i.rows)];if(!U){F.set("copeybara.laterLocal",JSON.stringify({csv:`${ue}
${a.join(`
`)}
`,as_of:n.last_date??x()})),me();let i=(()=>{try{return $e(k,re(oe("later.csv",`${ue}
${a.join(`
`)}
`),n.last_date??x()))}catch{return null}})();i&&i.totals.paid_since>0&&X()?.celebrate();return}let t=`me-later-${Date.now().toString(36)}.csv`,o=await z("/api/inputs",{name:t,text:`${ue}
${a.join(`
`)}
`}),r=await o.json();if(!o.ok){l("tracker").append(m("p","err",r.error));return}F.set("copeybara.later",JSON.stringify({file:r.file,as_of:n.last_date})),me()}function Pe(e,n){let a=e.files?.[0];a&&(a.text().then(n),e.value="")}function Jt(){let e=s=>{for(let c=1;c<=4;c++)l(`aa-${c}`).hidden=c!==s},n=null,a=!1,t=(s,c)=>{l(s).textContent=c,l(s).hidden=!c,c&&X()?.play("low")},o=async()=>{let s=l("aa-email").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)){t("aa-why","Enter your email address."),l("aa-email").focus();return}t("aa-why",""),l("aa-otp").setAttribute("disabled",""),l("aa-otp").textContent="Sending\u2026";try{let c=await z("/api/otp",{action:"send",email:s}),h=c.headers.get("content-type")?.includes("json")?await c.json():null;if(c.ok&&h?.token)n=h.token,a=!1,l("aa-sent").textContent=`Code sent to ${s}. Check your inbox (and spam). It expires in 10 minutes.`;else if(h?.error&&c.status!==404&&c.status!==503){t("aa-why",h.error);return}else a=!0,l("aa-sent").textContent="Email codes need the hosted site. Here, any 6 digits will do.";e(2),l("aa-code").focus()}catch{a=!0,l("aa-sent").textContent="Offline: any 6 digits will do.",e(2)}finally{l("aa-otp").removeAttribute("disabled"),l("aa-otp").textContent="Send code"}};l("aa-otp").onclick=o;let r=()=>{a=!0,l("aa-code").value="246810",l("aa-sent").textContent="Demo code 246810 filled in. Tap Verify.",t("aa-why",""),t("aa-why2",""),e(2),l("aa-verify").focus()};l("aa-demo1").onclick=r,l("aa-demo2").onclick=r,l("aa-email").onkeydown=s=>{s.key==="Enter"&&o()},l("aa-back").onclick=()=>{e(1),l("aa-code").value="",t("aa-why2","")};let i=async()=>{let s=l("aa-code").value.trim();if(!/^\d{6}$/.test(s)){t("aa-why2","Enter the 6-digit code."),l("aa-code").focus();return}if(!a){l("aa-verify").setAttribute("disabled","");try{let h=await(await z("/api/otp",{action:"verify",token:n,code:s})).json();if(!h.ok){t("aa-why2",h.error??"That code is not right.");return}}catch{t("aa-why2","Could not check the code. Try again.");return}finally{l("aa-verify").removeAttribute("disabled")}}t("aa-why2",""),X()?.play("tick"),e(3)};l("aa-verify").onclick=i,l("aa-code").onkeydown=s=>{s.key==="Enter"&&i()},l("aa-deny").onclick=()=>{e(1),l("aa-code").value=""},l("aa-allow").onclick=()=>{e(4);let s=l("aa-4"),c=["Consent approved","Statement requested from SBI","Received and read on this device","Checked against the RBI rule card"];s.replaceChildren(),c.forEach((h,f)=>setTimeout(()=>{s.lastElementChild?.classList.add("done"),s.append(m("li","",h)),X()?.play("tick"),f===c.length-1&&setTimeout(()=>{s.lastElementChild?.classList.add("done"),Ue(JSON.stringify(Ne),"SBI","Account Aggregator, sandbox"),setTimeout(()=>{e(1),l("aa-code").value="",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},900)},600)},f*550))}}async function et(){let e=l("demo-cap"),n=i=>new Promise(s=>setTimeout(s,i)),a=i=>{e.textContent=i,e.hidden=!1,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")};R=[],k=[],V=[],l("run").replaceChildren(),j(),B(),l("connect").scrollIntoView({behavior:"smooth",block:"start"});let t=i=>{for(let s of document.querySelectorAll(".panel"))s.hidden=s.id!==i;for(let s of document.querySelectorAll(".tile"))s.classList.toggle("on",s.dataset.open===i)};a("1 of 4 \xB7 Account Aggregator: consent approved, SBI sends the statement"),t("p-aa"),await n(1400),Ue(JSON.stringify(Ne),"SBI","Account Aggregator, sandbox"),await n(1800),a("2 of 4 \xB7 A bank statement: HDFC, downloaded from net banking"),t("p-st"),await n(1200),Me(xe,"HDFC Bank","sample statement, Nov to Dec 2026"),await n(1800),a("3 of 4 \xB7 Email: Axis Bank alerts, read for debits that came back late"),t("p-mail"),await n(1200),Le(de,void 0,"demo inbox"),await n(1800),a("4 of 4 \xB7 A loan closed 52 days ago, papers back only last week"),t("p-docs"),await n(1200);let o=new Date(x()),r=i=>{let s=new Date(o);return s.setDate(s.getDate()-i),s.toISOString().slice(0,10)};pe("loan","Bajaj Finance",r(52),r(6),!1),await n(1600),t(""),a("Your turn: file the claims. Each one waits for your Allow."),l("file-go").classList.add("nudge"),l("file").scrollIntoView({behavior:"smooth",block:"center"}),l("file-go").addEventListener("click",()=>{l("file-go").classList.remove("nudge"),e.hidden=!0},{once:!0})}function Zt(){let e=t=>l("st-bank").value.trim().replace(/\s+/g," ")||t;l("st-file").onchange=t=>Pe(t.target,o=>{if(!l("st-bank").value.trim()){l("st-bank").classList.add("bad"),l("st-bank").focus(),X()?.play("low"),l("st-bank-why").hidden=!1;return}try{Me(o,e("My bank"),"uploaded statement")}catch(r){alert(r.message)}}),l("st-bank").oninput=()=>{l("st-bank").classList.remove("bad"),l("st-bank-why").hidden=!0},l("st-sample").onclick=()=>Me(xe,e("HDFC Bank"),"sample statement, Nov to Dec 2026"),l("loan").onsubmit=t=>{if(t.preventDefault(),!Oe("ln-date","ln-done",l("ln-open").checked))return;let o=r=>l(r).value.trim();pe("loan",o("ln-bank"),o("ln-date"),l("ln-open").checked?"":o("ln-done"),l("ln-lost").checked)},l("card").onsubmit=t=>{if(t.preventDefault(),!Oe("cc-date","cc-done",l("cc-open").checked))return;let o=r=>l(r).value.trim();pe("card",o("cc-bank"),o("cc-date"),l("cc-open").checked?"":o("cc-done"),!1)};for(let t of document.querySelectorAll(".tile"))t.onclick=()=>{let o=t.dataset.open,r=!l(o).hidden;for(let i of document.querySelectorAll(".panel"))i.hidden=!0;for(let i of document.querySelectorAll(".tile"))i.classList.remove("on");r||(l(o).hidden=!1,t.classList.add("on"))};Jt(),Yt();let n=t=>{let o=new Date(x());return o.setDate(o.getDate()-t),o.toISOString().slice(0,10)},a={loan:[["ln-bank","Bajaj Finance"],["ln-date",n(52)],["ln-done",n(6)]],credit:[["cr-bank","CIBIL"],["cr-date",n(45)]],card:[["cc-bank","Axis Bank"],["cc-date",n(20)],["cc-done",n(3)]]};for(let t of document.querySelectorAll("[data-example]"))t.onclick=()=>{let o=t.dataset.example;for(let[r,i]of a[o]){let s=l(r);s.value=i,s.setCustomValidity("")}o==="credit"&&(l("cr-open").checked=!0)};for(let t of["ln-date","ln-done","cr-date","cr-done","cc-date","cc-done"]){let o=l(t);o.min="2015-01-01",o.max=x(),o.oninput=()=>o.setCustomValidity("")}l("aa-file").onchange=t=>Pe(t.target,o=>{try{Ue(o,"My bank","Account Aggregator file")}catch(r){alert(r.message)}}),l("credit").onsubmit=t=>{if(t.preventDefault(),!Oe("cr-date","cr-done",l("cr-open").checked))return;let o=r=>l(r).value.trim();pe("credit",o("cr-bank"),o("cr-date"),l("cr-open").checked?"":o("cr-done"),!1)},l("file-go").onclick=Kt,l("demo").onclick=()=>{et()},new URLSearchParams(location.search).has("demo")&&setTimeout(et,600),l("later-file").onchange=t=>Pe(t.target,Qe),l("later-sample").onclick=()=>Qe(ze),l("reset").onclick=()=>{R=[],V=[],k=[],l("run").replaceChildren();try{localStorage.removeItem("copeybara.later"),localStorage.removeItem("copeybara.laterLocal")}catch{}j(),B()},l("quick").href=location.pathname.endsWith("/")?"../check/":"/check",fetch("/api/status").then(t=>t.ok?t.json():null).then(t=>{U=t&&"max_rows"in t?{model:t.model}:null,B()}).catch(()=>B()),B()}Zt();})();
