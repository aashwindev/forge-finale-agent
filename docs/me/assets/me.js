/* Copeybara phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var mt=`{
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
`,Ae=()=>mt;var Ve=(...e)=>e.filter(Boolean).join("/"),Te=Ve;var Ge=2e3;function _e(e){let t=[],n=[],a="",i=!1;for(let o=0;o<e.length;o++){let r=e[o];i?r==='"'&&e[o+1]==='"'?(a+='"',o++):r==='"'?i=!1:a+=r:r==='"'?i=!0:r===","?(n.push(a),a=""):r===`
`||r==="\r"?(r==="\r"&&e[o+1]===`
`&&o++,n.push(a),a="",n.some(l=>l.trim()!=="")&&t.push(n),n=[]):a+=r}return n.push(a),n.some(o=>o.trim()!=="")&&t.push(n),t}function oe(e){if(e==null)return null;let t=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),n=!1;if(/^\(.*\)$/.test(t)&&(n=!0,t=t.slice(1,-1)),t.startsWith("-")&&(n=!n,t=t.slice(1)),!/^\d+(\.\d{1,2})?$/.test(t))return null;let[a,i=""]=t.split("."),o=Number(a)*100+Number(i.padEnd(2,"0"));return n?-o:o}function re(e){let t=e<0?"-":"",n=Math.abs(e);return`${t}${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`}function ie(e,t){let[n,...a]=_e(t);if(!n)throw new Error(`${e} is empty.`);if(a.length>Ge)throw new Error(`${e} has ${a.length} rows; the limit is ${Ge}.`);let i=n.map(l=>l.trim()),o=l=>a.some(d=>(d[l]??"").trim()!=="");for(;i.length&&i.at(-1)===""&&!o(i.length-1);)i.pop();if(!i.length)throw new Error(`${e} has no header row.`);let r=i.length===1&&[[";","semicolons"],["	","tabs"]].find(([l])=>i[0].split(l).length>=3);if(r)throw new Error(`${e} is separated by ${r[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return i.forEach((l,d)=>{if(l==="")throw new Error(`${e}: column ${d+1} has no name in the header row.`);if(i.indexOf(l)!==d)throw new Error(`${e}: the header has two columns named "${l}".`)}),a.forEach((l,d)=>{if(l.length>n.length||l.slice(i.length).some(y=>y.trim()!==""))throw new Error(`${Re(e,d+1)} has more cells than the header has columns (${i.length}). Check for an unquoted comma.`)}),{file:e,header:i,rows:a}}var Re=(e,t)=>`${e}#row=${t}`;var L=JSON.parse(Ae(Te("","data/rule-card.json"),"utf8")),ue="FAILED_PAYMENTS",de=e=>e.law??ue,ft=e=>(e.per_day_inr??L.compensation_per_day_inr)*100,ht=e=>(L.national_holidays??[]).includes(new Date(e*864e5).toISOString().slice(5,10));function gt(e,t){if(!t.working_days)return e+t.deadline_days;let n=e;for(let a=t.deadline_days;a>0;){n+=1;let i=((n+4)%7+7)%7;i!==0&&i!==6&&!ht(n)&&(a-=1)}return n}var Se=e=>de(e)===ue?`Annex ${e.annex}`:`${L.laws[de(e)].id.split(",")[0]} ${e.annex}`,Ke={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},bt=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],U=class extends Error{},Ie=/^[A-Za-z0-9\-_/]{1,40}$/,wt=/^[A-Za-z ]{1,40}$/,yt=/^[A-Za-z0-9_ \-/.]{1,40}$/,V=e=>yt.test(e)?e:"[withheld]",Et=e=>e.trim().toLowerCase().replace(/\s+/g," ");function O(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return null;let[n,a,i]=[Number(t[1]),Number(t[2]),Number(t[3])],o=new Date(Date.UTC(n,a-1,i));return o.getUTCFullYear()!==n||o.getUTCMonth()!==a-1||o.getUTCDate()!==i?null:Math.round(o.getTime()/864e5)}var G=e=>new Date(e*864e5).toISOString().slice(0,10);function At(e){let t=new Map;for(let[i,o]of Object.entries(Ke))for(let r of o)t.set(r,i);let n={};e.header.forEach((i,o)=>{let r=t.get(Et(i));if(r){if(r in n)throw new U(`two columns hold the same field: ${r} ("${e.header[n[r]]}" and "${i}")`);n[r]=o}});let a=bt.filter(i=>!(i in n));if(a.length)throw new U(`missing column: ${a.map(i=>`${i} (looked for: ${Ke[i].join(", ")})`).join("; ")}`);return n}function se(e,t){let n=At(e);if(e.rows.length===0)throw new U(`${e.file} has a header but no data rows`);let a=e.rows.map((u,_)=>{let f=w=>w in n?(u[n[w]]??"").trim():"";return{row:_+1,ref:f("ref"),date:f("date"),bank:f("bank"),direction:f("direction"),channel:f("channel"),amount:f("amount"),status:f("status"),settled:f("settled_date"),comp:f("compensation_paid"),account:f("account"),note:f("note")}}),i=null;for(let u of a)for(let[_,f]of[["date",u.date],["settled_date",u.settled]]){let w=O(f);w!==null&&(i===null||w>i.day)&&(i={day:w,row:u.row,col:_})}let o,r,l=(t??"").trim();if(l){let u=O(l);if(u===null)throw new U(`as_of "${V(l)}" is not a valid YYYY-MM-DD date`);if(i&&u<i.day)throw new U(`as_of ${l} is before ${G(i.day)} (row ${i.row}, ${i.col})`);o=u,r="instruction"}else{if(!i)throw new U("no as_of was given and the file has no valid date to default to");o=i.day,r=`default: latest date in the file (row ${i.row}, ${i.col})`}let d=new Map;for(let u of a)Ie.test(u.ref)&&d.set(u.ref,[...d.get(u.ref)??[],u.row]);let y=[],h=[],c=[],b=[];for(let u of a){let _=Re(e.file,u.row),f=(ae,dt,ut=!0)=>b.push({row:u.row,cite:_,ref:Ie.test(u.ref)?u.ref:null,code:ae,reason:dt,left_out:ut});if(!Ie.test(u.ref)){f("BAD_REF",u.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(d.get(u.ref).length>1){f("DUPLICATE_REF",`ref appears on rows ${d.get(u.ref).join(", ")}`);continue}u.note!==""&&f("NOTE_QUARANTINED",`note quarantined: ${u.note.length} characters withheld from the model; rules unchanged`,!1);let w=u.status.toUpperCase();if(w!=="SUCCESS"&&w!=="FAILED"){f("BAD_STATUS",u.status===""?"no status":`status "${V(u.status)}" is not SUCCESS or FAILED`);continue}if(w==="SUCCESS"){c.push({ref:u.ref,row:u.row,cite:_});continue}let g=u.direction.toUpperCase();if(g!=="OUT"&&g!=="IN"){f("BAD_DIRECTION",u.direction===""?"no direction":`direction "${V(u.direction)}" is not OUT or IN`);continue}let p=u.channel.toUpperCase();if(L.outside_card.includes(p)){f("OUTSIDE_RULE_CARD",`channel ${p} is outside the rule card`);continue}let E=L.channels[p];if(!E){f("UNKNOWN_CHANNEL",u.channel===""?"unknown channel: blank":`unknown channel "${V(u.channel)}"; never guessed`);continue}let R=O(u.date);if(R===null){f("BAD_DATE",u.date===""?"date is blank":`date "${V(u.date)}" is not a valid YYYY-MM-DD date`);continue}let N=oe(u.amount);if(N===null||N<=0){f("BAD_AMOUNT",`amount "${V(u.amount)}" is not a positive number`);continue}if(!wt.test(u.bank)){f("BAD_BANK",u.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let C=null;if(u.settled!==""){if(C=O(u.settled),C===null){f("BAD_SETTLED_DATE",`settled_date "${V(u.settled)}" is not a valid YYYY-MM-DD date`);continue}if(C<R){f("SETTLED_BEFORE_TRANSACTION",`settled_date ${u.settled} is before the transaction date ${u.date}`);continue}}let v=0;if(u.comp!==""){let ae=oe(u.comp);if(ae===null||ae<0){f("BAD_COMPENSATION_PAID",`compensation_paid "${V(u.comp)}" is not a number of rupees, zero or more`);continue}v=ae}let F=u.bank.replace(/\s+/g," ").toUpperCase(),A=E.owed_to[g];if(A==="FLAG"){f("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(A!=="US"){h.push({ref:u.ref,row:u.row,cite:_,bank:F,direction:g,channel:p,owed_to:A,annex:E.annex,clause:Se(E),basis:E.basis});continue}let D=gt(R,E);if(E.effective_from&&D<O(E.effective_from)){f("BEFORE_RULE_IN_FORCE",`the deadline ${G(D)} falls before ${E.effective_from}, when ${Se(E)} came into force`);continue}let J=de(E)===ue;if(J&&C===null&&g==="IN"){f("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let Ye=Math.max(0,(C??o)-D),We=ft(E),ne=Ye*We,lt=Math.max(0,ne-v),ct=v>ne?"EXCESS":ne===0?"NOTHING OWED":v===ne?"MATCHED":v===0?"NOT RECEIVED":"SHORT";y.push({ref:u.ref,row:u.row,cite:_,bank:F,direction:g,channel:p,annex:E.annex,clause:Se(E),law:de(E),basis:E.basis,date:u.date,deadline_days:E.deadline_days,deadline:G(D),per_day:We,settled_date:C===null?null:u.settled,days_late:Ye,earned:ne,received:v,due:lt,principal_stuck:J&&C===null?N:0,amount:N,status:ct,account_last4:/\d{4}$/.test(u.account)?u.account.slice(-4):null})}let T=u=>({earned:u.reduce((_,f)=>_+f.earned,0),received:u.reduce((_,f)=>_+f.received,0),due:u.reduce((_,f)=>_+f.due,0),principal_stuck:u.reduce((_,f)=>_+f.principal_stuck,0)}),$=[...new Set(y.map(u=>u.bank))].sort().map(u=>{let _=y.filter(w=>w.bank===u),f=_.filter(w=>w.due>0);return{bank:u,...T(_),claim_ids:f.map(w=>w.ref),claim_rows:f.map(w=>w.row)}});return{file:e.file,as_of:G(o),as_of_source:r,row_count:a.length,ours:y,not_ours:h,not_failed:c,flags:b,totals:T(y),by_bank:$}}function Z(e){let[t,n]=re(Math.abs(e)).split("."),a=t.length<=3?t:`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${t.slice(-3)}`;return`${e<0?"-":""}Rs ${a}${n==="00"?"":`.${n}`}`}var Tt="https://cms.rbi.org.in",_t=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,Rt=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),Q=e=>{let t=O(e);return t===null?e:new Date(t*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},St=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function It(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"CARD":return{channel:"CREDIT_CARD_CLOSURE",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function ze(e){let{channel:t,direction:n}=It(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,Rt(e.bank)||"BANK",n,t,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(_t).join(",")}
`}var $t={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report",CARD:"closing your credit card"};function me(e){return e.law==="PROPERTY_DOCS"?"PROPERTY":e.law==="CREDIT_REPORT"?"CREDIT":e.law==="CREDIT_CARD"?"CARD":e.channel==="ATM"?"ATM":e.channel==="NACH_DEBIT_REVOKED"?"MANDATE":e.direction==="IN"?"RECEIVED":"SENT"}function pe(e,t,n,a){let i=L.laws[n.law],o={kind:e,today:t},r=n.settled_date===null;return[`To: The Grievance Redressal Officer, ${n.bank}`,`Date: ${Q(o.today)}`,`Subject: Compensation due under ${i.id.split(",")[0]} (${i.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${Q(n.date)} ${o.kind==="PROPERTY"?"I repaid my loan in full":o.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":o.kind==="CARD"?"I asked you to close my credit card, with no dues outstanding":`${$t[o.kind]} began${n.amount>100?` (amount ${Z(n.amount)})`:""}`}. Under ${i.id.split(",")[0]} dated ${Q(i.date)}, "${i.title}", ${n.law==="FAILED_PAYMENTS"?`Annex row ${n.annex}`:n.annex}, this had to be put right by ${Q(n.deadline)}.`,r?`As of ${Q(o.today)} it still has not been.`:`It was put right on ${Q(n.settled_date)}.`,`That is ${St(n.days_late,"day")} late. At ${Z(n.per_day)} per day the compensation is ${Z(n.earned)}${n.received?`, of which ${Z(n.received)} has been paid`:""}. I request that you credit ${Z(n.due)} to my account${r?`, with ${Z(n.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,i===L.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${Tt}.`,"","Yours faithfully,",a?.name?.trim()||"[Your name]",a?.account?.trim()?`${e==="PROPERTY"?"Loan":e==="CARD"?"Card":e==="CREDIT"?"Complaint":"Account"} number: ${a.account.trim()}`:"[Account or loan number]","","Figures worked out by Copeybara's rule engine from the dates above. Not legal advice."].filter((l,d,y)=>l!==""||y[d-1]!=="").join(`
`)}var $e={date:["date","txn date","transaction date","tran date","value date","value dt","posting date"],narration:["narration","description","particulars","remarks","transaction details","details"],ref:["chq./ref.no.","chq/ref no","ref no","reference","ref no./cheque no.","cheque no","utr","chq no"],debit:["withdrawal amt.","withdrawal","withdrawals","debit","debit amount","dr","withdrawal amount (inr)","withdrawal amt"],credit:["deposit amt.","deposit","deposits","credit","credit amount","cr","deposit amount (inr)","deposit amt"]},Ce=/\b(REV|REVERSAL|REVERSED|RVSL|RETURN|RET|REFUND|RFND|CHARGEBACK)\b/i,Ct=/\b(COMPENSATION|COMP|TAT|PENALTY)\b/i,ke=e=>e.trim().toLowerCase().replace(/\s+/g," ");function De(e){let t=e.trim();if(O(t)!==null)return t;let n=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],a=/^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{2}|\d{4})$/.exec(t),i,o,r;if(a)i=+a[1],o=+a[2],r=+a[3];else if(a=/^(\d{1,2})[\-\s]([A-Za-z]{3})[A-Za-z]*[\-\s,]+(\d{2}|\d{4})$/.exec(t)){if(i=+a[1],o=n.indexOf(a[2].toLowerCase())+1,r=+a[3],!o)return null}else return null;r<100&&(r+=2e3);let l=`${r}-${String(o).padStart(2,"0")}-${String(i).padStart(2,"0")}`;return O(l)===null?null:l}function kt(e){let t=e.toUpperCase();return/\b(ATW|ATM|NWD|EAW|CASH WDL)\b/.test(t)||/ATM\s*W/.test(t)?"ATM":/\bIMPS\b/.test(t)?"IMPS":/\bUPI\b/.test(t)?/\b(MERCHANT|PAY TO MERCHANT|POS|@(PAYTM|YBL|OKAXIS|RAZORPAY|PAYU)\b.*\b(STORE|SHOP|MART|LTD|PVT)\b)/.test(t)?"UPI_MERCHANT":"UPI_P2P":/\bPOS\b/.test(t)?"POS":/\b(ACH|NACH|ECS)\b/.test(t)?"NACH":"UNKNOWN"}var le=e=>(e.match(/\d{6,}/g)??[]).sort((t,n)=>n.length-t.length)[0]??"";function K(e,t){let n=_e(e.replace(/^﻿/,"")),a=n.findIndex(p=>p.some(E=>$e.date.includes(ke(E)))&&p.some(E=>$e.narration.includes(ke(E))));if(a<0)throw new Error("No transaction table found: the statement needs a date column and a narration or description column.");let i=n[a].map(ke),o=p=>i.findIndex(E=>$e[p].includes(E)),[r,l,d,y,h]=["date","narration","ref","debit","credit"].map(o);if(y<0||h<0)throw new Error("The statement needs separate withdrawal (debit) and deposit (credit) columns.");let c=[],b=[];n.slice(a+1).forEach((p,E)=>{let R=a+E+2,N=De(p[r]??""),C=A=>{let D=(p[A]??"").trim();return D===""?0:oe(D)},v=C(y),F=C(h);if(!N){p.some(A=>A.trim())&&b.push({line:R,reason:"no transaction date"});return}if(v===null||F===null){b.push({line:R,reason:"amount is not a number"});return}c.push({line:R,date:N,narration:(p[l]??"").trim(),ref:(d>=0?p[d]??"":"").trim(),debit:v,credit:F})});let T=new Set,$=[],u=[],_=c.filter(p=>p.credit>0&&Ct.test(p.narration)&&!Ce.test(p.narration));for(let p of c.filter(E=>E.credit>0&&Ce.test(E.narration))){let E=le(`${p.ref} ${p.narration}`),R=c.filter(A=>A.debit===p.credit&&!T.has(A.line)&&O(A.date)<=O(p.date)&&!Ce.test(A.narration)),N=E?R.filter(A=>le(`${A.ref} ${A.narration}`)===E):[],C=(N.length?N:E&&R.some(A=>le(`${A.ref} ${A.narration}`))?[]:R).sort((A,D)=>O(D.date)-O(A.date))[0];if(!C){u.push(p);continue}T.add(C.line);let v=le(`${C.ref} ${C.narration}`)||`L${C.line}`,F=_.filter(A=>v&&le(`${A.ref} ${A.narration}`)===v).reduce((A,D)=>A+D.credit,0);$.push({debit:C,reversal:p,channel:kt(C.narration),compensation:F,ref:v})}$.sort((p,E)=>p.debit.line-E.debit.line);let f=p=>`"${p.replace(/"/g,'""')}"`,w=`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
`+$.map(p=>[`S${p.ref}`.slice(0,40),p.debit.date,t.replace(/[^A-Za-z ]+/g," ").trim()||"BANK","OUT",p.channel,re(p.debit.debit),"FAILED",p.reversal.date,p.compensation?re(p.compensation):""].map(f).join(",")).join(`
`)+`
`,g=c.map(p=>p.date).sort().at(-1)??null;return{lines:c.length,last_date:g,pairs:$,unmatched_reversals:u,skipped:b,csv:w}}var ce=e=>Object.fromEntries(Object.entries(e).map(([t,n])=>[t.toLowerCase(),n])),Y=e=>(e==null?"":String(e)).trim(),ee=e=>/^(\d{4}-\d{2}-\d{2})/.exec(Y(e))?.[1]??"";function qe(e){let t=ce(e);return{type:Y(t.type).toUpperCase(),mode:Y(t.mode).toUpperCase(),amount:Y(t.amount),date:ee(t.valuedate)||ee(t.transactiontimestamp),narration:Y(t.narration),reference:Y(t.reference),txnId:Y(t.txnid)}}function xe(e,t=""){if(Array.isArray(e))return e.flatMap(o=>xe(o,t));if(!e||typeof e!="object")return[];let n=ce(e),a=Y(n.fipid)||t,i=n.transactions&&typeof n.transactions=="object"?ce(n.transactions):null;if(i){let o=i.transaction,r=(Array.isArray(o)?o:o?[o]:[]).map(l=>qe(l));return[{masked:Y(n.maskedaccnumber),fip:a,bank:"",from:ee(i.startdate)||null,to:ee(i.enddate)||null,txns:r}]}return Object.values(n).flatMap(o=>xe(o,a))}function Dt(e){let t=n=>Object.fromEntries([...n.matchAll(/([A-Za-z:]+)\s*=\s*"([^"]*)"/g)].map(a=>[a[1].replace(/^.*:/,""),a[2].replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">")]));return[...e.matchAll(/<(?:\w+:)?Account\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?Account>/g)].map(n=>{let a=ce(t(n[1])),i=ce(t(/<(?:\w+:)?Transactions\b([^>]*)>/.exec(n[2])?.[1]??"")),o=[...n[2].matchAll(/<(?:\w+:)?Transaction\b([^>]*?)\/?>/g)].map(r=>qe(t(r[1])));return{masked:Y(a.maskedaccnumber),fip:"",bank:"",from:ee(i.startdate)||null,to:ee(i.enddate)||null,txns:o}})}function xt(e){let t=e.replace(/^﻿/,"").trim(),n=t.startsWith("<")?Dt(t):xe(JSON.parse(t));if(!n.length)throw new Error("No Account with Transactions found: this does not look like Account Aggregator FI data in the ReBIT deposit schema.");return n}var Nt=e=>e.mode==="ATM"&&!/\b(ATM|ATW|NWD|EAW)\b/i.test(e.narration)?`ATM ${e.narration}`:e.mode==="UPI"&&!/\bUPI\b/i.test(e.narration)?`UPI/${e.narration}`:e.narration;function Ot(e){let t=a=>`"${a.replace(/"/g,'""')}"`;return`Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.
${e.txns.filter(a=>a.date&&(a.type==="DEBIT"||a.type==="CREDIT")).map(a=>[a.date,Nt(a),a.reference||a.txnId,a.type==="DEBIT"?a.amount:"",a.type==="CREDIT"?a.amount:""].map(t).join(",")).join(`
`)}
`}function Je(e,t){return xt(e).map(n=>({...K(Ot(n),t),account:n}))}var vt=/(?:INR|Rs\.?|₹)\s*([\d,]+(?:\.\d{1,2})?)/i,Pt=/\b(\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|\d{1,2}[ -](?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[ -,]+\d{2,4})\b/i,Mt=["State Bank of India","SBI","HDFC Bank","ICICI Bank","Axis Bank","Kotak","Bank of Baroda","Punjab National Bank","Yes Bank","IDFC First","Canara Bank","Union Bank"];function Ne(e){return e.replace(/\r/g,"").split(/^\s*-{3,}\s*$|(?=^From:)/m).map(t=>t.trim()).filter(Boolean)}function Lt(e){return/\bATM\b|cash withdrawal/i.test(e)?"ATM WDL":/\bIMPS\b/i.test(e)?"IMPS":/\bUPI\b/i.test(e)?/merchant|store|shop|\bpay to\b/i.test(e)?"UPI MERCHANT":"UPI":/\b(NACH|ACH|ECS)\b|auto-?debit|mandate/i.test(e)?"ACH D-":/\bPOS\b|card (?:payment|purchase)/i.test(e)?"POS":"TXN"}function Oe(e,t){let n=Ne(e),a=[],i=null;for(let l of n){i??(i=Mt.find(w=>new RegExp(`\\b${w}\\b`,"i").test(l))??null);let d=l.split(`
`).filter(w=>!/^(From|To|Subject|Date):/i.test(w)).join(" "),y=/\bdebited\b|\bwithdrawn\b|\bspent\b/i.test(d),h=/\bcredited\b|\brefund(?:ed)?\b|\breversed\b/i.test(d),c=vt.exec(d)?.[1],b=Pt.exec(d)?.[1],T=b?De(b.replace(/,/g," ").replace(/\s+/g," ")):null;if(!c||!T||y===h)continue;let $=(d.match(/\d{9,}/g)??[]).sort((w,g)=>g.length-w.length)[0]??"",_=`${h&&/revers|refund|returned|credited back|failed/i.test(d)?"REV ":""}${Lt(d)} ${$}`.trim(),f=w=>`"${w.replace(/"/g,'""')}"`;a.push([T,_,$,y?c:"",h?c:""].map(f).join(","))}let o=t?.trim()||i||"My bank";return{...K(`Date,Narration,Ref No,Withdrawal Amt.,Deposit Amt.
${a.join(`
`)}
`,o),emails:n.length,alerts:a.length,ignored:n.length-a.length,bank:i}}var fe=`From: Axis Bank Alerts <alerts@axis-demo.example>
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
`;var Bt=30,Ht=90;function ve(e,t){let n=O(t.as_of),a=new Map;for(let d of[...e].sort((y,h)=>y.id.localeCompare(h.id))){let y=`${d.file}\0${d.file_sha256}\0${d.bank}`;a.set(y,[...a.get(y)??[],d])}let i=[],o=[];for(let d of a.values()){let y=d[0].bank,h=new Map,c=new Map;for(let g of d)for(let p of g.claims)h.set(p.ref,(h.get(p.ref)??0)+p.due),c.set(p.ref,p.received);let b=new Map(t.ours.filter(g=>g.bank===y).map(g=>[g.ref,g]));if(![...h.keys()].some(g=>b.has(g))){o.push(...d.map(g=>g.id));continue}let T=[...h].map(([g,p])=>{let E=b.get(g);if(!E)return{ref:g,claimed:p,paid_since:null,due_now:null,outcome:"NOT_IN_REGISTER"};let R=c.get(g),N=R===void 0?null:Math.max(0,E.received-R);return{ref:g,claimed:p,paid_since:N,due_now:E.due,outcome:E.due<=0?"RECOVERED":N?"PART_PAID":"OUTSTANDING"}}),$=d[0].as_of,u=O($)+Bt,_=u+Ht,w=T.every(g=>g.outcome==="RECOVERED")?"CLOSED":n<u?"WAITING":n<=_?"ESCALATE":"LAPSED";i.push({bank:y,file:d[0].file,filings:d.map(g=>g.id),filed_on:$,claimed:T.reduce((g,p)=>g+p.claimed,0),paid_since:T.reduce((g,p)=>g+(p.paid_since??0),0),due_now:T.reduce((g,p)=>g+(p.due_now??0),0),lines:T,stage:w,opens:G(u),last_day:G(_),days_left:w==="WAITING"?u-n:w==="ESCALATE"?_-n:null})}let r={ESCALATE:0,WAITING:1,LAPSED:2,CLOSED:3};i.sort((d,y)=>r[d.stage]-r[y.stage]||y.due_now-d.due_now||d.bank.localeCompare(y.bank));let l=d=>i.reduce((y,h)=>y+d(h),0);return{as_of:t.as_of,cases:i,unrelated:o,totals:{claimed:l(d=>d.claimed),paid_since:l(d=>d.paid_since),due_now:l(d=>d.due_now),closed:i.filter(d=>d.stage==="CLOSED").length,to_escalate:i.filter(d=>d.stage==="ESCALATE").length}}}function m(e,t="",n=""){let a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a}var z=(e,t)=>fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});function Ze(e,t,n){let a=(o,r="")=>{let l=m("p",r,o);return t.append(l),l.scrollIntoView({behavior:"smooth",block:"nearest"}),l},i=new EventSource(`/api/runs/${e}/events`);i.onmessage=o=>{let r=JSON.parse(o.data);if(r.type==="started")a(r.mode==="agent"?`Agent run on TrueForge (${r.model}).`:"Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.");else if(r.type==="session")a(`TrueForge session ${r.id}`,"mono");else if(r.type==="tool")a(`\u2192 ${r.name}`,"mono");else if(r.type==="approval")Xt(r,e,t);else if(r.type==="decision")a(r.allow?"\u2713 Allowed":`\u2717 Denied${r.reason?`: ${r.reason}`:""}`,r.allow?"ok":"err"),r.allow&&window.fx?.celebrate();else if(r.type==="done"){i.close();let l=r.cost_usd!=null?` \xB7 model cost $${Number(r.cost_usd).toFixed(4)}`:"";a(r.error?`Stopped: ${r.error}`:`Done in ${Math.round((r.ms??0)/1e3)} s${r.tokens?` \xB7 ${r.tokens.toLocaleString("en-IN")} tokens`:""}${l}. Letters and filings are in the claims desk.`,r.error?"err":"ok"),n?.(r)}}}function Xt(e,t,n){let a=m("div","approve"),i=h=>"\u20B9"+Number(h).toLocaleString("en-IN",{maximumFractionDigits:2}),o=e.name==="file_claim"?`File a claim on ${e.args.bank} for ${i(e.args.amount)}`:e.name==="post_ledger_entry"?`Record ${i(e.args.total)} as money owed to you`:e.name;a.append(m("div","tag","Waiting for your approval"),m("b","",o)),e.name==="file_claim"&&e.args.claim_ids&&a.append(m("small","",`Covers ${e.args.claim_ids.join(", ")}`));let r=m("button","btn ok","Allow"),l=m("button","btn deny","Deny"),d=async h=>{r.setAttribute("disabled",""),l.setAttribute("disabled",""),await z(`/api/runs/${t}/approvals/${e.id}`,{allow:h,reason:h?"":"Declined by the account holder"})};r.onclick=()=>d(!0),l.onclick=()=>d(!1);let y=m("div","actions");y.append(r,l),a.append(y),n.append(a),a.scrollIntoView({behavior:"smooth",block:"nearest"})}var Pe=`Statement of account (synthetic data)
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
`;var Qe=`Statement of account (synthetic data)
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
`;var Me={_note:"Synthetic Account Aggregator FI data (ReBIT deposit schema, JSON as an FIU receives it from an AA fetch). Made-up holder, account and transactions; for the Copeybara demo only.",header:{rid:"sandbox-0001",ts:"2026-12-15T09:00:00+05:30",channelId:"copeybara-sandbox"},body:[{fipId:"SBI-FIP-SANDBOX",custId:"demo@sandbox-aa",consentId:"sandbox-consent-0001",fiObjects:[{linkedAccRef:"sandbox-linked-0001",maskedAccNumber:"XXXXXXXX6620",type:"deposit",version:"1.1",Profile:{Holders:{type:"SINGLE",Holder:[{name:"Meera Joshi",nominee:"REGISTERED",ckycCompliance:!0}]}},Summary:{currentBalance:"162201.00",currency:"INR",balanceDateTime:"2026-12-15T09:00:00+05:30",type:"SAVINGS",branch:"PUNE MAIN",status:"ACTIVE"},Transactions:{startDate:"2026-11-01",endDate:"2026-12-15",Transaction:[{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"102000.00",transactionTimestamp:"2026-11-02T10:10:00+05:30",valueDate:"2026-11-02",txnId:"SBI-SBX-0001",narration:"NEFT/SALARY NOV/KESTREL SOFTWARE",reference:"N306260011822"},{type:"DEBIT",mode:"ATM",amount:"5000.00",currentBalance:"97000.00",transactionTimestamp:"2026-11-05T10:11:00+05:30",valueDate:"2026-11-05",txnId:"SBI-SBX-0002",narration:"ATW-416123XXXXXX7788-SBIN0042-PUNE",reference:"000531442290"},{type:"DEBIT",mode:"UPI",amount:"1200.00",currentBalance:"95800.00",transactionTimestamp:"2026-11-09T10:12:00+05:30",valueDate:"2026-11-09",txnId:"SBI-SBX-0003",narration:"UPI/631309221144/ANITA SHAH/anita@oksbi",reference:"631309221144"},{type:"DEBIT",mode:"CARD",amount:"1899.00",currentBalance:"93901.00",transactionTimestamp:"2026-11-12T10:13:00+05:30",valueDate:"2026-11-12",txnId:"SBI-SBX-0004",narration:"POS 416123XXXXXX7788 CROMA KOREGAON",reference:"000412009812"},{type:"CREDIT",mode:"UPI",amount:"1200.00",currentBalance:"95101.00",transactionTimestamp:"2026-11-14T10:14:00+05:30",valueDate:"2026-11-14",txnId:"SBI-SBX-0005",narration:"UPI/REV/631309221144/ANITA SHAH",reference:"631309221144"},{type:"CREDIT",mode:"ATM",amount:"5000.00",currentBalance:"100101.00",transactionTimestamp:"2026-11-18T10:15:00+05:30",valueDate:"2026-11-18",txnId:"SBI-SBX-0006",narration:"ATM WDL REV 000531442290 PUNE",reference:"000531442290"},{type:"DEBIT",mode:"ATM",amount:"3000.00",currentBalance:"97101.00",transactionTimestamp:"2026-11-21T10:16:00+05:30",valueDate:"2026-11-21",txnId:"SBI-SBX-0007",narration:"ATW-416123XXXXXX7788-SBIN0107-BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"159101.00",transactionTimestamp:"2026-12-01T10:17:00+05:30",valueDate:"2026-12-01",txnId:"SBI-SBX-0008",narration:"NEFT/SALARY DEC/KESTREL SOFTWARE",reference:"N335260019034"},{type:"CREDIT",mode:"ATM",amount:"3000.00",currentBalance:"162101.00",transactionTimestamp:"2026-12-02T10:18:00+05:30",valueDate:"2026-12-02",txnId:"SBI-SBX-0009",narration:"ATM WDL REV 000621993310 BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"100.00",currentBalance:"162201.00",transactionTimestamp:"2026-12-04T10:19:00+05:30",valueDate:"2026-12-04",txnId:"SBI-SBX-0010",narration:"TAT COMPENSATION 000621993310",reference:"000621993310"}]}}]}]};var Wt={statement:"\u{1F3E6}",aa:"\u{1F517}",email:"\u2709\uFE0F",loan:"\u{1F3E0}",credit:"\u{1F4CA}",card:"\u{1F4B3}"},j=()=>window.fx,s=e=>document.getElementById(e),x=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},I=e=>"\u20B9"+(e/100).toLocaleString("en-IN",{maximumFractionDigits:2}),he="ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid",X={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},S=JSON.parse(X.get("copeybara.sources")??"[]"),B=null,q=JSON.parse(X.get("copeybara.filed")??"[]"),k=JSON.parse(X.get("copeybara.filings")??"[]"),te=!1,W=()=>{X.set("copeybara.sources",JSON.stringify(S)),X.set("copeybara.filed",JSON.stringify(q)),X.set("copeybara.filings",JSON.stringify(k))},ot=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(16).padStart(8,"0")},M=()=>{try{return{name:"",email:"",...JSON.parse(X.get("copeybara.me")??"{}")}}catch{return{name:"",email:""}}},be=e=>e.trim().toUpperCase().replace(/\s+/g," "),we=e=>({name:M().name,account:S.find(t=>t.account&&be(t.label.split(/ · | XX/)[0])===be(e))?.account}),rt=e=>k.some(t=>t.bank===e.bank&&t.claims.some(n=>n.ref===e.ref)),Ee=()=>`${he}
${S.map(e=>e.rows.trim()).filter(Boolean).join(`
`)}
`,Vt={FAILED_PAYMENTS:"\u{1F3E7}",PROPERTY_DOCS:"\u{1F3E0}",CREDIT_REPORT:"\u{1F4CA}",CREDIT_CARD:"\u{1F4B3}"};function He(e,t,n,a){let i=K(e,t);S=S.filter(o=>o.type!=="statement"||o.label.split(" \xB7 ")[0]!==t),S.push({id:`st${Date.now().toString(36)}`,type:"statement",label:`${t} \xB7 ${n} \xB7 ${i.lines} lines, ${i.pairs.length} reversed debits`,rows:i.csv.split(`
`).slice(1).join(`
`),account:a||void 0}),te=!0,W(),H()}function Fe(e,t,n){for(let a of Je(e,t)){let i=a.account.masked||"account";S=S.filter(o=>!(o.type==="aa"&&o.label.startsWith(`${t} ${i}`))),S.push({id:`aa${Date.now().toString(36)}`,type:"aa",label:`${t} ${i} \xB7 ${n} \xB7 ${a.lines} transactions, ${a.pairs.length} reversed debits`,rows:a.csv.split(`
`).slice(1).join(`
`),account:a.account.masked||void 0})}te=!0,W(),H()}function Le(e,t,n){let a=s(e),i=s(t),o=x();return a.setCustomValidity(a.value&&(a.value<"2015-01-01"||a.value>o)?a.value>o?"This date is in the future.":"That is before 2015. Check the year.":""),i.setCustomValidity(n?"":i.value?i.value<a.value?"This is before the first date. It has to come after.":i.value>o?"This date is in the future.":"":"Pick the date, or tick the box below."),a.form.reportValidity()}function Xe(e,t,n){let a=Oe(e,t);if(!a.alerts)return!1;let i=t?.trim()||a.bank||"My bank";return S=S.filter(o=>!(o.type==="email"&&o.label.startsWith(`${i} \xB7 ${n}`))),S.push({id:`em${Date.now().toString(36)}`,type:"email",label:`${i} \xB7 ${n} \xB7 ${a.alerts} alert${a.alerts===1?"":"s"} read, ${a.ignored} skipped, ${a.pairs.length} reversed debit${a.pairs.length===1?"":"s"}`,rows:a.csv.split(`
`).slice(1).join(`
`)}),te=!0,W(),H(),!0}function Gt(){s("mail-connect").onclick=()=>{s("mail-connect").hidden=!0,s("mail-inbox").hidden=!1,s("mail-list").replaceChildren(...Ne(fe).map((t,n)=>{let a=l=>new RegExp(`^${l}:\\s*(.*)$`,"mi").exec(t)?.[1]??"",i=Oe(t,"X").alerts>0,o=m("li",i?"hit":"skip");o.style.animationDelay=`${n*70}ms`;let r=m("div");return r.append(m("b","",a("Subject")),m("span","",a("From").replace(/<.*>/,"").trim())),o.append(r,m("time","",a("Date"))),o}))},s("mail-read").onclick=()=>{Xe(fe,void 0,"demo inbox"),s("mail-inbox").hidden=!0,s("mail-connect").hidden=!1,s("mail-connect").textContent="Read the demo inbox again",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},s("mail-paste").onclick=()=>{let e=s("mail-text").value,t=e.trim()&&Xe(e,s("mail-bank").value||void 0,"pasted emails");s("mail-why").textContent=t?"":"No debit or credit alert found. An alert needs an amount (INR, Rs or \u20B9), a date and the word debited or credited.",s("mail-why").hidden=!!t,t?s("mail-text").value="":j()?.play("low")}}function ge(e,t,n,a,i,o=""){let r=`${e==="loan"?"LN":e==="card"?"CC":"CR"}${Date.now().toString(36).toUpperCase()}`,l=ze({kind:e==="loan"?"PROPERTY":e==="card"?"CARD":"CREDIT",bank:t,date:n,resolved:a,lost:i,today:x()});s(e).reset(),S.push({id:r,type:e,label:`${t} \xB7 ${e==="loan"?i?"loan closed, papers lost":"loan closed":e==="card"?"card closure asked":"credit report complaint"} ${n}${a?`, put right ${a}`:", not put right yet"}`,rows:l.split(`
`)[1].replace('"CHECK-1"',`"${r}"`),account:o?e==="card"?`XXXX XXXX XXXX ${o}`:o:void 0}),te=!0,W(),H()}function je(){if(!S.length)return"Connect a statement or add a loan or complaint to see what you are owed.";try{return se(ie("my-money.csv",Ee()),x())}catch(e){if(e instanceof U)return`One of your dates is after today: ${e.message}`;throw e}}function H(){s("sources").replaceChildren(...S.map(c=>{let b=m("li"),T=m("button","x","Remove");return T.onclick=()=>{S=S.filter($=>$.id!==c.id),W(),H()},b.append(m("span","ic",Wt[c.type]??"\u2022"),m("span","",c.label),T),b})),s("nosources").hidden=S.length>0;let t=c=>S.some(b=>c.includes(b.type));for(let[c,b]of[["p-aa",["aa"]],["p-st",["statement"]],["p-mail",["email"]],["p-docs",["loan","credit","card"]]])document.querySelector(`[data-open="${c}"]`)?.classList.toggle("got",t(b));let n=je(),a=s("found");if(typeof n=="string"){tt(0),et(S.length?2:1),s("totalsub").textContent=n,a.replaceChildren(),s("file").hidden=!0,s("others").replaceChildren();return}let i=n.ours.filter(c=>c.due>0),o=i.filter(c=>c.settled_date===null).reduce((c,b)=>c+b.per_day,0);tt(n.totals.due),s("totalsub").textContent=i.length?`${i.length} claim${i.length===1?"":"s"} on ${new Set(i.map(c=>c.bank)).size===1?"one bank or lender":`${new Set(i.map(c=>c.bank)).size} banks and lenders`}${o?`, growing by ${I(o)} every day`:""}. Worked out on this device by the rule engine.`:"Nothing owed to you in what you connected. Copeybara never claims money that is someone else's.",a.replaceChildren(...[...new Set(i.map(c=>c.bank))].map(c=>{let b=i.filter(u=>u.bank===c),T=m("div","bank"),$=m("div","bt");$.append(m("b","",c),m("span","amt",I(b.reduce((u,_)=>u+_.due,0)))),T.append($);for(let u of b)T.append(Kt(u));return T}));let r=s("others"),l=n.not_ours.map(c=>`${c.ref}: ${c.channel.replace(/_/g," ").toLowerCase()} on ${c.bank}, owed to ${c.owed_to==="PAYEE"?"the person you paid":c.owed_to==="PAYER"?"the payer":"no one the rule names"} (${c.clause}). Not claimed.`),d=n.flags.filter(c=>c.left_out).map(c=>`${c.ref??"a row"}: ${c.code==="UNKNOWN_CHANNEL"?"the statement does not say enough to tell which rule applies (for an auto-debit: was the mandate cancelled first?). Not claimed.":c.reason}`),y=n.ours.filter(c=>c.due===0).map(c=>`${c.ref}: put right in time or already paid. Nothing owed.`);r.replaceChildren(...[...l,...d,...y].map(c=>m("li","",c))),s("others-w").hidden=!r.children.length,s("file").hidden=!i.length;let h=B?i:i.filter(c=>!rt(c));et(q.length||k.length?3:i.length||S.length?2:1),s("file-go").textContent=h.length?`File ${h.length} claim${h.length===1?"":"s"} with Copeybara`:"\u2713 All claims filed",s("file-go").toggleAttribute("disabled",!h.length),!B&&k.length&&!s("run").children.length&&s("run").append(it()),s("file-note").textContent=B?`${B.model?`The agent runs on TrueForge (${B.model}).`:"TrueForge is not running, so the tools run in order with no model."} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`:"One claim per bank, each waiting for your Allow. Demo: claims go to a mock grievance desk, never a real bank.",ye()}function et(e){["fl1","fl2","fl3"].forEach((t,n)=>{let a=document.getElementById(t);a&&(a.classList.toggle("on",n===e-1),a.classList.toggle("done",n<e-1))})}var Ue=0;function tt(e){let t=s("total");if(e===Ue){t.textContent=I(e);return}let n=Ue,a=performance.now(),i=matchMedia("(prefers-reduced-motion: reduce)").matches;if(e>n&&(te?setTimeout(()=>j()?.celebrate(),500):j()?.play("coin")),te=!1,Ue=e,i){t.textContent=I(e);return}let o=r=>{let l=Math.min(1,(r-a)/900),d=1-Math.pow(1-l,3);t.textContent=I(Math.round((n+(e-n)*d)/100)*100),l<1?requestAnimationFrame(o):t.textContent=I(e)};requestAnimationFrame(o)}function Kt(e){let t=L.laws[e.law],n=m("div","claim"),a=e.settled_date===null,i=m("div","ch");i.append(m("span","ic",Vt[e.law]??"\u2022"),m("b","",`${t.name}`),m("span","amt",I(e.due))),n.append(i),n.append(m("p","",`${e.ref} \xB7 started ${e.date}, deadline ${e.deadline} \xB7 ${e.days_late} days late \xD7 ${I(e.per_day)}${e.received?`, less ${I(e.received)} paid`:""}${a?" \xB7 still open":""}`)),a&&n.append(m("span","grow",`+${I(e.per_day)} a day`));let o=m("button","link","Letter"),r=m("pre","letter",pe(me(e),x(),e,we(e.bank)));r.hidden=!0,o.onclick=()=>{r.hidden=!r.hidden};let l=m("button","link","Copy");l.onclick=async()=>{try{await navigator.clipboard.writeText(r.textContent??""),l.textContent="Copied"}catch{r.hidden=!1}};let d=m("div","acts");return d.append(o,l),n.append(d,r),n.append(m("small","basis",`${e.clause} \xB7 ${t.id.split(",")[0]} \xB7 source ${e.cite}`)),n}function zt(){let e=je();if(typeof e=="string")return;let t=e.ours.filter(f=>f.due>0&&!rt(f)),n=s("run");n.replaceChildren(),s("file-go").setAttribute("disabled","");let a=Ee(),i=`my-money-${x()}.csv`,o=ot(a),r=[...new Set(t.map(f=>f.bank))],l=M(),d=f=>new Promise(w=>setTimeout(w,matchMedia("(prefers-reduced-motion: reduce)").matches?0:f)),y=(f,w="")=>{let g=m("p",w,f);return n.append(g),g.scrollIntoView({behavior:"smooth",block:"nearest"}),g},h=m("div","trace");n.append(h);let c=async(f,w,g,p=380)=>{let E=m("div");E.append(m("span","t",`\u25B8 ${f}`),m("span","k",`(${w})`)),h.append(E),E.scrollIntoView({behavior:"smooth",block:"nearest"}),j()?.play("tick"),await d(p);let R=m("div","ok2",`  \u21B3 ${g}`);h.append(R),await d(160)},b=0,T=0,$=()=>{b&&(y(`Filed ${b} claim${b===1?"":"s"} for ${I(T)}. Copey tracks ${b===1?"it":"them"} below.`,"ok"),n.append(it())),H()},u=async(f,w,g,p)=>{if(!l.email){await c("send_copy","no email","add your email above to get a copy of each claim");return}let E=p.map(R=>pe(me(R),x(),R,we(w)));try{let R=await z("/api/claim",{email:l.email,id:f,bank:w,amount:I(g),letters:E});await c("send_copy",`to: "${l.email}"`,R.ok?`emailed: claim ${f} with ${E.length} letter${E.length===1?"":"s"}`:R.status===404?"email needs the hosted site; the letters are in the report":"email not sent; the letters are in the report",120)}catch{await c("send_copy",`to: "${l.email}"`,"offline: the letters are in the report",120)}},_=async f=>{if(f>=r.length)return $();let w=r[f],g=t.filter(A=>A.bank===w),p=g.reduce((A,D)=>A+D.due,0),E=we(w).account;await c("draft_letter",`bank: "${w}", claims: ${g.length}`,`${g.length} letter${g.length===1?"":"s"} citing ${[...new Set(g.map(A=>A.clause))].join(", ")}, signed ${l.name||"[your name]"}${E?`, a/c ${E}`:""}`);let R=m("div","approve");R.append(m("div","tag","Waiting for your approval \xB7 file_claim"),m("b","",`File a claim on ${w} for ${I(p)}`),m("small","",`Covers ${g.map(A=>A.ref).join(", ")} \xB7 letter cites ${g[0].clause}${E?` \xB7 account ${E}`:""}`));let N=m("button","btn ok","Allow"),C=m("button","btn deny","Deny");N.dataset.sound="coin",C.dataset.sound="low";let v=async A=>{if(F.replaceWith(m("div",`decided ${A?"yes":"no"}`,A?"Allowed":"Denied")),A){let D=`CPY-${String(k.length+1).padStart(4,"0")}`;await c("file_claim",`bank: "${w}", amount: ${p/100}`,`accepted by the grievance desk \xB7 claim ${D}`),k.push({id:D,file:i,file_sha256:o,as_of:x(),bank:w,amount:p,claims:g.map(J=>({ref:J.ref,row:J.row,due:J.due,received:J.received})),recorded_at:new Date().toISOString()}),W(),b+=g.length,T+=p,y(`\u2713 Filed with ${w}'s grievance desk \xB7 claim ${D}`,"ok"),j()?.celebrate(),await u(D,w,p,g)}else y(`\u2717 Not filed with ${w}. You can still send the letter yourself.`,"err");_(f+1)};N.onclick=()=>v(!0),C.onclick=()=>v(!1);let F=m("div","actions");F.append(N,C),R.append(F),n.append(R),R.scrollIntoView({behavior:"smooth",block:"nearest"})};(async()=>{let f=a.trim().split(`
`).length-1;await c("read_register",`file: "${i}"`,`${f} payment${f===1?"":"s"} from ${S.length} source${S.length===1?"":"s"}`),await c("scan",`as_of: "${x()}"`,`${t.length} owed to you, ${e.not_ours.length} owed to someone else, ${e.flags.filter(w=>w.left_out).length} flagged \xB7 rule engine, not the model`,520),await c("group_by_bank","",r.map(w=>`${w} ${I(t.filter(g=>g.bank===w).reduce((g,p)=>g+p.due,0))}`).join(" \xB7 ")),_(0)})()}function it(){let e=m("div","acts-row"),t=m("button","btn","Open claim report");t.onclick=qt;let n=m("button","btn alt","See the tracker");return n.onclick=()=>s("tracker").scrollIntoView({behavior:"smooth",block:"center"}),e.append(t,n),e}var P=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function qt(){let e=je(),t=typeof e=="string"?[]:e.ours,n=new Map(t.map(l=>[`${l.bank}\0${l.ref}`,l])),a=k.reduce((l,d)=>l+d.amount,0),i=k.map(l=>{let d=l.claims.map(h=>n.get(`${l.bank}\0${h.ref}`)).filter(h=>!!h),y=new Date(Date.parse(l.as_of)+30*864e5).toISOString().slice(0,10);return`<section><header><div><small>${P(l.id)} \xB7 filed ${P(l.as_of)}</small><h2>${P(l.bank)}</h2></div><b>${I(l.amount)}</b></header>
      <table><tr><th>Payment</th><th>Rule</th><th>Dates</th><th>Sum</th></tr>${d.map(h=>`<tr><td>${P(h.ref)}</td><td>${P(L.laws[h.law].name)}<br><small>${P(h.clause)} \xB7 ${P(L.laws[h.law].id.split(",")[0])}</small></td><td>started ${P(h.date)}<br>deadline ${P(h.deadline)}<br>${h.days_late} days late</td><td>${I(h.due)}<br><small>${h.days_late} \xD7 ${I(h.per_day)}${h.received?`, less ${I(h.received)} paid`:""}</small></td></tr>`).join("")}</table>
      <p class="next">The bank has 30 days. Not paid by ${P(y)}? Take it to the RBI Ombudsman, free, at https://cms.rbi.org.in.</p>
      ${d.map(h=>`<pre>${P(pe(me(h),l.as_of,h,we(l.bank)))}</pre>`).join("")}</section>`}).join(""),o=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copeybara claim report</title><style>
  body{font:15px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;color:#12281e;background:#f4f8f3;margin:0;padding:32px 18px}main{max-width:820px;margin:0 auto}
  .top{background:linear-gradient(170deg,#173d2a,#0b1a12);color:#fff;border-radius:22px;padding:24px 26px;display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap}
  .top small{color:#c4fa4f;letter-spacing:.17em;text-transform:uppercase;font-size:11px;font-weight:700}.top h1{margin:6px 0 0;font-size:30px;letter-spacing:-.04em}.top b{font-size:40px;color:#c4fa4f;letter-spacing:-.05em}
  section{background:#fff;border:1px solid #dae7db;border-radius:20px;padding:20px;margin-top:16px}header,table,.next,pre{break-inside:avoid}header{display:flex;justify-content:space-between;align-items:baseline}header h2{margin:2px 0 8px;font-size:20px}header b{font-size:22px;color:#15553a}
  small{color:#476455}table{width:100%;border-collapse:collapse;font-size:13.5px}th{text-align:left;color:#476455;font-weight:600;border-bottom:1px solid #dae7db;padding:6px}td{border-bottom:1px solid #eef3ed;padding:8px 6px;vertical-align:top}
  pre{white-space:pre-wrap;font:12.5px/1.55 ui-monospace,Menlo,monospace;background:#fbfdfa;border:1px solid #dae7db;border-radius:12px;padding:12px;margin:12px 0 0}.next{background:#fcf3e3;color:#865119;border-radius:12px;padding:8px 12px;font-size:13.5px}
  .bar{display:flex;gap:8px;margin:14px 0}.bar button{font:inherit;font-weight:650;border:0;border-radius:999px;padding:10px 18px;background:#15553a;color:#fff;cursor:pointer}
  footer{color:#476455;font-size:12px;margin-top:18px}.who{color:#cfe0d4;font-size:14px;margin-top:4px}@page{size:A4;margin:0}@media print{body{background:#fff;padding:14mm 12mm}.bar{display:none}.top,section,.next{-webkit-print-color-adjust:exact;print-color-adjust:exact}section{border-color:#dae7db}}
  </style></head><body><main><div class="top"><div><small>Copeybara claim report</small><h1>${k.length} claim${k.length===1?"":"s"} on ${new Set(k.map(l=>l.bank)).size} bank${new Set(k.map(l=>l.bank)).size===1?"":"s"}</h1>${M().name?`<div class="who">For ${P(M().name)}${M().email?` \xB7 ${P(M().email)}`:""} \xB7 ${P(x())}</div>`:""}</div><b>${I(a)}</b></div>
  <div class="bar"><button onclick="print()">Save as PDF</button></div>${i}
  <footer>Every sum was worked out by Copeybara's rule engine from the rows cited. Demo: claims go to a mock grievance desk and sample data is synthetic. Not legal advice. Made ${P(new Date().toLocaleString("en-IN"))}.</footer></main></body></html>`;window.open(URL.createObjectURL(new Blob([o],{type:"text/html"})),"_blank")||alert("Allow pop-ups for this site to open the report.")}async function Jt(){if(!B)return zt();let e=s("run");e.replaceChildren(),s("file-go").setAttribute("disabled","");let t=`me-${x()}-${Date.now().toString(36)}.csv`,n=await z("/api/inputs",{name:t,text:Ee()}),a=await n.json();if(!n.ok){e.append(m("p","err",a.error));return}let i=await z("/api/runs",{file:a.file,as_of:x(),mode:B?.model?"agent":"tools"}),o=await i.json();if(!i.ok){e.append(m("p","err",o.error));return}Ze(o.id,e,()=>{q=[...new Set([...q,a.file])],W(),ye();let r=m("div","acts-row"),l=m("a","btn","Open the claims desk");l.href="/desk/",l.target="_blank";let d=m("button","btn alt","See the tracker");d.onclick=()=>s("tracker").scrollIntoView({behavior:"smooth",block:"center"}),r.append(l,d),e.append(r)})}var Zt=["Filed","Bank has 30 days","Ombudsman open","Paid"];async function ye(){if(s("later-w").hidden=!(B?q.length:k.length),!B)return Qt();let e=s("tracker"),t=JSON.parse(X.get("copeybara.later")??"null"),n=t?.file??q.at(-1);if(!n){e.replaceChildren(m("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let a=t?t.as_of:x(),i=await fetch(`/api/followup?file=${encodeURIComponent(n)}${a?`&as_of=${a}`:""}`),o=await i.json();if(o.stop||!i.ok){e.replaceChildren(m("p","err",o.stop??o.error));return}st(o,!!t)}function Qt(){let e=s("tracker");if(!k.length){e.replaceChildren(m("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let t=JSON.parse(X.get("copeybara.laterLocal")??"null");try{st(ve(k,se(ie("my-money.csv",t?.csv??Ee()),t?.as_of??x())),!!t)}catch(n){e.replaceChildren(m("p","err",n instanceof U?n.message:"These records could not be read."))}}function st(e,t){let n=s("tracker"),a=e.cases??[];if(!a.length){n.replaceChildren(m("p","hint","No filed claim matches these records yet."));return}let i=m("p","hint",`As of ${e.as_of}${t?", read from your newer statement":""}: ${I(e.totals.paid_since)} paid since filing, ${I(e.totals.due_now)} still owed.`);n.replaceChildren(i,...a.map(o=>{let r=o.stage==="CLOSED"?3:o.stage==="ESCALATE"||o.stage==="LAPSED"?2:1,l=m("div",`case ${o.stage.toLowerCase()}`),d=m("div","bt");d.append(m("b","",o.bank),m("span","amt",o.stage==="CLOSED"?"Paid":`${I(o.due_now)} owed`));let y=m("ol","steps");return Zt.forEach((h,c)=>y.append(m("li",c<r?"done":c===r?"now":"",h))),l.append(d,y,m("p","",`Filed ${o.filed_on} (${o.filings.join(", ")}) \xB7 claimed ${I(o.claimed)} \xB7 paid since ${I(o.paid_since)}. ${o.stage==="WAITING"?`Ombudsman route opens ${o.opens}.`:o.stage==="ESCALATE"?`Take it to the RBI Ombudsman, free, at cms.rbi.org.in by ${o.last_day}.`:o.stage==="LAPSED"?"The Ombudsman window has passed.":"Closed."}`)),l}))}async function nt(e){let t=(c,b="hint")=>{s("later-note").className=b,s("later-note").textContent=c,s("later-note").hidden=!1},n;try{n=K(e,"BANK")}catch(c){t(c.message,"err"),j()?.play("low");return}let a=new Set(n.pairs.map(c=>c.ref)),i=B?[]:k,o=i.find(c=>c.claims.some(b=>a.has(b.ref)||a.has(b.ref.replace(/^S/,""))))?.bank??S.find(c=>c.type==="statement")?.label.split(" \xB7 ")[0]??i[0]?.bank??"BANK";n=K(e,o);let r=S.filter(c=>be(c.label.split(/ · | XX/)[0])!==be(o)).map(c=>c.rows),l=[...n.csv.split(`
`).slice(1).filter(Boolean),...r];if(t(`Read ${n.lines} lines from ${o}, up to ${n.last_date??"today"}.`),!B){X.set("copeybara.laterLocal",JSON.stringify({csv:`${he}
${l.join(`
`)}
`,as_of:n.last_date??x()})),ye(),s("tracker").scrollIntoView({behavior:"smooth",block:"center"});let c=(()=>{try{return ve(k,se(ie("later.csv",`${he}
${l.join(`
`)}
`),n.last_date??x()))}catch{return null}})();c&&c.totals.paid_since>0&&j()?.celebrate();return}let d=`me-later-${Date.now().toString(36)}.csv`,y=await z("/api/inputs",{name:d,text:`${he}
${l.join(`
`)}
`}),h=await y.json();if(!y.ok){t(h.error,"err");return}X.set("copeybara.later",JSON.stringify({file:h.file,as_of:n.last_date})),ye()}function Be(e,t){let n=e.files?.[0];n&&(e.value="",n.text().then(t).catch(a=>alert(a.message)))}function en(){let e=c=>{for(let b=1;b<=4;b++)s(`aa-${b}`).hidden=b!==c;c===3&&a()},t=()=>s("aa-bank").value,n=()=>`XXXXXXXX${parseInt(ot(`${M().email||s("aa-email").value}|${t()}`).slice(0,6),16)%9e3+1e3}`,a=()=>{s("aa-holder").textContent=M().name||"You",s("aa-acct").textContent=`${t()} savings ${n()}`},i=()=>{let c=JSON.parse(JSON.stringify(Me)),b=c.body[0].fiObjects[0];return b.maskedAccNumber=n(),M().name&&(b.Profile.Holders.Holder[0].name=M().name),c.body[0].fipId=`${t().replace(/\W+/g,"-").toUpperCase()}-FIP`,JSON.stringify(c)},o=null,r=!1,l=(c,b)=>{s(c).textContent=b,s(c).hidden=!b,b&&j()?.play("low")},d=async()=>{let c=s("aa-email").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c)){l("aa-why","Enter your email address."),s("aa-email").focus();return}l("aa-why",""),s("aa-otp").setAttribute("disabled",""),s("aa-otp").textContent="Sending\u2026";try{let b=await z("/api/otp",{action:"send",email:c}),T=b.headers.get("content-type")?.includes("json")?await b.json():null;if(b.ok&&T?.token)o=T.token,r=!1,s("aa-sent").textContent=`Code sent to ${c}. Check your inbox (and spam). It expires in 10 minutes.`;else if(T?.error&&b.status!==404&&b.status!==503){l("aa-why",T.error);return}else r=!0,s("aa-sent").textContent="Email codes need the hosted site. Here, any 6 digits will do.";e(2),s("aa-code").focus()}catch{r=!0,s("aa-sent").textContent="Offline: any 6 digits will do.",e(2)}finally{s("aa-otp").removeAttribute("disabled"),s("aa-otp").textContent="Send code"}};s("aa-otp").onclick=d;let y=()=>{r=!0,s("aa-code").value="246810",s("aa-sent").textContent="Demo code 246810 filled in. Tap Verify.",l("aa-why",""),l("aa-why2",""),e(2),s("aa-verify").focus()};s("aa-demo1").onclick=y,s("aa-demo2").onclick=y,s("aa-email").onkeydown=c=>{c.key==="Enter"&&d()},s("aa-back").onclick=()=>{e(1),s("aa-code").value="",l("aa-why2","")};let h=async()=>{let c=s("aa-code").value.trim();if(!/^\d{6}$/.test(c)){l("aa-why2","Enter the 6-digit code."),s("aa-code").focus();return}if(!r){s("aa-verify").setAttribute("disabled","");try{let T=await(await z("/api/otp",{action:"verify",token:o,code:c})).json();if(!T.ok){l("aa-why2",T.error??"That code is not right.");return}}catch{l("aa-why2","Could not check the code. Try again.");return}finally{s("aa-verify").removeAttribute("disabled")}}l("aa-why2",""),j()?.play("tick"),e(3)};s("aa-verify").onclick=h,s("aa-code").onkeydown=c=>{c.key==="Enter"&&h()},s("aa-deny").onclick=()=>{e(1),s("aa-code").value=""},s("aa-allow").onclick=()=>{e(4);let c=s("aa-4"),b=["Consent approved",`Statement requested from ${t()}`,`Account ${n()} received${M().name?`, holder ${M().name}`:""}`,"Read on this device and checked against the RBI rule card"];c.replaceChildren(),b.forEach((T,$)=>setTimeout(()=>{c.lastElementChild?.classList.add("done"),c.append(m("li","",T)),j()?.play("tick"),$===b.length-1&&setTimeout(()=>{c.lastElementChild?.classList.add("done"),Fe(i(),t(),"Account Aggregator, test account"),setTimeout(()=>{e(1),s("aa-code").value="",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},900)},600)},$*550))}}async function at(){let e=s("demo-cap"),t=r=>new Promise(l=>setTimeout(l,r)),n=r=>{e.textContent=r,e.hidden=!1,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")};S=[],k=[],q=[],s("run").replaceChildren(),W(),H(),s("connect").scrollIntoView({behavior:"smooth",block:"start"});let a=r=>{for(let l of document.querySelectorAll(".panel"))l.hidden=l.id!==r;for(let l of document.querySelectorAll(".tile"))l.classList.toggle("on",l.dataset.open===r)};n("1 of 4 \xB7 Account Aggregator: consent approved, SBI sends the statement"),a("p-aa"),await t(1400),Fe(JSON.stringify(Me),"SBI","Account Aggregator, sandbox"),await t(1800),n("2 of 4 \xB7 A bank statement: HDFC, downloaded from net banking"),a("p-st"),await t(1200),He(Pe,"HDFC Bank","sample statement, Nov to Dec 2026"),await t(1800),n("3 of 4 \xB7 Email: Axis Bank alerts, read for debits that came back late"),a("p-mail"),await t(1200),Xe(fe,void 0,"demo inbox"),await t(1800),n("4 of 4 \xB7 A loan closed 52 days ago, papers back only last week"),a("p-docs"),await t(1200);let i=new Date(x()),o=r=>{let l=new Date(i);return l.setDate(l.getDate()-r),l.toISOString().slice(0,10)};ge("loan","Bajaj Finance",o(52),o(6),!1,"P400PLN81726354"),await t(1600),a(""),n("Your turn: file the claims. Each one waits for your Allow."),s("file-go").classList.add("nudge"),s("file").scrollIntoView({behavior:"smooth",block:"center"}),s("file-go").addEventListener("click",()=>{s("file-go").classList.remove("nudge"),e.hidden=!0},{once:!0})}function tn(){let e=o=>s("st-bank").value.trim().replace(/\s+/g," ")||o;s("st-file").onchange=o=>Be(o.target,r=>{if(!s("st-bank").value.trim()){s("st-bank").classList.add("bad"),s("st-bank").focus(),j()?.play("low"),s("st-bank-why").hidden=!1;return}try{He(r,e("My bank"),"uploaded statement",s("st-acct").value.trim())}catch(l){alert(l.message)}}),s("st-bank").oninput=()=>{s("st-bank").classList.remove("bad"),s("st-bank-why").hidden=!0},s("st-sample").onclick=()=>He(Pe,e("HDFC Bank"),"sample statement, Nov to Dec 2026",s("st-acct").value.trim()||"50100412345678"),s("loan").onsubmit=o=>{if(o.preventDefault(),!Le("ln-date","ln-done",s("ln-open").checked))return;let r=l=>s(l).value.trim();ge("loan",r("ln-bank"),r("ln-date"),s("ln-open").checked?"":r("ln-done"),s("ln-lost").checked,r("ln-acct"))},s("card").onsubmit=o=>{if(o.preventDefault(),!Le("cc-date","cc-done",s("cc-open").checked))return;let r=l=>s(l).value.trim();ge("card",r("cc-bank"),r("cc-date"),s("cc-open").checked?"":r("cc-done"),!1,r("cc-acct"))};for(let o of document.querySelectorAll(".tile"))o.onclick=()=>{let r=o.dataset.open,l=!s(r).hidden;for(let d of document.querySelectorAll(".panel"))d.hidden=!0;for(let d of document.querySelectorAll(".tile"))d.classList.remove("on");l||(s(r).hidden=!1,o.classList.add("on"))};let t=M();s("me-name").value=t.name,s("me-email").value=t.email,t.email&&(s("aa-email").value=t.email);let n=()=>{X.set("copeybara.me",JSON.stringify({name:s("me-name").value.trim(),email:s("me-email").value.trim()})),H()};s("me-name").onchange=n,s("me-email").onchange=()=>{n(),s("aa-email").value||(s("aa-email").value=M().email)},en(),Gt();let a=o=>{let r=new Date(x());return r.setDate(r.getDate()-o),r.toISOString().slice(0,10)},i={loan:[["ln-bank","Bajaj Finance"],["ln-acct","P400PLN81726354"],["ln-date",a(52)],["ln-done",a(6)]],credit:[["cr-bank","CIBIL"],["cr-acct","DSP2611048823"],["cr-date",a(45)]],card:[["cc-bank","Axis Bank"],["cc-acct","4417"],["cc-date",a(20)],["cc-done",a(3)]]};for(let o of document.querySelectorAll("[data-example]"))o.onclick=()=>{let r=o.dataset.example;for(let[l,d]of i[r]){let y=s(l);y.value=d,y.setCustomValidity("")}r==="credit"&&(s("cr-open").checked=!0)};for(let o of["ln-date","ln-done","cr-date","cr-done","cc-date","cc-done"]){let r=s(o);r.min="2015-01-01",r.max=x(),r.oninput=()=>r.setCustomValidity("")}s("aa-file").onchange=o=>Be(o.target,r=>{try{Fe(r,"My bank","Account Aggregator file")}catch(l){alert(l.message)}}),s("credit").onsubmit=o=>{if(o.preventDefault(),!Le("cr-date","cr-done",s("cr-open").checked))return;let r=l=>s(l).value.trim();ge("credit",r("cr-bank"),r("cr-date"),s("cr-open").checked?"":r("cr-done"),!1,r("cr-acct"))},s("file-go").onclick=Jt,s("demo").onclick=()=>{at()},new URLSearchParams(location.search).has("demo")&&setTimeout(at,600),s("later-file").onchange=o=>Be(o.target,nt),s("later-sample").onclick=()=>nt(Qe),s("reset").onclick=()=>{S=[],q=[],k=[],s("run").replaceChildren();try{localStorage.removeItem("copeybara.later"),localStorage.removeItem("copeybara.laterLocal")}catch{}W(),H()},s("quick").href=location.pathname.endsWith("/")?"../check/":"/check",fetch("/api/status").then(o=>o.ok?o.json():null).then(o=>{B=o&&"max_rows"in o?{model:o.model}:null,H()}).catch(()=>H()),H()}tn();})();
