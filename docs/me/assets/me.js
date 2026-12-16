/* Copeybara phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var pt=`{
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
`,Te=()=>pt;var Ve=(...e)=>e.filter(Boolean).join("/"),_e=Ve;var Ge=2e3;function Re(e){let t=[],n=[],a="",i=!1;for(let o=0;o<e.length;o++){let r=e[o];i?r==='"'&&e[o+1]==='"'?(a+='"',o++):r==='"'?i=!1:a+=r:r==='"'?i=!0:r===","?(n.push(a),a=""):r===`
`||r==="\r"?(r==="\r"&&e[o+1]===`
`&&o++,n.push(a),a="",n.some(l=>l.trim()!=="")&&t.push(n),n=[]):a+=r}return n.push(a),n.some(o=>o.trim()!=="")&&t.push(n),t}function re(e){if(e==null)return null;let t=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),n=!1;if(/^\(.*\)$/.test(t)&&(n=!0,t=t.slice(1,-1)),t.startsWith("-")&&(n=!n,t=t.slice(1)),!/^\d+(\.\d{1,2})?$/.test(t))return null;let[a,i=""]=t.split("."),o=Number(a)*100+Number(i.padEnd(2,"0"));return n?-o:o}function ie(e){let t=e<0?"-":"",n=Math.abs(e);return`${t}${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`}function se(e,t){let[n,...a]=Re(t);if(!n)throw new Error(`${e} is empty.`);if(a.length>Ge)throw new Error(`${e} has ${a.length} rows; the limit is ${Ge}.`);let i=n.map(l=>l.trim()),o=l=>a.some(d=>(d[l]??"").trim()!=="");for(;i.length&&i.at(-1)===""&&!o(i.length-1);)i.pop();if(!i.length)throw new Error(`${e} has no header row.`);let r=i.length===1&&[[";","semicolons"],["	","tabs"]].find(([l])=>i[0].split(l).length>=3);if(r)throw new Error(`${e} is separated by ${r[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return i.forEach((l,d)=>{if(l==="")throw new Error(`${e}: column ${d+1} has no name in the header row.`);if(i.indexOf(l)!==d)throw new Error(`${e}: the header has two columns named "${l}".`)}),a.forEach((l,d)=>{if(l.length>n.length||l.slice(i.length).some(E=>E.trim()!==""))throw new Error(`${Se(e,d+1)} has more cells than the header has columns (${i.length}). Check for an unquoted comma.`)}),{file:e,header:i,rows:a}}var Se=(e,t)=>`${e}#row=${t}`;var M=JSON.parse(Te(_e("","data/rule-card.json"),"utf8")),pe="FAILED_PAYMENTS",ue=e=>e.law??pe,ft=e=>(e.per_day_inr??M.compensation_per_day_inr)*100,ht=e=>(M.national_holidays??[]).includes(new Date(e*864e5).toISOString().slice(5,10));function gt(e,t){if(!t.working_days)return e+t.deadline_days;let n=e;for(let a=t.deadline_days;a>0;){n+=1;let i=((n+4)%7+7)%7;i!==0&&i!==6&&!ht(n)&&(a-=1)}return n}var Ie=e=>ue(e)===pe?`Annex ${e.annex}`:`${M.laws[ue(e)].id.split(",")[0]} ${e.annex}`,Ke={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},bt=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],U=class extends Error{},$e=/^[A-Za-z0-9\-_/]{1,40}$/,wt=/^[A-Za-z ]{1,40}$/,yt=/^[A-Za-z0-9_ \-/.]{1,40}$/,K=e=>yt.test(e)?e:"[withheld]",Et=e=>e.trim().toLowerCase().replace(/\s+/g," ");function v(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return null;let[n,a,i]=[Number(t[1]),Number(t[2]),Number(t[3])],o=new Date(Date.UTC(n,a-1,i));return o.getUTCFullYear()!==n||o.getUTCMonth()!==a-1||o.getUTCDate()!==i?null:Math.round(o.getTime()/864e5)}var z=e=>new Date(e*864e5).toISOString().slice(0,10);function At(e){let t=new Map;for(let[i,o]of Object.entries(Ke))for(let r of o)t.set(r,i);let n={};e.header.forEach((i,o)=>{let r=t.get(Et(i));if(r){if(r in n)throw new U(`two columns hold the same field: ${r} ("${e.header[n[r]]}" and "${i}")`);n[r]=o}});let a=bt.filter(i=>!(i in n));if(a.length)throw new U(`missing column: ${a.map(i=>`${i} (looked for: ${Ke[i].join(", ")})`).join("; ")}`);return n}function le(e,t){let n=At(e);if(e.rows.length===0)throw new U(`${e.file} has a header but no data rows`);let a=e.rows.map((p,R)=>{let A=y=>y in n?(p[n[y]]??"").trim():"";return{row:R+1,ref:A("ref"),date:A("date"),bank:A("bank"),direction:A("direction"),channel:A("channel"),amount:A("amount"),status:A("status"),settled:A("settled_date"),comp:A("compensation_paid"),account:A("account"),note:A("note")}}),i=null;for(let p of a)for(let[R,A]of[["date",p.date],["settled_date",p.settled]]){let y=v(A);y!==null&&(i===null||y>i.day)&&(i={day:y,row:p.row,col:R})}let o,r,l=(t??"").trim();if(l){let p=v(l);if(p===null)throw new U(`as_of "${K(l)}" is not a valid YYYY-MM-DD date`);if(i&&p<i.day)throw new U(`as_of ${l} is before ${z(i.day)} (row ${i.row}, ${i.col})`);o=p,r="instruction"}else{if(!i)throw new U("no as_of was given and the file has no valid date to default to");o=i.day,r=`default: latest date in the file (row ${i.row}, ${i.col})`}let d=new Map;for(let p of a)$e.test(p.ref)&&d.set(p.ref,[...d.get(p.ref)??[],p.row]);let E=[],f=[],c=[],h=[];for(let p of a){let R=Se(e.file,p.row),A=(oe,dt,ut=!0)=>h.push({row:p.row,cite:R,ref:$e.test(p.ref)?p.ref:null,code:oe,reason:dt,left_out:ut});if(!$e.test(p.ref)){A("BAD_REF",p.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(d.get(p.ref).length>1){A("DUPLICATE_REF",`ref appears on rows ${d.get(p.ref).join(", ")}`);continue}p.note!==""&&A("NOTE_QUARANTINED",`note quarantined: ${p.note.length} characters withheld from the model; rules unchanged`,!1);let y=p.status.toUpperCase();if(y!=="SUCCESS"&&y!=="FAILED"){A("BAD_STATUS",p.status===""?"no status":`status "${K(p.status)}" is not SUCCESS or FAILED`);continue}if(y==="SUCCESS"){c.push({ref:p.ref,row:p.row,cite:R});continue}let g=p.direction.toUpperCase();if(g!=="OUT"&&g!=="IN"){A("BAD_DIRECTION",p.direction===""?"no direction":`direction "${K(p.direction)}" is not OUT or IN`);continue}let u=p.channel.toUpperCase();if(M.outside_card.includes(u)){A("OUTSIDE_RULE_CARD",`channel ${u} is outside the rule card`);continue}let b=M.channels[u];if(!b){A("UNKNOWN_CHANNEL",p.channel===""?"unknown channel: blank":`unknown channel "${K(p.channel)}"; never guessed`);continue}let w=v(p.date);if(w===null){A("BAD_DATE",p.date===""?"date is blank":`date "${K(p.date)}" is not a valid YYYY-MM-DD date`);continue}let _=re(p.amount);if(_===null||_<=0){A("BAD_AMOUNT",`amount "${K(p.amount)}" is not a positive number`);continue}if(!wt.test(p.bank)){A("BAD_BANK",p.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let S=null;if(p.settled!==""){if(S=v(p.settled),S===null){A("BAD_SETTLED_DATE",`settled_date "${K(p.settled)}" is not a valid YYYY-MM-DD date`);continue}if(S<w){A("SETTLED_BEFORE_TRANSACTION",`settled_date ${p.settled} is before the transaction date ${p.date}`);continue}}let O=0;if(p.comp!==""){let oe=re(p.comp);if(oe===null||oe<0){A("BAD_COMPENSATION_PAID",`compensation_paid "${K(p.comp)}" is not a number of rupees, zero or more`);continue}O=oe}let j=p.bank.replace(/\s+/g," ").toUpperCase(),I=b.owed_to[g];if(I==="FLAG"){A("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(I!=="US"){f.push({ref:p.ref,row:p.row,cite:R,bank:j,direction:g,channel:u,owed_to:I,annex:b.annex,clause:Ie(b),basis:b.basis});continue}let D=gt(w,b);if(b.effective_from&&D<v(b.effective_from)){A("BEFORE_RULE_IN_FORCE",`the deadline ${z(D)} falls before ${b.effective_from}, when ${Ie(b)} came into force`);continue}let W=ue(b)===pe;if(W&&S===null&&g==="IN"){A("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let Z=Math.max(0,(S??o)-D),We=ft(b),ae=Z*We,lt=Math.max(0,ae-O),ct=O>ae?"EXCESS":ae===0?"NOTHING OWED":O===ae?"MATCHED":O===0?"NOT RECEIVED":"SHORT";E.push({ref:p.ref,row:p.row,cite:R,bank:j,direction:g,channel:u,annex:b.annex,clause:Ie(b),law:ue(b),basis:b.basis,date:p.date,deadline_days:b.deadline_days,deadline:z(D),per_day:We,settled_date:S===null?null:p.settled,days_late:Z,earned:ae,received:O,due:lt,principal_stuck:W&&S===null?_:0,amount:_,status:ct,account_last4:/\d{4}$/.test(p.account)?p.account.slice(-4):null})}let T=p=>({earned:p.reduce((R,A)=>R+A.earned,0),received:p.reduce((R,A)=>R+A.received,0),due:p.reduce((R,A)=>R+A.due,0),principal_stuck:p.reduce((R,A)=>R+A.principal_stuck,0)}),C=[...new Set(E.map(p=>p.bank))].sort().map(p=>{let R=E.filter(y=>y.bank===p),A=R.filter(y=>y.due>0);return{bank:p,...T(R),claim_ids:A.map(y=>y.ref),claim_rows:A.map(y=>y.row)}});return{file:e.file,as_of:z(o),as_of_source:r,row_count:a.length,ours:E,not_ours:f,not_failed:c,flags:h,totals:T(E),by_bank:C}}function Q(e){let[t,n]=ie(Math.abs(e)).split("."),a=t.length<=3?t:`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${t.slice(-3)}`;return`${e<0?"-":""}Rs ${a}${n==="00"?"":`.${n}`}`}var Tt="https://cms.rbi.org.in",_t=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,Rt=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),ee=e=>{let t=v(e);return t===null?e:new Date(t*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},St=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function It(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"CARD":return{channel:"CREDIT_CARD_CLOSURE",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function ze(e){let{channel:t,direction:n}=It(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,Rt(e.bank)||"BANK",n,t,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(_t).join(",")}
`}var $t={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report",CARD:"closing your credit card"};function me(e){return e.law==="PROPERTY_DOCS"?"PROPERTY":e.law==="CREDIT_REPORT"?"CREDIT":e.law==="CREDIT_CARD"?"CARD":e.channel==="ATM"?"ATM":e.channel==="NACH_DEBIT_REVOKED"?"MANDATE":e.direction==="IN"?"RECEIVED":"SENT"}function fe(e,t,n,a){let i=M.laws[n.law],o={kind:e,today:t},r=n.settled_date===null;return[`To: The Grievance Redressal Officer, ${n.bank}`,`Date: ${ee(o.today)}`,`Subject: Compensation due under ${i.id.split(",")[0]} (${i.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${ee(n.date)} ${o.kind==="PROPERTY"?"I repaid my loan in full":o.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":o.kind==="CARD"?"I asked you to close my credit card, with no dues outstanding":`${$t[o.kind]} began${n.amount>100?` (amount ${Q(n.amount)})`:""}`}. Under ${i.id.split(",")[0]} dated ${ee(i.date)}, "${i.title}", ${n.law==="FAILED_PAYMENTS"?`Annex row ${n.annex}`:n.annex}, this had to be put right by ${ee(n.deadline)}.`,r?`As of ${ee(o.today)} it still has not been.`:`It was put right on ${ee(n.settled_date)}.`,`That is ${St(n.days_late,"day")} late. At ${Q(n.per_day)} per day the compensation is ${Q(n.earned)}${n.received?`, of which ${Q(n.received)} has been paid`:""}. I request that you credit ${Q(n.due)} to my account${r?`, with ${Q(n.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,i===M.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${Tt}.`,"","Yours faithfully,",a?.name?.trim()||"[Your name]",a?.account?.trim()?`${e==="PROPERTY"?"Loan":e==="CARD"?"Card":e==="CREDIT"?"Complaint":"Account"} number: ${a.account.trim()}`:"[Account or loan number]","","Figures worked out by Copeybara's rule engine from the dates above. Not legal advice."].filter((l,d,E)=>l!==""||E[d-1]!=="").join(`
`)}var ke={date:["date","txn date","transaction date","tran date","value date","value dt","posting date"],narration:["narration","description","particulars","remarks","transaction details","details"],ref:["chq./ref.no.","chq/ref no","ref no","reference","ref no./cheque no.","cheque no","utr","chq no"],debit:["withdrawal amt.","withdrawal","withdrawals","debit","debit amount","dr","withdrawal amount (inr)","withdrawal amt"],credit:["deposit amt.","deposit","deposits","credit","credit amount","cr","deposit amount (inr)","deposit amt"]},Ce=/\b(REV|REVERSAL|REVERSED|RVSL|RETURN|RET|REFUND|RFND|CHARGEBACK)\b/i,kt=/\b(COMPENSATION|COMP|TAT|PENALTY)\b/i,De=e=>e.trim().toLowerCase().replace(/\s+/g," ");function Ne(e){let t=e.trim();if(v(t)!==null)return t;let n=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],a=/^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{2}|\d{4})$/.exec(t),i,o,r;if(a)i=+a[1],o=+a[2],r=+a[3];else if(a=/^(\d{1,2})[\-\s]([A-Za-z]{3})[A-Za-z]*[\-\s,]+(\d{2}|\d{4})$/.exec(t)){if(i=+a[1],o=n.indexOf(a[2].toLowerCase())+1,r=+a[3],!o)return null}else return null;r<100&&(r+=2e3);let l=`${r}-${String(o).padStart(2,"0")}-${String(i).padStart(2,"0")}`;return v(l)===null?null:l}function Ct(e){let t=e.toUpperCase();return/\b(ATW|ATM|NWD|EAW|CASH WDL)\b/.test(t)||/ATM\s*W/.test(t)?"ATM":/\bIMPS\b/.test(t)?"IMPS":/\bUPI\b/.test(t)?/\b(MERCHANT|PAY TO MERCHANT|POS|@(PAYTM|YBL|OKAXIS|RAZORPAY|PAYU)\b.*\b(STORE|SHOP|MART|LTD|PVT)\b)/.test(t)?"UPI_MERCHANT":"UPI_P2P":/\bPOS\b/.test(t)?"POS":/\b(ACH|NACH|ECS)\b/.test(t)?"NACH":"UNKNOWN"}var ce=e=>(e.match(/\d{6,}/g)??[]).sort((t,n)=>n.length-t.length)[0]??"";function q(e,t){let n=Re(e.replace(/^﻿/,"")),a=n.findIndex(u=>u.some(b=>ke.date.includes(De(b)))&&u.some(b=>ke.narration.includes(De(b))));if(a<0)throw new Error("No transaction table found: the statement needs a date column and a narration or description column.");let i=n[a].map(De),o=u=>i.findIndex(b=>ke[u].includes(b)),[r,l,d,E,f]=["date","narration","ref","debit","credit"].map(o);if(E<0||f<0)throw new Error("The statement needs separate withdrawal (debit) and deposit (credit) columns.");let c=[],h=[];n.slice(a+1).forEach((u,b)=>{let w=a+b+2,_=Ne(u[r]??""),S=I=>{let D=(u[I]??"").trim();return D===""?0:re(D)},O=S(E),j=S(f);if(!_){u.some(I=>I.trim())&&h.push({line:w,reason:"no transaction date"});return}if(O===null||j===null){h.push({line:w,reason:"amount is not a number"});return}c.push({line:w,date:_,narration:(u[l]??"").trim(),ref:(d>=0?u[d]??"":"").trim(),debit:O,credit:j})});let T=new Set,C=[],p=[],R=c.filter(u=>u.credit>0&&kt.test(u.narration)&&!Ce.test(u.narration));for(let u of c.filter(b=>b.credit>0&&Ce.test(b.narration))){let b=ce(`${u.ref} ${u.narration}`),w=c.filter(I=>I.debit===u.credit&&!T.has(I.line)&&v(I.date)<=v(u.date)&&!Ce.test(I.narration)),_=b?w.filter(I=>ce(`${I.ref} ${I.narration}`)===b):[],S=(_.length?_:b&&w.some(I=>ce(`${I.ref} ${I.narration}`))?[]:w).sort((I,D)=>v(D.date)-v(I.date))[0];if(!S){p.push(u);continue}T.add(S.line);let O=ce(`${S.ref} ${S.narration}`)||`L${S.line}`,j=R.filter(I=>O&&ce(`${I.ref} ${I.narration}`)===O).reduce((I,D)=>I+D.credit,0);C.push({debit:S,reversal:u,channel:Ct(S.narration),compensation:j,ref:O})}C.sort((u,b)=>u.debit.line-b.debit.line);let A=u=>`"${u.replace(/"/g,'""')}"`,y=`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
`+C.map(u=>[`S${u.ref}`.slice(0,40),u.debit.date,t.replace(/[^A-Za-z ]+/g," ").trim()||"BANK","OUT",u.channel,ie(u.debit.debit),"FAILED",u.reversal.date,u.compensation?ie(u.compensation):""].map(A).join(",")).join(`
`)+`
`,g=c.map(u=>u.date).sort().at(-1)??null;return{lines:c.length,last_date:g,pairs:C,unmatched_reversals:p,skipped:h,csv:y}}var de=e=>Object.fromEntries(Object.entries(e).map(([t,n])=>[t.toLowerCase(),n])),Y=e=>(e==null?"":String(e)).trim(),te=e=>/^(\d{4}-\d{2}-\d{2})/.exec(Y(e))?.[1]??"";function qe(e){let t=de(e);return{type:Y(t.type).toUpperCase(),mode:Y(t.mode).toUpperCase(),amount:Y(t.amount),date:te(t.valuedate)||te(t.transactiontimestamp),narration:Y(t.narration),reference:Y(t.reference),txnId:Y(t.txnid)}}function xe(e,t=""){if(Array.isArray(e))return e.flatMap(o=>xe(o,t));if(!e||typeof e!="object")return[];let n=de(e),a=Y(n.fipid)||t,i=n.transactions&&typeof n.transactions=="object"?de(n.transactions):null;if(i){let o=i.transaction,r=(Array.isArray(o)?o:o?[o]:[]).map(l=>qe(l));return[{masked:Y(n.maskedaccnumber),fip:a,bank:"",from:te(i.startdate)||null,to:te(i.enddate)||null,txns:r}]}return Object.values(n).flatMap(o=>xe(o,a))}function Dt(e){let t=n=>Object.fromEntries([...n.matchAll(/([A-Za-z:]+)\s*=\s*"([^"]*)"/g)].map(a=>[a[1].replace(/^.*:/,""),a[2].replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">")]));return[...e.matchAll(/<(?:\w+:)?Account\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?Account>/g)].map(n=>{let a=de(t(n[1])),i=de(t(/<(?:\w+:)?Transactions\b([^>]*)>/.exec(n[2])?.[1]??"")),o=[...n[2].matchAll(/<(?:\w+:)?Transaction\b([^>]*?)\/?>/g)].map(r=>qe(t(r[1])));return{masked:Y(a.maskedaccnumber),fip:"",bank:"",from:te(i.startdate)||null,to:te(i.enddate)||null,txns:o}})}function Nt(e){let t=e.replace(/^﻿/,"").trim(),n=t.startsWith("<")?Dt(t):xe(JSON.parse(t));if(!n.length)throw new Error("No Account with Transactions found: this does not look like Account Aggregator FI data in the ReBIT deposit schema.");return n}var xt=e=>e.mode==="ATM"&&!/\b(ATM|ATW|NWD|EAW)\b/i.test(e.narration)?`ATM ${e.narration}`:e.mode==="UPI"&&!/\bUPI\b/i.test(e.narration)?`UPI/${e.narration}`:e.narration;function Ot(e){let t=a=>`"${a.replace(/"/g,'""')}"`;return`Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.
${e.txns.filter(a=>a.date&&(a.type==="DEBIT"||a.type==="CREDIT")).map(a=>[a.date,xt(a),a.reference||a.txnId,a.type==="DEBIT"?a.amount:"",a.type==="CREDIT"?a.amount:""].map(t).join(",")).join(`
`)}
`}function Je(e,t){return Nt(e).map(n=>({...q(Ot(n),t),account:n}))}var vt=/(?:INR|Rs\.?|₹)\s*([\d,]+(?:\.\d{1,2})?)/i,Pt=/\b(\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|\d{1,2}[ -](?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[ -,]+\d{2,4})\b/i,Mt=["State Bank of India","SBI","HDFC Bank","ICICI Bank","Axis Bank","Kotak","Bank of Baroda","Punjab National Bank","Yes Bank","IDFC First","Canara Bank","Union Bank"];function Oe(e){return e.replace(/\r/g,"").split(/^\s*-{3,}\s*$|(?=^From:)/m).map(t=>t.trim()).filter(Boolean)}function Lt(e){return/\bATM\b|cash withdrawal/i.test(e)?"ATM WDL":/\bIMPS\b/i.test(e)?"IMPS":/\bUPI\b/i.test(e)?/merchant|store|shop|\bpay to\b/i.test(e)?"UPI MERCHANT":"UPI":/\b(NACH|ACH|ECS)\b|auto-?debit|mandate/i.test(e)?"ACH D-":/\bPOS\b|card (?:payment|purchase)/i.test(e)?"POS":"TXN"}function ve(e,t){let n=Oe(e),a=[],i=null;for(let l of n){i??(i=Mt.find(y=>new RegExp(`\\b${y}\\b`,"i").test(l))??null);let d=l.split(`
`).filter(y=>!/^(From|To|Subject|Date):/i.test(y)).join(" "),E=/\bdebited\b|\bwithdrawn\b|\bspent\b/i.test(d),f=/\bcredited\b|\brefund(?:ed)?\b|\breversed\b/i.test(d),c=vt.exec(d)?.[1],h=Pt.exec(d)?.[1],T=h?Ne(h.replace(/,/g," ").replace(/\s+/g," ")):null;if(!c||!T||E===f)continue;let C=(d.match(/\d{9,}/g)??[]).sort((y,g)=>g.length-y.length)[0]??"",R=`${f&&/revers|refund|returned|credited back|failed/i.test(d)?"REV ":""}${Lt(d)} ${C}`.trim(),A=y=>`"${y.replace(/"/g,'""')}"`;a.push([T,R,C,E?c:"",f?c:""].map(A).join(","))}let o=t?.trim()||i||"My bank";return{...q(`Date,Narration,Ref No,Withdrawal Amt.,Deposit Amt.
${a.join(`
`)}
`,o),emails:n.length,alerts:a.length,ignored:n.length-a.length,bank:i}}var he=`From: Axis Bank Alerts <alerts@axis-demo.example>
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
`;var Bt=30,Ht=90;function Pe(e,t){let n=v(t.as_of),a=new Map;for(let d of[...e].sort((E,f)=>E.id.localeCompare(f.id))){let E=`${d.file}\0${d.file_sha256}\0${d.bank}`;a.set(E,[...a.get(E)??[],d])}let i=[],o=[];for(let d of a.values()){let E=d[0].bank,f=new Map,c=new Map;for(let g of d)for(let u of g.claims)f.set(u.ref,(f.get(u.ref)??0)+u.due),c.set(u.ref,u.received);let h=new Map(t.ours.filter(g=>g.bank===E).map(g=>[g.ref,g]));if(![...f.keys()].some(g=>h.has(g))){o.push(...d.map(g=>g.id));continue}let T=[...f].map(([g,u])=>{let b=h.get(g);if(!b)return{ref:g,claimed:u,paid_since:null,due_now:null,outcome:"NOT_IN_REGISTER"};let w=c.get(g),_=w===void 0?null:Math.max(0,b.received-w);return{ref:g,claimed:u,paid_since:_,due_now:b.due,outcome:b.due<=0?"RECOVERED":_?"PART_PAID":"OUTSTANDING"}}),C=d[0].as_of,p=v(C)+Bt,R=p+Ht,y=T.every(g=>g.outcome==="RECOVERED")?"CLOSED":n<p?"WAITING":n<=R?"ESCALATE":"LAPSED";i.push({bank:E,file:d[0].file,filings:d.map(g=>g.id),filed_on:C,claimed:T.reduce((g,u)=>g+u.claimed,0),paid_since:T.reduce((g,u)=>g+(u.paid_since??0),0),due_now:T.reduce((g,u)=>g+(u.due_now??0),0),lines:T,stage:y,opens:z(p),last_day:z(R),days_left:y==="WAITING"?p-n:y==="ESCALATE"?R-n:null})}let r={ESCALATE:0,WAITING:1,LAPSED:2,CLOSED:3};i.sort((d,E)=>r[d.stage]-r[E.stage]||E.due_now-d.due_now||d.bank.localeCompare(E.bank));let l=d=>i.reduce((E,f)=>E+d(f),0);return{as_of:t.as_of,cases:i,unrelated:o,totals:{claimed:l(d=>d.claimed),paid_since:l(d=>d.paid_since),due_now:l(d=>d.due_now),closed:i.filter(d=>d.stage==="CLOSED").length,to_escalate:i.filter(d=>d.stage==="ESCALATE").length}}}function m(e,t="",n=""){let a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a}var V=(e,t)=>fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});function Ze(e,t,n){let a=(o,r="")=>{let l=m("p",r,o);return t.append(l),l.scrollIntoView({behavior:"smooth",block:"nearest"}),l},i=new EventSource(`/api/runs/${e}/events`);i.onmessage=o=>{let r=JSON.parse(o.data);if(r.type==="started")a(r.mode==="agent"?`Agent run on TrueForge (${r.model}).`:"Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.");else if(r.type==="session")a(`TrueForge session ${r.id}`,"mono");else if(r.type==="tool")a(`\u2192 ${r.name}`,"mono");else if(r.type==="approval")Ft(r,e,t);else if(r.type==="decision")a(r.allow?"\u2713 Allowed":`\u2717 Denied${r.reason?`: ${r.reason}`:""}`,r.allow?"ok":"err"),r.allow&&window.fx?.celebrate();else if(r.type==="done"){i.close();let l=r.cost_usd!=null?` \xB7 model cost $${Number(r.cost_usd).toFixed(4)}`:"";a(r.error?`Stopped: ${r.error}`:`Done in ${Math.round((r.ms??0)/1e3)} s${r.tokens?` \xB7 ${r.tokens.toLocaleString("en-IN")} tokens`:""}${l}. Letters and filings are in the claims desk.`,r.error?"err":"ok"),n?.(r)}}}function Ft(e,t,n){let a=m("div","approve"),i=f=>"\u20B9"+Number(f).toLocaleString("en-IN",{maximumFractionDigits:2}),o=e.name==="file_claim"?`File a claim on ${e.args.bank} for ${i(e.args.amount)}`:e.name==="post_ledger_entry"?`Record ${i(e.args.total)} as money owed to you`:e.name;a.append(m("div","tag","Waiting for your approval"),m("b","",o)),e.name==="file_claim"&&e.args.claim_ids&&a.append(m("small","",`Covers ${e.args.claim_ids.join(", ")}`));let r=m("button","btn ok","Allow"),l=m("button","btn deny","Deny"),d=async f=>{r.setAttribute("disabled",""),l.setAttribute("disabled",""),await V(`/api/runs/${t}/approvals/${e.id}`,{allow:f,reason:f?"":"Declined by the account holder"})};r.onclick=()=>d(!0),l.onclick=()=>d(!1);let E=m("div","actions");E.append(r,l),a.append(E),n.append(a),a.scrollIntoView({behavior:"smooth",block:"nearest"})}var Me=`Statement of account (synthetic data)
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
`;var Le={_note:"Synthetic Account Aggregator FI data (ReBIT deposit schema, JSON as an FIU receives it from an AA fetch). Made-up holder, account and transactions; for the Copeybara demo only.",header:{rid:"sandbox-0001",ts:"2026-12-15T09:00:00+05:30",channelId:"copeybara-sandbox"},body:[{fipId:"SBI-FIP-SANDBOX",custId:"demo@sandbox-aa",consentId:"sandbox-consent-0001",fiObjects:[{linkedAccRef:"sandbox-linked-0001",maskedAccNumber:"XXXXXXXX6620",type:"deposit",version:"1.1",Profile:{Holders:{type:"SINGLE",Holder:[{name:"Meera Joshi",nominee:"REGISTERED",ckycCompliance:!0}]}},Summary:{currentBalance:"162201.00",currency:"INR",balanceDateTime:"2026-12-15T09:00:00+05:30",type:"SAVINGS",branch:"PUNE MAIN",status:"ACTIVE"},Transactions:{startDate:"2026-11-01",endDate:"2026-12-15",Transaction:[{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"102000.00",transactionTimestamp:"2026-11-02T10:10:00+05:30",valueDate:"2026-11-02",txnId:"SBI-SBX-0001",narration:"NEFT/SALARY NOV/KESTREL SOFTWARE",reference:"N306260011822"},{type:"DEBIT",mode:"ATM",amount:"5000.00",currentBalance:"97000.00",transactionTimestamp:"2026-11-05T10:11:00+05:30",valueDate:"2026-11-05",txnId:"SBI-SBX-0002",narration:"ATW-416123XXXXXX7788-SBIN0042-PUNE",reference:"000531442290"},{type:"DEBIT",mode:"UPI",amount:"1200.00",currentBalance:"95800.00",transactionTimestamp:"2026-11-09T10:12:00+05:30",valueDate:"2026-11-09",txnId:"SBI-SBX-0003",narration:"UPI/631309221144/ANITA SHAH/anita@oksbi",reference:"631309221144"},{type:"DEBIT",mode:"CARD",amount:"1899.00",currentBalance:"93901.00",transactionTimestamp:"2026-11-12T10:13:00+05:30",valueDate:"2026-11-12",txnId:"SBI-SBX-0004",narration:"POS 416123XXXXXX7788 CROMA KOREGAON",reference:"000412009812"},{type:"CREDIT",mode:"UPI",amount:"1200.00",currentBalance:"95101.00",transactionTimestamp:"2026-11-14T10:14:00+05:30",valueDate:"2026-11-14",txnId:"SBI-SBX-0005",narration:"UPI/REV/631309221144/ANITA SHAH",reference:"631309221144"},{type:"CREDIT",mode:"ATM",amount:"5000.00",currentBalance:"100101.00",transactionTimestamp:"2026-11-18T10:15:00+05:30",valueDate:"2026-11-18",txnId:"SBI-SBX-0006",narration:"ATM WDL REV 000531442290 PUNE",reference:"000531442290"},{type:"DEBIT",mode:"ATM",amount:"3000.00",currentBalance:"97101.00",transactionTimestamp:"2026-11-21T10:16:00+05:30",valueDate:"2026-11-21",txnId:"SBI-SBX-0007",narration:"ATW-416123XXXXXX7788-SBIN0107-BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"62000.00",currentBalance:"159101.00",transactionTimestamp:"2026-12-01T10:17:00+05:30",valueDate:"2026-12-01",txnId:"SBI-SBX-0008",narration:"NEFT/SALARY DEC/KESTREL SOFTWARE",reference:"N335260019034"},{type:"CREDIT",mode:"ATM",amount:"3000.00",currentBalance:"162101.00",transactionTimestamp:"2026-12-02T10:18:00+05:30",valueDate:"2026-12-02",txnId:"SBI-SBX-0009",narration:"ATM WDL REV 000621993310 BANER",reference:"000621993310"},{type:"CREDIT",mode:"OTHERS",amount:"100.00",currentBalance:"162201.00",transactionTimestamp:"2026-12-04T10:19:00+05:30",valueDate:"2026-12-04",txnId:"SBI-SBX-0010",narration:"TAT COMPENSATION 000621993310",reference:"000621993310"}]}}]}]};var Wt={statement:"\u{1F3E6}",aa:"\u{1F517}",email:"\u2709\uFE0F",loan:"\u{1F3E0}",credit:"\u{1F4CA}",card:"\u{1F4B3}"},X=()=>window.fx,s=e=>document.getElementById(e),x=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},k=e=>"\u20B9"+(e/100).toLocaleString("en-IN",{maximumFractionDigits:2}),ge="ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid",F={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},$=JSON.parse(F.get("copeybara.sources")??"[]"),B=null,J=JSON.parse(F.get("copeybara.filed")??"[]"),N=JSON.parse(F.get("copeybara.filings")??"[]"),ne=!1,G=()=>{F.set("copeybara.sources",JSON.stringify($)),F.set("copeybara.filed",JSON.stringify(J)),F.set("copeybara.filings",JSON.stringify(N))},ot=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(16).padStart(8,"0")},L=()=>{try{return{name:"",email:"",...JSON.parse(F.get("copeybara.me")??"{}")}}catch{return{name:"",email:""}}},we=e=>e.trim().toUpperCase().replace(/\s+/g," "),ye=e=>({name:L().name,account:$.find(t=>t.account&&we(t.label.split(/ · | XX/)[0])===we(e))?.account}),rt=e=>N.some(t=>t.bank===e.bank&&t.claims.some(n=>n.ref===e.ref)),Ae=()=>`${ge}
${$.map(e=>e.rows.trim()).filter(Boolean).join(`
`)}
`,Vt={FAILED_PAYMENTS:"\u{1F3E7}",PROPERTY_DOCS:"\u{1F3E0}",CREDIT_REPORT:"\u{1F4CA}",CREDIT_CARD:"\u{1F4B3}"};function Fe(e,t,n,a){let i=q(e,t);$=$.filter(o=>o.type!=="statement"||o.label.split(" \xB7 ")[0]!==t),$.push({id:`st${Date.now().toString(36)}`,type:"statement",label:`${t} \xB7 ${n} \xB7 ${i.lines} lines, ${i.pairs.length} reversed debits`,rows:i.csv.split(`
`).slice(1).join(`
`),account:a||void 0}),ne=!0,G(),H()}function je(e,t,n){for(let a of Je(e,t)){let i=a.account.masked||"account";$=$.filter(o=>!(o.type==="aa"&&o.label.startsWith(`${t} ${i}`))),$.push({id:`aa${Date.now().toString(36)}`,type:"aa",label:`${t} ${i} \xB7 ${n} \xB7 ${a.lines} transactions, ${a.pairs.length} reversed debits`,rows:a.csv.split(`
`).slice(1).join(`
`),account:a.account.masked||void 0})}ne=!0,G(),H()}function Ue(e,t,n){let a=s(e),i=s(t),o=x();return a.setCustomValidity(a.value&&(a.value<"2015-01-01"||a.value>o)?a.value>o?"This date is in the future.":"That is before 2015. Check the year.":""),i.setCustomValidity(n?"":i.value?i.value<a.value?"This is before the first date. It has to come after.":i.value>o?"This date is in the future.":"":"Pick the date, or tick the box below."),a.form.reportValidity()}function Xe(e,t,n){let a=ve(e,t);if(!a.alerts)return!1;let i=t?.trim()||a.bank||"My bank";return $=$.filter(o=>!(o.type==="email"&&o.label.startsWith(`${i} \xB7 ${n}`))),$.push({id:`em${Date.now().toString(36)}`,type:"email",label:`${i} \xB7 ${n} \xB7 ${a.alerts} alert${a.alerts===1?"":"s"} read, ${a.ignored} skipped, ${a.pairs.length} reversed debit${a.pairs.length===1?"":"s"}`,rows:a.csv.split(`
`).slice(1).join(`
`)}),ne=!0,G(),H(),!0}function Gt(){s("mail-connect").onclick=()=>{s("mail-connect").hidden=!0,s("mail-inbox").hidden=!1,s("mail-list").replaceChildren(...Oe(he).map((t,n)=>{let a=l=>new RegExp(`^${l}:\\s*(.*)$`,"mi").exec(t)?.[1]??"",i=ve(t,"X").alerts>0,o=m("li",i?"hit":"skip");o.style.animationDelay=`${n*70}ms`;let r=m("div");return r.append(m("b","",a("Subject")),m("span","",a("From").replace(/<.*>/,"").trim())),o.append(r,m("time","",a("Date"))),o}))},s("mail-read").onclick=()=>{Xe(he,void 0,"demo inbox"),s("mail-inbox").hidden=!0,s("mail-connect").hidden=!1,s("mail-connect").textContent="Read the demo inbox again",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},s("mail-paste").onclick=()=>{let e=s("mail-text").value,t=e.trim()&&Xe(e,s("mail-bank").value||void 0,"pasted emails");s("mail-why").textContent=t?"":"No debit or credit alert found. An alert needs an amount (INR, Rs or \u20B9), a date and the word debited or credited.",s("mail-why").hidden=!!t,t?s("mail-text").value="":X()?.play("low")}}function be(e,t,n,a,i,o=""){let r=`${e==="loan"?"LN":e==="card"?"CC":"CR"}${Date.now().toString(36).toUpperCase()}`,l=ze({kind:e==="loan"?"PROPERTY":e==="card"?"CARD":"CREDIT",bank:t,date:n,resolved:a,lost:i,today:x()});s(e).reset(),$.push({id:r,type:e,label:`${t} \xB7 ${e==="loan"?i?"loan closed, papers lost":"loan closed":e==="card"?"card closure asked":"credit report complaint"} ${n}${a?`, put right ${a}`:", not put right yet"}`,rows:l.split(`
`)[1].replace('"CHECK-1"',`"${r}"`),account:o?e==="card"?`XXXX XXXX XXXX ${o}`:o:void 0}),ne=!0,G(),H()}function Ye(){if(!$.length)return"Connect a statement or add a loan or complaint to see what you are owed.";try{return le(se("my-money.csv",Ae()),x())}catch(e){if(e instanceof U)return`One of your dates is after today: ${e.message}`;throw e}}function H(){s("sources").replaceChildren(...$.map(c=>{let h=m("li"),T=m("button","x","Remove");return T.onclick=()=>{$=$.filter(C=>C.id!==c.id),G(),H()},h.append(m("span","ic",Wt[c.type]??"\u2022"),m("span","",c.label),T),h})),s("nosources").hidden=$.length>0;let t=c=>$.some(h=>c.includes(h.type));for(let[c,h]of[["p-aa",["aa"]],["p-st",["statement"]],["p-mail",["email"]],["p-docs",["loan","credit","card"]]])document.querySelector(`[data-open="${c}"]`)?.classList.toggle("got",t(h));let n=Ye(),a=s("found");if(typeof n=="string"){tt(0),et($.length?2:1),s("totalsub").textContent=n,a.replaceChildren(),s("file").hidden=!0,s("others").replaceChildren();return}let i=n.ours.filter(c=>c.due>0),o=i.filter(c=>c.settled_date===null).reduce((c,h)=>c+h.per_day,0);tt(n.totals.due),s("totalsub").textContent=i.length?`${i.length} claim${i.length===1?"":"s"} on ${new Set(i.map(c=>c.bank)).size===1?"one bank or lender":`${new Set(i.map(c=>c.bank)).size} banks and lenders`}${o?`, growing by ${k(o)} every day`:""}. Worked out on this device by the rule engine.`:"Nothing owed to you in what you connected. Copeybara never claims money that is someone else's.",a.replaceChildren(...[...new Set(i.map(c=>c.bank))].map(c=>{let h=i.filter(p=>p.bank===c),T=m("div","bank"),C=m("div","bt");C.append(m("b","",c),m("span","amt",k(h.reduce((p,R)=>p+R.due,0)))),T.append(C);for(let p of h)T.append(Kt(p));return T}));let r=s("others"),l=n.not_ours.map(c=>`${c.ref}: ${c.channel.replace(/_/g," ").toLowerCase()} on ${c.bank}, owed to ${c.owed_to==="PAYEE"?"the person you paid":c.owed_to==="PAYER"?"the payer":"no one the rule names"} (${c.clause}). Not claimed.`),d=n.flags.filter(c=>c.left_out).map(c=>`${c.ref??"a row"}: ${c.code==="UNKNOWN_CHANNEL"?"the statement does not say enough to tell which rule applies (for an auto-debit: was the mandate cancelled first?). Not claimed.":c.reason}`),E=n.ours.filter(c=>c.due===0).map(c=>`${c.ref}: put right in time or already paid. Nothing owed.`);r.replaceChildren(...[...l,...d,...E].map(c=>m("li","",c))),s("others-w").hidden=!r.children.length,s("file").hidden=!i.length;let f=B?i:i.filter(c=>!rt(c));et(J.length||N.length?3:i.length||$.length?2:1),s("file-go").textContent=f.length?`File ${f.length} claim${f.length===1?"":"s"} with Copeybara`:"\u2713 All claims filed",s("file-go").toggleAttribute("disabled",!f.length),!B&&N.length&&!s("run").children.length&&s("run").append(it()),s("file-note").textContent=B?`${B.model?`The agent runs on TrueForge (${B.model}).`:"TrueForge is not running, so the tools run in order with no model."} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`:"Copey's agent runs on a model through the TrueFoundry AI Gateway, which TrueForge is built on; the rule engine decides every rupee. One claim per bank, each waiting for your Allow. Demo: claims go to a mock grievance desk, never a real bank.",Ee()}function et(e){["fl1","fl2","fl3"].forEach((t,n)=>{let a=document.getElementById(t);a&&(a.classList.toggle("on",n===e-1),a.classList.toggle("done",n<e-1))})}var Be=0;function tt(e){let t=s("total");if(e===Be){t.textContent=k(e);return}let n=Be,a=performance.now(),i=matchMedia("(prefers-reduced-motion: reduce)").matches;if(e>n&&(ne?setTimeout(()=>X()?.celebrate(),500):X()?.play("coin")),ne=!1,Be=e,i){t.textContent=k(e);return}let o=r=>{let l=Math.min(1,(r-a)/900),d=1-Math.pow(1-l,3);t.textContent=k(Math.round((n+(e-n)*d)/100)*100),l<1?requestAnimationFrame(o):t.textContent=k(e)};requestAnimationFrame(o)}function Kt(e){let t=M.laws[e.law],n=m("div","claim"),a=e.settled_date===null,i=m("div","ch");i.append(m("span","ic",Vt[e.law]??"\u2022"),m("b","",`${t.name}`),m("span","amt",k(e.due))),n.append(i),n.append(m("p","",`${e.ref} \xB7 started ${e.date}, deadline ${e.deadline} \xB7 ${e.days_late} days late \xD7 ${k(e.per_day)}${e.received?`, less ${k(e.received)} paid`:""}${a?" \xB7 still open":""}`)),a&&n.append(m("span","grow",`+${k(e.per_day)} a day`));let o=m("button","link","Letter"),r=m("pre","letter",fe(me(e),x(),e,ye(e.bank)));r.hidden=!0,o.onclick=()=>{r.hidden=!r.hidden};let l=m("button","link","Copy");l.onclick=async()=>{try{await navigator.clipboard.writeText(r.textContent??""),l.textContent="Copied"}catch{r.hidden=!1}};let d=m("div","acts");return d.append(o,l),n.append(d,r),n.append(m("small","basis",`${e.clause} \xB7 ${t.id.split(",")[0]} \xB7 source ${e.cite}`)),n}function zt(){let e=Ye();if(typeof e=="string")return;let t=e.ours.filter(y=>y.due>0&&!rt(y)),n=s("run");n.replaceChildren(),s("file-go").setAttribute("disabled","");let a=Ae(),i=`my-money-${x()}.csv`,o=ot(a),r=[...new Set(t.map(y=>y.bank))],l=new Map,d=L(),E=y=>new Promise(g=>setTimeout(g,matchMedia("(prefers-reduced-motion: reduce)").matches?0:y)),f=(y,g="")=>{let u=m("p",g,y);return n.append(u),u.scrollIntoView({behavior:"smooth",block:"nearest"}),u},c=m("div","trace");n.append(c);let h=async(y,g,u,b=380)=>{let w=m("div");w.append(m("span","t",`\u25B8 ${y}`),m("span","k",`(${g})`)),c.append(w),w.scrollIntoView({behavior:"smooth",block:"nearest"}),X()?.play("tick"),await E(b);let _=m("div","ok2",`  \u21B3 ${u}`);c.append(_),await E(160)},T=0,C=0,p=()=>{T&&(f(`Filed ${T} claim${T===1?"":"s"} for ${k(C)}. Copey tracks ${T===1?"it":"them"} below.`,"ok"),n.append(it())),H()},R=async(y,g,u,b)=>{if(!d.email){await h("send_copy","no email","add your email above to get a copy of each claim");return}let w=b.map(_=>fe(me(_),x(),_,ye(g)));try{let _=await V("/api/claim",{email:d.email,id:y,bank:g,amount:k(u),letters:w});await h("send_copy",`to: "${d.email}"`,_.ok?`emailed: claim ${y} with ${w.length} letter${w.length===1?"":"s"}`:_.status===404?"email needs the hosted site; the letters are in the report":"email not sent; the letters are in the report",120)}catch{await h("send_copy",`to: "${d.email}"`,"offline: the letters are in the report",120)}},A=async y=>{if(y>=r.length)return p();let g=r[y],u=t.filter(D=>D.bank===g),b=u.reduce((D,W)=>D+W.due,0),w=ye(g).account;await h("draft_letter",`bank: "${g}", claims: ${u.length}`,`${u.length} letter${u.length===1?"":"s"} citing ${[...new Set(u.map(D=>D.clause))].join(", ")}, signed ${d.name||"[your name]"}${w?`, a/c ${w}`:""}`);let _=m("div","approve");_.append(m("div","tag","Waiting for your approval \xB7 file_claim"),m("b","",`File a claim on ${g} for ${k(b)}`),m("small","",`Covers ${u.map(D=>D.ref).join(", ")} \xB7 letter cites ${u[0].clause}${w?` \xB7 account ${w}`:""}`)),l.get(g)&&_.append(m("p","why-agent",`Copey: \u201C${l.get(g)}\u201D`));let S=m("button","btn ok","Allow"),O=m("button","btn deny","Deny");S.dataset.sound="coin",O.dataset.sound="low";let j=async D=>{if(I.replaceWith(m("div",`decided ${D?"yes":"no"}`,D?"Allowed":"Denied")),D){let W=`CPY-${String(N.length+1).padStart(4,"0")}`;await h("file_claim",`bank: "${g}", amount: ${b/100}`,`accepted by the grievance desk \xB7 claim ${W}`),N.push({id:W,file:i,file_sha256:o,as_of:x(),bank:g,amount:b,claims:u.map(Z=>({ref:Z.ref,row:Z.row,due:Z.due,received:Z.received})),recorded_at:new Date().toISOString()}),G(),T+=u.length,C+=b,f(`\u2713 Filed with ${g}'s grievance desk \xB7 claim ${W}`,"ok"),X()?.celebrate(),await R(W,g,b,u)}else f(`\u2717 Not filed with ${g}. You can still send the letter yourself.`,"err");A(y+1)};S.onclick=()=>j(!0),O.onclick=()=>j(!1);let I=m("div","actions");I.append(S,O),_.append(I),n.append(_),_.scrollIntoView({behavior:"smooth",block:"nearest"})};(async()=>{let y=a.trim().split(`
`).length-1;await h("read_register",`file: "${i}"`,`${y} payment${y===1?"":"s"} from ${$.length} source${$.length===1?"":"s"}`),await h("scan",`as_of: "${x()}"`,`${t.length} owed to you, ${e.not_ours.length} owed to someone else, ${e.flags.filter(b=>b.left_out).length} flagged \xB7 rule engine, not the model`,520);let g=m("div");g.append(m("span","t","\u25B8 agent"),m("span","k","(model on the TrueFoundry AI Gateway, thinking\u2026)")),c.append(g);let u=null;try{let b=await V("/api/agent",{as_of:x(),not_ours:e.not_ours.length,flags:e.flags.filter(w=>w.left_out).length,claims:t.map(w=>({bank:w.bank,ref:w.ref,rule:M.laws[w.law].name,clause:w.clause,days_late:w.days_late,due_inr:w.due/100}))});b.ok&&(u=await b.json())}catch{}if(g.remove(),u&&u.proposals?.length){let b=m("div");b.append(m("span","t","\u25B8 agent"),m("span","k",`(${u.model.split("/").pop()} via TrueFoundry AI Gateway \xB7 ${(u.ms/1e3).toFixed(1)} s \xB7 ${u.usage.prompt_tokens+u.usage.completion_tokens} tokens)`)),c.append(b);for(let w of u.steps){let _=w.tool==="propose_filing"?`bank: "${String(w.args.bank)}"`:(w.tool==="finish",""),S=w.result;await h(`  ${w.tool}`,_,w.tool==="read_findings"?`${S.banks} bank${S.banks===1?"":"s"} owe you \xB7 ${S.owed_to_someone_else} owed to someone else \xB7 ${S.flagged} flagged`:w.tool==="propose_filing"?S.ok?`\u20B9${Number(S.amount_inr).toLocaleString("en-IN")} from the engine \xB7 waiting for your Allow`:String(S.error):"done",200)}for(let w of u.proposals)l.set(w.bank,w.reason);r=[...u.proposals.map(w=>w.bank).filter(w=>r.includes(w)),...r.filter(w=>!u.proposals.some(_=>_.bank===w))],u.summary&&f(`Copey: ${u.summary}`,"agent-say")}else await h("group_by_bank","",r.map(b=>`${b} ${k(t.filter(w=>w.bank===b).reduce((w,_)=>w+_.due,0))}`).join(" \xB7 "));A(0)})()}function it(){let e=m("div","acts-row"),t=m("button","btn","Open claim report");t.onclick=qt;let n=m("button","btn alt","See the tracker");return n.onclick=()=>s("tracker").scrollIntoView({behavior:"smooth",block:"center"}),e.append(t,n),e}var P=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function qt(){let e=Ye(),t=typeof e=="string"?[]:e.ours,n=new Map(t.map(l=>[`${l.bank}\0${l.ref}`,l])),a=N.reduce((l,d)=>l+d.amount,0),i=N.map(l=>{let d=l.claims.map(f=>n.get(`${l.bank}\0${f.ref}`)).filter(f=>!!f),E=new Date(Date.parse(l.as_of)+30*864e5).toISOString().slice(0,10);return`<section><header><div><small>${P(l.id)} \xB7 filed ${P(l.as_of)}</small><h2>${P(l.bank)}</h2></div><b>${k(l.amount)}</b></header>
      <table><tr><th>Payment</th><th>Rule</th><th>Dates</th><th>Sum</th></tr>${d.map(f=>`<tr><td>${P(f.ref)}</td><td>${P(M.laws[f.law].name)}<br><small>${P(f.clause)} \xB7 ${P(M.laws[f.law].id.split(",")[0])}</small></td><td>started ${P(f.date)}<br>deadline ${P(f.deadline)}<br>${f.days_late} days late</td><td>${k(f.due)}<br><small>${f.days_late} \xD7 ${k(f.per_day)}${f.received?`, less ${k(f.received)} paid`:""}</small></td></tr>`).join("")}</table>
      <p class="next">The bank has 30 days. Not paid by ${P(E)}? Take it to the RBI Ombudsman, free, at https://cms.rbi.org.in.</p>
      ${d.map(f=>`<pre>${P(fe(me(f),l.as_of,f,ye(l.bank)))}</pre>`).join("")}</section>`}).join(""),o=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copeybara claim report</title><style>
  body{font:15px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;color:#12281e;background:#f4f8f3;margin:0;padding:32px 18px}main{max-width:820px;margin:0 auto}
  .top{background:linear-gradient(170deg,#173d2a,#0b1a12);color:#fff;border-radius:22px;padding:24px 26px;display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap}
  .top small{color:#c4fa4f;letter-spacing:.17em;text-transform:uppercase;font-size:11px;font-weight:700}.top h1{margin:6px 0 0;font-size:30px;letter-spacing:-.04em}.top b{font-size:40px;color:#c4fa4f;letter-spacing:-.05em}
  section{background:#fff;border:1px solid #dae7db;border-radius:20px;padding:20px;margin-top:16px}header,table,.next,pre{break-inside:avoid}header{display:flex;justify-content:space-between;align-items:baseline}header h2{margin:2px 0 8px;font-size:20px}header b{font-size:22px;color:#15553a}
  small{color:#476455}table{width:100%;border-collapse:collapse;font-size:13.5px}th{text-align:left;color:#476455;font-weight:600;border-bottom:1px solid #dae7db;padding:6px}td{border-bottom:1px solid #eef3ed;padding:8px 6px;vertical-align:top}
  pre{white-space:pre-wrap;font:12.5px/1.55 ui-monospace,Menlo,monospace;background:#fbfdfa;border:1px solid #dae7db;border-radius:12px;padding:12px;margin:12px 0 0}.next{background:#fcf3e3;color:#865119;border-radius:12px;padding:8px 12px;font-size:13.5px}
  .bar{display:flex;gap:8px;margin:14px 0}.bar button{font:inherit;font-weight:650;border:0;border-radius:999px;padding:10px 18px;background:#15553a;color:#fff;cursor:pointer}
  footer{color:#476455;font-size:12px;margin-top:18px}.who{color:#cfe0d4;font-size:14px;margin-top:4px}@page{size:A4;margin:0}@media print{body{background:#fff;padding:14mm 12mm}.bar{display:none}.top,section,.next{-webkit-print-color-adjust:exact;print-color-adjust:exact}section{border-color:#dae7db}}
  </style></head><body><main><div class="top"><div><small>Copeybara claim report</small><h1>${N.length} claim${N.length===1?"":"s"} on ${new Set(N.map(l=>l.bank)).size} bank${new Set(N.map(l=>l.bank)).size===1?"":"s"}</h1>${L().name?`<div class="who">For ${P(L().name)}${L().email?` \xB7 ${P(L().email)}`:""} \xB7 ${P(x())}</div>`:""}</div><b>${k(a)}</b></div>
  <div class="bar"><button onclick="print()">Save as PDF</button></div>${i}
  <footer>Every sum was worked out by Copeybara's rule engine from the rows cited. Demo: claims go to a mock grievance desk and sample data is synthetic. Not legal advice. Made ${P(new Date().toLocaleString("en-IN"))}.</footer></main></body></html>`;window.open(URL.createObjectURL(new Blob([o],{type:"text/html"})),"_blank")||alert("Allow pop-ups for this site to open the report.")}async function Jt(){if(!B)return zt();let e=s("run");e.replaceChildren(),s("file-go").setAttribute("disabled","");let t=`me-${x()}-${Date.now().toString(36)}.csv`,n=await V("/api/inputs",{name:t,text:Ae()}),a=await n.json();if(!n.ok){e.append(m("p","err",a.error));return}let i=await V("/api/runs",{file:a.file,as_of:x(),mode:B?.model?"agent":"tools"}),o=await i.json();if(!i.ok){e.append(m("p","err",o.error));return}Ze(o.id,e,()=>{J=[...new Set([...J,a.file])],G(),Ee();let r=m("div","acts-row"),l=m("a","btn","Open the claims desk");l.href="/desk/",l.target="_blank";let d=m("button","btn alt","See the tracker");d.onclick=()=>s("tracker").scrollIntoView({behavior:"smooth",block:"center"}),r.append(l,d),e.append(r)})}var Zt=["Filed","Bank has 30 days","Ombudsman open","Paid"];async function Ee(){if(s("later-w").hidden=!(B?J.length:N.length),!B)return Qt();let e=s("tracker"),t=JSON.parse(F.get("copeybara.later")??"null"),n=t?.file??J.at(-1);if(!n){e.replaceChildren(m("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let a=t?t.as_of:x(),i=await fetch(`/api/followup?file=${encodeURIComponent(n)}${a?`&as_of=${a}`:""}`),o=await i.json();if(o.stop||!i.ok){e.replaceChildren(m("p","err",o.stop??o.error));return}st(o,!!t)}function Qt(){let e=s("tracker");if(!N.length){e.replaceChildren(m("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let t=JSON.parse(F.get("copeybara.laterLocal")??"null");try{st(Pe(N,le(se("my-money.csv",t?.csv??Ae()),t?.as_of??x())),!!t)}catch(n){e.replaceChildren(m("p","err",n instanceof U?n.message:"These records could not be read."))}}function st(e,t){let n=s("tracker"),a=e.cases??[];if(!a.length){n.replaceChildren(m("p","hint","No filed claim matches these records yet."));return}let i=m("p","hint",`As of ${e.as_of}${t?", read from your newer statement":""}: ${k(e.totals.paid_since)} paid since filing, ${k(e.totals.due_now)} still owed.`);n.replaceChildren(i,...a.map(o=>{let r=o.stage==="CLOSED"?3:o.stage==="ESCALATE"||o.stage==="LAPSED"?2:1,l=m("div",`case ${o.stage.toLowerCase()}`),d=m("div","bt");d.append(m("b","",o.bank),m("span","amt",o.stage==="CLOSED"?"Paid":`${k(o.due_now)} owed`));let E=m("ol","steps");return Zt.forEach((f,c)=>E.append(m("li",c<r?"done":c===r?"now":"",f))),l.append(d,E,m("p","",`Filed ${o.filed_on} (${o.filings.join(", ")}) \xB7 claimed ${k(o.claimed)} \xB7 paid since ${k(o.paid_since)}. ${o.stage==="WAITING"?`Ombudsman route opens ${o.opens}.`:o.stage==="ESCALATE"?`Take it to the RBI Ombudsman, free, at cms.rbi.org.in by ${o.last_day}.`:o.stage==="LAPSED"?"The Ombudsman window has passed.":"Closed."}`)),l}))}async function nt(e){let t=(c,h="hint")=>{s("later-note").className=h,s("later-note").textContent=c,s("later-note").hidden=!1},n;try{n=q(e,"BANK")}catch(c){t(c.message,"err"),X()?.play("low");return}let a=new Set(n.pairs.map(c=>c.ref)),i=B?[]:N,o=i.find(c=>c.claims.some(h=>a.has(h.ref)||a.has(h.ref.replace(/^S/,""))))?.bank??$.find(c=>c.type==="statement")?.label.split(" \xB7 ")[0]??i[0]?.bank??"BANK";n=q(e,o);let r=$.filter(c=>we(c.label.split(/ · | XX/)[0])!==we(o)).map(c=>c.rows),l=[...n.csv.split(`
`).slice(1).filter(Boolean),...r];if(t(`Read ${n.lines} lines from ${o}, up to ${n.last_date??"today"}.`),!B){F.set("copeybara.laterLocal",JSON.stringify({csv:`${ge}
${l.join(`
`)}
`,as_of:n.last_date??x()})),Ee(),s("tracker").scrollIntoView({behavior:"smooth",block:"center"});let c=(()=>{try{return Pe(N,le(se("later.csv",`${ge}
${l.join(`
`)}
`),n.last_date??x()))}catch{return null}})();c&&c.totals.paid_since>0&&X()?.celebrate();return}let d=`me-later-${Date.now().toString(36)}.csv`,E=await V("/api/inputs",{name:d,text:`${ge}
${l.join(`
`)}
`}),f=await E.json();if(!E.ok){t(f.error,"err");return}F.set("copeybara.later",JSON.stringify({file:f.file,as_of:n.last_date})),Ee()}function He(e,t){let n=e.files?.[0];n&&(e.value="",n.text().then(t).catch(a=>alert(a.message)))}function en(){let e=c=>{for(let h=1;h<=4;h++)s(`aa-${h}`).hidden=h!==c;c===3&&a()},t=()=>s("aa-bank").value,n=()=>`XXXXXXXX${parseInt(ot(`${L().email||s("aa-email").value}|${t()}`).slice(0,6),16)%9e3+1e3}`,a=()=>{s("aa-holder").textContent=L().name||"You",s("aa-acct").textContent=`${t()} savings ${n()}`},i=()=>{let c=JSON.parse(JSON.stringify(Le)),h=c.body[0].fiObjects[0];return h.maskedAccNumber=n(),L().name&&(h.Profile.Holders.Holder[0].name=L().name),c.body[0].fipId=`${t().replace(/\W+/g,"-").toUpperCase()}-FIP`,JSON.stringify(c)},o=null,r=!1,l=(c,h)=>{s(c).textContent=h,s(c).hidden=!h,h&&X()?.play("low")},d=async()=>{let c=s("aa-email").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c)){l("aa-why","Enter your email address."),s("aa-email").focus();return}l("aa-why",""),s("aa-otp").setAttribute("disabled",""),s("aa-otp").textContent="Sending\u2026";try{let h=await V("/api/otp",{action:"send",email:c}),T=h.headers.get("content-type")?.includes("json")?await h.json():null;if(h.ok&&T?.token)o=T.token,r=!1,s("aa-sent").textContent=`Code sent to ${c}. Check your inbox (and spam). It expires in 10 minutes.`;else if(T?.error&&h.status!==404&&h.status!==503){l("aa-why",T.error);return}else r=!0,s("aa-sent").textContent="Email codes need the hosted site. Here, any 6 digits will do.";e(2),s("aa-code").focus()}catch{r=!0,s("aa-sent").textContent="Offline: any 6 digits will do.",e(2)}finally{s("aa-otp").removeAttribute("disabled"),s("aa-otp").textContent="Send code"}};s("aa-otp").onclick=d;let E=()=>{r=!0,s("aa-code").value="246810",s("aa-sent").textContent="Demo code 246810 filled in. Tap Verify.",l("aa-why",""),l("aa-why2",""),e(2),s("aa-verify").focus()};s("aa-demo1").onclick=E,s("aa-demo2").onclick=E,s("aa-email").onkeydown=c=>{c.key==="Enter"&&d()},s("aa-back").onclick=()=>{e(1),s("aa-code").value="",l("aa-why2","")};let f=async()=>{let c=s("aa-code").value.trim();if(!/^\d{6}$/.test(c)){l("aa-why2","Enter the 6-digit code."),s("aa-code").focus();return}if(!r){s("aa-verify").setAttribute("disabled","");try{let T=await(await V("/api/otp",{action:"verify",token:o,code:c})).json();if(!T.ok){l("aa-why2",T.error??"That code is not right.");return}}catch{l("aa-why2","Could not check the code. Try again.");return}finally{s("aa-verify").removeAttribute("disabled")}}l("aa-why2",""),X()?.play("tick"),e(3)};s("aa-verify").onclick=f,s("aa-code").onkeydown=c=>{c.key==="Enter"&&f()},s("aa-deny").onclick=()=>{e(1),s("aa-code").value=""},s("aa-allow").onclick=()=>{e(4);let c=s("aa-4"),h=["Consent approved",`Statement requested from ${t()}`,`Account ${n()} received${L().name?`, holder ${L().name}`:""}`,"Read on this device and checked against the RBI rule card"];c.replaceChildren(),h.forEach((T,C)=>setTimeout(()=>{c.lastElementChild?.classList.add("done"),c.append(m("li","",T)),X()?.play("tick"),C===h.length-1&&setTimeout(()=>{c.lastElementChild?.classList.add("done"),je(i(),t(),"Account Aggregator, test account"),setTimeout(()=>{e(1),s("aa-code").value="",document.querySelector("#found")?.scrollIntoView({behavior:"smooth",block:"start"})},900)},600)},C*550))}}async function at(){let e=s("demo-cap"),t=r=>new Promise(l=>setTimeout(l,r)),n=r=>{e.textContent=r,e.hidden=!1,e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")};$=[],N=[],J=[],s("run").replaceChildren(),G(),H(),s("connect").scrollIntoView({behavior:"smooth",block:"start"});let a=r=>{for(let l of document.querySelectorAll(".panel"))l.hidden=l.id!==r;for(let l of document.querySelectorAll(".tile"))l.classList.toggle("on",l.dataset.open===r)};n("1 of 4 \xB7 Account Aggregator: consent approved, SBI sends the statement"),a("p-aa"),await t(1400),je(JSON.stringify(Le),"SBI","Account Aggregator, sandbox"),await t(1800),n("2 of 4 \xB7 A bank statement: HDFC, downloaded from net banking"),a("p-st"),await t(1200),Fe(Me,"HDFC Bank","sample statement, Nov to Dec 2026"),await t(1800),n("3 of 4 \xB7 Email: Axis Bank alerts, read for debits that came back late"),a("p-mail"),await t(1200),Xe(he,void 0,"demo inbox"),await t(1800),n("4 of 4 \xB7 A loan closed 52 days ago, papers back only last week"),a("p-docs"),await t(1200);let i=new Date(x()),o=r=>{let l=new Date(i);return l.setDate(l.getDate()-r),l.toISOString().slice(0,10)};be("loan","Bajaj Finance",o(52),o(6),!1,"P400PLN81726354"),await t(1600),a(""),n("Your turn: file the claims. Each one waits for your Allow."),s("file-go").classList.add("nudge"),s("file").scrollIntoView({behavior:"smooth",block:"center"}),s("file-go").addEventListener("click",()=>{s("file-go").classList.remove("nudge"),e.hidden=!0},{once:!0})}function tn(){let e=o=>s("st-bank").value.trim().replace(/\s+/g," ")||o;s("st-file").onchange=o=>He(o.target,r=>{if(!s("st-bank").value.trim()){s("st-bank").classList.add("bad"),s("st-bank").focus(),X()?.play("low"),s("st-bank-why").hidden=!1;return}try{Fe(r,e("My bank"),"uploaded statement",s("st-acct").value.trim())}catch(l){alert(l.message)}}),s("st-bank").oninput=()=>{s("st-bank").classList.remove("bad"),s("st-bank-why").hidden=!0},s("st-sample").onclick=()=>Fe(Me,e("HDFC Bank"),"sample statement, Nov to Dec 2026",s("st-acct").value.trim()||"50100412345678"),s("loan").onsubmit=o=>{if(o.preventDefault(),!Ue("ln-date","ln-done",s("ln-open").checked))return;let r=l=>s(l).value.trim();be("loan",r("ln-bank"),r("ln-date"),s("ln-open").checked?"":r("ln-done"),s("ln-lost").checked,r("ln-acct"))},s("card").onsubmit=o=>{if(o.preventDefault(),!Ue("cc-date","cc-done",s("cc-open").checked))return;let r=l=>s(l).value.trim();be("card",r("cc-bank"),r("cc-date"),s("cc-open").checked?"":r("cc-done"),!1,r("cc-acct"))};for(let o of document.querySelectorAll(".tile"))o.onclick=()=>{let r=o.dataset.open,l=!s(r).hidden;for(let d of document.querySelectorAll(".panel"))d.hidden=!0;for(let d of document.querySelectorAll(".tile"))d.classList.remove("on");l||(s(r).hidden=!1,o.classList.add("on"))};let t=L();s("me-name").value=t.name,s("me-email").value=t.email,t.email&&(s("aa-email").value=t.email);let n=()=>{F.set("copeybara.me",JSON.stringify({name:s("me-name").value.trim(),email:s("me-email").value.trim()})),H()};s("me-name").onchange=n,s("me-email").onchange=()=>{n(),s("aa-email").value||(s("aa-email").value=L().email)},en(),Gt();let a=o=>{let r=new Date(x());return r.setDate(r.getDate()-o),r.toISOString().slice(0,10)},i={loan:[["ln-bank","Bajaj Finance"],["ln-acct","P400PLN81726354"],["ln-date",a(52)],["ln-done",a(6)]],credit:[["cr-bank","CIBIL"],["cr-acct","DSP2611048823"],["cr-date",a(45)]],card:[["cc-bank","Axis Bank"],["cc-acct","4417"],["cc-date",a(20)],["cc-done",a(3)]]};for(let o of document.querySelectorAll("[data-example]"))o.onclick=()=>{let r=o.dataset.example;for(let[l,d]of i[r]){let E=s(l);E.value=d,E.setCustomValidity("")}r==="credit"&&(s("cr-open").checked=!0)};for(let o of["ln-date","ln-done","cr-date","cr-done","cc-date","cc-done"]){let r=s(o);r.min="2015-01-01",r.max=x(),r.oninput=()=>r.setCustomValidity("")}s("aa-file").onchange=o=>He(o.target,r=>{try{je(r,"My bank","Account Aggregator file")}catch(l){alert(l.message)}}),s("credit").onsubmit=o=>{if(o.preventDefault(),!Ue("cr-date","cr-done",s("cr-open").checked))return;let r=l=>s(l).value.trim();be("credit",r("cr-bank"),r("cr-date"),s("cr-open").checked?"":r("cr-done"),!1,r("cr-acct"))},s("file-go").onclick=Jt,s("demo").onclick=()=>{at()},new URLSearchParams(location.search).has("demo")&&setTimeout(at,600),s("later-file").onchange=o=>He(o.target,nt),s("later-sample").onclick=()=>nt(Qe),s("reset").onclick=()=>{$=[],J=[],N=[],s("run").replaceChildren();try{localStorage.removeItem("copeybara.later"),localStorage.removeItem("copeybara.laterLocal")}catch{}G(),H()},s("quick").href=location.pathname.endsWith("/")?"../check/":"/check",fetch("/api/status").then(o=>o.ok?o.json():null).then(o=>{B=o&&"max_rows"in o?{model:o.model}:null,H()}).catch(()=>H()),H()}tn();})();
