/* Copeybara phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var yt=`{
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
`,Re=()=>yt;var Ke=(...e)=>e.filter(Boolean).join("/"),Ie=Ke;var qe=2e3;function $e(e){let t=[],n=[],a="",i=!1;for(let o=0;o<e.length;o++){let r=e[o];i?r==='"'&&e[o+1]==='"'?(a+='"',o++):r==='"'?i=!1:a+=r:r==='"'?i=!0:r===","?(n.push(a),a=""):r===`
`||r==="\r"?(r==="\r"&&e[o+1]===`
`&&o++,n.push(a),a="",n.some(l=>l.trim()!=="")&&t.push(n),n=[]):a+=r}return n.push(a),n.some(o=>o.trim()!=="")&&t.push(n),t}function le(e){if(e==null)return null;let t=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),n=!1;if(/^\(.*\)$/.test(t)&&(n=!0,t=t.slice(1,-1)),t.startsWith("-")&&(n=!n,t=t.slice(1)),!/^\d+(\.\d{1,2})?$/.test(t))return null;let[a,i=""]=t.split("."),o=Number(a)*100+Number(i.padEnd(2,"0"));return n?-o:o}function q(e){let t=e<0?"-":"",n=Math.abs(e);return`${t}${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`}function ce(e,t){let[n,...a]=$e(t);if(!n)throw new Error(`${e} is empty.`);if(a.length>qe)throw new Error(`${e} has ${a.length} rows; the limit is ${qe}.`);let i=n.map(l=>l.trim()),o=l=>a.some(d=>(d[l]??"").trim()!=="");for(;i.length&&i.at(-1)===""&&!o(i.length-1);)i.pop();if(!i.length)throw new Error(`${e} has no header row.`);let r=i.length===1&&[[";","semicolons"],["	","tabs"]].find(([l])=>i[0].split(l).length>=3);if(r)throw new Error(`${e} is separated by ${r[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return i.forEach((l,d)=>{if(l==="")throw new Error(`${e}: column ${d+1} has no name in the header row.`);if(i.indexOf(l)!==d)throw new Error(`${e}: the header has two columns named "${l}".`)}),a.forEach((l,d)=>{if(l.length>n.length||l.slice(i.length).some(g=>g.trim()!==""))throw new Error(`${Ce(e,d+1)} has more cells than the header has columns (${i.length}). Check for an unquoted comma.`)}),{file:e,header:i,rows:a}}var Ce=(e,t)=>`${e}#row=${t}`;var U=JSON.parse(Re(Ie("","data/rule-card.json"),"utf8")),pe="FAILED_PAYMENTS",me=e=>e.law??pe,At=e=>(e.per_day_inr??U.compensation_per_day_inr)*100,Tt=e=>(U.national_holidays??[]).includes(new Date(e*864e5).toISOString().slice(5,10));function St(e,t){if(!t.working_days)return e+t.deadline_days;let n=e;for(let a=t.deadline_days;a>0;){n+=1;let i=((n+4)%7+7)%7;i!==0&&i!==6&&!Tt(n)&&(a-=1)}return n}var ke=e=>me(e)===pe?`Annex ${e.annex}`:`${U.laws[me(e)].id.split(",")[0]} ${e.annex}`,ze={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},_t=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],j=class extends Error{},De=/^[A-Za-z0-9\-_/]{1,40}$/,Rt=/^[A-Za-z ]{1,40}$/,It=/^[A-Za-z0-9_ \-/.]{1,40}$/,z=e=>It.test(e)?e:"[withheld]",$t=e=>e.trim().toLowerCase().replace(/\s+/g," ");function M(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return null;let[n,a,i]=[Number(t[1]),Number(t[2]),Number(t[3])],o=new Date(Date.UTC(n,a-1,i));return o.getUTCFullYear()!==n||o.getUTCMonth()!==a-1||o.getUTCDate()!==i?null:Math.round(o.getTime()/864e5)}var J=e=>new Date(e*864e5).toISOString().slice(0,10);function Ct(e){let t=new Map;for(let[i,o]of Object.entries(ze))for(let r of o)t.set(r,i);let n={};e.header.forEach((i,o)=>{let r=t.get($t(i));if(r){if(r in n)throw new j(`two columns hold the same field: ${r} ("${e.header[n[r]]}" and "${i}")`);n[r]=o}});let a=_t.filter(i=>!(i in n));if(a.length)throw new j(`missing column: ${a.map(i=>`${i} (looked for: ${ze[i].join(", ")})`).join("; ")}`);return n}function de(e,t){let n=Ct(e);if(e.rows.length===0)throw new j(`${e.file} has a header but no data rows`);let a=e.rows.map((u,A)=>{let f=w=>w in n?(u[n[w]]??"").trim():"";return{row:A+1,ref:f("ref"),date:f("date"),bank:f("bank"),direction:f("direction"),channel:f("channel"),amount:f("amount"),status:f("status"),settled:f("settled_date"),comp:f("compensation_paid"),account:f("account"),note:f("note")}}),i=null;for(let u of a)for(let[A,f]of[["date",u.date],["settled_date",u.settled]]){let w=M(f);w!==null&&(i===null||w>i.day)&&(i={day:w,row:u.row,col:A})}let o,r,l=(t??"").trim();if(l){let u=M(l);if(u===null)throw new j(`as_of "${z(l)}" is not a valid YYYY-MM-DD date`);if(i&&u<i.day)throw new j(`as_of ${l} is before ${J(i.day)} (row ${i.row}, ${i.col})`);o=u,r="instruction"}else{if(!i)throw new j("no as_of was given and the file has no valid date to default to");o=i.day,r=`default: latest date in the file (row ${i.row}, ${i.col})`}let d=new Map;for(let u of a)De.test(u.ref)&&d.set(u.ref,[...d.get(u.ref)??[],u.row]);let g=[],h=[],c=[],y=[];for(let u of a){let A=Ce(e.file,u.row),f=(se,bt,wt=!0)=>y.push({row:u.row,cite:A,ref:De.test(u.ref)?u.ref:null,code:se,reason:bt,left_out:wt});if(!De.test(u.ref)){f("BAD_REF",u.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(d.get(u.ref).length>1){f("DUPLICATE_REF",`ref appears on rows ${d.get(u.ref).join(", ")}`);continue}u.note!==""&&f("NOTE_QUARANTINED",`note quarantined: ${u.note.length} characters withheld from the model; rules unchanged`,!1);let w=u.status.toUpperCase();if(w!=="SUCCESS"&&w!=="FAILED"){f("BAD_STATUS",u.status===""?"no status":`status "${z(u.status)}" is not SUCCESS or FAILED`);continue}if(w==="SUCCESS"){c.push({ref:u.ref,row:u.row,cite:A});continue}let b=u.direction.toUpperCase();if(b!=="OUT"&&b!=="IN"){f("BAD_DIRECTION",u.direction===""?"no direction":`direction "${z(u.direction)}" is not OUT or IN`);continue}let S=u.channel.toUpperCase();if(U.outside_card.includes(S)){f("OUTSIDE_RULE_CARD",`channel ${S} is outside the rule card`);continue}let E=U.channels[S];if(!E){f("UNKNOWN_CHANNEL",u.channel===""?"unknown channel: blank":`unknown channel "${z(u.channel)}"; never guessed`);continue}let D=M(u.date);if(D===null){f("BAD_DATE",u.date===""?"date is blank":`date "${z(u.date)}" is not a valid YYYY-MM-DD date`);continue}let m=le(u.amount);if(m===null||m<=0){f("BAD_AMOUNT",`amount "${z(u.amount)}" is not a positive number`);continue}if(!Rt.test(u.bank)){f("BAD_BANK",u.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let _=null;if(u.settled!==""){if(_=M(u.settled),_===null){f("BAD_SETTLED_DATE",`settled_date "${z(u.settled)}" is not a valid YYYY-MM-DD date`);continue}if(_<D){f("SETTLED_BEFORE_TRANSACTION",`settled_date ${u.settled} is before the transaction date ${u.date}`);continue}}let N=0;if(u.comp!==""){let se=le(u.comp);if(se===null||se<0){f("BAD_COMPENSATION_PAID",`compensation_paid "${z(u.comp)}" is not a number of rupees, zero or more`);continue}N=se}let X=u.bank.replace(/\s+/g," ").toUpperCase(),I=E.owed_to[b];if(I==="FLAG"){f("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(I!=="US"){h.push({ref:u.ref,row:u.row,cite:A,bank:X,direction:b,channel:S,owed_to:I,annex:E.annex,clause:ke(E),basis:E.basis});continue}let O=St(D,E);if(E.effective_from&&O<M(E.effective_from)){f("BEFORE_RULE_IN_FORCE",`the deadline ${J(O)} falls before ${E.effective_from}, when ${ke(E)} came into force`);continue}let F=me(E)===pe;if(F&&_===null&&b==="IN"){f("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let C=Math.max(0,(_??o)-O),K=At(E),ie=C*K,ht=Math.max(0,ie-N),gt=N>ie?"EXCESS":ie===0?"NOTHING OWED":N===ie?"MATCHED":N===0?"NOT RECEIVED":"SHORT";g.push({ref:u.ref,row:u.row,cite:A,bank:X,direction:b,channel:S,annex:E.annex,clause:ke(E),law:me(E),basis:E.basis,date:u.date,deadline_days:E.deadline_days,deadline:J(O),per_day:K,settled_date:_===null?null:u.settled,days_late:C,earned:ie,received:N,due:ht,principal_stuck:F&&_===null?m:0,amount:m,status:gt,account_last4:/\d{4}$/.test(u.account)?u.account.slice(-4):null})}let T=u=>({earned:u.reduce((A,f)=>A+f.earned,0),received:u.reduce((A,f)=>A+f.received,0),due:u.reduce((A,f)=>A+f.due,0),principal_stuck:u.reduce((A,f)=>A+f.principal_stuck,0)}),k=[...new Set(g.map(u=>u.bank))].sort().map(u=>{let A=g.filter(w=>w.bank===u),f=A.filter(w=>w.due>0);return{bank:u,...T(A),claim_ids:f.map(w=>w.ref),claim_rows:f.map(w=>w.row)}});return{file:e.file,as_of:J(o),as_of_source:r,row_count:a.length,ours:g,not_ours:h,not_failed:c,flags:y,totals:T(g),by_bank:k}}function te(e){let[t,n]=q(Math.abs(e)).split("."),a=t.length<=3?t:`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${t.slice(-3)}`;return`${e<0?"-":""}Rs ${a}${n==="00"?"":`.${n}`}`}var kt="https://cms.rbi.org.in",Dt=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,Nt=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),ae=e=>{let t=M(e);return t===null?e:new Date(t*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},xt=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function Ot(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"CARD":return{channel:"CREDIT_CARD_CLOSURE",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function Je(e){let{channel:t,direction:n}=Ot(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,Nt(e.bank)||"BANK",n,t,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(Dt).join(",")}
`}var vt={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report",CARD:"closing your credit card"};function fe(e){return e.law==="PROPERTY_DOCS"?"PROPERTY":e.law==="CREDIT_REPORT"?"CREDIT":e.law==="CREDIT_CARD"?"CARD":e.channel==="ATM"?"ATM":e.channel==="NACH_DEBIT_REVOKED"?"MANDATE":e.direction==="IN"?"RECEIVED":"SENT"}function he(e,t,n,a){let i=U.laws[n.law],o={kind:e,today:t},r=n.settled_date===null;return[`To: The Grievance Redressal Officer, ${n.bank}`,`Date: ${ae(o.today)}`,`Subject: Compensation due under ${i.id.split(",")[0]} (${i.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${ae(n.date)} ${o.kind==="PROPERTY"?"I repaid my loan in full":o.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":o.kind==="CARD"?"I asked you to close my credit card, with no dues outstanding":`${vt[o.kind]} began${n.amount>100?` (amount ${te(n.amount)})`:""}`}. Under ${i.id.split(",")[0]} dated ${ae(i.date)}, "${i.title}", ${n.law==="FAILED_PAYMENTS"?`Annex row ${n.annex}`:n.annex}, this had to be put right by ${ae(n.deadline)}.`,r?`As of ${ae(o.today)} it still has not been.`:`It was put right on ${ae(n.settled_date)}.`,`That is ${xt(n.days_late,"day")} late. At ${te(n.per_day)} per day the compensation is ${te(n.earned)}${n.received?`, of which ${te(n.received)} has been paid`:""}. I request that you credit ${te(n.due)} to my account${r?`, with ${te(n.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,i===U.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${kt}.`,"","Yours faithfully,",a?.name?.trim()||"[Your name]",a?.account?.trim()?`${e==="PROPERTY"?"Loan":e==="CARD"?"Card":e==="CREDIT"?"Complaint":"Account"} number: ${a.account.trim()}`:"[Account or loan number]","","Figures worked out by Copeybara's rule engine from the dates above. Not legal advice."].filter((l,d,g)=>l!==""||g[d-1]!=="").join(`
`)}var Mt=[[/\b(SBI|STATE BANK)\b/i,"gm.customer@sbi.co.in"],[/\bICICI\b/i,"headservicequality@icicibank.com"],[/\bAXIS\b/i,"nodal.officer@axisbank.com"]];function Ne(e){return Mt.find(([t])=>t.test(e))?.[1]??""}function Ze(e,t){let n=/^Subject: (.*)$/m.exec(t)?.[1]??"Compensation due under RBI rules";return`mailto:${Ne(e)}?subject=${encodeURIComponent(n)}&body=${encodeURIComponent(t)}`}var xe={date:["date","txn date","transaction date","tran date","value date","value dt","posting date"],narration:["narration","description","particulars","remarks","transaction remarks","transaction details","details"],ref:["chq./ref.no.","chq/ref no","chq / ref no.","chq / ref no","ref no","reference","ref no./cheque no.","cheque no","cheque number","chqno","utr","chq no"],debit:["withdrawal (dr)","withdrawal amount (inr)","withdrawal amt.","withdrawal","withdrawals","debit","debit amount","dr","withdrawal amount (inr)","withdrawal amt"],credit:["deposit (cr)","deposit amount (inr)","deposit amt.","deposit","deposits","credit","credit amount","cr","deposit amount (inr)","deposit amt"]},ge=/\b(REV|REVERSAL|REVERSED|RVSL|RETURN|RET|REFUND|RFND|CHARGEBACK)\b/i,Qe=/\b(FAILED|FAIL|DECLINED|UNSUCCESSFUL|NOT DISPENSED|CASH NOT DISPENSED|TXN FAILED)\b/i,Pt=/\b(MIN(IMUM)?\.? ?BAL(ANCE)?|NON[- ]?MAINT|AMB|SMS (ALERT )?CHG|SMS CHARGES?|ATM (TXN |WDL )?(CHG|CHARGES?|FEE)|DEBIT CARD (ANNUAL )?FEE|CHGS?)\b/i,et=/\b(COMPENSATION|COMP|TAT|PENALTY)\b/i,Oe=e=>e.trim().toLowerCase().replace(/\s+/g," ").replace(/\s+\)/g,")");function ve(e){let t=e.trim();if(M(t)!==null)return t;let n=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],a=/^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{2}|\d{4})$/.exec(t),i,o,r;if(a)i=+a[1],o=+a[2],r=+a[3];else if(a=/^(\d{1,2})[\-\s]([A-Za-z]{3})[A-Za-z]*[\-\s,]+(\d{2}|\d{4})$/.exec(t)){if(i=+a[1],o=n.indexOf(a[2].toLowerCase())+1,r=+a[3],!o)return null}else return null;r<100&&(r+=2e3);let l=`${r}-${String(o).padStart(2,"0")}-${String(i).padStart(2,"0")}`;return M(l)===null?null:l}function tt(e){let t=e.toUpperCase();return/\b(ATW|ATM|NWD|EAW|CASH WDL)\b/.test(t)||/ATM\s*W/.test(t)?"ATM":/\bIMPS\b/.test(t)?"IMPS":/\bUPI\b/.test(t)?/\b(MERCHANT|PAY TO MERCHANT|POS|@(PAYTM|YBL|OKAXIS|RAZORPAY|PAYU)\b.*\b(STORE|SHOP|MART|LTD|PVT)\b)/.test(t)?"UPI_MERCHANT":"UPI_P2P":/\bPOS\b/.test(t)?"POS":/\b(ACH|NACH|ECS)\b/.test(t)?"NACH":"UNKNOWN"}var oe=e=>(e.match(/\d{6,}/g)??[]).sort((t,n)=>n.length-t.length)[0]??"";function Z(e,t){let n=$e(e.replace(/^﻿/,"")),a=n.findIndex(m=>m.some(_=>xe.date.includes(Oe(_)))&&m.some(_=>xe.narration.includes(Oe(_))));if(a<0)throw new Error("No transaction table found: the statement needs a date column and a narration or description column.");let i=n[a].map(Oe),o=m=>i.findIndex(_=>xe[m].includes(_)),[r,l,d,g,h]=["date","narration","ref","debit","credit"].map(o);if(g<0||h<0)throw new Error("The statement needs separate withdrawal (debit) and deposit (credit) columns.");let c=[],y=[];n.slice(a+1).forEach((m,_)=>{let N=a+_+2,X=ve(m[r]??""),I=C=>{let K=(m[C]??"").trim();return K===""?0:le(K)},O=I(g),F=I(h);if(!X){m.some(C=>C.trim())&&y.push({line:N,reason:"no transaction date"});return}if(O===null||F===null){y.push({line:N,reason:"amount is not a number"});return}c.push({line:N,date:X,narration:(m[l]??"").trim(),ref:(d>=0?m[d]??"":"").trim(),debit:O,credit:F})});let T=new Set,k=[],u=[],A=c.filter(m=>m.credit>0&&et.test(m.narration)&&!ge.test(m.narration));for(let m of c.filter(_=>_.credit>0&&ge.test(_.narration))){let _=oe(`${m.ref} ${m.narration}`),N=c.filter(C=>C.debit===m.credit&&!T.has(C.line)&&M(C.date)<=M(m.date)&&!ge.test(C.narration)),X=_?N.filter(C=>oe(`${C.ref} ${C.narration}`)===_):[],I=(X.length?X:_&&N.some(C=>oe(`${C.ref} ${C.narration}`))?[]:N).sort((C,K)=>M(K.date)-M(C.date))[0];if(!I){u.push(m);continue}T.add(I.line);let O=oe(`${I.ref} ${I.narration}`)||`L${I.line}`,F=A.filter(C=>O&&oe(`${C.ref} ${C.narration}`)===O).reduce((C,K)=>C+K.credit,0);k.push({debit:I,reversal:m,channel:tt(I.narration),compensation:F,ref:O})}let f=c.filter(m=>m.debit>0&&!T.has(m.line)&&Qe.test(m.narration)&&!ge.test(m.narration)),w=[],b=new Map;for(let m of c.filter(_=>_.debit>0&&!Qe.test(_.narration))){let _=`${m.date}|${m.debit}|${m.narration.replace(/\d{6,}/g,"").replace(/\s+/g," ").trim().toUpperCase()}`,N=b.get(_);N?w.push({kind:"DUPLICATE",line:m.line,date:m.date,amount:m.debit,text:`Charged twice on ${m.date}: \u20B9${q(m.debit)} for "${m.narration}" (lines ${N.line} and ${m.line}). If you paid once, ask the bank to reverse the second.`}):b.set(_,m),Pt.test(m.narration)&&!et.test(m.narration)&&w.push({kind:"CHARGE",line:m.line,date:m.date,amount:m.debit,text:`A bank charge on ${m.date}: \u20B9${q(m.debit)} for "${m.narration}". On a basic savings account (BSBD) no minimum-balance charge is allowed, and banks must warn you before a minimum-balance charge. Ask for it back if either applies.`})}k.sort((m,_)=>m.debit.line-_.debit.line);let S=m=>`"${m.replace(/"/g,'""')}"`,E=`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
`+k.map(m=>[`S${m.ref}`.slice(0,40),m.debit.date,t.replace(/[^A-Za-z ]+/g," ").trim()||"BANK","OUT",m.channel,q(m.debit.debit),"FAILED",m.reversal.date,m.compensation?q(m.compensation):""].map(S).join(",")).join(`
`)+(f.length?`
`:"")+f.map(m=>[`S${oe(`${m.ref} ${m.narration}`)||`L${m.line}`}`.slice(0,40),m.date,t.replace(/[^A-Za-z ]+/g," ").trim()||"BANK","OUT",tt(m.narration),q(m.debit),"FAILED","",""].map(S).join(",")).join(`
`)+`
`,D=c.map(m=>m.date).sort().at(-1)??null;return{notes:w,lines:c.length,last_date:D,pairs:k,unmatched_reversals:u,skipped:y,csv:E}}var ue=e=>Object.fromEntries(Object.entries(e).map(([t,n])=>[t.toLowerCase(),n])),V=e=>(e==null?"":String(e)).trim(),re=e=>/^(\d{4}-\d{2}-\d{2})/.exec(V(e))?.[1]??"";function nt(e){let t=ue(e);return{type:V(t.type).toUpperCase(),mode:V(t.mode).toUpperCase(),amount:V(t.amount),date:re(t.valuedate)||re(t.transactiontimestamp),narration:V(t.narration),reference:V(t.reference),txnId:V(t.txnid)}}function Me(e,t=""){if(Array.isArray(e))return e.flatMap(o=>Me(o,t));if(!e||typeof e!="object")return[];let n=ue(e),a=V(n.fipid)||t,i=n.transactions&&typeof n.transactions=="object"?ue(n.transactions):null;if(i){let o=i.transaction,r=(Array.isArray(o)?o:o?[o]:[]).map(l=>nt(l));return[{masked:V(n.maskedaccnumber),fip:a,bank:"",from:re(i.startdate)||null,to:re(i.enddate)||null,txns:r}]}return Object.values(n).flatMap(o=>Me(o,a))}function Lt(e){let t=n=>Object.fromEntries([...n.matchAll(/([A-Za-z:]+)\s*=\s*"([^"]*)"/g)].map(a=>[a[1].replace(/^.*:/,""),a[2].replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">")]));return[...e.matchAll(/<(?:\w+:)?Account\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?Account>/g)].map(n=>{let a=ue(t(n[1])),i=ue(t(/<(?:\w+:)?Transactions\b([^>]*)>/.exec(n[2])?.[1]??"")),o=[...n[2].matchAll(/<(?:\w+:)?Transaction\b([^>]*?)\/?>/g)].map(r=>nt(t(r[1])));return{masked:V(a.maskedaccnumber),fip:"",bank:"",from:re(i.startdate)||null,to:re(i.enddate)||null,txns:o}})}function Ut(e){let t=e.replace(/^﻿/,"").trim(),n=t.startsWith("<")?Lt(t):Me(JSON.parse(t));if(!n.length)throw new Error("No Account with Transactions found: this does not look like Account Aggregator FI data in the ReBIT deposit schema.");return n}var Bt=e=>e.mode==="ATM"&&!/\b(ATM|ATW|NWD|EAW)\b/i.test(e.narration)?`ATM ${e.narration}`:e.mode==="UPI"&&!/\bUPI\b/i.test(e.narration)?`UPI/${e.narration}`:e.narration;function Ht(e){let t=a=>`"${a.replace(/"/g,'""')}"`;return`Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.
${e.txns.filter(a=>a.date&&(a.type==="DEBIT"||a.type==="CREDIT")).map(a=>[a.date,Bt(a),a.reference||a.txnId,a.type==="DEBIT"?a.amount:"",a.type==="CREDIT"?a.amount:""].map(t).join(",")).join(`
`)}
`}function at(e,t){return Ut(e).map(n=>({...Z(Ht(n),t),account:n}))}var Xt=/(?:INR|Rs\.?|₹)\s*([\d,]+(?:\.\d{1,2})?)/i,Ft=/\b(\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|\d{1,2}[ -](?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[ -,]+\d{2,4})\b/i,jt=["State Bank of India","SBI","HDFC Bank","ICICI Bank","Axis Bank","Kotak","Bank of Baroda","Punjab National Bank","Yes Bank","IDFC First","Canara Bank","Union Bank"];function Pe(e){return e.replace(/\r/g,"").split(/^\s*-{3,}\s*$|(?=^From:)/m).map(t=>t.trim()).filter(Boolean)}function Yt(e){return/\bATM\b|cash withdrawal/i.test(e)?"ATM WDL":/\bIMPS\b/i.test(e)?"IMPS":/\bUPI\b/i.test(e)?/merchant|store|shop|\bpay to\b/i.test(e)?"UPI MERCHANT":"UPI":/\b(NACH|ACH|ECS)\b|auto-?debit|mandate/i.test(e)?"ACH D-":/\bPOS\b|card (?:payment|purchase)/i.test(e)?"POS":"TXN"}function Le(e,t){let n=Pe(e),a=[],i=null;for(let l of n){i??(i=jt.find(w=>new RegExp(`\\b${w}\\b`,"i").test(l))??null);let d=l.split(`
`).filter(w=>!/^(From|To|Subject|Date):/i.test(w)).join(" "),g=/\bdebited\b|\bwithdrawn\b|\bspent\b/i.test(d),h=/\bcredited\b|\brefund(?:ed)?\b|\breversed\b/i.test(d),c=Xt.exec(d)?.[1],y=Ft.exec(d)?.[1],T=y?ve(y.replace(/,/g," ").replace(/\s+/g," ")):null;if(!c||!T||g===h)continue;let k=(d.match(/\d{9,}/g)??[]).sort((w,b)=>b.length-w.length)[0]??"",A=`${h&&/revers|refund|returned|credited back|failed/i.test(d)?"REV ":""}${Yt(d)} ${k}`.trim(),f=w=>`"${w.replace(/"/g,'""')}"`;a.push([T,A,k,g?c:"",h?c:""].map(f).join(","))}let o=t?.trim()||i||"My bank";return{...Z(`Date,Narration,Ref No,Withdrawal Amt.,Deposit Amt.
${a.join(`
`)}
`,o),emails:n.length,alerts:a.length,ignored:n.length-a.length,bank:i}}var be=`From: Axis Bank Alerts <alerts@axis-demo.example>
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
`;var Vt=30,Gt=90;function Ue(e,t){let n=M(t.as_of),a=new Map;for(let d of[...e].sort((g,h)=>g.id.localeCompare(h.id))){let g=`${d.file}\0${d.file_sha256}\0${d.bank}`;a.set(g,[...a.get(g)??[],d])}let i=[],o=[];for(let d of a.values()){let g=d[0].bank,h=new Map,c=new Map;for(let b of d)for(let S of b.claims)h.set(S.ref,(h.get(S.ref)??0)+S.due),c.set(S.ref,S.received);let y=new Map(t.ours.filter(b=>b.bank===g).map(b=>[b.ref,b]));if(![...h.keys()].some(b=>y.has(b))){o.push(...d.map(b=>b.id));continue}let T=[...h].map(([b,S])=>{let E=y.get(b);if(!E)return{ref:b,claimed:S,paid_since:null,due_now:null,outcome:"NOT_IN_REGISTER"};let D=c.get(b),m=D===void 0?null:Math.max(0,E.received-D);return{ref:b,claimed:S,paid_since:m,due_now:E.due,outcome:E.due<=0?"RECOVERED":m?"PART_PAID":"OUTSTANDING"}}),k=d[0].as_of,u=M(k)+Vt,A=u+Gt,w=T.every(b=>b.outcome==="RECOVERED")?"CLOSED":n<u?"WAITING":n<=A?"ESCALATE":"LAPSED";i.push({bank:g,file:d[0].file,filings:d.map(b=>b.id),filed_on:k,claimed:T.reduce((b,S)=>b+S.claimed,0),paid_since:T.reduce((b,S)=>b+(S.paid_since??0),0),due_now:T.reduce((b,S)=>b+(S.due_now??0),0),lines:T,stage:w,opens:J(u),last_day:J(A),days_left:w==="WAITING"?u-n:w==="ESCALATE"?A-n:null})}let r={ESCALATE:0,WAITING:1,LAPSED:2,CLOSED:3};i.sort((d,g)=>r[d.stage]-r[g.stage]||g.due_now-d.due_now||d.bank.localeCompare(g.bank));let l=d=>i.reduce((g,h)=>g+d(h),0);return{as_of:t.as_of,cases:i,unrelated:o,totals:{claimed:l(d=>d.claimed),paid_since:l(d=>d.paid_since),due_now:l(d=>d.due_now),closed:i.filter(d=>d.stage==="CLOSED").length,to_escalate:i.filter(d=>d.stage==="ESCALATE").length}}}function p(e,t="",n=""){let a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a}var Q=(e,t)=>fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});function ot(e,t,n){let a=(o,r="")=>{let l=p("p",r,o);return t.append(l),l.scrollIntoView({behavior:"smooth",block:"nearest"}),l},i=new EventSource(`/api/runs/${e}/events`);i.onmessage=o=>{let r=JSON.parse(o.data);if(r.type==="started")a(r.mode==="agent"?`Agent run on TrueForge (${r.model}).`:"Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.");else if(r.type==="session")a(`TrueForge session ${r.id}`,"mono");else if(r.type==="tool")a(`\u2192 ${r.name}`,"mono");else if(r.type==="approval")Kt(r,e,t);else if(r.type==="decision")a(r.allow?"\u2713 Allowed":`\u2717 Denied${r.reason?`: ${r.reason}`:""}`,r.allow?"ok":"err"),r.allow&&window.fx?.celebrate();else if(r.type==="done"){i.close();let l=r.cost_usd!=null?` \xB7 model cost $${Number(r.cost_usd).toFixed(4)}`:"";a(r.error?`Stopped: ${r.error}`:`Done in ${Math.round((r.ms??0)/1e3)} s${r.tokens?` \xB7 ${r.tokens.toLocaleString("en-IN")} tokens`:""}${l}. Letters and filings are in the claims desk.`,r.error?"err":"ok"),n?.(r)}}}function Kt(e,t,n){let a=p("div","approve"),i=h=>"\u20B9"+Number(h).toLocaleString("en-IN",{maximumFractionDigits:2}),o=e.name==="file_claim"?`File a claim on ${e.args.bank} for ${i(e.args.amount)}`:e.name==="post_ledger_entry"?`Record ${i(e.args.total)} as money owed to you`:e.name;a.append(p("div","tag","Waiting for your approval"),p("b","",o)),e.name==="file_claim"&&e.args.claim_ids&&a.append(p("small","",`Covers ${e.args.claim_ids.join(", ")}`));let r=p("button","btn ok","Allow"),l=p("button","btn deny","Deny"),d=async h=>{r.setAttribute("disabled",""),l.setAttribute("disabled",""),await Q(`/api/runs/${t}/approvals/${e.id}`,{allow:h,reason:h?"":"Declined by the account holder"})};r.onclick=()=>d(!0),l.onclick=()=>d(!1);let g=p("div","actions");g.append(r,l),a.append(g),n.append(a),a.scrollIntoView({behavior:"smooth",block:"nearest"})}var Be=`Statement of account (synthetic data)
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
05/12/26,POS 4187XXXXXXXX1234 SWIGGY BANGALORE,,05/12/26,649.00,,"1,74,751.00"
05/12/26,POS 4187XXXXXXXX1234 SWIGGY BANGALORE,,05/12/26,649.00,,"1,74,102.00"
08/12/26,MIN BAL CHG NOV 2026,,08/12/26,590.00,,"1,73,512.00"
09/12/26,ATM WDL REV 001122665544 POWAI,001122665544,09/12/26,,"4,000.00","1,79,400.00"
12/12/26,TAT COMPENSATION 001122665544,001122665544,12/12/26,,500.00,"1,79,900.00"
`;var rt=`Statement of account (synthetic data)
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
`;var He={_note:"Synthetic Account Aggregator FI data (ReBIT deposit schema, JSON as an FIU receives it from an AA fetch). Made-up holder, account and transactions; for the Copeybara demo only.",header:{rid:"sandbox-0001",ts:"2026-12-15T09:00:00+05:30",channelId:"copeybara-sandbox"},body:[{fipId:"SBI-FIP-SANDBOX",custId:"demo@sandbox-aa",consentId:"sandbox-consent-0001",fiObjects:[{linkedAccRef:"sandbox-linked-0001",maskedAccNumber:"XXXXXXXX6620",type:"deposit",version:"1.1",Profile:{Holders:{type:"SINGLE",Holder:[{name:"Meera Joshi",nominee:"REGISTERED",ckycCompliance:!0}]}},Summary:{currentBalance:"162201.00",currency:"INR",balanceDateTime:"2026-12-15T09:00:00+05:30",type:"SAVINGS",branch:"PUNE MAIN",status:"ACTIVE"},Transactions:{startDate:"2026-11-01",endDate:"2026-12-15",Transaction:[{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"102000.00",transactionTimestamp:"2026-11-02T10:10:00+05:30",valueDate:"2026-11-02",txnId:"SBI-SBX-0001",narration:"NEFT/SALARY NOV/KESTREL SOFTWARE",reference:"N306260011822"},{type:"DEBIT",mode:"ATM",amount:"5000.00",currentBalance:"97000.00",transactionTimestamp:"2026-11-05T10:11:00+05:30",valueDate:"2026-11-05",txnId:"SBI-SBX-0002",narration:"ATW-416123XXXXXX7788-SBIN0042-PUNE",reference:"000531442290"},{type:"DEBIT",mode:"UPI",amount:"1200.00",currentBalance:"95800.00",transactionTimestamp:"2026-11-09T10:12:00+05:30",valueDate:"2026-11-09",txnId:"SBI-SBX-0003",narration:"UPI/631309221144/ANITA SHAH/anita@oksbi",reference:"631309221144"},{type:"DEBIT",mode:"CARD",amount:"1899.00",currentBalance:"93901.00",transactionTimestamp:"2026-11-12T10:13:00+05:30",valueDate:"2026-11-12",txnId:"SBI-SBX-0004",narration:"POS 416123XXXXXX7788 CROMA KOREGAON",reference:"000412009812"},{type:"CREDIT",mode:"UPI",amount:"1200.00",currentBalance:"95101.00",transactionTimestamp:"2026-11-14T10:14:00+05:30",valueDate:"2026-11-14",txnId:"SBI-SBX-0005",narration:"UPI/REV/631309221144/ANITA SHAH",reference:"631309221144"},{type:"CREDIT",mode:"ATM",amount:"5000.00",currentBalance:"100101.00",transactionTimestamp:"2026-11-18T10:15:00+05:30",valueDate:"2026-11-18",txnId:"SBI-SBX-0006",narration:"ATM WDL REV 000531442290 PUNE",reference:"000531442290"},{type:"DEBIT",mode:"ATM",amount:"3000.00",currentBalance:"97101.00",transactionTimestamp:"2026-11-21T10:16:00+05:30",valueDate:"2026-11-21",txnId:"SBI-SBX-0007",narration:"ATW-416123XXXXXX7788-SBIN0107-BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"159101.00",transactionTimestamp:"2026-12-01T10:17:00+05:30",valueDate:"2026-12-01",txnId:"SBI-SBX-0008",narration:"NEFT/SALARY DEC/KESTREL SOFTWARE",reference:"N335260019034"},{type:"CREDIT",mode:"ATM",amount:"3000.00",currentBalance:"162101.00",transactionTimestamp:"2026-12-02T10:18:00+05:30",valueDate:"2026-12-02",txnId:"SBI-SBX-0009",narration:"ATM WDL REV 000621993310 BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"100.00",currentBalance:"162201.00",transactionTimestamp:"2026-12-04T10:19:00+05:30",valueDate:"2026-12-04",txnId:"SBI-SBX-0010",narration:"TAT COMPENSATION 000621993310",reference:"000621993310"}]}}]}]};var Zt={statement:"\u{1F3E6}",aa:"\u{1F517}",email:"\u2709\uFE0F",loan:"\u{1F3E0}",credit:"\u{1F4CA}",card:"\u{1F4B3}"},W=()=>window.fx,s=e=>document.getElementById(e),v=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},$=e=>"\u20B9"+(e/100).toLocaleString("en-IN",{maximumFractionDigits:2}),ye="ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid",H={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},R=JSON.parse(H.get("copeybara.sources")??"[]"),Y=null,ee=JSON.parse(H.get("copeybara.filed")??"[]"),x=JSON.parse(H.get("copeybara.filings")??"[]"),ne=!1,G=()=>{H.set("copeybara.sources",JSON.stringify(R)),H.set("copeybara.filed",JSON.stringify(ee)),H.set("copeybara.filings",JSON.stringify(x))},ut=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(16).padStart(8,"0")},it=e=>{let t=new Set(e.map(n=>n.bank)).size;return`${t} claim${t===1?"":"s"}`},P=()=>{try{return{name:"",email:"",...JSON.parse(H.get("copeybara.me")??"{}")}}catch{return{name:"",email:""}}},Ae=e=>e.trim().toUpperCase().replace(/\s+/g," "),Te=e=>({name:P().name,account:R.find(t=>t.account&&Ae(t.label.split(/ · | XX/)[0])===Ae(e))?.account}),mt=e=>x.some(t=>t.bank===e.bank&&t.claims.some(n=>n.ref===e.ref)),_e=()=>`${ye}
${R.map(e=>e.rows.trim()).filter(Boolean).join(`
`)}
`,Qt={FAILED_PAYMENTS:"\u{1F3E7}",PROPERTY_DOCS:"\u{1F3E0}",CREDIT_REPORT:"\u{1F4CA}",CREDIT_CARD:"\u{1F4B3}"};function Ye(e,t,n,a){let i=Z(e,t);R=R.filter(o=>o.type!=="statement"||o.label.split(" \xB7 ")[0]!==t),R.push({id:`st${Date.now().toString(36)}`,type:"statement",label:`${t} \xB7 ${n} \xB7 ${i.lines} lines, ${i.pairs.length} reversed debits`,rows:i.csv.split(`
`).slice(1).join(`
`),account:a||void 0,notes:i.notes.map(o=>o.text)}),ne=!0,G(),B()}function Ve(e,t,n){for(let a of at(e,t)){let i=a.account.masked||"account";R=R.filter(o=>!(o.type==="aa"&&o.label.startsWith(`${t} ${i}`))),R.push({id:`aa${Date.now().toString(36)}`,type:"aa",label:`${t} ${i} \xB7 ${n} \xB7 ${a.lines} transactions, ${a.pairs.length} reversed debits`,rows:a.csv.split(`
`).slice(1).join(`
`),account:a.account.masked||void 0})}ne=!0,G(),B()}function we(e,t,n){let a=s(e),i=s(t),o=v();return a.setCustomValidity(a.value&&(a.value<"2015-01-01"||a.value>o)?a.value>o?"This date is in the future.":"That is before 2015. Check the year.":""),i.setCustomValidity(n?"":i.value?i.value<a.value?"This is before the first date. It has to come after.":i.value>o?"This date is in the future.":"":"Pick the date, or tick the box below."),a.form.reportValidity()}function We(e,t,n){let a=Le(e,t);if(!a.alerts)return!1;let i=t?.trim()||a.bank||"My bank";return R=R.filter(o=>!(o.type==="email"&&o.label.startsWith(`${i} \xB7 ${n}`))),R.push({id:`em${Date.now().toString(36)}`,type:"email",label:`${i} \xB7 ${n} \xB7 ${a.alerts} alert${a.alerts===1?"":"s"} read, ${a.ignored} skipped, ${a.pairs.length} reversed debit${a.pairs.length===1?"":"s"}`,rows:a.csv.split(`
`).slice(1).join(`
`)}),ne=!0,G(),B(),!0}function en(){s("mail-connect").onclick=()=>{s("mail-connect").hidden=!0,s("mail-inbox").hidden=!1,s("mail-list").replaceChildren(...Pe(be).map((t,n)=>{let a=l=>new RegExp(`^${l}:\\s*(.*)$`,"mi").exec(t)?.[1]??"",i=Le(t,"X").alerts>0,o=p("li",i?"hit":"skip");o.style.animationDelay=`${n*70}ms`;let r=p("div");return r.append(p("b","",a("Subject")),p("span","",a("From").replace(/<.*>/,"").trim())),o.append(r,p("time","",a("Date"))),o}))},s("mail-read").onclick=()=>{We(be,void 0,"demo inbox"),s("mail-inbox").hidden=!0,s("mail-connect").hidden=!1,s("mail-connect").textContent="Read the demo inbox again",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},s("mail-paste").onclick=()=>{let e=s("mail-text").value,t=e.trim()&&We(e,s("mail-bank").value||void 0,"pasted emails");s("mail-why").textContent=t?"":"No debit or credit alert found. An alert needs an amount (INR, Rs or \u20B9), a date and the word debited or credited.",s("mail-why").hidden=!!t,t?s("mail-text").value="":W()?.play("low")}}function Ee(e,t,n,a,i,o=""){let r=`${e==="loan"?"LN":e==="card"?"CC":"CR"}${Date.now().toString(36).toUpperCase()}`,l=Je({kind:e==="loan"?"PROPERTY":e==="card"?"CARD":"CREDIT",bank:t,date:n,resolved:a,lost:i,today:v()});s(e).reset(),R.push({id:r,type:e,label:`${t} \xB7 ${e==="loan"?i?"loan closed, papers lost":"loan closed":e==="card"?"card closure asked":"credit report complaint"} ${n}${a?`, put right ${a}`:", not put right yet"}`,rows:l.split(`
`)[1].replace('"CHECK-1"',`"${r}"`),account:o?e==="card"?`XXXX XXXX XXXX ${o}`:o:void 0}),ne=!0,G(),B()}function tn(e,t,n,a,i){let[o,r]=t.split("|"),l=`FP${Date.now().toString(36).toUpperCase()}`,d=h=>`"${h.replace(/"/g,'""')}"`,g=e.replace(/[^A-Za-z ]+/g," ").trim()||"BANK";R.push({id:l,type:"statement",label:`${e} \xB7 failed payment \u20B9${Number(n).toLocaleString("en-IN")} on ${a}${i?`, came back ${i}`:", never came back"}`,rows:[l,a,g,r,o,Number(n).toFixed(2),"FAILED",i,""].map(d).join(",")}),s("fail").reset(),ne=!0,G(),B()}function Ge(){if(!R.length)return"Connect a statement or add a loan or complaint to see what you are owed.";try{return de(ce("my-money.csv",_e()),v())}catch(e){if(e instanceof j)return`One of your dates is after today: ${e.message}`;throw e}}function B(){s("sources").replaceChildren(...R.map(c=>{let y=p("li"),T=p("button","x","Remove");return T.onclick=()=>{R=R.filter(k=>k.id!==c.id),G(),B()},y.append(p("span","ic",Zt[c.type]??"\u2022"),p("span","",c.label),T),y})),s("nosources").hidden=R.length>0;let t=c=>R.some(y=>c.includes(y.type));for(let[c,y]of[["p-aa",["aa"]],["p-st",["statement"]],["p-mail",["email"]],["p-docs",["loan","credit","card"]]])document.querySelector(`[data-open="${c}"]`)?.classList.toggle("got",t(y));let n=Ge(),a=s("found");if(typeof n=="string"){lt(0),st(R.length?2:1),s("totalsub").textContent=n,a.replaceChildren(),s("file").hidden=!0,s("others").replaceChildren();return}let i=n.ours.filter(c=>c.due>0),o=i.filter(c=>c.settled_date===null).reduce((c,y)=>c+y.per_day,0);lt(n.totals.due),s("totalsub").textContent=i.length?`${i.length} ${i.length===1?"thing":"things"} owed, filed as ${it(i)}, one per bank or lender${o?`, growing by ${$(o)} every day`:""}. Worked out on this device by the rule engine.`:"Nothing owed to you in what you connected. Copeybara never claims money that is someone else's.",a.replaceChildren(...[...new Set(i.map(c=>c.bank))].map(c=>{let y=i.filter(u=>u.bank===c),T=p("div","bank"),k=p("div","bt");k.append(p("b","",c),p("span","amt",$(y.reduce((u,A)=>u+A.due,0)))),T.append(k);for(let u of y)T.append(an(u));return T}));let r=s("others"),l=n.not_ours.map(c=>`${c.ref}: ${c.channel.replace(/_/g," ").toLowerCase()} on ${c.bank}, owed to ${c.owed_to==="PAYEE"?"the person you paid":c.owed_to==="PAYER"?"the payer":"no one the rule names"} (${c.clause}). Not claimed.`),d=n.flags.filter(c=>c.left_out).map(c=>`${c.ref??"a row"}: ${c.code==="UNKNOWN_CHANNEL"?"the statement does not say enough to tell which rule applies (for an auto-debit: was the mandate cancelled first?). Not claimed.":c.reason}`),g=n.ours.filter(c=>c.due===0).map(c=>`${c.ref}: put right in time or already paid. Nothing owed.`);r.replaceChildren(...[...l,...d,...g].map(c=>p("li","",c))),s("others-w").hidden=!r.children.length,nn(n),s("file").hidden=!i.length;let h=Y?i:i.filter(c=>!mt(c));st(ee.length||x.length?3:i.length||R.length?2:1),s("file-go").textContent=h.length?`File ${it(h)} with Copeybara`:"\u2713 All claims filed",s("file-go").toggleAttribute("disabled",!h.length),!Y&&x.length&&!s("run").children.length&&s("run").append(pt()),s("file-note").textContent=Y?`${Y.model?`The agent runs on TrueForge (${Y.model}).`:"TrueForge is not running, so the tools run in order with no model."} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`:"Here the rule engine decides every rupee in your browser, with no model, and each claim waits for your Allow. The agent runs on TrueForge in the local app (npm start). Demo: claims go to a mock grievance desk, never a real bank.",Se()}function nn(e){let t=R.flatMap(i=>i.notes??[]),n=e.ours.filter(i=>i.settled_date===null&&i.due>0);for(let i of n)t.unshift(`${i.bank} still has not put right ${i.ref} from ${i.date}: ${$(i.per_day)} is added every day until it does. File now.`);let a=(i,o,r)=>{let l=p("span"),d=p("a","",i);return d.href=o,d.target="_blank",d.rel="noopener",l.append(d,r),l};t.push(a("A payment you did not make?","https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11040"," Report it to your bank within 3 days and RBI rules cap your loss at zero.")),t.push(a("Forgotten deposits?","https://udgam.rbi.org.in"," Accounts untouched for 10 years move to RBI's fund. Search your name on RBI's UDGAM and claim them back.")),s("notes").replaceChildren(...t.map(i=>{let o=p("li");return o.append(i),o}))}function st(e){["fl1","fl2","fl3"].forEach((t,n)=>{let a=document.getElementById(t);a&&(a.classList.toggle("on",n===e-1),a.classList.toggle("done",n<e-1))})}var Xe=0;function lt(e){let t=s("total");if(e===Xe){t.textContent=$(e);return}let n=Xe,a=performance.now(),i=matchMedia("(prefers-reduced-motion: reduce)").matches;if(e>n&&(ne?setTimeout(()=>W()?.celebrate(),500):W()?.play("coin")),ne=!1,Xe=e,i){t.textContent=$(e);return}let o=r=>{let l=Math.min(1,(r-a)/900),d=1-Math.pow(1-l,3);t.textContent=$(Math.round((n+(e-n)*d)/100)*100),l<1?requestAnimationFrame(o):t.textContent=$(e)};requestAnimationFrame(o)}function an(e){let t=U.laws[e.law],n=p("div","claim"),a=e.settled_date===null,i=p("div","ch");i.append(p("span","ic",Qt[e.law]??"\u2022"),p("b","",`${t.name}`),p("span","amt",$(e.due))),n.append(i),n.append(p("p","",`${e.ref} \xB7 started ${e.date}, deadline ${e.deadline} \xB7 ${e.days_late} days late \xD7 ${$(e.per_day)}${e.received?`, less ${$(e.received)} paid`:""}${a?" \xB7 still open":""}`)),a&&n.append(p("span","grow",`+${$(e.per_day)} a day`));let o=p("button","link","Letter"),r=p("pre","letter",he(fe(e),v(),e,Te(e.bank)));r.hidden=!0,o.onclick=()=>{r.hidden=!r.hidden};let l=p("button","link","Copy");l.onclick=async()=>{try{await navigator.clipboard.writeText(r.textContent??""),l.textContent="Copied"}catch{r.hidden=!1}};let d=p("a","link",Ne(e.bank)?`Email ${e.bank}`:"Email it");d.onclick=()=>{d.href=Ze(e.bank,r.textContent??"")},d.href="#";let g=p("a","link","RBI complaint portal");g.href="https://cms.rbi.org.in",g.target="_blank",g.rel="noopener";let h=p("div","acts");return h.append(o,l,d,g),n.append(h,r),n.append(p("small","basis",`${e.clause} \xB7 ${t.id.split(",")[0]} \xB7 source ${e.cite}`)),n}function on(){let e=Ge();if(typeof e=="string")return;let t=e.ours.filter(f=>f.due>0&&!mt(f)),n=s("run");n.replaceChildren(),s("file-go").setAttribute("disabled","");let a=_e(),i=`my-money-${v()}.csv`,o=ut(a),r=[...new Set(t.map(f=>f.bank))],l=P(),d=f=>new Promise(w=>setTimeout(w,matchMedia("(prefers-reduced-motion: reduce)").matches?0:f)),g=(f,w="")=>{let b=p("p",w,f);return n.append(b),b.scrollIntoView({behavior:"smooth",block:"nearest"}),b},h=p("div","trace");n.append(h);let c=async(f,w,b,S=380)=>{let E=p("div");E.append(p("span","t",`\u25B8 ${f}`),p("span","k",`(${w})`)),h.append(E),E.scrollIntoView({behavior:"smooth",block:"nearest"}),W()?.play("tick"),await d(S);let D=p("div","ok2",`  \u21B3 ${b}`);h.append(D),await d(160)},y=0,T=0,k=()=>{y&&(g(`Filed ${y} claim${y===1?"":"s"} for ${$(T)}. Copey tracks ${y===1?"it":"them"} below.`,"ok"),n.append(pt())),B()},u=async(f,w,b,S)=>{if(!l.email){await c("send_copy","no email","add your email above to get a copy of each claim");return}let E=S.map(D=>he(fe(D),v(),D,Te(w)));try{let D=await Q("/api/claim",{email:l.email,id:f,bank:w,amount:$(b),letters:E});await c("send_copy",`to: "${l.email}"`,D.ok?`emailed: claim ${f} with ${E.length} letter${E.length===1?"":"s"}`:D.status===404?"email needs the hosted site; the letters are in the report":"email not sent; the letters are in the report",120)}catch{await c("send_copy",`to: "${l.email}"`,"offline: the letters are in the report",120)}},A=async f=>{if(f>=r.length)return k();let w=r[f],b=t.filter(I=>I.bank===w),S=b.reduce((I,O)=>I+O.due,0),E=Te(w).account;await c("draft_letter",`bank: "${w}", claims: ${b.length}`,`${b.length} letter${b.length===1?"":"s"} citing ${[...new Set(b.map(I=>I.clause))].join(", ")}, signed ${l.name||"[your name]"}${E?`, a/c ${E}`:""}`);let D=p("div","approve");D.append(p("div","tag","Waiting for your approval \xB7 file_claim"),p("b","",`File a claim on ${w} for ${$(S)}`),p("small","",`Covers ${b.map(I=>I.ref).join(", ")} \xB7 letter cites ${b[0].clause}${E?` \xB7 account ${E}`:""}`));let m=p("button","btn ok","Allow"),_=p("button","btn deny","Deny");m.dataset.sound="coin",_.dataset.sound="low";let N=async I=>{if(X.replaceWith(p("div",`decided ${I?"yes":"no"}`,I?"Allowed":"Denied")),I){let O=`CPY-${String(x.length+1).padStart(4,"0")}`;await c("file_claim",`bank: "${w}", amount: ${S/100}`,`accepted by the grievance desk \xB7 claim ${O}`),x.push({id:O,file:i,file_sha256:o,as_of:v(),bank:w,amount:S,claims:b.map(F=>({ref:F.ref,row:F.row,due:F.due,received:F.received})),recorded_at:new Date().toISOString()}),G(),y+=1,T+=S,g(`\u2713 Filed with ${w}'s grievance desk \xB7 claim ${O}`,"ok"),W()?.celebrate(),await u(O,w,S,b)}else g(`\u2717 Not filed with ${w}. You can still send the letter yourself.`,"err");A(f+1)};m.onclick=()=>N(!0),_.onclick=()=>N(!1);let X=p("div","actions");X.append(m,_),D.append(X),n.append(D),D.scrollIntoView({behavior:"smooth",block:"nearest"})};(async()=>{let f=a.trim().split(`
`).length-1;await c("read_register",`file: "${i}"`,`${f} payment${f===1?"":"s"} from ${R.length} source${R.length===1?"":"s"}`),await c("scan",`as_of: "${v()}"`,`${t.length} owed to you, ${e.not_ours.length} owed to someone else, ${e.flags.filter(w=>w.left_out).length} flagged \xB7 rule engine, not the model`,520),await c("group_by_bank","",r.map(w=>`${w} ${$(t.filter(b=>b.bank===w).reduce((b,S)=>b+S.due,0))}`).join(" \xB7 ")),A(0)})()}function pt(){let e=p("div","acts-row"),t=p("button","btn","Open claim report");t.onclick=rn;let n=p("button","btn alt","See the tracker");return n.onclick=()=>s("tracker").scrollIntoView({behavior:"smooth",block:"center"}),e.append(t,n),e}var L=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function rn(){let e=Ge(),t=typeof e=="string"?[]:e.ours,n=new Map(t.map(l=>[`${l.bank}\0${l.ref}`,l])),a=x.reduce((l,d)=>l+d.amount,0),i=x.map(l=>{let d=l.claims.map(h=>n.get(`${l.bank}\0${h.ref}`)).filter(h=>!!h),g=new Date(Date.parse(l.as_of)+30*864e5).toISOString().slice(0,10);return`<section><header><div><small>${L(l.id)} \xB7 filed ${L(l.as_of)}</small><h2>${L(l.bank)}</h2></div><b>${$(l.amount)}</b></header>
      <table><tr><th>Payment</th><th>Rule</th><th>Dates</th><th>Sum</th></tr>${d.map(h=>`<tr><td>${L(h.ref)}</td><td>${L(U.laws[h.law].name)}<br><small>${L(h.clause)} \xB7 ${L(U.laws[h.law].id.split(",")[0])}</small></td><td>started ${L(h.date)}<br>deadline ${L(h.deadline)}<br>${h.days_late} days late</td><td>${$(h.due)}<br><small>${h.days_late} \xD7 ${$(h.per_day)}${h.received?`, less ${$(h.received)} paid`:""}</small></td></tr>`).join("")}</table>
      <p class="next">The bank has 30 days. Not paid by ${L(g)}? Take it to the RBI Ombudsman, free, at https://cms.rbi.org.in.</p>
      ${d.map(h=>`<pre>${L(he(fe(h),l.as_of,h,Te(l.bank)))}</pre>`).join("")}</section>`}).join(""),o=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copeybara claim report</title><style>
  body{font:15px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;color:#12281e;background:#f4f8f3;margin:0;padding:32px 18px}main{max-width:820px;margin:0 auto}
  .top{background:linear-gradient(170deg,#173d2a,#0b1a12);color:#fff;border-radius:22px;padding:24px 26px;display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap}
  .top small{color:#c4fa4f;letter-spacing:.17em;text-transform:uppercase;font-size:11px;font-weight:700}.top h1{margin:6px 0 0;font-size:30px;letter-spacing:-.04em}.top b{font-size:40px;color:#c4fa4f;letter-spacing:-.05em}
  section{background:#fff;border:1px solid #dae7db;border-radius:20px;padding:20px;margin-top:16px}header,table,.next,pre{break-inside:avoid}header{display:flex;justify-content:space-between;align-items:baseline}header h2{margin:2px 0 8px;font-size:20px}header b{font-size:22px;color:#15553a}
  small{color:#476455}table{width:100%;border-collapse:collapse;font-size:13.5px}th{text-align:left;color:#476455;font-weight:600;border-bottom:1px solid #dae7db;padding:6px}td{border-bottom:1px solid #eef3ed;padding:8px 6px;vertical-align:top}
  pre{white-space:pre-wrap;font:12.5px/1.55 ui-monospace,Menlo,monospace;background:#fbfdfa;border:1px solid #dae7db;border-radius:12px;padding:12px;margin:12px 0 0}.next{background:#fcf3e3;color:#865119;border-radius:12px;padding:8px 12px;font-size:13.5px}
  .bar{display:flex;gap:8px;margin:14px 0}.bar button{font:inherit;font-weight:650;border:0;border-radius:999px;padding:10px 18px;background:#15553a;color:#fff;cursor:pointer}
  footer{color:#476455;font-size:12px;margin-top:18px}.who{color:#cfe0d4;font-size:14px;margin-top:4px}@page{size:A4;margin:0}@media print{body{background:#fff;padding:14mm 12mm}.bar{display:none}.top,section,.next{-webkit-print-color-adjust:exact;print-color-adjust:exact}section{border-color:#dae7db}}
  </style></head><body><main><div class="top"><div><small>Copeybara claim report</small><h1>${x.length} claim${x.length===1?"":"s"} on ${new Set(x.map(l=>l.bank)).size} bank${new Set(x.map(l=>l.bank)).size===1?"":"s"}</h1>${P().name?`<div class="who">For ${L(P().name)}${P().email?` \xB7 ${L(P().email)}`:""} \xB7 ${L(v())}</div>`:""}</div><b>${$(a)}</b></div>
  <div class="bar"><button onclick="print()">Save as PDF</button></div>${i}
  <footer>Every sum was worked out by Copeybara's rule engine from the rows cited. Demo: claims go to a mock grievance desk and sample data is synthetic. Not legal advice. Made ${L(new Date().toLocaleString("en-IN"))}.</footer></main></body></html>`;window.open(URL.createObjectURL(new Blob([o],{type:"text/html"})),"_blank")||alert("Allow pop-ups for this site to open the report.")}async function sn(){if(!Y)return on();let e=s("run");e.replaceChildren(),s("file-go").setAttribute("disabled","");let t=`me-${v()}-${Date.now().toString(36)}.csv`,n=await Q("/api/inputs",{name:t,text:_e()}),a=await n.json();if(!n.ok){e.append(p("p","err",a.error));return}let i=await Q("/api/runs",{file:a.file,as_of:v(),mode:Y?.model?"agent":"tools"}),o=await i.json();if(!i.ok){e.append(p("p","err",o.error));return}ot(o.id,e,()=>{ee=[...new Set([...ee,a.file])],G(),Se();let r=p("div","acts-row"),l=p("a","btn","Open the claims desk");l.href="/desk/",l.target="_blank";let d=p("button","btn alt","See the tracker");d.onclick=()=>s("tracker").scrollIntoView({behavior:"smooth",block:"center"}),r.append(l,d),e.append(r)})}var ln=["Filed","Bank has 30 days","Ombudsman open","Paid"];async function Se(){if(s("later-w").hidden=!(Y?ee.length:x.length),!Y)return cn();let e=s("tracker"),t=JSON.parse(H.get("copeybara.later")??"null"),n=t?.file??ee.at(-1);if(!n){e.replaceChildren(p("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let a=t?t.as_of:v(),i=await fetch(`/api/followup?file=${encodeURIComponent(n)}${a?`&as_of=${a}`:""}`),o=await i.json();if(o.stop||!i.ok){e.replaceChildren(p("p","err",o.stop??o.error));return}ft(o,!!t)}function cn(){let e=s("tracker");if(!x.length){e.replaceChildren(p("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let t=JSON.parse(H.get("copeybara.laterLocal")??"null");try{ft(Ue(x,de(ce("my-money.csv",t?.csv??_e()),t?.as_of??v())),!!t)}catch(n){e.replaceChildren(p("p","err",n instanceof j?n.message:"These records could not be read."))}}function ft(e,t){let n=s("tracker"),a=e.cases??[];if(!a.length){n.replaceChildren(p("p","hint","No filed claim matches these records yet."));return}let i=p("p","hint",`As of ${e.as_of}${t?", read from your newer statement":""}: ${$(e.totals.paid_since)} paid since filing, ${$(e.totals.due_now)} still owed.`);n.replaceChildren(i,...a.map(o=>{let r=o.stage==="CLOSED"?3:o.stage==="ESCALATE"||o.stage==="LAPSED"?2:1,l=p("div",`case ${o.stage.toLowerCase()}`),d=p("div","bt");d.append(p("b","",o.bank),p("span","amt",o.stage==="CLOSED"?"Paid":`${$(o.due_now)} owed`));let g=p("ol","steps");return ln.forEach((h,c)=>g.append(p("li",c<r?"done":c===r?"now":"",h))),l.append(d,g,p("p","",`Filed ${o.filed_on} (${o.filings.join(", ")}) \xB7 claimed ${$(o.claimed)} \xB7 paid since ${$(o.paid_since)}. ${o.stage==="WAITING"?`Ombudsman route opens ${o.opens}.`:o.stage==="ESCALATE"?`Take it to the RBI Ombudsman, free, at cms.rbi.org.in by ${o.last_day}.`:o.stage==="LAPSED"?"The Ombudsman window has passed.":"Closed."}`)),l}))}async function ct(e){let t=(c,y="hint")=>{s("later-note").className=y,s("later-note").textContent=c,s("later-note").hidden=!1},n;try{n=Z(e,"BANK")}catch(c){t(c.message,"err"),W()?.play("low");return}let a=new Set(n.pairs.map(c=>c.ref)),i=Y?[]:x,o=i.find(c=>c.claims.some(y=>a.has(y.ref)||a.has(y.ref.replace(/^S/,""))))?.bank??R.find(c=>c.type==="statement")?.label.split(" \xB7 ")[0]??i[0]?.bank??"BANK";n=Z(e,o);let r=R.filter(c=>Ae(c.label.split(/ · | XX/)[0])!==Ae(o)).map(c=>c.rows),l=[...n.csv.split(`
`).slice(1).filter(Boolean),...r];if(t(`Read ${n.lines} lines from ${o}, up to ${n.last_date??"today"}.`),!Y){H.set("copeybara.laterLocal",JSON.stringify({csv:`${ye}
${l.join(`
`)}
`,as_of:n.last_date??v()})),Se(),s("tracker").scrollIntoView({behavior:"smooth",block:"center"});let c=(()=>{try{return Ue(x,de(ce("later.csv",`${ye}
${l.join(`
`)}
`),n.last_date??v()))}catch{return null}})();c&&c.totals.paid_since>0&&W()?.celebrate();return}let d=`me-later-${Date.now().toString(36)}.csv`,g=await Q("/api/inputs",{name:d,text:`${ye}
${l.join(`
`)}
`}),h=await g.json();if(!g.ok){t(h.error,"err");return}H.set("copeybara.later",JSON.stringify({file:h.file,as_of:n.last_date})),Se()}function Fe(e,t){let n=e.files?.[0];n&&(e.value="",n.text().then(t).catch(a=>alert(a.message)))}function dn(){let e=c=>{for(let y=1;y<=4;y++)s(`aa-${y}`).hidden=y!==c;c===3&&a()},t=()=>s("aa-bank").value,n=()=>`XXXXXXXX${parseInt(ut(`${P().email||s("aa-email").value}|${t()}`).slice(0,6),16)%9e3+1e3}`,a=()=>{s("aa-holder").textContent=P().name||"You",s("aa-acct").textContent=`${t()} savings ${n()}`},i=()=>{let c=JSON.parse(JSON.stringify(He)),y=c.body[0].fiObjects[0];return y.maskedAccNumber=n(),P().name&&(y.Profile.Holders.Holder[0].name=P().name),c.body[0].fipId=`${t().replace(/\W+/g,"-").toUpperCase()}-FIP`,JSON.stringify(c)},o=null,r=!1,l=(c,y)=>{s(c).textContent=y,s(c).hidden=!y,y&&W()?.play("low")},d=async()=>{let c=s("aa-email").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c)){l("aa-why","Enter your email address."),s("aa-email").focus();return}l("aa-why",""),s("aa-otp").setAttribute("disabled",""),s("aa-otp").textContent="Sending\u2026";try{let y=await Q("/api/otp",{action:"send",email:c}),T=y.headers.get("content-type")?.includes("json")?await y.json():null;if(y.ok&&T?.token)o=T.token,r=!1,s("aa-sent").textContent=`Code sent to ${c}. Check your inbox (and spam). It expires in 10 minutes.`;else if(T?.error&&y.status!==404&&y.status!==503){l("aa-why",T.error);return}else r=!0,s("aa-sent").textContent="Email codes need the hosted site. Here, any 6 digits will do.";e(2),s("aa-code").focus()}catch{r=!0,s("aa-sent").textContent="Offline: any 6 digits will do.",e(2)}finally{s("aa-otp").removeAttribute("disabled"),s("aa-otp").textContent="Send code"}};s("aa-otp").onclick=d;let g=()=>{r=!0,s("aa-code").value="246810",s("aa-sent").textContent="Demo code 246810 filled in. Tap Verify.",l("aa-why",""),l("aa-why2",""),e(2),s("aa-verify").focus()};s("aa-demo1").onclick=g,s("aa-demo2").onclick=g,s("aa-email").onkeydown=c=>{c.key==="Enter"&&d()},s("aa-back").onclick=()=>{e(1),s("aa-code").value="",l("aa-why2","")};let h=async()=>{let c=s("aa-code").value.trim();if(!/^\d{6}$/.test(c)){l("aa-why2","Enter the 6-digit code."),s("aa-code").focus();return}if(!r){s("aa-verify").setAttribute("disabled","");try{let T=await(await Q("/api/otp",{action:"verify",token:o,code:c})).json();if(!T.ok){l("aa-why2",T.error??"That code is not right.");return}}catch{l("aa-why2","Could not check the code. Try again.");return}finally{s("aa-verify").removeAttribute("disabled")}}l("aa-why2",""),W()?.play("tick"),e(3)};s("aa-verify").onclick=h,s("aa-code").onkeydown=c=>{c.key==="Enter"&&h()},s("aa-deny").onclick=()=>{e(1),s("aa-code").value=""},s("aa-allow").onclick=()=>{e(4);let c=s("aa-4"),y=["Consent approved",`Statement requested from ${t()}`,`Account ${n()} received${P().name?`, holder ${P().name}`:""}`,"Read on this device and checked against the RBI rule card"];c.replaceChildren(),y.forEach((T,k)=>setTimeout(()=>{c.lastElementChild?.classList.add("done"),c.append(p("li","",T)),W()?.play("tick"),k===y.length-1&&setTimeout(()=>{c.lastElementChild?.classList.add("done"),Ve(i(),t(),"Account Aggregator, test account"),setTimeout(()=>{let u=p("div","aa-done",`\u2713 ${t()} ${n()} connected. Copey checks it again every month.`),A=p("button","link","Connect another bank");A.onclick=()=>{u.remove(),A.remove(),e(1),s("aa-code").value=""},s("aa-4").hidden=!0,s("aa-flow").append(u,A),document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},900)},600)},k*550))}}var je=!1;async function dt(){if(!je){je=!0,s("demo").setAttribute("disabled","");try{await un()}finally{je=!1,s("demo").removeAttribute("disabled")}}}async function un(){let e=s("demo-cap");P().name||(H.set("copeybara.me",JSON.stringify({...P(),name:"Priya Sharma"})),s("me-name").value="Priya Sharma");let t=r=>new Promise(l=>setTimeout(l,r)),n=r=>{e.textContent=r,e.hidden=!1,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")};R=[],x=[],ee=[],s("run").replaceChildren(),G(),B(),s("connect").scrollIntoView({behavior:"smooth",block:"start"});let a=r=>{for(let l of document.querySelectorAll(".panel"))l.hidden=l.id!==r;for(let l of document.querySelectorAll(".tile"))l.classList.toggle("on",l.dataset.open===r)};n("1 of 4 \xB7 Account Aggregator: consent approved, SBI sends the statement"),a("p-aa"),await t(1400),Ve(JSON.stringify(He),"SBI","Account Aggregator, sandbox"),await t(1800),n("2 of 4 \xB7 A bank statement: HDFC, downloaded from net banking"),a("p-st"),await t(1200),Ye(Be,"HDFC Bank","sample statement, Nov to Dec 2026"),await t(1800),n("3 of 4 \xB7 Email: Axis Bank alerts, read for debits that came back late"),a("p-mail"),await t(1200),We(be,void 0,"demo inbox"),await t(1800),n("4 of 4 \xB7 A loan closed 52 days ago, papers back only last week"),a("p-docs"),await t(1200);let i=new Date(v()),o=r=>{let l=new Date(i);return l.setDate(l.getDate()-r),l.toISOString().slice(0,10)};Ee("loan","Bajaj Finance",o(52),o(6),!1,"P400PLN81726354"),await t(1600),a(""),n("Your turn: file the claims. Each one waits for your Allow."),s("file-go").classList.add("nudge"),s("file").scrollIntoView({behavior:"smooth",block:"center"}),s("file-go").addEventListener("click",()=>{s("file-go").classList.remove("nudge"),e.hidden=!0},{once:!0})}function mn(){let e=o=>s("st-bank").value.trim().replace(/\s+/g," ")||o;s("st-file").onchange=o=>Fe(o.target,r=>{if(!s("st-bank").value.trim()){s("st-bank").classList.add("bad"),s("st-bank").focus(),W()?.play("low"),s("st-bank-why").hidden=!1;return}try{Ye(r,e("My bank"),"uploaded statement",s("st-acct").value.trim())}catch(l){alert(l.message)}}),s("st-bank").oninput=()=>{s("st-bank").classList.remove("bad"),s("st-bank-why").hidden=!0},s("st-sample").onclick=()=>Ye(Be,e("HDFC Bank"),"sample statement, Nov to Dec 2026",s("st-acct").value.trim()||"50100412345678"),s("loan").onsubmit=o=>{if(o.preventDefault(),!we("ln-date","ln-done",s("ln-open").checked))return;let r=l=>s(l).value.trim();Ee("loan",r("ln-bank"),r("ln-date"),s("ln-open").checked?"":r("ln-done"),s("ln-lost").checked,r("ln-acct"))},s("fail").onsubmit=o=>{if(o.preventDefault(),!we("fp-date","fp-done",s("fp-open").checked))return;let r=l=>s(l).value.trim();tn(r("fp-bank"),s("fp-what").value,r("fp-amt"),r("fp-date"),s("fp-open").checked?"":r("fp-done"))},s("card").onsubmit=o=>{if(o.preventDefault(),!we("cc-date","cc-done",s("cc-open").checked))return;let r=l=>s(l).value.trim();Ee("card",r("cc-bank"),r("cc-date"),s("cc-open").checked?"":r("cc-done"),!1,r("cc-acct"))};for(let o of document.querySelectorAll(".tile"))o.onclick=()=>{let r=o.dataset.open,l=!s(r).hidden;for(let d of document.querySelectorAll(".panel"))d.hidden=!0;for(let d of document.querySelectorAll(".tile"))d.classList.remove("on");l||(s(r).hidden=!1,o.classList.add("on"))};let t=P();s("me-name").value=t.name,s("me-email").value=t.email,t.email&&(s("aa-email").value=t.email);let n=()=>{H.set("copeybara.me",JSON.stringify({name:s("me-name").value.trim(),email:s("me-email").value.trim()})),B()};s("me-name").onchange=n,s("me-email").onchange=()=>{n(),s("aa-email").value||(s("aa-email").value=P().email)},dn(),en();let a=o=>{let r=new Date(v());return r.setDate(r.getDate()-o),r.toISOString().slice(0,10)},i={fail:[["fp-bank","Canara Bank"],["fp-amt","5000"],["fp-date",a(19)]],loan:[["ln-bank","Bajaj Finance"],["ln-acct","P400PLN81726354"],["ln-date",a(52)],["ln-done",a(6)]],credit:[["cr-bank","CIBIL"],["cr-acct","DSP2611048823"],["cr-date",a(45)]],card:[["cc-bank","Axis Bank"],["cc-acct","4417"],["cc-date",a(20)],["cc-done",a(3)]]};for(let o of document.querySelectorAll("[data-example]"))o.onclick=()=>{let r=o.dataset.example;for(let[l,d]of i[r]){let g=s(l);g.value=d,g.setCustomValidity("")}r==="credit"&&(s("cr-open").checked=!0),r==="fail"&&(s("fp-open").checked=!0)};for(let o of["fp-date","fp-done","ln-date","ln-done","cr-date","cr-done","cc-date","cc-done"]){let r=s(o);r.min="2015-01-01",r.max=v(),r.oninput=()=>r.setCustomValidity("")}s("aa-file").onchange=o=>Fe(o.target,r=>{try{Ve(r,"My bank","Account Aggregator file")}catch(l){alert(l.message)}}),s("credit").onsubmit=o=>{if(o.preventDefault(),!we("cr-date","cr-done",s("cr-open").checked))return;let r=l=>s(l).value.trim();Ee("credit",r("cr-bank"),r("cr-date"),s("cr-open").checked?"":r("cr-done"),!1,r("cr-acct"))},s("file-go").onclick=sn,s("demo").onclick=()=>{dt()},new URLSearchParams(location.search).has("demo")&&setTimeout(dt,600),s("later-file").onchange=o=>Fe(o.target,ct),s("later-sample").onclick=()=>ct(rt),s("reset").onclick=()=>{R=[],ee=[],x=[],s("run").replaceChildren();try{localStorage.removeItem("copeybara.later"),localStorage.removeItem("copeybara.laterLocal")}catch{}G(),B()},s("quick").href=location.pathname.endsWith("/")?"../check/":"/check",fetch("/api/status").then(o=>o.ok?o.json():null).then(o=>{Y=o&&"max_rows"in o?{model:o.model}:null,B()}).catch(()=>B()),B()}mn();})();
