/* Harjana phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var we=`{
  "_source": "Three RBI rules that make a lender pay per day of delay: failed payments (RBI/2019-20/67), property papers after a loan is closed (RBI/2023-24/60) and credit reports not corrected (RBI/2023-24/72). Each law is a rule card entry; the engine has no law-specific numbers.",
  "_how_to_read": "Look up the row channel and direction. owed_to says who receives the compensation: US, PAYEE, PAYER, NOT_NAMED (the rule names no recipient) or FLAG (the combination should not occur). deadline_days is the time allowed in calendar days. A channel without its own law, per_day_inr or effective_from uses the failed-payments circular and compensation_per_day_inr. A row whose deadline falls before effective_from is flagged BEFORE_RULE_IN_FORCE.",
  "circular": {
    "id": "RBI/2019-20/67, DPSS.CO.PD No.629/02.01.014/2019-20",
    "date": "2019-09-20",
    "title": "Harmonisation of Turn Around Time (TAT) and customer compensation for failed transactions using authorised Payment Systems",
    "url": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11693",
    "suo_moto": "Para 5: compensation \\"shall be effected to the customer's account suo moto, without waiting for a complaint or claim from the customer.\\""
  },
  "compensation_per_day_inr": 100,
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
    }
  }
}
`,v=()=>we;var J=(...e)=>e.filter(Boolean).join("/"),L=J;var Q=2e3;function _e(e){let n=[],t=[],r="",o=!1;for(let i=0;i<e.length;i++){let l=e[i];o?l==='"'&&e[i+1]==='"'?(r+='"',i++):l==='"'?o=!1:r+=l:l==='"'?o=!0:l===","?(t.push(r),r=""):l===`
`||l==="\r"?(l==="\r"&&e[i+1]===`
`&&i++,t.push(r),r="",t.some(s=>s.trim()!=="")&&n.push(t),t=[]):r+=l}return t.push(r),t.some(i=>i.trim()!=="")&&n.push(t),n}function H(e){if(e==null)return null;let n=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),t=!1;if(/^\(.*\)$/.test(n)&&(t=!0,n=n.slice(1,-1)),n.startsWith("-")&&(t=!t,n=n.slice(1)),!/^\d+(\.\d{1,2})?$/.test(n))return null;let[r,o=""]=n.split("."),i=Number(r)*100+Number(o.padEnd(2,"0"));return t?-i:i}function ee(e){let n=e<0?"-":"",t=Math.abs(e);return`${n}${Math.floor(t/100)}.${String(t%100).padStart(2,"0")}`}function ne(e,n){let[t,...r]=_e(n);if(!t)throw new Error(`${e} is empty.`);if(r.length>Q)throw new Error(`${e} has ${r.length} rows; the limit is ${Q}.`);let o=t.map(s=>s.trim()),i=s=>r.some(c=>(c[s]??"").trim()!=="");for(;o.length&&o.at(-1)===""&&!i(o.length-1);)o.pop();if(!o.length)throw new Error(`${e} has no header row.`);let l=o.length===1&&[[";","semicolons"],["	","tabs"]].find(([s])=>o[0].split(s).length>=3);if(l)throw new Error(`${e} is separated by ${l[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return o.forEach((s,c)=>{if(s==="")throw new Error(`${e}: column ${c+1} has no name in the header row.`);if(o.indexOf(s)!==c)throw new Error(`${e}: the header has two columns named "${s}".`)}),r.forEach((s,c)=>{if(s.length>t.length||s.slice(o.length).some(b=>b.trim()!==""))throw new Error(`${F(e,c+1)} has more cells than the header has columns (${o.length}). Check for an unquoted comma.`)}),{file:e,header:o,rows:r}}var F=(e,n)=>`${e}#row=${n}`;var T=JSON.parse(v(L("","data/rule-card.json"),"utf8")),P="FAILED_PAYMENTS",x=e=>e.law??P,Ee=e=>(e.per_day_inr??T.compensation_per_day_inr)*100,Y=e=>x(e)===P?`Annex ${e.annex}`:`${T.laws[x(e)].id.split(",")[0]} ${e.annex}`,te={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},Te=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],_=class extends Error{},B=/^[A-Za-z0-9\-_/]{1,40}$/,Re=/^[A-Za-z ]{1,40}$/,Ae=/^[A-Za-z0-9_ \-/.]{1,40}$/,E=e=>Ae.test(e)?e:"[withheld]",Oe=e=>e.trim().toLowerCase().replace(/\s+/g," ");function w(e){let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!n)return null;let[t,r,o]=[Number(n[1]),Number(n[2]),Number(n[3])],i=new Date(Date.UTC(t,r-1,o));return i.getUTCFullYear()!==t||i.getUTCMonth()!==r-1||i.getUTCDate()!==o?null:Math.round(i.getTime()/864e5)}var A=e=>new Date(e*864e5).toISOString().slice(0,10);function $e(e){let n=new Map;for(let[o,i]of Object.entries(te))for(let l of i)n.set(l,o);let t={};e.header.forEach((o,i)=>{let l=n.get(Oe(o));if(l){if(l in t)throw new _(`two columns hold the same field: ${l} ("${e.header[t[l]]}" and "${o}")`);t[l]=i}});let r=Te.filter(o=>!(o in t));if(r.length)throw new _(`missing column: ${r.map(o=>`${o} (looked for: ${te[o].join(", ")})`).join("; ")}`);return t}function ae(e,n){let t=$e(e);if(e.rows.length===0)throw new _(`${e.file} has a header but no data rows`);let r=e.rows.map((a,f)=>{let d=h=>h in t?(a[t[h]]??"").trim():"";return{row:f+1,ref:d("ref"),date:d("date"),bank:d("bank"),direction:d("direction"),channel:d("channel"),amount:d("amount"),status:d("status"),settled:d("settled_date"),comp:d("compensation_paid"),account:d("account"),note:d("note")}}),o=null;for(let a of r)for(let[f,d]of[["date",a.date],["settled_date",a.settled]]){let h=w(d);h!==null&&(o===null||h>o.day)&&(o={day:h,row:a.row,col:f})}let i,l,s=(n??"").trim();if(s){let a=w(s);if(a===null)throw new _(`as_of "${E(s)}" is not a valid YYYY-MM-DD date`);if(o&&a<o.day)throw new _(`as_of ${s} is before ${A(o.day)} (row ${o.row}, ${o.col})`);i=a,l="instruction"}else{if(!o)throw new _("no as_of was given and the file has no valid date to default to");i=o.day,l=`default: latest date in the file (row ${o.row}, ${o.col})`}let c=new Map;for(let a of r)B.test(a.ref)&&c.set(a.ref,[...c.get(a.ref)??[],a.row]);let b=[],V=[],W=[],K=[];for(let a of r){let f=F(e.file,a.row),d=(N,be,ge=!0)=>K.push({row:a.row,cite:f,ref:B.test(a.ref)?a.ref:null,code:N,reason:be,left_out:ge});if(!B.test(a.ref)){d("BAD_REF",a.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(c.get(a.ref).length>1){d("DUPLICATE_REF",`ref appears on rows ${c.get(a.ref).join(", ")}`);continue}a.note!==""&&d("NOTE_QUARANTINED",`note quarantined: ${a.note.length} characters withheld from the model; rules unchanged`,!1);let h=a.status.toUpperCase();if(h!=="SUCCESS"&&h!=="FAILED"){d("BAD_STATUS",a.status===""?"no status":`status "${E(a.status)}" is not SUCCESS or FAILED`);continue}if(h==="SUCCESS"){W.push({ref:a.ref,row:a.row,cite:f});continue}let O=a.direction.toUpperCase();if(O!=="OUT"&&O!=="IN"){d("BAD_DIRECTION",a.direction===""?"no direction":`direction "${E(a.direction)}" is not OUT or IN`);continue}let S=a.channel.toUpperCase();if(T.outside_card.includes(S)){d("OUTSIDE_RULE_CARD",`channel ${S} is outside the rule card`);continue}let m=T.channels[S];if(!m){d("UNKNOWN_CHANNEL",a.channel===""?"unknown channel: blank":`unknown channel "${E(a.channel)}"; never guessed`);continue}let M=w(a.date);if(M===null){d("BAD_DATE",a.date===""?"date is blank":`date "${E(a.date)}" is not a valid YYYY-MM-DD date`);continue}let I=H(a.amount);if(I===null||I<=0){d("BAD_AMOUNT",`amount "${E(a.amount)}" is not a positive number`);continue}if(!Re.test(a.bank)){d("BAD_BANK",a.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let R=null;if(a.settled!==""){if(R=w(a.settled),R===null){d("BAD_SETTLED_DATE",`settled_date "${E(a.settled)}" is not a valid YYYY-MM-DD date`);continue}if(R<M){d("SETTLED_BEFORE_TRANSACTION",`settled_date ${a.settled} is before the transaction date ${a.date}`);continue}}let $=0;if(a.comp!==""){let N=H(a.comp);if(N===null||N<0){d("BAD_COMPENSATION_PAID",`compensation_paid "${E(a.comp)}" is not a number of rupees, zero or more`);continue}$=N}let z=a.bank.replace(/\s+/g," ").toUpperCase(),U=m.owed_to[O];if(U==="FLAG"){d("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(U!=="US"){V.push({ref:a.ref,row:a.row,cite:f,bank:z,direction:O,channel:S,owed_to:U,annex:m.annex,clause:Y(m),basis:m.basis});continue}let k=M+m.deadline_days;if(m.effective_from&&k<w(m.effective_from)){d("BEFORE_RULE_IN_FORCE",`the deadline ${A(k)} falls before ${m.effective_from}, when ${Y(m)} came into force`);continue}let Z=x(m)===P;if(Z&&R===null&&O==="IN"){d("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let q=Math.max(0,(R??i)-k),X=Ee(m),D=q*X,he=Math.max(0,D-$),me=$>D?"EXCESS":D===0?"NOTHING OWED":$===D?"MATCHED":$===0?"NOT RECEIVED":"SHORT";b.push({ref:a.ref,row:a.row,cite:f,bank:z,direction:O,channel:S,annex:m.annex,clause:Y(m),law:x(m),basis:m.basis,date:a.date,deadline_days:m.deadline_days,deadline:A(k),per_day:X,settled_date:R===null?null:a.settled,days_late:q,earned:D,received:$,due:he,principal_stuck:Z&&R===null?I:0,amount:I,status:me,account_last4:/\d{4}$/.test(a.account)?a.account.slice(-4):null})}let G=a=>({earned:a.reduce((f,d)=>f+d.earned,0),received:a.reduce((f,d)=>f+d.received,0),due:a.reduce((f,d)=>f+d.due,0),principal_stuck:a.reduce((f,d)=>f+d.principal_stuck,0)}),fe=[...new Set(b.map(a=>a.bank))].sort().map(a=>{let f=b.filter(h=>h.bank===a),d=f.filter(h=>h.due>0);return{bank:a,...G(f),claim_ids:d.map(h=>h.ref),claim_rows:d.map(h=>h.row)}});return{file:e.file,as_of:A(i),as_of_source:l,row_count:r.length,ours:b,not_ours:V,not_failed:W,flags:K,totals:G(b),by_bank:fe}}function g(e){let[n,t]=ee(Math.abs(e)).split("."),r=n.length<=3?n:`${n.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${n.slice(-3)}`;return`${e<0?"-":""}Rs ${r}${t==="00"?"":`.${t}`}`}var re={RECEIVED:[{channel:"UPI_P2P",label:"UPI"},{channel:"IMPS",label:"IMPS"},{channel:"NACH_CREDIT",label:"Salary, pension or refund (NACH)"},{channel:"CARD_TO_CARD",label:"Card to card"},{channel:"WALLET_P2P",label:"Wallet"},{channel:"APBS",label:"Aadhaar subsidy (APBS)"},{channel:"AEPS_TRANSFER",label:"Aadhaar transfer (AePS)"}],SENT:[{channel:"UPI_P2P",label:"UPI"},{channel:"IMPS",label:"IMPS"},{channel:"CARD_TO_CARD",label:"Card to card"},{channel:"WALLET_P2P",label:"Wallet"}],SHOP:[{channel:"UPI_MERCHANT",label:"UPI at a shop or site"},{channel:"POS",label:"Card at a shop"},{channel:"CARD_ONLINE",label:"Card online"},{channel:"WALLET_MERCHANT",label:"Wallet at a shop"}]},ie="https://cms.rbi.org.in",Se=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,De=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),y=e=>{let n=w(e);return n===null?e:new Date(n*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},j=(e,n)=>`${e} ${n}${e===1?"":"s"}`;function Ne(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function Ce(e){let{channel:n,direction:t}=Ne(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,De(e.bank)||"BANK",t,n,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(Se).join(",")}
`}var Ie={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report"},oe={ATM:"Money back",RECEIVED:"Money arrived",SENT:"Money back",MANDATE:"Money back",SHOP:"Money back",PROPERTY:"Papers returned",CREDIT:"Report corrected"},se={ATM:"Failed",RECEIVED:"Sender debited",SENT:"Failed",MANDATE:"Debited",SHOP:"Failed",PROPERTY:"Loan closed",CREDIT:"Complaint filed"};function le(e){let n=Ce(e),t={due:0,per_day:0,open:!1,csv:n};if(w(e.today)===null)return{...t,outcome:"CHECK",headline:"Pick today's date",lines:[]};if(w(e.date)===null)return{...t,outcome:"CHECK",headline:"Pick the date it started",lines:[`We need the date ${se[e.kind].toLowerCase()}.`]};let r;try{r=ae(ne("your case",n),e.today)}catch(c){if(c instanceof _)return{...t,outcome:"CHECK",headline:"One of the dates is after today",lines:["A date in the future cannot be late yet. Check the dates and try again."]};throw c}let o=r.ours[0];if(o)return ke(e,o,n);let i=r.not_ours[0];if(i){let c=i.owed_to==="PAYEE"?"the person you were paying":i.owed_to==="PAYER"?"the person who paid you":"nobody: the rule gives a deadline but names no one to pay";return{...t,outcome:"NOT_YOURS",clause:i.clause,headline:"This one is not owed to you",lines:[`For this kind of payment the RBI rule pays ${c}.`,i.owed_to==="PAYEE"?"If the money left your account and did not reach them on time, tell them: they can claim it from their bank.":"",`${i.clause}: ${i.basis}`,"Harjana never claims money that belongs to someone else."].filter(Boolean)}}let l=r.flags.find(c=>c.left_out),s={INCOMING_NEVER_CREDITED:"The money has not arrived yet, so the delay cannot be dated: it may still reach you or go back to the sender. Check again once it lands.",BEFORE_RULE_IN_FORCE:`The deadline fell before this RBI rule came into force, so it does not apply. ${l?.reason??""}`,SETTLED_BEFORE_TRANSACTION:"The date it was put right is before the date it started. Check the two dates.",BAD_AMOUNT:"Enter the amount as a number of rupees.",BAD_COMPENSATION_PAID:"Enter compensation already received as a number of rupees, or leave it blank.",BAD_BANK:"Enter the name of the bank or lender.",UNKNOWN_CHANNEL:"Pick how the payment was made."};return{...t,outcome:"CHECK",headline:l?.code==="BEFORE_RULE_IN_FORCE"?"This rule did not apply yet":"Not enough to decide",lines:[s[l?.code??""]??l?.reason??"The engine could not decide this case."]}}function ke(e,n,t){let r=T.laws[n.law],o=n.settled_date===null,i=n.settled_date??e.today,l=[`${se[e.kind]} ${y(n.date)}. The deadline was ${y(n.deadline)} (${j(n.deadline_days,"day")}).`,o?`${oe[e.kind]}: not yet, so we count to today, ${y(e.today)}.`:`${oe[e.kind]} ${y(i)}.`,`${j(n.days_late,"day")} late \xD7 ${g(n.per_day)} a day = ${g(n.earned)}${n.received?`, less ${g(n.received)} already paid`:""}.`];if(n.due===0)return{outcome:"NOTHING_YET",headline:n.days_late===0?"Put right in time: nothing is owed":"Already paid in full",lines:l,due:0,per_day:n.per_day,open:o,clause:n.clause,law:r.name,csv:t};let s=A(w(e.today)+30),c={PROPERTY:"The lender owes this where the delay is its fault, and must tell you the reason for any delay (para 6).",CREDIT:"The bank or lender has 21 of the 30 days and the credit bureau the rest; whichever was late pays its share (para 2)."};return{outcome:"OWED",headline:`${n.bank} owes you ${g(n.due)}`,lines:[...l,o?`It grows by ${g(n.per_day)} every day until it is put right.`:"",c[e.kind]??""].filter(Boolean),due:n.due,per_day:n.per_day,open:o,clause:n.clause,law:r.name,csv:t,letter:xe(e,n,r),escalate:{opens:s,last_day:A(w(s)+90),url:ie}}}function xe(e,n,t){let r=n.settled_date===null;return[`To: The Grievance Redressal Officer, ${n.bank}`,`Date: ${y(e.today)}`,`Subject: Compensation due under ${t.id.split(",")[0]} (${t.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${y(n.date)} ${e.kind==="PROPERTY"?"I repaid my loan in full":e.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":`${Ie[e.kind]} began${n.amount>100?` (amount ${g(n.amount)})`:""}`}. Under ${t.id.split(",")[0]} dated ${y(t.date)}, "${t.title}", ${n.law==="FAILED_PAYMENTS"?`Annex row ${n.annex}`:n.annex}, this had to be put right by ${y(n.deadline)}.`,r?`As of ${y(e.today)} it still has not been.`:`It was put right on ${y(n.settled_date)}.`,`That is ${j(n.days_late,"day")} late. At ${g(n.per_day)} per day the compensation is ${g(n.earned)}${n.received?`, of which ${g(n.received)} has been paid`:""}. I request that you credit ${g(n.due)} to my account${r?`, with ${g(n.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,t===T.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${ie}.`,"","Yours faithfully,","[Your name]","[Account or loan number]","","Figures worked out by Harjana's rule engine from the dates above. Not legal advice."].filter((o,i,l)=>o!==""||l[i-1]!=="").join(`
`)}var p=e=>document.getElementById(e);function u(e,n="",t=""){let r=document.createElement(e);return n&&(r.className=n),t&&(r.textContent=t),r}var de=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},ce=[{kind:"ATM",icon:"\u{1F3E7}",title:"ATM took money, no cash",sub:"Account debited, cash not given",bank:"Your bank",start:"Date of the failed withdrawal",done:"Date the money came back",amount:!0},{kind:"RECEIVED",icon:"\u{1F4E5}",title:"Money due to me came late",sub:"UPI, IMPS, salary, refund, subsidy",bank:"Your bank",start:"Date the sender was debited",done:"Date it reached your account",amount:!0,method:"RECEIVED"},{kind:"MANDATE",icon:"\u{1F501}",title:"Auto-debit after I cancelled it",sub:"EMI or subscription mandate revoked",bank:"Your bank",start:"Date of the debit",done:"Date the money came back",amount:!0},{kind:"PROPERTY",icon:"\u{1F3E0}",title:"Loan closed, papers not back",sub:"Home, car, gold or business loan",bank:"Lender",start:"Date the loan was fully repaid",done:"Date the papers were returned",amount:!1,lost:!0},{kind:"CREDIT",icon:"\u{1F4CA}",title:"Credit report still wrong",sub:"CIBIL, Experian, Equifax or CRIF",bank:"Who you complained to",start:"Date you filed the complaint",done:"Date it was corrected",amount:!1},{kind:"SENT",icon:"\u{1F4E4}",title:"Money I sent failed",sub:"UPI or IMPS to a person",bank:"Your bank",start:"Date of the payment",done:"Date the money came back",amount:!0,method:"SENT"},{kind:"SHOP",icon:"\u{1F6D2}",title:"Payment at a shop failed",sub:"Card, UPI or wallet at a merchant",bank:"Your bank",start:"Date of the payment",done:"Date the money came back",amount:!0,method:"SHOP"}],C=ce[0],Pe=null,ue=!1;function Me(e){C=e,document.querySelectorAll(".kind").forEach(t=>t.classList.toggle("on",t.dataset.kind===e.kind)),p("f-bank-l").textContent=e.bank,p("f-date-l").textContent=e.start,p("f-resolved-l").textContent=e.done,p("f-amount-w").hidden=!e.amount,p("f-lost-w").hidden=!e.lost;let n=p("f-method");p("f-method-w").hidden=!e.method,n.replaceChildren(...(e.method?re[e.method]:[]).map(t=>{let r=u("option","",t.label);return r.value=t.channel,r})),p("form").hidden=!1,p("result").hidden=!0,p("form").scrollIntoView({behavior:"smooth",block:"start"})}function pe(){let e=n=>p(n).value.trim();return{kind:C.kind,method:C.method?e("f-method"):void 0,bank:e("f-bank"),date:e("f-date"),resolved:p("f-open").checked?"":e("f-resolved"),amount:C.amount?e("f-amount"):"",paid:e("f-paid"),lost:C.lost?p("f-lost").checked:!1,today:e("f-today")||de()}}function Ue(e){e={...e,headline:e.headline.replace(/Rs /g,"\u20B9"),lines:e.lines.map(o=>o.replace(/Rs /g,"\u20B9"))},Pe=e;let n=p("result");n.hidden=!1,n.className=`result ${e.outcome.toLowerCase()}`;let t=[u("div","tag",e.outcome==="OWED"?"The law says you are owed":e.outcome==="NOT_YOURS"||e.outcome==="NOTHING_YET"?"Checked":"One more thing"),u("h2","",e.headline)];e.outcome==="OWED"&&e.open&&t.push(u("div","tick",`+\u20B9${(e.per_day/100).toLocaleString("en-IN")} every day it stays unresolved`));let r=u("ul");for(let o of e.lines)r.append(u("li","",o));if(t.push(r),e.clause&&t.push(u("p","law",`${e.law?e.law+" \xB7 ":""}${e.clause}`)),e.letter){let o=u("pre","letter",e.letter),i=u("div","actions"),l=u("button","btn","Copy the letter");if(l.onclick=async()=>{try{await navigator.clipboard.writeText(e.letter),l.textContent="Copied"}catch{ve(o)}},i.append(l),"share"in navigator){let c=u("button","btn alt","Share");c.onclick=()=>navigator.share({title:"Compensation claim",text:e.letter}).catch(()=>{}),i.append(c)}let s=u("a","btn alt","WhatsApp");if(s.href=`https://wa.me/?text=${encodeURIComponent(e.letter)}`,s.target="_blank",s.rel="noopener",i.append(s),t.push(u("h3","","Your claim letter, ready to send"),o,i),e.escalate){let c=u("p","esc");c.append(`Not paid in 30 days? From ${e.escalate.opens} you can take it to the RBI Ombudsman, free, until ${e.escalate.last_day}: `);let b=u("a","",e.escalate.url);b.href=e.escalate.url,b.target="_blank",b.rel="noopener",c.append(b),t.push(c)}if(ue){let c=u("button","btn agent","File it through Harjana's agent");c.onclick=()=>Le(c),t.push(u("h3","","Or let the agent file it"),u("p","hint","Starts a real run on TrueForge. The claim waits for your approval before anything is filed."),c,u("div","run")),t.at(-1).id="run"}}n.replaceChildren(...t),n.scrollIntoView({behavior:"smooth",block:"start"})}function ve(e){let n=document.createRange();n.selectNodeContents(e);let t=getSelection();t?.removeAllRanges(),t?.addRange(n)}async function Le(e){e.setAttribute("disabled","");let n=p("run"),t=(l,s="")=>{let c=u("p",s,l);return n.append(c),c.scrollIntoView({behavior:"smooth",block:"nearest"}),c},r;try{r=await fetch("/api/check/run",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(pe())})}catch{t("The laptop running Harjana cannot be reached.","err");return}let o=await r.json();if(!r.ok){t(o.error??"The run could not start.","err"),e.removeAttribute("disabled");return}t(o.mode==="agent"?`Agent run started on TrueForge (${o.model}).`:"TrueForge is not running here, so the tools run without a model (tools-only mode).");let i=new EventSource(`/api/runs/${o.id}/events`);i.onmessage=l=>{let s=JSON.parse(l.data);s.type==="session"?t(`TrueForge session ${s.id}`,"mono"):s.type==="tool"?t(`\u2192 ${s.name}`,"mono"):s.type==="approval"?He(s,o.id,n):s.type==="decision"?t(s.allow?"\u2713 Allowed":`\u2717 Denied${s.reason?`: ${s.reason}`:""}`,s.allow?"ok":"err"):s.type==="done"&&(i.close(),t(s.status==="completed"||s.status==="COMPLETED"?"Done. The claim and the letter are in the claims desk on the laptop.":`Finished: ${s.status}${s.error?` (${s.error})`:""}`,"ok"))}}function He(e,n,t){let r=u("div","approve"),o=e.name==="file_claim"?`File a claim on ${e.args.bank} for \u20B9${e.args.amount}`:e.name==="post_ledger_entry"?`Book \u20B9${e.args.total} as a receivable`:e.name;r.append(u("div","tag","Waiting for your approval"),u("b","",o));let i=u("button","btn ok","Allow"),l=u("button","btn deny","Deny"),s=async b=>{i.setAttribute("disabled",""),l.setAttribute("disabled",""),await fetch(`/api/runs/${n}/approvals/${e.id}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({allow:b,reason:b?"":"Declined on the phone"})})};i.onclick=()=>s(!0),l.onclick=()=>s(!1);let c=u("div","actions");c.append(i,l),r.append(c),t.append(r),r.scrollIntoView({behavior:"smooth",block:"nearest"})}function Fe(){let e=p("kinds");for(let n of ce){let t=u("button","kind");t.dataset.kind=n.kind,t.append(u("span","ic",n.icon),u("b","",n.title),u("small","",n.sub)),t.onclick=()=>Me(n),e.append(t)}p("f-today").value=de(),p("f-open").onchange=n=>{p("f-resolved").disabled=n.target.checked},p("form").onsubmit=n=>{n.preventDefault(),Ue(le(pe()))},fetch("/api/status").then(n=>n.ok?n.json():null).then(n=>{ue=!!n&&"max_rows"in n}).catch(()=>{})}Fe();})();
