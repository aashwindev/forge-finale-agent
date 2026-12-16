/* Copeybara phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var ut=`{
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
`,ye=()=>ut;var We=(...e)=>e.filter(Boolean).join("/"),Ee=We;var Ve=2e3;function Ae(e){let t=[],n=[],a="",i=!1;for(let o=0;o<e.length;o++){let r=e[o];i?r==='"'&&e[o+1]==='"'?(a+='"',o++):r==='"'?i=!1:a+=r:r==='"'?i=!0:r===","?(n.push(a),a=""):r===`
`||r==="\r"?(r==="\r"&&e[o+1]===`
`&&o++,n.push(a),a="",n.some(s=>s.trim()!=="")&&t.push(n),n=[]):a+=r}return n.push(a),n.some(o=>o.trim()!=="")&&t.push(n),t}function ae(e){if(e==null)return null;let t=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),n=!1;if(/^\(.*\)$/.test(t)&&(n=!0,t=t.slice(1,-1)),t.startsWith("-")&&(n=!n,t=t.slice(1)),!/^\d+(\.\d{1,2})?$/.test(t))return null;let[a,i=""]=t.split("."),o=Number(a)*100+Number(i.padEnd(2,"0"));return n?-o:o}function oe(e){let t=e<0?"-":"",n=Math.abs(e);return`${t}${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`}function re(e,t){let[n,...a]=Ae(t);if(!n)throw new Error(`${e} is empty.`);if(a.length>Ve)throw new Error(`${e} has ${a.length} rows; the limit is ${Ve}.`);let i=n.map(s=>s.trim()),o=s=>a.some(c=>(c[s]??"").trim()!=="");for(;i.length&&i.at(-1)===""&&!o(i.length-1);)i.pop();if(!i.length)throw new Error(`${e} has no header row.`);let r=i.length===1&&[[";","semicolons"],["	","tabs"]].find(([s])=>i[0].split(s).length>=3);if(r)throw new Error(`${e} is separated by ${r[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return i.forEach((s,c)=>{if(s==="")throw new Error(`${e}: column ${c+1} has no name in the header row.`);if(i.indexOf(s)!==c)throw new Error(`${e}: the header has two columns named "${s}".`)}),a.forEach((s,c)=>{if(s.length>n.length||s.slice(i.length).some(b=>b.trim()!==""))throw new Error(`${Te(e,c+1)} has more cells than the header has columns (${i.length}). Check for an unquoted comma.`)}),{file:e,header:i,rows:a}}var Te=(e,t)=>`${e}#row=${t}`;var P=JSON.parse(ye(Ee("","data/rule-card.json"),"utf8")),de="FAILED_PAYMENTS",ce=e=>e.law??de,mt=e=>(e.per_day_inr??P.compensation_per_day_inr)*100,ft=e=>(P.national_holidays??[]).includes(new Date(e*864e5).toISOString().slice(5,10));function ht(e,t){if(!t.working_days)return e+t.deadline_days;let n=e;for(let a=t.deadline_days;a>0;){n+=1;let i=((n+4)%7+7)%7;i!==0&&i!==6&&!ft(n)&&(a-=1)}return n}var _e=e=>ce(e)===de?`Annex ${e.annex}`:`${P.laws[ce(e)].id.split(",")[0]} ${e.annex}`,Ge={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},gt=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],M=class extends Error{},Re=/^[A-Za-z0-9\-_/]{1,40}$/,bt=/^[A-Za-z ]{1,40}$/,wt=/^[A-Za-z0-9_ \-/.]{1,40}$/,W=e=>wt.test(e)?e:"[withheld]",yt=e=>e.trim().toLowerCase().replace(/\s+/g," ");function N(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return null;let[n,a,i]=[Number(t[1]),Number(t[2]),Number(t[3])],o=new Date(Date.UTC(n,a-1,i));return o.getUTCFullYear()!==n||o.getUTCMonth()!==a-1||o.getUTCDate()!==i?null:Math.round(o.getTime()/864e5)}var V=e=>new Date(e*864e5).toISOString().slice(0,10);function Et(e){let t=new Map;for(let[i,o]of Object.entries(Ge))for(let r of o)t.set(r,i);let n={};e.header.forEach((i,o)=>{let r=t.get(yt(i));if(r){if(r in n)throw new M(`two columns hold the same field: ${r} ("${e.header[n[r]]}" and "${i}")`);n[r]=o}});let a=gt.filter(i=>!(i in n));if(a.length)throw new M(`missing column: ${a.map(i=>`${i} (looked for: ${Ge[i].join(", ")})`).join("; ")}`);return n}function ie(e,t){let n=Et(e);if(e.rows.length===0)throw new M(`${e.file} has a header but no data rows`);let a=e.rows.map((d,A)=>{let f=w=>w in n?(d[n[w]]??"").trim():"";return{row:A+1,ref:f("ref"),date:f("date"),bank:f("bank"),direction:f("direction"),channel:f("channel"),amount:f("amount"),status:f("status"),settled:f("settled_date"),comp:f("compensation_paid"),account:f("account"),note:f("note")}}),i=null;for(let d of a)for(let[A,f]of[["date",d.date],["settled_date",d.settled]]){let w=N(f);w!==null&&(i===null||w>i.day)&&(i={day:w,row:d.row,col:A})}let o,r,s=(t??"").trim();if(s){let d=N(s);if(d===null)throw new M(`as_of "${W(s)}" is not a valid YYYY-MM-DD date`);if(i&&d<i.day)throw new M(`as_of ${s} is before ${V(i.day)} (row ${i.row}, ${i.col})`);o=d,r="instruction"}else{if(!i)throw new M("no as_of was given and the file has no valid date to default to");o=i.day,r=`default: latest date in the file (row ${i.row}, ${i.col})`}let c=new Map;for(let d of a)Re.test(d.ref)&&c.set(d.ref,[...c.get(d.ref)??[],d.row]);let b=[],g=[],u=[],T=[];for(let d of a){let A=Te(e.file,d.row),f=(ne,ct,dt=!0)=>T.push({row:d.row,cite:A,ref:Re.test(d.ref)?d.ref:null,code:ne,reason:ct,left_out:dt});if(!Re.test(d.ref)){f("BAD_REF",d.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(c.get(d.ref).length>1){f("DUPLICATE_REF",`ref appears on rows ${c.get(d.ref).join(", ")}`);continue}d.note!==""&&f("NOTE_QUARANTINED",`note quarantined: ${d.note.length} characters withheld from the model; rules unchanged`,!1);let w=d.status.toUpperCase();if(w!=="SUCCESS"&&w!=="FAILED"){f("BAD_STATUS",d.status===""?"no status":`status "${W(d.status)}" is not SUCCESS or FAILED`);continue}if(w==="SUCCESS"){u.push({ref:d.ref,row:d.row,cite:A});continue}let h=d.direction.toUpperCase();if(h!=="OUT"&&h!=="IN"){f("BAD_DIRECTION",d.direction===""?"no direction":`direction "${W(d.direction)}" is not OUT or IN`);continue}let m=d.channel.toUpperCase();if(P.outside_card.includes(m)){f("OUTSIDE_RULE_CARD",`channel ${m} is outside the rule card`);continue}let y=P.channels[m];if(!y){f("UNKNOWN_CHANNEL",d.channel===""?"unknown channel: blank":`unknown channel "${W(d.channel)}"; never guessed`);continue}let _=N(d.date);if(_===null){f("BAD_DATE",d.date===""?"date is blank":`date "${W(d.date)}" is not a valid YYYY-MM-DD date`);continue}let x=ae(d.amount);if(x===null||x<=0){f("BAD_AMOUNT",`amount "${W(d.amount)}" is not a positive number`);continue}if(!bt.test(d.bank)){f("BAD_BANK",d.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let $=null;if(d.settled!==""){if($=N(d.settled),$===null){f("BAD_SETTLED_DATE",`settled_date "${W(d.settled)}" is not a valid YYYY-MM-DD date`);continue}if($<_){f("SETTLED_BEFORE_TRANSACTION",`settled_date ${d.settled} is before the transaction date ${d.date}`);continue}}let v=0;if(d.comp!==""){let ne=ae(d.comp);if(ne===null||ne<0){f("BAD_COMPENSATION_PAID",`compensation_paid "${W(d.comp)}" is not a number of rupees, zero or more`);continue}v=ne}let H=d.bank.replace(/\s+/g," ").toUpperCase(),E=y.owed_to[h];if(E==="FLAG"){f("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(E!=="US"){g.push({ref:d.ref,row:d.row,cite:A,bank:H,direction:h,channel:m,owed_to:E,annex:y.annex,clause:_e(y),basis:y.basis});continue}let k=ht(_,y);if(y.effective_from&&k<N(y.effective_from)){f("BEFORE_RULE_IN_FORCE",`the deadline ${V(k)} falls before ${y.effective_from}, when ${_e(y)} came into force`);continue}let q=ce(y)===de;if(q&&$===null&&h==="IN"){f("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let je=Math.max(0,($??o)-k),Ye=mt(y),te=je*Ye,st=Math.max(0,te-v),lt=v>te?"EXCESS":te===0?"NOTHING OWED":v===te?"MATCHED":v===0?"NOT RECEIVED":"SHORT";b.push({ref:d.ref,row:d.row,cite:A,bank:H,direction:h,channel:m,annex:y.annex,clause:_e(y),law:ce(y),basis:y.basis,date:d.date,deadline_days:y.deadline_days,deadline:V(k),per_day:Ye,settled_date:$===null?null:d.settled,days_late:je,earned:te,received:v,due:st,principal_stuck:q&&$===null?x:0,amount:x,status:lt,account_last4:/\d{4}$/.test(d.account)?d.account.slice(-4):null})}let S=d=>({earned:d.reduce((A,f)=>A+f.earned,0),received:d.reduce((A,f)=>A+f.received,0),due:d.reduce((A,f)=>A+f.due,0),principal_stuck:d.reduce((A,f)=>A+f.principal_stuck,0)}),C=[...new Set(b.map(d=>d.bank))].sort().map(d=>{let A=b.filter(w=>w.bank===d),f=A.filter(w=>w.due>0);return{bank:d,...S(A),claim_ids:f.map(w=>w.ref),claim_rows:f.map(w=>w.row)}});return{file:e.file,as_of:V(o),as_of_source:r,row_count:a.length,ours:b,not_ours:g,not_failed:u,flags:T,totals:S(b),by_bank:C}}function z(e){let[t,n]=oe(Math.abs(e)).split("."),a=t.length<=3?t:`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${t.slice(-3)}`;return`${e<0?"-":""}Rs ${a}${n==="00"?"":`.${n}`}`}var At="https://cms.rbi.org.in",Tt=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,_t=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),Z=e=>{let t=N(e);return t===null?e:new Date(t*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},Rt=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function St(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"CARD":return{channel:"CREDIT_CARD_CLOSURE",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function Ke(e){let{channel:t,direction:n}=St(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,_t(e.bank)||"BANK",n,t,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(Tt).join(",")}
`}var It={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report",CARD:"closing your credit card"};function ue(e){return e.law==="PROPERTY_DOCS"?"PROPERTY":e.law==="CREDIT_REPORT"?"CREDIT":e.law==="CREDIT_CARD"?"CARD":e.channel==="ATM"?"ATM":e.channel==="NACH_DEBIT_REVOKED"?"MANDATE":e.direction==="IN"?"RECEIVED":"SENT"}function pe(e,t,n,a){let i=P.laws[n.law],o={kind:e,today:t},r=n.settled_date===null;return[`To: The Grievance Redressal Officer, ${n.bank}`,`Date: ${Z(o.today)}`,`Subject: Compensation due under ${i.id.split(",")[0]} (${i.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${Z(n.date)} ${o.kind==="PROPERTY"?"I repaid my loan in full":o.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":o.kind==="CARD"?"I asked you to close my credit card, with no dues outstanding":`${It[o.kind]} began${n.amount>100?` (amount ${z(n.amount)})`:""}`}. Under ${i.id.split(",")[0]} dated ${Z(i.date)}, "${i.title}", ${n.law==="FAILED_PAYMENTS"?`Annex row ${n.annex}`:n.annex}, this had to be put right by ${Z(n.deadline)}.`,r?`As of ${Z(o.today)} it still has not been.`:`It was put right on ${Z(n.settled_date)}.`,`That is ${Rt(n.days_late,"day")} late. At ${z(n.per_day)} per day the compensation is ${z(n.earned)}${n.received?`, of which ${z(n.received)} has been paid`:""}. I request that you credit ${z(n.due)} to my account${r?`, with ${z(n.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,i===P.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${At}.`,"","Yours faithfully,",a?.name?.trim()||"[Your name]",a?.account?.trim()?`${e==="PROPERTY"?"Loan":e==="CARD"?"Card":e==="CREDIT"?"Complaint":"Account"} number: ${a.account.trim()}`:"[Account or loan number]","","Figures worked out by Copeybara's rule engine from the dates above. Not legal advice."].filter((s,c,b)=>s!==""||b[c-1]!=="").join(`
`)}var Se={date:["date","txn date","transaction date","tran date","value date","value dt","posting date"],narration:["narration","description","particulars","remarks","transaction details","details"],ref:["chq./ref.no.","chq/ref no","ref no","reference","ref no./cheque no.","cheque no","utr","chq no"],debit:["withdrawal amt.","withdrawal","withdrawals","debit","debit amount","dr","withdrawal amount (inr)","withdrawal amt"],credit:["deposit amt.","deposit","deposits","credit","credit amount","cr","deposit amount (inr)","deposit amt"]},Ie=/\b(REV|REVERSAL|REVERSED|RVSL|RETURN|RET|REFUND|RFND|CHARGEBACK)\b/i,$t=/\b(COMPENSATION|COMP|TAT|PENALTY)\b/i,$e=e=>e.trim().toLowerCase().replace(/\s+/g," ");function Ce(e){let t=e.trim();if(N(t)!==null)return t;let n=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],a=/^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{2}|\d{4})$/.exec(t),i,o,r;if(a)i=+a[1],o=+a[2],r=+a[3];else if(a=/^(\d{1,2})[\-\s]([A-Za-z]{3})[A-Za-z]*[\-\s,]+(\d{2}|\d{4})$/.exec(t)){if(i=+a[1],o=n.indexOf(a[2].toLowerCase())+1,r=+a[3],!o)return null}else return null;r<100&&(r+=2e3);let s=`${r}-${String(o).padStart(2,"0")}-${String(i).padStart(2,"0")}`;return N(s)===null?null:s}function Ct(e){let t=e.toUpperCase();return/\b(ATW|ATM|NWD|EAW|CASH WDL)\b/.test(t)||/ATM\s*W/.test(t)?"ATM":/\bIMPS\b/.test(t)?"IMPS":/\bUPI\b/.test(t)?/\b(MERCHANT|PAY TO MERCHANT|POS|@(PAYTM|YBL|OKAXIS|RAZORPAY|PAYU)\b.*\b(STORE|SHOP|MART|LTD|PVT)\b)/.test(t)?"UPI_MERCHANT":"UPI_P2P":/\bPOS\b/.test(t)?"POS":/\b(ACH|NACH|ECS)\b/.test(t)?"NACH":"UNKNOWN"}var se=e=>(e.match(/\d{6,}/g)??[]).sort((t,n)=>n.length-t.length)[0]??"";function J(e,t){let n=Ae(e.replace(/^﻿/,"")),a=n.findIndex(m=>m.some(y=>Se.date.includes($e(y)))&&m.some(y=>Se.narration.includes($e(y))));if(a<0)throw new Error("No transaction table found: the statement needs a date column and a narration or description column.");let i=n[a].map($e),o=m=>i.findIndex(y=>Se[m].includes(y)),[r,s,c,b,g]=["date","narration","ref","debit","credit"].map(o);if(b<0||g<0)throw new Error("The statement needs separate withdrawal (debit) and deposit (credit) columns.");let u=[],T=[];n.slice(a+1).forEach((m,y)=>{let _=a+y+2,x=Ce(m[r]??""),$=E=>{let k=(m[E]??"").trim();return k===""?0:ae(k)},v=$(b),H=$(g);if(!x){m.some(E=>E.trim())&&T.push({line:_,reason:"no transaction date"});return}if(v===null||H===null){T.push({line:_,reason:"amount is not a number"});return}u.push({line:_,date:x,narration:(m[s]??"").trim(),ref:(c>=0?m[c]??"":"").trim(),debit:v,credit:H})});let S=new Set,C=[],d=[],A=u.filter(m=>m.credit>0&&$t.test(m.narration)&&!Ie.test(m.narration));for(let m of u.filter(y=>y.credit>0&&Ie.test(y.narration))){let y=se(`${m.ref} ${m.narration}`),_=u.filter(E=>E.debit===m.credit&&!S.has(E.line)&&N(E.date)<=N(m.date)&&!Ie.test(E.narration)),x=y?_.filter(E=>se(`${E.ref} ${E.narration}`)===y):[],$=(x.length?x:y&&_.some(E=>se(`${E.ref} ${E.narration}`))?[]:_).sort((E,k)=>N(k.date)-N(E.date))[0];if(!$){d.push(m);continue}S.add($.line);let v=se(`${$.ref} ${$.narration}`)||`L${$.line}`,H=A.filter(E=>v&&se(`${E.ref} ${E.narration}`)===v).reduce((E,k)=>E+k.credit,0);C.push({debit:$,reversal:m,channel:Ct($.narration),compensation:H,ref:v})}C.sort((m,y)=>m.debit.line-y.debit.line);let f=m=>`"${m.replace(/"/g,'""')}"`,w=`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
`+C.map(m=>[`S${m.ref}`.slice(0,40),m.debit.date,t.replace(/[^A-Za-z ]+/g," ").trim()||"BANK","OUT",m.channel,oe(m.debit.debit),"FAILED",m.reversal.date,m.compensation?oe(m.compensation):""].map(f).join(",")).join(`
`)+`
`,h=u.map(m=>m.date).sort().at(-1)??null;return{lines:u.length,last_date:h,pairs:C,unmatched_reversals:d,skipped:T,csv:w}}var le=e=>Object.fromEntries(Object.entries(e).map(([t,n])=>[t.toLowerCase(),n])),X=e=>(e==null?"":String(e)).trim(),Q=e=>/^(\d{4}-\d{2}-\d{2})/.exec(X(e))?.[1]??"";function qe(e){let t=le(e);return{type:X(t.type).toUpperCase(),mode:X(t.mode).toUpperCase(),amount:X(t.amount),date:Q(t.valuedate)||Q(t.transactiontimestamp),narration:X(t.narration),reference:X(t.reference),txnId:X(t.txnid)}}function ke(e,t=""){if(Array.isArray(e))return e.flatMap(o=>ke(o,t));if(!e||typeof e!="object")return[];let n=le(e),a=X(n.fipid)||t,i=n.transactions&&typeof n.transactions=="object"?le(n.transactions):null;if(i){let o=i.transaction,r=(Array.isArray(o)?o:o?[o]:[]).map(s=>qe(s));return[{masked:X(n.maskedaccnumber),fip:a,bank:"",from:Q(i.startdate)||null,to:Q(i.enddate)||null,txns:r}]}return Object.values(n).flatMap(o=>ke(o,a))}function kt(e){let t=n=>Object.fromEntries([...n.matchAll(/([A-Za-z:]+)\s*=\s*"([^"]*)"/g)].map(a=>[a[1].replace(/^.*:/,""),a[2].replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">")]));return[...e.matchAll(/<(?:\w+:)?Account\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?Account>/g)].map(n=>{let a=le(t(n[1])),i=le(t(/<(?:\w+:)?Transactions\b([^>]*)>/.exec(n[2])?.[1]??"")),o=[...n[2].matchAll(/<(?:\w+:)?Transaction\b([^>]*?)\/?>/g)].map(r=>qe(t(r[1])));return{masked:X(a.maskedaccnumber),fip:"",bank:"",from:Q(i.startdate)||null,to:Q(i.enddate)||null,txns:o}})}function Dt(e){let t=e.replace(/^﻿/,"").trim(),n=t.startsWith("<")?kt(t):ke(JSON.parse(t));if(!n.length)throw new Error("No Account with Transactions found: this does not look like Account Aggregator FI data in the ReBIT deposit schema.");return n}var xt=e=>e.mode==="ATM"&&!/\b(ATM|ATW|NWD|EAW)\b/i.test(e.narration)?`ATM ${e.narration}`:e.mode==="UPI"&&!/\bUPI\b/i.test(e.narration)?`UPI/${e.narration}`:e.narration;function Nt(e){let t=a=>`"${a.replace(/"/g,'""')}"`;return`Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.
${e.txns.filter(a=>a.date&&(a.type==="DEBIT"||a.type==="CREDIT")).map(a=>[a.date,xt(a),a.reference||a.txnId,a.type==="DEBIT"?a.amount:"",a.type==="CREDIT"?a.amount:""].map(t).join(",")).join(`
`)}
`}function ze(e,t){return Dt(e).map(n=>({...J(Nt(n),t),account:n}))}var Ot=/(?:INR|Rs\.?|₹)\s*([\d,]+(?:\.\d{1,2})?)/i,vt=/\b(\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|\d{1,2}[ -](?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[ -,]+\d{2,4})\b/i,Pt=["State Bank of India","SBI","HDFC Bank","ICICI Bank","Axis Bank","Kotak","Bank of Baroda","Punjab National Bank","Yes Bank","IDFC First","Canara Bank","Union Bank"];function De(e){return e.replace(/\r/g,"").split(/^\s*-{3,}\s*$|(?=^From:)/m).map(t=>t.trim()).filter(Boolean)}function Mt(e){return/\bATM\b|cash withdrawal/i.test(e)?"ATM WDL":/\bIMPS\b/i.test(e)?"IMPS":/\bUPI\b/i.test(e)?/merchant|store|shop|\bpay to\b/i.test(e)?"UPI MERCHANT":"UPI":/\b(NACH|ACH|ECS)\b|auto-?debit|mandate/i.test(e)?"ACH D-":/\bPOS\b|card (?:payment|purchase)/i.test(e)?"POS":"TXN"}function xe(e,t){let n=De(e),a=[],i=null;for(let s of n){i??(i=Pt.find(w=>new RegExp(`\\b${w}\\b`,"i").test(s))??null);let c=s.split(`
`).filter(w=>!/^(From|To|Subject|Date):/i.test(w)).join(" "),b=/\bdebited\b|\bwithdrawn\b|\bspent\b/i.test(c),g=/\bcredited\b|\brefund(?:ed)?\b|\breversed\b/i.test(c),u=Ot.exec(c)?.[1],T=vt.exec(c)?.[1],S=T?Ce(T.replace(/,/g," ").replace(/\s+/g," ")):null;if(!u||!S||b===g)continue;let C=(c.match(/\d{9,}/g)??[]).sort((w,h)=>h.length-w.length)[0]??"",A=`${g&&/revers|refund|returned|credited back|failed/i.test(c)?"REV ":""}${Mt(c)} ${C}`.trim(),f=w=>`"${w.replace(/"/g,'""')}"`;a.push([S,A,C,b?u:"",g?u:""].map(f).join(","))}let o=t?.trim()||i||"My bank";return{...J(`Date,Narration,Ref No,Withdrawal Amt.,Deposit Amt.
${a.join(`
`)}
`,o),emails:n.length,alerts:a.length,ignored:n.length-a.length,bank:i}}var me=`From: Axis Bank Alerts <alerts@axis-demo.example>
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
`;var Ut=30,Bt=90;function Ne(e,t){let n=N(t.as_of),a=new Map;for(let c of[...e].sort((b,g)=>b.id.localeCompare(g.id))){let b=`${c.file}\0${c.file_sha256}\0${c.bank}`;a.set(b,[...a.get(b)??[],c])}let i=[],o=[];for(let c of a.values()){let b=c[0].bank,g=new Map,u=new Map;for(let h of c)for(let m of h.claims)g.set(m.ref,(g.get(m.ref)??0)+m.due),u.set(m.ref,m.received);let T=new Map(t.ours.filter(h=>h.bank===b).map(h=>[h.ref,h]));if(![...g.keys()].some(h=>T.has(h))){o.push(...c.map(h=>h.id));continue}let S=[...g].map(([h,m])=>{let y=T.get(h);if(!y)return{ref:h,claimed:m,paid_since:null,due_now:null,outcome:"NOT_IN_REGISTER"};let _=u.get(h),x=_===void 0?null:Math.max(0,y.received-_);return{ref:h,claimed:m,paid_since:x,due_now:y.due,outcome:y.due<=0?"RECOVERED":x?"PART_PAID":"OUTSTANDING"}}),C=c[0].as_of,d=N(C)+Ut,A=d+Bt,w=S.every(h=>h.outcome==="RECOVERED")?"CLOSED":n<d?"WAITING":n<=A?"ESCALATE":"LAPSED";i.push({bank:b,file:c[0].file,filings:c.map(h=>h.id),filed_on:C,claimed:S.reduce((h,m)=>h+m.claimed,0),paid_since:S.reduce((h,m)=>h+(m.paid_since??0),0),due_now:S.reduce((h,m)=>h+(m.due_now??0),0),lines:S,stage:w,opens:V(d),last_day:V(A),days_left:w==="WAITING"?d-n:w==="ESCALATE"?A-n:null})}let r={ESCALATE:0,WAITING:1,LAPSED:2,CLOSED:3};i.sort((c,b)=>r[c.stage]-r[b.stage]||b.due_now-c.due_now||c.bank.localeCompare(b.bank));let s=c=>i.reduce((b,g)=>b+c(g),0);return{as_of:t.as_of,cases:i,unrelated:o,totals:{claimed:s(c=>c.claimed),paid_since:s(c=>c.paid_since),due_now:s(c=>c.due_now),closed:i.filter(c=>c.stage==="CLOSED").length,to_escalate:i.filter(c=>c.stage==="ESCALATE").length}}}function p(e,t="",n=""){let a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a}var G=(e,t)=>fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});function Je(e,t,n){let a=(o,r="")=>{let s=p("p",r,o);return t.append(s),s.scrollIntoView({behavior:"smooth",block:"nearest"}),s},i=new EventSource(`/api/runs/${e}/events`);i.onmessage=o=>{let r=JSON.parse(o.data);if(r.type==="started")a(r.mode==="agent"?`Agent run on TrueForge (${r.model}).`:"Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.");else if(r.type==="session")a(`TrueForge session ${r.id}`,"mono");else if(r.type==="tool")a(`\u2192 ${r.name}`,"mono");else if(r.type==="approval")Ht(r,e,t);else if(r.type==="decision")a(r.allow?"\u2713 Allowed":`\u2717 Denied${r.reason?`: ${r.reason}`:""}`,r.allow?"ok":"err"),r.allow&&window.fx?.celebrate();else if(r.type==="done"){i.close();let s=r.cost_usd!=null?` \xB7 model cost $${Number(r.cost_usd).toFixed(4)}`:"";a(r.error?`Stopped: ${r.error}`:`Done in ${Math.round((r.ms??0)/1e3)} s${r.tokens?` \xB7 ${r.tokens.toLocaleString("en-IN")} tokens`:""}${s}. Letters and filings are in the claims desk.`,r.error?"err":"ok"),n?.(r)}}}function Ht(e,t,n){let a=p("div","approve"),i=g=>"\u20B9"+Number(g).toLocaleString("en-IN",{maximumFractionDigits:2}),o=e.name==="file_claim"?`File a claim on ${e.args.bank} for ${i(e.args.amount)}`:e.name==="post_ledger_entry"?`Record ${i(e.args.total)} as money owed to you`:e.name;a.append(p("div","tag","Waiting for your approval"),p("b","",o)),e.name==="file_claim"&&e.args.claim_ids&&a.append(p("small","",`Covers ${e.args.claim_ids.join(", ")}`));let r=p("button","btn ok","Allow"),s=p("button","btn deny","Deny"),c=async g=>{r.setAttribute("disabled",""),s.setAttribute("disabled",""),await G(`/api/runs/${t}/approvals/${e.id}`,{allow:g,reason:g?"":"Declined by the account holder"})};r.onclick=()=>c(!0),s.onclick=()=>c(!1);let b=p("div","actions");b.append(r,s),a.append(b),n.append(a),a.scrollIntoView({behavior:"smooth",block:"nearest"})}var Oe=`Statement of account (synthetic data)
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
`;var Ze=`Statement of account (synthetic data)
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
`;var ve={_note:"Synthetic Account Aggregator FI data (ReBIT deposit schema, JSON as an FIU receives it from an AA fetch). Made-up holder, account and transactions; for the Copeybara demo only.",header:{rid:"sandbox-0001",ts:"2026-12-15T09:00:00+05:30",channelId:"copeybara-sandbox"},body:[{fipId:"SBI-FIP-SANDBOX",custId:"demo@sandbox-aa",consentId:"sandbox-consent-0001",fiObjects:[{linkedAccRef:"sandbox-linked-0001",maskedAccNumber:"XXXXXXXX6620",type:"deposit",version:"1.1",Profile:{Holders:{type:"SINGLE",Holder:[{name:"Meera Joshi",nominee:"REGISTERED",ckycCompliance:!0}]}},Summary:{currentBalance:"162201.00",currency:"INR",balanceDateTime:"2026-12-15T09:00:00+05:30",type:"SAVINGS",branch:"PUNE MAIN",status:"ACTIVE"},Transactions:{startDate:"2026-11-01",endDate:"2026-12-15",Transaction:[{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"102000.00",transactionTimestamp:"2026-11-02T10:10:00+05:30",valueDate:"2026-11-02",txnId:"SBI-SBX-0001",narration:"NEFT/SALARY NOV/KESTREL SOFTWARE",reference:"N306260011822"},{type:"DEBIT",mode:"ATM",amount:"5000.00",currentBalance:"97000.00",transactionTimestamp:"2026-11-05T10:11:00+05:30",valueDate:"2026-11-05",txnId:"SBI-SBX-0002",narration:"ATW-416123XXXXXX7788-SBIN0042-PUNE",reference:"000531442290"},{type:"DEBIT",mode:"UPI",amount:"1200.00",currentBalance:"95800.00",transactionTimestamp:"2026-11-09T10:12:00+05:30",valueDate:"2026-11-09",txnId:"SBI-SBX-0003",narration:"UPI/631309221144/ANITA SHAH/anita@oksbi",reference:"631309221144"},{type:"DEBIT",mode:"CARD",amount:"1899.00",currentBalance:"93901.00",transactionTimestamp:"2026-11-12T10:13:00+05:30",valueDate:"2026-11-12",txnId:"SBI-SBX-0004",narration:"POS 416123XXXXXX7788 CROMA KOREGAON",reference:"000412009812"},{type:"CREDIT",mode:"UPI",amount:"1200.00",currentBalance:"95101.00",transactionTimestamp:"2026-11-14T10:14:00+05:30",valueDate:"2026-11-14",txnId:"SBI-SBX-0005",narration:"UPI/REV/631309221144/ANITA SHAH",reference:"631309221144"},{type:"CREDIT",mode:"ATM",amount:"5000.00",currentBalance:"100101.00",transactionTimestamp:"2026-11-18T10:15:00+05:30",valueDate:"2026-11-18",txnId:"SBI-SBX-0006",narration:"ATM WDL REV 000531442290 PUNE",reference:"000531442290"},{type:"DEBIT",mode:"ATM",amount:"3000.00",currentBalance:"97101.00",transactionTimestamp:"2026-11-21T10:16:00+05:30",valueDate:"2026-11-21",txnId:"SBI-SBX-0007",narration:"ATW-416123XXXXXX7788-SBIN0107-BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"159101.00",transactionTimestamp:"2026-12-01T10:17:00+05:30",valueDate:"2026-12-01",txnId:"SBI-SBX-0008",narration:"NEFT/SALARY DEC/KESTREL SOFTWARE",reference:"N335260019034"},{type:"CREDIT",mode:"ATM",amount:"3000.00",currentBalance:"162101.00",transactionTimestamp:"2026-12-02T10:18:00+05:30",valueDate:"2026-12-02",txnId:"SBI-SBX-0009",narration:"ATM WDL REV 000621993310 BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"100.00",currentBalance:"162201.00",transactionTimestamp:"2026-12-04T10:19:00+05:30",valueDate:"2026-12-04",txnId:"SBI-SBX-0010",narration:"TAT COMPENSATION 000621993310",reference:"000621993310"}]}}]}]};var Yt={statement:"\u{1F3E6}",aa:"\u{1F517}",email:"\u2709\uFE0F",loan:"\u{1F3E0}",credit:"\u{1F4CA}",card:"\u{1F4B3}"},j=()=>window.fx,l=e=>document.getElementById(e),O=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},I=e=>"\u20B9"+(e/100).toLocaleString("en-IN",{maximumFractionDigits:2}),fe="ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid",B={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},R=JSON.parse(B.get("copeybara.sources")??"[]"),F=null,K=JSON.parse(B.get("copeybara.filed")??"[]"),D=JSON.parse(B.get("copeybara.filings")??"[]"),ee=!1,Y=()=>{B.set("copeybara.sources",JSON.stringify(R)),B.set("copeybara.filed",JSON.stringify(K)),B.set("copeybara.filings",JSON.stringify(D))},Wt=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(16).padStart(8,"0")},ge=()=>{try{return{name:"",email:"",...JSON.parse(B.get("copeybara.me")??"{}")}}catch{return{name:"",email:""}}},Qe=e=>e.trim().toUpperCase().replace(/\s+/g," "),Ue=e=>({name:ge().name,account:R.find(t=>t.account&&Qe(t.label.split(/ · | XX/)[0])===Qe(e))?.account}),ot=e=>D.some(t=>t.bank===e.bank&&t.claims.some(n=>n.ref===e.ref)),we=()=>`${fe}
${R.map(e=>e.rows.trim()).filter(Boolean).join(`
`)}
`,Vt={FAILED_PAYMENTS:"\u{1F3E7}",PROPERTY_DOCS:"\u{1F3E0}",CREDIT_REPORT:"\u{1F4CA}",CREDIT_CARD:"\u{1F4B3}"};function Be(e,t,n,a){let i=J(e,t);R=R.filter(o=>o.type!=="statement"||o.label.split(" \xB7 ")[0]!==t),R.push({id:`st${Date.now().toString(36)}`,type:"statement",label:`${t} \xB7 ${n} \xB7 ${i.lines} lines, ${i.pairs.length} reversed debits`,rows:i.csv.split(`
`).slice(1).join(`
`),account:a||void 0}),ee=!0,Y(),U()}function Fe(e,t,n){for(let a of ze(e,t)){let i=a.account.masked||"account";R=R.filter(o=>!(o.type==="aa"&&o.label.startsWith(`${t} ${i}`))),R.push({id:`aa${Date.now().toString(36)}`,type:"aa",label:`${t} ${i} \xB7 ${n} \xB7 ${a.lines} transactions, ${a.pairs.length} reversed debits`,rows:a.csv.split(`
`).slice(1).join(`
`),account:a.account.masked||void 0})}ee=!0,Y(),U()}function Pe(e,t,n){let a=l(e),i=l(t),o=O();return a.setCustomValidity(a.value&&(a.value<"2015-01-01"||a.value>o)?a.value>o?"This date is in the future.":"That is before 2015. Check the year.":""),i.setCustomValidity(n?"":i.value?i.value<a.value?"This is before the first date. It has to come after.":i.value>o?"This date is in the future.":"":"Pick the date, or tick the box below."),a.form.reportValidity()}function He(e,t,n){let a=xe(e,t);if(!a.alerts)return!1;let i=t?.trim()||a.bank||"My bank";return R=R.filter(o=>!(o.type==="email"&&o.label.startsWith(`${i} \xB7 ${n}`))),R.push({id:`em${Date.now().toString(36)}`,type:"email",label:`${i} \xB7 ${n} \xB7 ${a.alerts} alert${a.alerts===1?"":"s"} read, ${a.ignored} skipped, ${a.pairs.length} reversed debit${a.pairs.length===1?"":"s"}`,rows:a.csv.split(`
`).slice(1).join(`
`)}),ee=!0,Y(),U(),!0}function Gt(){l("mail-connect").onclick=()=>{l("mail-connect").hidden=!0,l("mail-inbox").hidden=!1,l("mail-list").replaceChildren(...De(me).map((t,n)=>{let a=s=>new RegExp(`^${s}:\\s*(.*)$`,"mi").exec(t)?.[1]??"",i=xe(t,"X").alerts>0,o=p("li",i?"hit":"skip");o.style.animationDelay=`${n*70}ms`;let r=p("div");return r.append(p("b","",a("Subject")),p("span","",a("From").replace(/<.*>/,"").trim())),o.append(r,p("time","",a("Date"))),o}))},l("mail-read").onclick=()=>{He(me,void 0,"demo inbox"),l("mail-inbox").hidden=!0,l("mail-connect").hidden=!1,l("mail-connect").textContent="Read the demo inbox again",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},l("mail-paste").onclick=()=>{let e=l("mail-text").value,t=e.trim()&&He(e,l("mail-bank").value||void 0,"pasted emails");l("mail-why").textContent=t?"":"No debit or credit alert found. An alert needs an amount (INR, Rs or \u20B9), a date and the word debited or credited.",l("mail-why").hidden=!!t,t?l("mail-text").value="":j()?.play("low")}}function he(e,t,n,a,i,o=""){let r=`${e==="loan"?"LN":e==="card"?"CC":"CR"}${Date.now().toString(36).toUpperCase()}`,s=Ke({kind:e==="loan"?"PROPERTY":e==="card"?"CARD":"CREDIT",bank:t,date:n,resolved:a,lost:i,today:O()});l(e).reset(),R.push({id:r,type:e,label:`${t} \xB7 ${e==="loan"?i?"loan closed, papers lost":"loan closed":e==="card"?"card closure asked":"credit report complaint"} ${n}${a?`, put right ${a}`:", not put right yet"}`,rows:s.split(`
`)[1].replace('"CHECK-1"',`"${r}"`),account:o?e==="card"?`XXXX XXXX XXXX ${o}`:o:void 0}),ee=!0,Y(),U()}function Xe(){if(!R.length)return"Connect a statement or add a loan or complaint to see what you are owed.";try{return ie(re("my-money.csv",we()),O())}catch(e){if(e instanceof M)return`One of your dates is after today: ${e.message}`;throw e}}function U(){l("sources").replaceChildren(...R.map(u=>{let T=p("li"),S=p("button","x","Remove");return S.onclick=()=>{R=R.filter(C=>C.id!==u.id),Y(),U()},T.append(p("span","ic",Yt[u.type]??"\u2022"),p("span","",u.label),S),T})),l("nosources").hidden=R.length>0;let t=u=>R.some(T=>u.includes(T.type));for(let[u,T]of[["p-aa",["aa"]],["p-st",["statement"]],["p-mail",["email"]],["p-docs",["loan","credit","card"]]])document.querySelector(`[data-open="${u}"]`)?.classList.toggle("got",t(T));let n=Xe(),a=l("found");if(typeof n=="string"){tt(0),et(R.length?2:1),l("totalsub").textContent=n,a.replaceChildren(),l("file").hidden=!0,l("others").replaceChildren();return}let i=n.ours.filter(u=>u.due>0),o=i.filter(u=>u.settled_date===null).reduce((u,T)=>u+T.per_day,0);tt(n.totals.due),l("totalsub").textContent=i.length?`${i.length} claim${i.length===1?"":"s"} on ${new Set(i.map(u=>u.bank)).size===1?"one bank or lender":`${new Set(i.map(u=>u.bank)).size} banks and lenders`}${o?`, growing by ${I(o)} every day`:""}. Worked out on this device by the rule engine.`:"Nothing owed to you in what you connected. Copeybara never claims money that is someone else's.",a.replaceChildren(...[...new Set(i.map(u=>u.bank))].map(u=>{let T=i.filter(d=>d.bank===u),S=p("div","bank"),C=p("div","bt");C.append(p("b","",u),p("span","amt",I(T.reduce((d,A)=>d+A.due,0)))),S.append(C);for(let d of T)S.append(Kt(d));return S}));let r=l("others"),s=n.not_ours.map(u=>`${u.ref}: ${u.channel.replace(/_/g," ").toLowerCase()} on ${u.bank}, owed to ${u.owed_to==="PAYEE"?"the person you paid":u.owed_to==="PAYER"?"the payer":"no one the rule names"} (${u.clause}). Not claimed.`),c=n.flags.filter(u=>u.left_out).map(u=>`${u.ref??"a row"}: ${u.code==="UNKNOWN_CHANNEL"?"the statement does not say enough to tell which rule applies (for an auto-debit: was the mandate cancelled first?). Not claimed.":u.reason}`),b=n.ours.filter(u=>u.due===0).map(u=>`${u.ref}: put right in time or already paid. Nothing owed.`);r.replaceChildren(...[...s,...c,...b].map(u=>p("li","",u))),l("others-w").hidden=!r.children.length,l("file").hidden=!i.length;let g=F?i:i.filter(u=>!ot(u));et(K.length||D.length?3:i.length||R.length?2:1),l("file-go").textContent=g.length?`File ${g.length} claim${g.length===1?"":"s"} with Copeybara`:"\u2713 All claims filed",l("file-go").toggleAttribute("disabled",!g.length),!F&&D.length&&!l("run").children.length&&l("run").append(rt()),l("file-note").textContent=F?`${F.model?`The agent runs on TrueForge (${F.model}).`:"TrueForge is not running, so the tools run in order with no model."} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`:"One claim per bank, each waiting for your Allow. Demo: claims go to a mock grievance desk, never a real bank.",be()}function et(e){["fl1","fl2","fl3"].forEach((t,n)=>{let a=document.getElementById(t);a&&(a.classList.toggle("on",n===e-1),a.classList.toggle("done",n<e-1))})}var Me=0;function tt(e){let t=l("total");if(e===Me){t.textContent=I(e);return}let n=Me,a=performance.now(),i=matchMedia("(prefers-reduced-motion: reduce)").matches;if(e>n&&(ee?setTimeout(()=>j()?.celebrate(),500):j()?.play("coin")),ee=!1,Me=e,i){t.textContent=I(e);return}let o=r=>{let s=Math.min(1,(r-a)/900),c=1-Math.pow(1-s,3);t.textContent=I(Math.round((n+(e-n)*c)/100)*100),s<1?requestAnimationFrame(o):t.textContent=I(e)};requestAnimationFrame(o)}function Kt(e){let t=P.laws[e.law],n=p("div","claim"),a=e.settled_date===null,i=p("div","ch");i.append(p("span","ic",Vt[e.law]??"\u2022"),p("b","",`${t.name}`),p("span","amt",I(e.due))),n.append(i),n.append(p("p","",`${e.ref} \xB7 started ${e.date}, deadline ${e.deadline} \xB7 ${e.days_late} days late \xD7 ${I(e.per_day)}${e.received?`, less ${I(e.received)} paid`:""}${a?" \xB7 still open":""}`)),a&&n.append(p("span","grow",`+${I(e.per_day)} a day`));let o=p("button","link","Letter"),r=p("pre","letter",pe(ue(e),O(),e,Ue(e.bank)));r.hidden=!0,o.onclick=()=>{r.hidden=!r.hidden};let s=p("button","link","Copy");s.onclick=async()=>{try{await navigator.clipboard.writeText(r.textContent??""),s.textContent="Copied"}catch{r.hidden=!1}};let c=p("div","acts");return c.append(o,s),n.append(c,r),n.append(p("small","basis",`${e.clause} \xB7 ${t.id.split(",")[0]} \xB7 source ${e.cite}`)),n}function qt(){let e=Xe();if(typeof e=="string")return;let t=e.ours.filter(f=>f.due>0&&!ot(f)),n=l("run");n.replaceChildren(),l("file-go").setAttribute("disabled","");let a=we(),i=`my-money-${O()}.csv`,o=Wt(a),r=[...new Set(t.map(f=>f.bank))],s=ge(),c=f=>new Promise(w=>setTimeout(w,matchMedia("(prefers-reduced-motion: reduce)").matches?0:f)),b=(f,w="")=>{let h=p("p",w,f);return n.append(h),h.scrollIntoView({behavior:"smooth",block:"nearest"}),h},g=p("div","trace");n.append(g);let u=async(f,w,h,m=380)=>{let y=p("div");y.append(p("span","t",`\u25B8 ${f}`),p("span","k",`(${w})`)),g.append(y),y.scrollIntoView({behavior:"smooth",block:"nearest"}),j()?.play("tick"),await c(m);let _=p("div","ok2",`  \u21B3 ${h}`);g.append(_),await c(160)},T=0,S=0,C=()=>{T&&(b(`Filed ${T} claim${T===1?"":"s"} for ${I(S)}. Copey tracks ${T===1?"it":"them"} below.`,"ok"),n.append(rt())),U()},d=async(f,w,h,m)=>{if(!s.email){await u("send_copy","no email","add your email above to get a copy of each claim");return}let y=m.map(_=>pe(ue(_),O(),_,Ue(w)));try{let _=await G("/api/claim",{email:s.email,id:f,bank:w,amount:I(h),letters:y});await u("send_copy",`to: "${s.email}"`,_.ok?`emailed: claim ${f} with ${y.length} letter${y.length===1?"":"s"}`:_.status===404?"email needs the hosted site; the letters are in the report":"email not sent; the letters are in the report",120)}catch{await u("send_copy",`to: "${s.email}"`,"offline: the letters are in the report",120)}},A=async f=>{if(f>=r.length)return C();let w=r[f],h=t.filter(E=>E.bank===w),m=h.reduce((E,k)=>E+k.due,0),y=Ue(w).account;await u("draft_letter",`bank: "${w}", claims: ${h.length}`,`${h.length} letter${h.length===1?"":"s"} citing ${[...new Set(h.map(E=>E.clause))].join(", ")}, signed ${s.name||"[your name]"}${y?`, a/c ${y}`:""}`);let _=p("div","approve");_.append(p("div","tag","Waiting for your approval \xB7 file_claim"),p("b","",`File a claim on ${w} for ${I(m)}`),p("small","",`Covers ${h.map(E=>E.ref).join(", ")} \xB7 letter cites ${h[0].clause}${y?` \xB7 account ${y}`:""}`));let x=p("button","btn ok","Allow"),$=p("button","btn deny","Deny");x.dataset.sound="coin",$.dataset.sound="low";let v=async E=>{if(H.replaceWith(p("div",`decided ${E?"yes":"no"}`,E?"Allowed":"Denied")),E){let k=`CPY-${String(D.length+1).padStart(4,"0")}`;await u("file_claim",`bank: "${w}", amount: ${m/100}`,`accepted by the grievance desk \xB7 claim ${k}`),D.push({id:k,file:i,file_sha256:o,as_of:O(),bank:w,amount:m,claims:h.map(q=>({ref:q.ref,row:q.row,due:q.due,received:q.received})),recorded_at:new Date().toISOString()}),Y(),T+=h.length,S+=m,b(`\u2713 Filed with ${w}'s grievance desk \xB7 claim ${k}`,"ok"),j()?.celebrate(),await d(k,w,m,h)}else b(`\u2717 Not filed with ${w}. You can still send the letter yourself.`,"err");A(f+1)};x.onclick=()=>v(!0),$.onclick=()=>v(!1);let H=p("div","actions");H.append(x,$),_.append(H),n.append(_),_.scrollIntoView({behavior:"smooth",block:"nearest"})};(async()=>{let f=a.trim().split(`
`).length-1;await u("read_register",`file: "${i}"`,`${f} payment${f===1?"":"s"} from ${R.length} source${R.length===1?"":"s"}`),await u("scan",`as_of: "${O()}"`,`${t.length} owed to you, ${e.not_ours.length} owed to someone else, ${e.flags.filter(w=>w.left_out).length} flagged \xB7 rule engine, not the model`,520),await u("group_by_bank","",r.map(w=>`${w} ${I(t.filter(h=>h.bank===w).reduce((h,m)=>h+m.due,0))}`).join(" \xB7 ")),A(0)})()}function rt(){let e=p("div","acts-row"),t=p("button","btn","Open claim report");t.onclick=zt;let n=p("button","btn alt","See the tracker");return n.onclick=()=>l("tracker").scrollIntoView({behavior:"smooth",block:"center"}),e.append(t,n),e}var L=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function zt(){let e=Xe(),t=typeof e=="string"?[]:e.ours,n=new Map(t.map(s=>[`${s.bank}\0${s.ref}`,s])),a=D.reduce((s,c)=>s+c.amount,0),i=D.map(s=>{let c=s.claims.map(g=>n.get(`${s.bank}\0${g.ref}`)).filter(g=>!!g),b=new Date(Date.parse(s.as_of)+30*864e5).toISOString().slice(0,10);return`<section><header><div><small>${L(s.id)} \xB7 filed ${L(s.as_of)}</small><h2>${L(s.bank)}</h2></div><b>${I(s.amount)}</b></header>
      <table><tr><th>Payment</th><th>Rule</th><th>Dates</th><th>Sum</th></tr>${c.map(g=>`<tr><td>${L(g.ref)}</td><td>${L(P.laws[g.law].name)}<br><small>${L(g.clause)} \xB7 ${L(P.laws[g.law].id.split(",")[0])}</small></td><td>started ${L(g.date)}<br>deadline ${L(g.deadline)}<br>${g.days_late} days late</td><td>${I(g.due)}<br><small>${g.days_late} \xD7 ${I(g.per_day)}${g.received?`, less ${I(g.received)} paid`:""}</small></td></tr>`).join("")}</table>
      <p class="next">The bank has 30 days. Not paid by ${L(b)}? Take it to the RBI Ombudsman, free, at https://cms.rbi.org.in.</p>
      ${c.map(g=>`<pre>${L(pe(ue(g),s.as_of,g))}</pre>`).join("")}</section>`}).join(""),o=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copeybara claim report</title><style>
  body{font:15px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;color:#12281e;background:#f4f8f3;margin:0;padding:32px 18px}main{max-width:820px;margin:0 auto}
  .top{background:linear-gradient(170deg,#173d2a,#0b1a12);color:#fff;border-radius:22px;padding:24px 26px;display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap}
  .top small{color:#c4fa4f;letter-spacing:.17em;text-transform:uppercase;font-size:11px;font-weight:700}.top h1{margin:6px 0 0;font-size:30px;letter-spacing:-.04em}.top b{font-size:40px;color:#c4fa4f;letter-spacing:-.05em}
  section{background:#fff;border:1px solid #dae7db;border-radius:20px;padding:20px;margin-top:16px;break-inside:avoid-page}header{display:flex;justify-content:space-between;align-items:baseline}header h2{margin:2px 0 8px;font-size:20px}header b{font-size:22px;color:#15553a}
  small{color:#476455}table{width:100%;border-collapse:collapse;font-size:13.5px}th{text-align:left;color:#476455;font-weight:600;border-bottom:1px solid #dae7db;padding:6px}td{border-bottom:1px solid #eef3ed;padding:8px 6px;vertical-align:top}
  pre{white-space:pre-wrap;font:12.5px/1.55 ui-monospace,Menlo,monospace;background:#fbfdfa;border:1px solid #dae7db;border-radius:12px;padding:12px;margin:12px 0 0}.next{background:#fcf3e3;color:#865119;border-radius:12px;padding:8px 12px;font-size:13.5px}
  .bar{display:flex;gap:8px;margin:14px 0}.bar button{font:inherit;font-weight:650;border:0;border-radius:999px;padding:10px 18px;background:#15553a;color:#fff;cursor:pointer}
  footer{color:#476455;font-size:12px;margin-top:18px}@media print{body{background:#fff;padding:0}.bar{display:none}.top{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  </style></head><body><main><div class="top"><div><small>Copeybara claim report</small><h1>${D.length} filing${D.length===1?"":"s"}, ${new Set(D.map(s=>s.bank)).size} bank${new Set(D.map(s=>s.bank)).size===1?"":"s"}</h1></div><b>${I(a)}</b></div>
  <div class="bar"><button onclick="print()">Save as PDF</button></div>${i}
  <footer>Every sum was worked out by Copeybara's rule engine from the rows cited. Demo: claims go to a mock grievance desk and sample data is synthetic. Not legal advice. Made ${L(new Date().toLocaleString("en-IN"))}.</footer></main></body></html>`;window.open(URL.createObjectURL(new Blob([o],{type:"text/html"})),"_blank")||alert("Allow pop-ups for this site to open the report.")}async function Jt(){if(!F)return qt();let e=l("run");e.replaceChildren(),l("file-go").setAttribute("disabled","");let t=`me-${O()}-${Date.now().toString(36)}.csv`,n=await G("/api/inputs",{name:t,text:we()}),a=await n.json();if(!n.ok){e.append(p("p","err",a.error));return}let i=await G("/api/runs",{file:a.file,as_of:O(),mode:F?.model?"agent":"tools"}),o=await i.json();if(!i.ok){e.append(p("p","err",o.error));return}Je(o.id,e,()=>{K=[...new Set([...K,a.file])],Y(),be();let r=p("div","acts-row"),s=p("a","btn","Open the claims desk");s.href="/desk/",s.target="_blank";let c=p("button","btn alt","See the tracker");c.onclick=()=>l("tracker").scrollIntoView({behavior:"smooth",block:"center"}),r.append(s,c),e.append(r)})}var Zt=["Filed","Bank has 30 days","Ombudsman open","Paid"];async function be(){if(l("later-w").hidden=!(F?K.length:D.length),!F)return Qt();let e=l("tracker"),t=JSON.parse(B.get("copeybara.later")??"null"),n=t?.file??K.at(-1);if(!n){e.replaceChildren(p("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let a=t?t.as_of:O(),i=await fetch(`/api/followup?file=${encodeURIComponent(n)}${a?`&as_of=${a}`:""}`),o=await i.json();if(o.stop||!i.ok){e.replaceChildren(p("p","err",o.stop??o.error));return}it(o,!!t)}function Qt(){let e=l("tracker");if(!D.length){e.replaceChildren(p("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let t=JSON.parse(B.get("copeybara.laterLocal")??"null");try{it(Ne(D,ie(re("my-money.csv",t?.csv??we()),t?.as_of??O())),!!t)}catch(n){e.replaceChildren(p("p","err",n instanceof M?n.message:"These records could not be read."))}}function it(e,t){let n=l("tracker"),a=e.cases??[];if(!a.length){n.replaceChildren(p("p","hint","No filed claim matches these records yet."));return}let i=p("p","hint",`As of ${e.as_of}${t?", read from your newer statement":""}: ${I(e.totals.paid_since)} paid since filing, ${I(e.totals.due_now)} still owed.`);n.replaceChildren(i,...a.map(o=>{let r=o.stage==="CLOSED"?3:o.stage==="ESCALATE"||o.stage==="LAPSED"?2:1,s=p("div",`case ${o.stage.toLowerCase()}`),c=p("div","bt");c.append(p("b","",o.bank),p("span","amt",o.stage==="CLOSED"?"Paid":`${I(o.due_now)} owed`));let b=p("ol","steps");return Zt.forEach((g,u)=>b.append(p("li",u<r?"done":u===r?"now":"",g))),s.append(c,b,p("p","",`Filed ${o.filed_on} (${o.filings.join(", ")}) \xB7 claimed ${I(o.claimed)} \xB7 paid since ${I(o.paid_since)}. ${o.stage==="WAITING"?`Ombudsman route opens ${o.opens}.`:o.stage==="ESCALATE"?`Take it to the RBI Ombudsman, free, at cms.rbi.org.in by ${o.last_day}.`:o.stage==="LAPSED"?"The Ombudsman window has passed.":"Closed."}`)),s}))}async function nt(e){let t=J(e,R.find(r=>r.type==="statement")?.label.split(" \xB7 ")[0]??"BANK"),n=[...t.csv.split(`
`).slice(1).filter(Boolean),...R.filter(r=>r.type!=="statement").map(r=>r.rows)];if(!F){B.set("copeybara.laterLocal",JSON.stringify({csv:`${fe}
${n.join(`
`)}
`,as_of:t.last_date??O()})),be();let r=(()=>{try{return Ne(D,ie(re("later.csv",`${fe}
${n.join(`
`)}
`),t.last_date??O()))}catch{return null}})();r&&r.totals.paid_since>0&&j()?.celebrate();return}let a=`me-later-${Date.now().toString(36)}.csv`,i=await G("/api/inputs",{name:a,text:`${fe}
${n.join(`
`)}
`}),o=await i.json();if(!i.ok){l("tracker").append(p("p","err",o.error));return}B.set("copeybara.later",JSON.stringify({file:o.file,as_of:t.last_date})),be()}function Le(e,t){let n=e.files?.[0];n&&(n.text().then(t),e.value="")}function en(){let e=s=>{for(let c=1;c<=4;c++)l(`aa-${c}`).hidden=c!==s},t=null,n=!1,a=(s,c)=>{l(s).textContent=c,l(s).hidden=!c,c&&j()?.play("low")},i=async()=>{let s=l("aa-email").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)){a("aa-why","Enter your email address."),l("aa-email").focus();return}a("aa-why",""),l("aa-otp").setAttribute("disabled",""),l("aa-otp").textContent="Sending\u2026";try{let c=await G("/api/otp",{action:"send",email:s}),b=c.headers.get("content-type")?.includes("json")?await c.json():null;if(c.ok&&b?.token)t=b.token,n=!1,l("aa-sent").textContent=`Code sent to ${s}. Check your inbox (and spam). It expires in 10 minutes.`;else if(b?.error&&c.status!==404&&c.status!==503){a("aa-why",b.error);return}else n=!0,l("aa-sent").textContent="Email codes need the hosted site. Here, any 6 digits will do.";e(2),l("aa-code").focus()}catch{n=!0,l("aa-sent").textContent="Offline: any 6 digits will do.",e(2)}finally{l("aa-otp").removeAttribute("disabled"),l("aa-otp").textContent="Send code"}};l("aa-otp").onclick=i;let o=()=>{n=!0,l("aa-code").value="246810",l("aa-sent").textContent="Demo code 246810 filled in. Tap Verify.",a("aa-why",""),a("aa-why2",""),e(2),l("aa-verify").focus()};l("aa-demo1").onclick=o,l("aa-demo2").onclick=o,l("aa-email").onkeydown=s=>{s.key==="Enter"&&i()},l("aa-back").onclick=()=>{e(1),l("aa-code").value="",a("aa-why2","")};let r=async()=>{let s=l("aa-code").value.trim();if(!/^\d{6}$/.test(s)){a("aa-why2","Enter the 6-digit code."),l("aa-code").focus();return}if(!n){l("aa-verify").setAttribute("disabled","");try{let b=await(await G("/api/otp",{action:"verify",token:t,code:s})).json();if(!b.ok){a("aa-why2",b.error??"That code is not right.");return}}catch{a("aa-why2","Could not check the code. Try again.");return}finally{l("aa-verify").removeAttribute("disabled")}}a("aa-why2",""),j()?.play("tick"),e(3)};l("aa-verify").onclick=r,l("aa-code").onkeydown=s=>{s.key==="Enter"&&r()},l("aa-deny").onclick=()=>{e(1),l("aa-code").value=""},l("aa-allow").onclick=()=>{e(4);let s=l("aa-4"),c=["Consent approved","Statement requested from SBI","Received and read on this device","Checked against the RBI rule card"];s.replaceChildren(),c.forEach((b,g)=>setTimeout(()=>{s.lastElementChild?.classList.add("done"),s.append(p("li","",b)),j()?.play("tick"),g===c.length-1&&setTimeout(()=>{s.lastElementChild?.classList.add("done"),Fe(JSON.stringify(ve),"SBI","Account Aggregator, sandbox"),setTimeout(()=>{e(1),l("aa-code").value="",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},900)},600)},g*550))}}async function at(){let e=l("demo-cap"),t=r=>new Promise(s=>setTimeout(s,r)),n=r=>{e.textContent=r,e.hidden=!1,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")};R=[],D=[],K=[],l("run").replaceChildren(),Y(),U(),l("connect").scrollIntoView({behavior:"smooth",block:"start"});let a=r=>{for(let s of document.querySelectorAll(".panel"))s.hidden=s.id!==r;for(let s of document.querySelectorAll(".tile"))s.classList.toggle("on",s.dataset.open===r)};n("1 of 4 \xB7 Account Aggregator: consent approved, SBI sends the statement"),a("p-aa"),await t(1400),Fe(JSON.stringify(ve),"SBI","Account Aggregator, sandbox"),await t(1800),n("2 of 4 \xB7 A bank statement: HDFC, downloaded from net banking"),a("p-st"),await t(1200),Be(Oe,"HDFC Bank","sample statement, Nov to Dec 2026"),await t(1800),n("3 of 4 \xB7 Email: Axis Bank alerts, read for debits that came back late"),a("p-mail"),await t(1200),He(me,void 0,"demo inbox"),await t(1800),n("4 of 4 \xB7 A loan closed 52 days ago, papers back only last week"),a("p-docs"),await t(1200);let i=new Date(O()),o=r=>{let s=new Date(i);return s.setDate(s.getDate()-r),s.toISOString().slice(0,10)};he("loan","Bajaj Finance",o(52),o(6),!1,"P400PLN81726354"),await t(1600),a(""),n("Your turn: file the claims. Each one waits for your Allow."),l("file-go").classList.add("nudge"),l("file").scrollIntoView({behavior:"smooth",block:"center"}),l("file-go").addEventListener("click",()=>{l("file-go").classList.remove("nudge"),e.hidden=!0},{once:!0})}function tn(){let e=o=>l("st-bank").value.trim().replace(/\s+/g," ")||o;l("st-file").onchange=o=>Le(o.target,r=>{if(!l("st-bank").value.trim()){l("st-bank").classList.add("bad"),l("st-bank").focus(),j()?.play("low"),l("st-bank-why").hidden=!1;return}try{Be(r,e("My bank"),"uploaded statement",l("st-acct").value.trim())}catch(s){alert(s.message)}}),l("st-bank").oninput=()=>{l("st-bank").classList.remove("bad"),l("st-bank-why").hidden=!0},l("st-sample").onclick=()=>Be(Oe,e("HDFC Bank"),"sample statement, Nov to Dec 2026",l("st-acct").value.trim()||"50100412345678"),l("loan").onsubmit=o=>{if(o.preventDefault(),!Pe("ln-date","ln-done",l("ln-open").checked))return;let r=s=>l(s).value.trim();he("loan",r("ln-bank"),r("ln-date"),l("ln-open").checked?"":r("ln-done"),l("ln-lost").checked,r("ln-acct"))},l("card").onsubmit=o=>{if(o.preventDefault(),!Pe("cc-date","cc-done",l("cc-open").checked))return;let r=s=>l(s).value.trim();he("card",r("cc-bank"),r("cc-date"),l("cc-open").checked?"":r("cc-done"),!1,r("cc-acct"))};for(let o of document.querySelectorAll(".tile"))o.onclick=()=>{let r=o.dataset.open,s=!l(r).hidden;for(let c of document.querySelectorAll(".panel"))c.hidden=!0;for(let c of document.querySelectorAll(".tile"))c.classList.remove("on");s||(l(r).hidden=!1,o.classList.add("on"))};let t=ge();l("me-name").value=t.name,l("me-email").value=t.email,t.email&&(l("aa-email").value=t.email);let n=()=>{B.set("copeybara.me",JSON.stringify({name:l("me-name").value.trim(),email:l("me-email").value.trim()})),U()};l("me-name").onchange=n,l("me-email").onchange=()=>{n(),l("aa-email").value||(l("aa-email").value=ge().email)},en(),Gt();let a=o=>{let r=new Date(O());return r.setDate(r.getDate()-o),r.toISOString().slice(0,10)},i={loan:[["ln-bank","Bajaj Finance"],["ln-acct","P400PLN81726354"],["ln-date",a(52)],["ln-done",a(6)]],credit:[["cr-bank","CIBIL"],["cr-acct","DSP2611048823"],["cr-date",a(45)]],card:[["cc-bank","Axis Bank"],["cc-acct","4417"],["cc-date",a(20)],["cc-done",a(3)]]};for(let o of document.querySelectorAll("[data-example]"))o.onclick=()=>{let r=o.dataset.example;for(let[s,c]of i[r]){let b=l(s);b.value=c,b.setCustomValidity("")}r==="credit"&&(l("cr-open").checked=!0)};for(let o of["ln-date","ln-done","cr-date","cr-done","cc-date","cc-done"]){let r=l(o);r.min="2015-01-01",r.max=O(),r.oninput=()=>r.setCustomValidity("")}l("aa-file").onchange=o=>Le(o.target,r=>{try{Fe(r,"My bank","Account Aggregator file")}catch(s){alert(s.message)}}),l("credit").onsubmit=o=>{if(o.preventDefault(),!Pe("cr-date","cr-done",l("cr-open").checked))return;let r=s=>l(s).value.trim();he("credit",r("cr-bank"),r("cr-date"),l("cr-open").checked?"":r("cr-done"),!1,r("cr-acct"))},l("file-go").onclick=Jt,l("demo").onclick=()=>{at()},new URLSearchParams(location.search).has("demo")&&setTimeout(at,600),l("later-file").onchange=o=>Le(o.target,nt),l("later-sample").onclick=()=>nt(Ze),l("reset").onclick=()=>{R=[],K=[],D=[],l("run").replaceChildren();try{localStorage.removeItem("copeybara.later"),localStorage.removeItem("copeybara.laterLocal")}catch{}Y(),U()},l("quick").href=location.pathname.endsWith("/")?"../check/":"/check",fetch("/api/status").then(o=>o.ok?o.json():null).then(o=>{F=o&&"max_rows"in o?{model:o.model}:null,U()}).catch(()=>U()),U()}tn();})();
