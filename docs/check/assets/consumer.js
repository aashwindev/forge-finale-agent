/* Copeybara phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var Ce=`{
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
`,F=()=>Ce;var ne=(...e)=>e.filter(Boolean).join("/"),Y=ne;var te=2e3;function Ae(e){let n=[],t=[],o="",a=!1;for(let s=0;s<e.length;s++){let r=e[s];a?r==='"'&&e[s+1]==='"'?(o+='"',s++):r==='"'?a=!1:o+=r:r==='"'?a=!0:r===","?(t.push(o),o=""):r===`
`||r==="\r"?(r==="\r"&&e[s+1]===`
`&&s++,t.push(o),o="",t.some(l=>l.trim()!=="")&&n.push(t),t=[]):o+=r}return t.push(o),t.some(s=>s.trim()!=="")&&n.push(t),n}function B(e){if(e==null)return null;let n=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),t=!1;if(/^\(.*\)$/.test(n)&&(t=!0,n=n.slice(1,-1)),n.startsWith("-")&&(t=!t,n=n.slice(1)),!/^\d+(\.\d{1,2})?$/.test(n))return null;let[o,a=""]=n.split("."),s=Number(o)*100+Number(a.padEnd(2,"0"));return t?-s:s}function ae(e){let n=e<0?"-":"",t=Math.abs(e);return`${n}${Math.floor(t/100)}.${String(t%100).padStart(2,"0")}`}function oe(e,n){let[t,...o]=Ae(n);if(!t)throw new Error(`${e} is empty.`);if(o.length>te)throw new Error(`${e} has ${o.length} rows; the limit is ${te}.`);let a=t.map(l=>l.trim()),s=l=>o.some(p=>(p[l]??"").trim()!=="");for(;a.length&&a.at(-1)===""&&!s(a.length-1);)a.pop();if(!a.length)throw new Error(`${e} has no header row.`);let r=a.length===1&&[[";","semicolons"],["	","tabs"]].find(([l])=>a[0].split(l).length>=3);if(r)throw new Error(`${e} is separated by ${r[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return a.forEach((l,p)=>{if(l==="")throw new Error(`${e}: column ${p+1} has no name in the header row.`);if(a.indexOf(l)!==p)throw new Error(`${e}: the header has two columns named "${l}".`)}),o.forEach((l,p)=>{if(l.length>t.length||l.slice(a.length).some(g=>g.trim()!==""))throw new Error(`${V(e,p+1)} has more cells than the header has columns (${a.length}). Check for an unquoted comma.`)}),{file:e,header:a,rows:o}}var V=(e,n)=>`${e}#row=${n}`;var E=JSON.parse(F(Y("","data/rule-card.json"),"utf8")),v="FAILED_PAYMENTS",M=e=>e.law??v,Ie=e=>(e.per_day_inr??E.compensation_per_day_inr)*100,$e=e=>(E.national_holidays??[]).includes(new Date(e*864e5).toISOString().slice(5,10));function Oe(e,n){if(!n.working_days)return e+n.deadline_days;let t=e;for(let o=n.deadline_days;o>0;){t+=1;let a=((t+4)%7+7)%7;a!==0&&a!==6&&!$e(t)&&(o-=1)}return t}var j=e=>M(e)===v?`Annex ${e.annex}`:`${E.laws[M(e)].id.split(",")[0]} ${e.annex}`,re={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},ke=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],_=class extends Error{},K=/^[A-Za-z0-9\-_/]{1,40}$/,Se=/^[A-Za-z ]{1,40}$/,Ne=/^[A-Za-z0-9_ \-/.]{1,40}$/,C=e=>Ne.test(e)?e:"[withheld]",xe=e=>e.trim().toLowerCase().replace(/\s+/g," ");function y(e){let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!n)return null;let[t,o,a]=[Number(n[1]),Number(n[2]),Number(n[3])],s=new Date(Date.UTC(t,o-1,a));return s.getUTCFullYear()!==t||s.getUTCMonth()!==o-1||s.getUTCDate()!==a?null:Math.round(s.getTime()/864e5)}var I=e=>new Date(e*864e5).toISOString().slice(0,10);function Pe(e){let n=new Map;for(let[a,s]of Object.entries(re))for(let r of s)n.set(r,a);let t={};e.header.forEach((a,s)=>{let r=n.get(xe(a));if(r){if(r in t)throw new _(`two columns hold the same field: ${r} ("${e.header[t[r]]}" and "${a}")`);t[r]=s}});let o=ke.filter(a=>!(a in t));if(o.length)throw new _(`missing column: ${o.map(a=>`${a} (looked for: ${re[a].join(", ")})`).join("; ")}`);return t}function ie(e,n){let t=Pe(e);if(e.rows.length===0)throw new _(`${e.file} has a header but no data rows`);let o=e.rows.map((i,f)=>{let d=m=>m in t?(i[t[m]]??"").trim():"";return{row:f+1,ref:d("ref"),date:d("date"),bank:d("bank"),direction:d("direction"),channel:d("channel"),amount:d("amount"),status:d("status"),settled:d("settled_date"),comp:d("compensation_paid"),account:d("account"),note:d("note")}}),a=null;for(let i of o)for(let[f,d]of[["date",i.date],["settled_date",i.settled]]){let m=y(d);m!==null&&(a===null||m>a.day)&&(a={day:m,row:i.row,col:f})}let s,r,l=(n??"").trim();if(l){let i=y(l);if(i===null)throw new _(`as_of "${C(l)}" is not a valid YYYY-MM-DD date`);if(a&&i<a.day)throw new _(`as_of ${l} is before ${I(a.day)} (row ${a.row}, ${a.col})`);s=i,r="instruction"}else{if(!a)throw new _("no as_of was given and the file has no valid date to default to");s=a.day,r=`default: latest date in the file (row ${a.row}, ${a.col})`}let p=new Map;for(let i of o)K.test(i.ref)&&p.set(i.ref,[...p.get(i.ref)??[],i.row]);let g=[],h=[],A=[],z=[];for(let i of o){let f=V(e.file,i.row),d=(N,Te,Re=!0)=>z.push({row:i.row,cite:f,ref:K.test(i.ref)?i.ref:null,code:N,reason:Te,left_out:Re});if(!K.test(i.ref)){d("BAD_REF",i.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(p.get(i.ref).length>1){d("DUPLICATE_REF",`ref appears on rows ${p.get(i.ref).join(", ")}`);continue}i.note!==""&&d("NOTE_QUARANTINED",`note quarantined: ${i.note.length} characters withheld from the model; rules unchanged`,!1);let m=i.status.toUpperCase();if(m!=="SUCCESS"&&m!=="FAILED"){d("BAD_STATUS",i.status===""?"no status":`status "${C(i.status)}" is not SUCCESS or FAILED`);continue}if(m==="SUCCESS"){A.push({ref:i.ref,row:i.row,cite:f});continue}let $=i.direction.toUpperCase();if($!=="OUT"&&$!=="IN"){d("BAD_DIRECTION",i.direction===""?"no direction":`direction "${C(i.direction)}" is not OUT or IN`);continue}let k=i.channel.toUpperCase();if(E.outside_card.includes(k)){d("OUTSIDE_RULE_CARD",`channel ${k} is outside the rule card`);continue}let b=E.channels[k];if(!b){d("UNKNOWN_CHANNEL",i.channel===""?"unknown channel: blank":`unknown channel "${C(i.channel)}"; never guessed`);continue}let L=y(i.date);if(L===null){d("BAD_DATE",i.date===""?"date is blank":`date "${C(i.date)}" is not a valid YYYY-MM-DD date`);continue}let x=B(i.amount);if(x===null||x<=0){d("BAD_AMOUNT",`amount "${C(i.amount)}" is not a positive number`);continue}if(!Se.test(i.bank)){d("BAD_BANK",i.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let D=null;if(i.settled!==""){if(D=y(i.settled),D===null){d("BAD_SETTLED_DATE",`settled_date "${C(i.settled)}" is not a valid YYYY-MM-DD date`);continue}if(D<L){d("SETTLED_BEFORE_TRANSACTION",`settled_date ${i.settled} is before the transaction date ${i.date}`);continue}}let O=0;if(i.comp!==""){let N=B(i.comp);if(N===null||N<0){d("BAD_COMPENSATION_PAID",`compensation_paid "${C(i.comp)}" is not a number of rupees, zero or more`);continue}O=N}let Z=i.bank.replace(/\s+/g," ").toUpperCase(),H=b.owed_to[$];if(H==="FLAG"){d("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(H!=="US"){h.push({ref:i.ref,row:i.row,cite:f,bank:Z,direction:$,channel:k,owed_to:H,annex:b.annex,clause:j(b),basis:b.basis});continue}let P=Oe(L,b);if(b.effective_from&&P<y(b.effective_from)){d("BEFORE_RULE_IN_FORCE",`the deadline ${I(P)} falls before ${b.effective_from}, when ${j(b)} came into force`);continue}let J=M(b)===v;if(J&&D===null&&$==="IN"){d("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let Q=Math.max(0,(D??s)-P),ee=Ie(b),S=Q*ee,_e=Math.max(0,S-O),Ee=O>S?"EXCESS":S===0?"NOTHING OWED":O===S?"MATCHED":O===0?"NOT RECEIVED":"SHORT";g.push({ref:i.ref,row:i.row,cite:f,bank:Z,direction:$,channel:k,annex:b.annex,clause:j(b),law:M(b),basis:b.basis,date:i.date,deadline_days:b.deadline_days,deadline:I(P),per_day:ee,settled_date:D===null?null:i.settled,days_late:Q,earned:S,received:O,due:_e,principal_stuck:J&&D===null?x:0,amount:x,status:Ee,account_last4:/\d{4}$/.test(i.account)?i.account.slice(-4):null})}let X=i=>({earned:i.reduce((f,d)=>f+d.earned,0),received:i.reduce((f,d)=>f+d.received,0),due:i.reduce((f,d)=>f+d.due,0),principal_stuck:i.reduce((f,d)=>f+d.principal_stuck,0)}),ye=[...new Set(g.map(i=>i.bank))].sort().map(i=>{let f=g.filter(m=>m.bank===i),d=f.filter(m=>m.due>0);return{bank:i,...X(f),claim_ids:d.map(m=>m.ref),claim_rows:d.map(m=>m.row)}});return{file:e.file,as_of:I(s),as_of_source:r,row_count:o.length,ours:g,not_ours:h,not_failed:A,flags:z,totals:X(g),by_bank:ye}}function w(e){let[n,t]=ae(Math.abs(e)).split("."),o=n.length<=3?n:`${n.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${n.slice(-3)}`;return`${e<0?"-":""}Rs ${o}${t==="00"?"":`.${t}`}`}var le={RECEIVED:[{channel:"UPI_P2P",label:"UPI"},{channel:"IMPS",label:"IMPS"},{channel:"NACH_CREDIT",label:"Salary, pension or refund (NACH)"},{channel:"CARD_TO_CARD",label:"Card to card"},{channel:"WALLET_P2P",label:"Wallet"},{channel:"APBS",label:"Aadhaar subsidy (APBS)"},{channel:"AEPS_TRANSFER",label:"Aadhaar transfer (AePS)"}],SENT:[{channel:"UPI_P2P",label:"UPI"},{channel:"IMPS",label:"IMPS"},{channel:"CARD_TO_CARD",label:"Card to card"},{channel:"WALLET_P2P",label:"Wallet"}],SHOP:[{channel:"UPI_MERCHANT",label:"UPI at a shop or site"},{channel:"POS",label:"Card at a shop"},{channel:"CARD_ONLINE",label:"Card online"},{channel:"WALLET_MERCHANT",label:"Wallet at a shop"}]},de="https://cms.rbi.org.in",Me=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,ve=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),T=e=>{let n=y(e);return n===null?e:new Date(n*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},W=(e,n)=>`${e} ${n}${e===1?"":"s"}`;function Ue(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"CARD":return{channel:"CREDIT_CARD_CLOSURE",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function Le(e){let{channel:n,direction:t}=Ue(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,ve(e.bank)||"BANK",t,n,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(Me).join(",")}
`}var He={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report",CARD:"closing your credit card"},se={ATM:"Money back",RECEIVED:"Money arrived",SENT:"Money back",MANDATE:"Money back",SHOP:"Money back",PROPERTY:"Papers returned",CREDIT:"Report corrected",CARD:"Card closed"},ce={ATM:"Failed",RECEIVED:"Sender debited",SENT:"Failed",MANDATE:"Debited",SHOP:"Failed",PROPERTY:"Loan closed",CREDIT:"Complaint filed",CARD:"Closure requested"};function ue(e){let n=Le(e),t={due:0,per_day:0,open:!1,csv:n};if(y(e.today)===null)return{...t,outcome:"CHECK",headline:"Pick today's date",lines:[]};if(y(e.date)===null)return{...t,outcome:"CHECK",headline:"Pick the date it started",lines:[`We need the date ${ce[e.kind].toLowerCase()}.`]};let o;try{o=ie(oe("your case",n),e.today)}catch(p){if(p instanceof _)return{...t,outcome:"CHECK",headline:"One of the dates is after today",lines:["A date in the future cannot be late yet. Check the dates and try again."]};throw p}let a=o.ours[0];if(a)return Fe(e,a,n);let s=o.not_ours[0];if(s){let p=s.owed_to==="PAYEE"?"the person you were paying":s.owed_to==="PAYER"?"the person who paid you":"nobody: the rule gives a deadline but names no one to pay";return{...t,outcome:"NOT_YOURS",clause:s.clause,headline:"This one is not owed to you",lines:[`For this kind of payment the RBI rule pays ${p}.`,s.owed_to==="PAYEE"?"If the money left your account and did not reach them on time, tell them: they can claim it from their bank.":"",`${s.clause}: ${s.basis}`,"Copeybara never claims money that belongs to someone else."].filter(Boolean)}}let r=o.flags.find(p=>p.left_out),l={INCOMING_NEVER_CREDITED:"The money has not arrived yet, so the delay cannot be dated: it may still reach you or go back to the sender. Check again once it lands.",BEFORE_RULE_IN_FORCE:`The deadline fell before this RBI rule came into force, so it does not apply. ${r?.reason??""}`,SETTLED_BEFORE_TRANSACTION:"The date it was put right is before the date it started. Check the two dates.",BAD_AMOUNT:"Enter the amount as a number of rupees.",BAD_COMPENSATION_PAID:"Enter compensation already received as a number of rupees, or leave it blank.",BAD_BANK:"Enter the name of the bank or lender.",UNKNOWN_CHANNEL:"Pick how the payment was made."};return{...t,outcome:"CHECK",headline:r?.code==="BEFORE_RULE_IN_FORCE"?"This rule did not apply yet":"Not enough to decide",lines:[l[r?.code??""]??r?.reason??"The engine could not decide this case."]}}function Fe(e,n,t){let o=E.laws[n.law],a=n.settled_date===null,s=n.settled_date??e.today,r=[`${ce[e.kind]} ${T(n.date)}. The deadline was ${T(n.deadline)} (${W(n.deadline_days,"day")}).`,a?`${se[e.kind]}: not yet, so we count to today, ${T(e.today)}.`:`${se[e.kind]} ${T(s)}.`,`${W(n.days_late,"day")} late \xD7 ${w(n.per_day)} a day = ${w(n.earned)}${n.received?`, less ${w(n.received)} already paid`:""}.`];if(n.due===0)return{outcome:"NOTHING_YET",headline:n.days_late===0?"Put right in time: nothing is owed":"Already paid in full",lines:r,due:0,per_day:n.per_day,open:a,clause:n.clause,law:o.name,csv:t};let l=I(y(e.today)+30),p={PROPERTY:"The lender owes this where the delay is its fault, and must tell you the reason for any delay (para 6).",CREDIT:"The bank or lender has 21 of the 30 days and the credit bureau the rest; whichever was late pays its share (para 2).",CARD:"This applies once every due on the card is paid: the 7 working days count from then. Weekends and national holidays are skipped."};return{outcome:"OWED",headline:`${n.bank} owes you ${w(n.due)}`,lines:[...r,a?`It grows by ${w(n.per_day)} every day until it is put right.`:"",p[e.kind]??""].filter(Boolean),due:n.due,per_day:n.per_day,open:a,clause:n.clause,law:o.name,csv:t,letter:Ye(e.kind,e.today,n),escalate:{opens:l,last_day:I(y(l)+90),url:de}}}function Ye(e,n,t,o){let a=E.laws[t.law],s={kind:e,today:n},r=t.settled_date===null;return[`To: The Grievance Redressal Officer, ${t.bank}`,`Date: ${T(s.today)}`,`Subject: Compensation due under ${a.id.split(",")[0]} (${a.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${T(t.date)} ${s.kind==="PROPERTY"?"I repaid my loan in full":s.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":s.kind==="CARD"?"I asked you to close my credit card, with no dues outstanding":`${He[s.kind]} began${t.amount>100?` (amount ${w(t.amount)})`:""}`}. Under ${a.id.split(",")[0]} dated ${T(a.date)}, "${a.title}", ${t.law==="FAILED_PAYMENTS"?`Annex row ${t.annex}`:t.annex}, this had to be put right by ${T(t.deadline)}.`,r?`As of ${T(s.today)} it still has not been.`:`It was put right on ${T(t.settled_date)}.`,`That is ${W(t.days_late,"day")} late. At ${w(t.per_day)} per day the compensation is ${w(t.earned)}${t.received?`, of which ${w(t.received)} has been paid`:""}. I request that you credit ${w(t.due)} to my account${r?`, with ${w(t.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,a===E.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${de}.`,"","Yours faithfully,",o?.name?.trim()||"[Your name]",o?.account?.trim()?`${e==="PROPERTY"?"Loan":e==="CARD"?"Card":e==="CREDIT"?"Complaint":"Account"} number: ${o.account.trim()}`:"[Account or loan number]","","Figures worked out by Copeybara's rule engine from the dates above. Not legal advice."].filter((l,p,g)=>l!==""||g[p-1]!=="").join(`
`)}var Be=[[/\b(SBI|STATE BANK)\b/i,"gm.customer@sbi.co.in"],[/\bICICI\b/i,"headservicequality@icicibank.com"],[/\bAXIS\b/i,"nodal.officer@axisbank.com"]];function G(e){return Be.find(([n])=>n.test(e))?.[1]??""}function pe(e,n){let t=/^Subject: (.*)$/m.exec(n)?.[1]??"Compensation due under RBI rules";return`mailto:${G(e)}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`}function c(e,n="",t=""){let o=document.createElement(e);return n&&(o.className=n),t&&(o.textContent=t),o}var q=(e,n)=>fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(n)});function fe(e,n,t){let o=(s,r="")=>{let l=c("p",r,s);return n.append(l),l.scrollIntoView({behavior:"smooth",block:"nearest"}),l},a=new EventSource(`/api/runs/${e}/events`);a.onmessage=s=>{let r=JSON.parse(s.data);if(r.type==="started")o(r.mode==="agent"?`Agent run on TrueForge (${r.model}).`:"Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.");else if(r.type==="session")o(`TrueForge session ${r.id}`,"mono");else if(r.type==="tool")o(`\u2192 ${r.name}`,"mono");else if(r.type==="approval")Ve(r,e,n);else if(r.type==="decision")o(r.allow?"\u2713 Allowed":`\u2717 Denied${r.reason?`: ${r.reason}`:""}`,r.allow?"ok":"err"),r.allow&&window.fx?.celebrate();else if(r.type==="done"){a.close();let l=r.cost_usd!=null?` \xB7 model cost $${Number(r.cost_usd).toFixed(4)}`:"";o(r.error?`Stopped: ${r.error}`:`Done in ${Math.round((r.ms??0)/1e3)} s${r.tokens?` \xB7 ${r.tokens.toLocaleString("en-IN")} tokens`:""}${l}. Letters and filings are in the claims desk.`,r.error?"err":"ok"),t?.(r)}}}function Ve(e,n,t){let o=c("div","approve"),a=h=>"\u20B9"+Number(h).toLocaleString("en-IN",{maximumFractionDigits:2}),s=e.name==="file_claim"?`File a claim on ${e.args.bank} for ${a(e.args.amount)}`:e.name==="post_ledger_entry"?`Record ${a(e.args.total)} as money owed to you`:e.name;o.append(c("div","tag","Waiting for your approval"),c("b","",s)),e.name==="file_claim"&&e.args.claim_ids&&o.append(c("small","",`Covers ${e.args.claim_ids.join(", ")}`));let r=c("button","btn ok","Allow"),l=c("button","btn deny","Deny"),p=async h=>{r.setAttribute("disabled",""),l.setAttribute("disabled",""),await q(`/api/runs/${n}/approvals/${e.id}`,{allow:h,reason:h?"":"Declined by the account holder"})};r.onclick=()=>p(!0),l.onclick=()=>p(!1);let g=c("div","actions");g.append(r,l),o.append(g),t.append(o),o.scrollIntoView({behavior:"smooth",block:"nearest"})}var u=e=>document.getElementById(e),U=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},me=[{kind:"ATM",icon:"\u{1F3E7}",title:"ATM took money, no cash",sub:"Account debited, cash not given",bank:"Your bank",start:"Date of the failed withdrawal",done:"Date the money came back",amount:!0},{kind:"RECEIVED",icon:"\u{1F4E5}",title:"Money due to me came late",sub:"UPI, IMPS, salary, refund, subsidy",bank:"Your bank",start:"Date the sender was debited",done:"Date it reached your account",amount:!0,method:"RECEIVED"},{kind:"MANDATE",icon:"\u{1F501}",title:"Auto-debit after I cancelled it",sub:"EMI or subscription mandate revoked",bank:"Your bank",start:"Date of the debit",done:"Date the money came back",amount:!0},{kind:"PROPERTY",icon:"\u{1F3E0}",title:"Loan closed, papers not back",sub:"Home, car, gold or business loan",bank:"Lender",start:"Date the loan was fully repaid",done:"Date the papers were returned",amount:!1,lost:!0},{kind:"CREDIT",icon:"\u{1F4CA}",title:"Credit report still wrong",sub:"CIBIL, Experian, Equifax or CRIF",bank:"Who you complained to",start:"Date you filed the complaint",done:"Date it was corrected",amount:!1},{kind:"CARD",icon:"\u{1F4B3}",title:"Credit card not closed",sub:"Asked to close it, dues paid",bank:"Card issuer",start:"Date you asked (or cleared dues, if later)",done:"Date it was closed",amount:!1},{kind:"SENT",icon:"\u{1F4E4}",title:"Money I sent failed",sub:"UPI or IMPS to a person",bank:"Your bank",start:"Date of the payment",done:"Date the money came back",amount:!0,method:"SENT"},{kind:"SHOP",icon:"\u{1F6D2}",title:"Payment at a shop failed",sub:"Card, UPI or wallet at a merchant",bank:"Your bank",start:"Date of the payment",done:"Date the money came back",amount:!0,method:"SHOP"}],R=me[0],je=null,be=!1;function Ke(e){R=e,document.querySelectorAll(".kind").forEach(t=>t.classList.toggle("on",t.dataset.kind===e.kind)),u("f-bank-l").textContent=e.bank,u("f-date-l").textContent=e.start,u("f-resolved-l").textContent=e.done,u("f-amount-w").hidden=!e.amount,u("f-lost-w").hidden=!e.lost;let n=u("f-method");u("f-method-w").hidden=!e.method,n.replaceChildren(...(e.method?le[e.method]:[]).map(t=>{let o=c("option","",t.label);return o.value=t.channel,o})),u("form").hidden=!1,u("result").hidden=!0,u("form").scrollIntoView({behavior:"smooth",block:"start"})}function ge(){let e=n=>u(n).value.trim();return{kind:R.kind,method:R.method?e("f-method"):void 0,bank:e("f-bank"),date:e("f-date"),resolved:u("f-open").checked?"":e("f-resolved"),amount:R.amount?e("f-amount"):"",paid:e("f-paid"),lost:R.lost?u("f-lost").checked:!1,today:e("f-today")||U()}}function We(e){e={...e,headline:e.headline.replace(/Rs /g,"\u20B9"),lines:e.lines.map(a=>a.replace(/Rs /g,"\u20B9"))},je=e;let n=u("result");n.hidden=!1,n.className=`result is-${e.outcome.toLowerCase()}`;let t=[c("div","tag",e.outcome==="OWED"?"The law says you are owed":e.outcome==="NOT_YOURS"||e.outcome==="NOTHING_YET"?"Checked":"One more thing"),c("h2","",e.headline)];e.outcome==="OWED"&&e.open&&t.push(c("div","tick",`+\u20B9${(e.per_day/100).toLocaleString("en-IN")} every day it stays unresolved`));let o=c("ul");for(let a of e.lines)o.append(c("li","",a));if(t.push(o),e.clause&&t.push(c("p","law",`${e.law?e.law+" \xB7 ":""}${e.clause}`)),e.letter){let a=c("pre","letter",e.letter),s=c("div","actions"),r=c("button","btn","Copy the letter");if(r.onclick=async()=>{try{await navigator.clipboard.writeText(e.letter),r.textContent="Copied"}catch{qe(a)}},s.append(r),"share"in navigator){let h=c("button","btn alt","Share");h.onclick=()=>navigator.share({title:"Compensation claim",text:e.letter}).catch(()=>{}),s.append(h)}let l=c("a","btn alt","WhatsApp");l.href=`https://api.whatsapp.com/send?text=${encodeURIComponent(`${e.headline}${e.clause?` (${e.law?e.law+", ":""}${e.clause})`:""}. Checked with Copeybara: https://copey-claims.vercel.app/check`)}`,l.target="_blank",l.rel="noopener";let p=/^To: The Grievance Redressal Officer, (.*)$/m.exec(e.letter)?.[1]??"",g=c("a","btn alt",G(p)?`Email ${p}`:"Email it");if(g.href=pe(p,e.letter),s.append(g,l),t.push(c("h3","","Your claim letter, ready to send"),a,s),e.escalate){let h=c("p","esc");h.append(`Not paid in 30 days? From ${e.escalate.opens} you can take it to the RBI Ombudsman, free, until ${e.escalate.last_day}: `);let A=c("a","",e.escalate.url);A.href=e.escalate.url,A.target="_blank",A.rel="noopener",h.append(A),t.push(h)}if(be){let h=c("button","btn agent","File it through Copeybara's agent");h.onclick=()=>ze(h),t.push(c("h3","","Or let the agent file it"),c("p","hint","Starts a real run on TrueForge. The claim waits for your approval before anything is filed."),h,c("div","run")),t.at(-1).id="run"}}n.replaceChildren(...t),n.scrollIntoView({behavior:"smooth",block:"start"}),e.outcome==="OWED"&&setTimeout(()=>we()?.celebrate(),350)}var we=()=>window.fx;function Ge(){let e=l=>u(l).value.trim(),n=[],t="2015-01-01",o=e("f-today")||U(),a=e("f-date"),s=u("f-open").checked?"":e("f-resolved");if(e("f-bank")||n.push(["f-bank",`Enter ${R.bank==="Your bank"?"your bank":R.bank.toLowerCase()}.`]),a?a<t?n.push(["f-date","That is before 2015. Check the year."]):a>o&&n.push(["f-date","This date is in the future."]):n.push(["f-date",`Pick the ${R.start.toLowerCase()}.`]),!u("f-open").checked&&!s?n.push(["f-resolved",'Pick the date, or tick "Not put right yet".']):s&&s<t?n.push(["f-resolved","That is before 2015. Check the year."]):s&&a&&s<a?n.push(["f-resolved",`This is before the ${R.start.toLowerCase()}. It has to come after.`]):s&&s>o&&n.push(["f-resolved","This date is in the future."]),R.amount){let l=e("f-amount");l?(!/^\d{1,9}(\.\d{1,2})?$/.test(l.replace(/,/g,""))||Number(l.replace(/,/g,""))<=0)&&n.push(["f-amount","Enter rupees as a number, like 2000."]):n.push(["f-amount","Enter the amount."])}let r=e("f-paid");return r&&!/^\d{1,9}(\.\d{1,2})?$/.test(r.replace(/,/g,""))&&n.push(["f-paid","Enter rupees as a number, or leave it blank."]),e("f-today")&&e("f-today")<t&&n.push(["f-today","Check the year."]),n}function he(e){document.querySelectorAll(".bad").forEach(n=>n.classList.remove("bad")),document.querySelectorAll(".why").forEach(n=>n.remove());for(let[n,t]of e){let o=u(n);o.classList.add("bad"),o.setAttribute("aria-invalid","true"),o.insertAdjacentElement("afterend",c("div","why",t))}e.length&&(we()?.play("low"),u(e[0][0]).focus())}function qe(e){let n=document.createRange();n.selectNodeContents(e);let t=getSelection();t?.removeAllRanges(),t?.addRange(n)}async function ze(e){e.setAttribute("disabled","");let n=u("run"),t;try{t=await q("/api/check/run",ge())}catch{n.append(c("p","err","The laptop running Copeybara cannot be reached."));return}let o=await t.json();if(!t.ok){n.append(c("p","err",o.error??"The run could not start.")),e.removeAttribute("disabled");return}fe(o.id,n)}function Xe(){let e=u("kinds");for(let n of me){let t=c("button","kind");t.dataset.kind=n.kind,t.append(c("span","ic",n.icon),c("b","",n.title),c("small","",n.sub)),t.onclick=()=>Ke(n),e.append(t)}u("f-today").value=U(),u("f-open").onchange=n=>{u("f-resolved").disabled=n.target.checked,he([])};for(let n of["f-date","f-resolved","f-today"])u(n).min="2015-01-01";for(let n of["f-date","f-resolved"])u(n).max=U();u("form").noValidate=!0,u("form").onsubmit=n=>{n.preventDefault();let t=Ge();if(he(t),t.length){u("result").hidden=!0;return}We(ue(ge()))},u("form").addEventListener("input",n=>{let t=n.target;t.classList.contains("bad")&&(t.classList.remove("bad"),t.removeAttribute("aria-invalid"),t.nextElementSibling?.classList.contains("why")&&t.nextElementSibling.remove())}),fetch("/api/status").then(n=>n.ok?n.json():null).then(n=>{be=!!n&&"max_rows"in n}).catch(()=>{})}Xe();})();
