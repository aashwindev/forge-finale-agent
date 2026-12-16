/* Harjana phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */
"use strict";(()=>{var ve=`{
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
`,ee=()=>ve;var ge=(...e)=>e.filter(Boolean).join("/"),te=ge;var we=2e3;function ne(e){let t=[],n=[],a="",o=!1;for(let s=0;s<e.length;s++){let r=e[s];o?r==='"'&&e[s+1]==='"'?(a+='"',s++):r==='"'?o=!1:a+=r:r==='"'?o=!0:r===","?(n.push(a),a=""):r===`
`||r==="\r"?(r==="\r"&&e[s+1]===`
`&&s++,n.push(a),a="",n.some(c=>c.trim()!=="")&&t.push(n),n=[]):a+=r}return n.push(a),n.some(s=>s.trim()!=="")&&t.push(n),t}function W(e){if(e==null)return null;let t=String(e).trim().replace(/^(INR|Rs\.?|₹)\s*/i,"").replace(/[,\s₹]/g,""),n=!1;if(/^\(.*\)$/.test(t)&&(n=!0,t=t.slice(1,-1)),t.startsWith("-")&&(n=!n,t=t.slice(1)),!/^\d+(\.\d{1,2})?$/.test(t))return null;let[a,o=""]=t.split("."),s=Number(a)*100+Number(o.padEnd(2,"0"));return n?-s:s}function V(e){let t=e<0?"-":"",n=Math.abs(e);return`${t}${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`}function ae(e,t){let[n,...a]=ne(t);if(!n)throw new Error(`${e} is empty.`);if(a.length>we)throw new Error(`${e} has ${a.length} rows; the limit is ${we}.`);let o=n.map(c=>c.trim()),s=c=>a.some(p=>(p[c]??"").trim()!=="");for(;o.length&&o.at(-1)===""&&!s(o.length-1);)o.pop();if(!o.length)throw new Error(`${e} has no header row.`);let r=o.length===1&&[[";","semicolons"],["	","tabs"]].find(([c])=>o[0].split(c).length>=3);if(r)throw new Error(`${e} is separated by ${r[1]}, not commas. Save it as "CSV (comma delimited)" and run again.`);return o.forEach((c,p)=>{if(c==="")throw new Error(`${e}: column ${p+1} has no name in the header row.`);if(o.indexOf(c)!==p)throw new Error(`${e}: the header has two columns named "${c}".`)}),a.forEach((c,p)=>{if(c.length>n.length||c.slice(o.length).some(l=>l.trim()!==""))throw new Error(`${re(e,p+1)} has more cells than the header has columns (${o.length}). Check for an unquoted comma.`)}),{file:e,header:o,rows:a}}var re=(e,t)=>`${e}#row=${t}`;var x=JSON.parse(ee(te("","data/rule-card.json"),"utf8")),Q="FAILED_PAYMENTS",J=e=>e.law??Q,Le=e=>(e.per_day_inr??x.compensation_per_day_inr)*100,oe=e=>J(e)===Q?`Annex ${e.annex}`:`${x.laws[J(e)].id.split(",")[0]} ${e.annex}`,be={ref:["ref","utr","rrn","reference"],date:["date","txn_date","transaction date"],bank:["bank"],direction:["direction","dr/cr","in/out"],channel:["channel"],amount:["amount","amount_inr"],status:["status"],settled_date:["settled_date","settled date","reversal_date","credited on"],compensation_paid:["compensation_paid","compensation paid"],account:["account","account_no"],note:["note","notes","remarks"]},Ue=["ref","date","bank","direction","channel","amount","status","settled_date","compensation_paid"],D=class extends Error{},ie=/^[A-Za-z0-9\-_/]{1,40}$/,He=/^[A-Za-z ]{1,40}$/,Fe=/^[A-Za-z0-9_ \-/.]{1,40}$/,M=e=>Fe.test(e)?e:"[withheld]",Ye=e=>e.trim().toLowerCase().replace(/\s+/g," ");function A(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return null;let[n,a,o]=[Number(t[1]),Number(t[2]),Number(t[3])],s=new Date(Date.UTC(n,a-1,o));return s.getUTCFullYear()!==n||s.getUTCMonth()!==a-1||s.getUTCDate()!==o?null:Math.round(s.getTime()/864e5)}var K=e=>new Date(e*864e5).toISOString().slice(0,10);function Be(e){let t=new Map;for(let[o,s]of Object.entries(be))for(let r of s)t.set(r,o);let n={};e.header.forEach((o,s)=>{let r=t.get(Ye(o));if(r){if(r in n)throw new D(`two columns hold the same field: ${r} ("${e.header[n[r]]}" and "${o}")`);n[r]=s}});let a=Ue.filter(o=>!(o in n));if(a.length)throw new D(`missing column: ${a.map(o=>`${o} (looked for: ${be[o].join(", ")})`).join("; ")}`);return n}function se(e,t){let n=Be(e);if(e.rows.length===0)throw new D(`${e.file} has a header but no data rows`);let a=e.rows.map((i,b)=>{let u=E=>E in n?(i[n[E]]??"").trim():"";return{row:b+1,ref:u("ref"),date:u("date"),bank:u("bank"),direction:u("direction"),channel:u("channel"),amount:u("amount"),status:u("status"),settled:u("settled_date"),comp:u("compensation_paid"),account:u("account"),note:u("note")}}),o=null;for(let i of a)for(let[b,u]of[["date",i.date],["settled_date",i.settled]]){let E=A(u);E!==null&&(o===null||E>o.day)&&(o={day:E,row:i.row,col:b})}let s,r,c=(t??"").trim();if(c){let i=A(c);if(i===null)throw new D(`as_of "${M(c)}" is not a valid YYYY-MM-DD date`);if(o&&i<o.day)throw new D(`as_of ${c} is before ${K(o.day)} (row ${o.row}, ${o.col})`);s=i,r="instruction"}else{if(!o)throw new D("no as_of was given and the file has no valid date to default to");s=o.day,r=`default: latest date in the file (row ${o.row}, ${o.col})`}let p=new Map;for(let i of a)ie.test(i.ref)&&p.set(i.ref,[...p.get(i.ref)??[],i.row]);let l=[],w=[],_=[],y=[];for(let i of a){let b=re(e.file,i.row),u=(j,xe,ke=!0)=>y.push({row:i.row,cite:b,ref:ie.test(i.ref)?i.ref:null,code:j,reason:xe,left_out:ke});if(!ie.test(i.ref)){u("BAD_REF",i.ref===""?"ref is blank":"ref must be 1-40 letters, digits, - _ /");continue}if(p.get(i.ref).length>1){u("DUPLICATE_REF",`ref appears on rows ${p.get(i.ref).join(", ")}`);continue}i.note!==""&&u("NOTE_QUARANTINED",`note quarantined: ${i.note.length} characters withheld from the model; rules unchanged`,!1);let E=i.status.toUpperCase();if(E!=="SUCCESS"&&E!=="FAILED"){u("BAD_STATUS",i.status===""?"no status":`status "${M(i.status)}" is not SUCCESS or FAILED`);continue}if(E==="SUCCESS"){_.push({ref:i.ref,row:i.row,cite:b});continue}let v=i.direction.toUpperCase();if(v!=="OUT"&&v!=="IN"){u("BAD_DIRECTION",i.direction===""?"no direction":`direction "${M(i.direction)}" is not OUT or IN`);continue}let m=i.channel.toUpperCase();if(x.outside_card.includes(m)){u("OUTSIDE_RULE_CARD",`channel ${m} is outside the rule card`);continue}let h=x.channels[m];if(!h){u("UNKNOWN_CHANNEL",i.channel===""?"unknown channel: blank":`unknown channel "${M(i.channel)}"; never guessed`);continue}let O=A(i.date);if(O===null){u("BAD_DATE",i.date===""?"date is blank":`date "${M(i.date)}" is not a valid YYYY-MM-DD date`);continue}let P=W(i.amount);if(P===null||P<=0){u("BAD_AMOUNT",`amount "${M(i.amount)}" is not a positive number`);continue}if(!He.test(i.bank)){u("BAD_BANK",i.bank===""?"bank is blank":"bank must be 1-40 letters and spaces");continue}let T=null;if(i.settled!==""){if(T=A(i.settled),T===null){u("BAD_SETTLED_DATE",`settled_date "${M(i.settled)}" is not a valid YYYY-MM-DD date`);continue}if(T<O){u("SETTLED_BEFORE_TRANSACTION",`settled_date ${i.settled} is before the transaction date ${i.date}`);continue}}let $=0;if(i.comp!==""){let j=W(i.comp);if(j===null||j<0){u("BAD_COMPENSATION_PAID",`compensation_paid "${M(i.comp)}" is not a number of rupees, zero or more`);continue}$=j}let L=i.bank.replace(/\s+/g," ").toUpperCase(),g=h.owed_to[v];if(g==="FLAG"){u("INCOMING_ATM","an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal");continue}if(g!=="US"){w.push({ref:i.ref,row:i.row,cite:b,bank:L,direction:v,channel:m,owed_to:g,annex:h.annex,clause:oe(h),basis:h.basis});continue}let I=O+h.deadline_days;if(h.effective_from&&I<A(h.effective_from)){u("BEFORE_RULE_IN_FORCE",`the deadline ${K(I)} falls before ${h.effective_from}, when ${oe(h)} came into force`);continue}let me=J(h)===Q;if(me&&T===null&&v==="IN"){u("INCOMING_NEVER_CREDITED","incoming, never credited: cannot tell a late credit from a reversal to the payer");continue}let fe=Math.max(0,(T??s)-I),he=Le(h),X=fe*he,De=Math.max(0,X-$),Pe=$>X?"EXCESS":X===0?"NOTHING OWED":$===X?"MATCHED":$===0?"NOT RECEIVED":"SHORT";l.push({ref:i.ref,row:i.row,cite:b,bank:L,direction:v,channel:m,annex:h.annex,clause:oe(h),law:J(h),basis:h.basis,date:i.date,deadline_days:h.deadline_days,deadline:K(I),per_day:he,settled_date:T===null?null:i.settled,days_late:fe,earned:X,received:$,due:De,principal_stuck:me&&T===null?P:0,amount:P,status:Pe,account_last4:/\d{4}$/.test(i.account)?i.account.slice(-4):null})}let S=i=>({earned:i.reduce((b,u)=>b+u.earned,0),received:i.reduce((b,u)=>b+u.received,0),due:i.reduce((b,u)=>b+u.due,0),principal_stuck:i.reduce((b,u)=>b+u.principal_stuck,0)}),C=[...new Set(l.map(i=>i.bank))].sort().map(i=>{let b=l.filter(E=>E.bank===i),u=b.filter(E=>E.due>0);return{bank:i,...S(b),claim_ids:u.map(E=>E.ref),claim_rows:u.map(E=>E.row)}});return{file:e.file,as_of:K(s),as_of_source:r,row_count:a.length,ours:l,not_ours:w,not_failed:_,flags:y,totals:S(l),by_bank:C}}function U(e){let[t,n]=V(Math.abs(e)).split("."),a=t.length<=3?t:`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${t.slice(-3)}`;return`${e<0?"-":""}Rs ${a}${n==="00"?"":`.${n}`}`}var Xe="https://cms.rbi.org.in",je=e=>`"${String(e??"").replace(/[\r\n"]/g," ").trim().slice(0,60)}"`,We=e=>e.replace(/[^A-Za-z ]+/g," ").replace(/\b(ltd|limited|pvt|private)\b/gi," ").replace(/\s+/g," ").trim().slice(0,40),F=e=>{let t=A(e);return t===null?e:new Date(t*864e5).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})},Ve=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function Ke(e){switch(e.kind){case"ATM":return{channel:"ATM",direction:"OUT"};case"MANDATE":return{channel:"NACH_DEBIT_REVOKED",direction:"OUT"};case"PROPERTY":return{channel:e.lost?"PROPERTY_DOCS_LOST":"PROPERTY_DOCS",direction:"OUT"};case"CREDIT":return{channel:"CREDIT_REPORT",direction:"OUT"};case"RECEIVED":return{channel:e.method??"",direction:"IN"};case"SENT":return{channel:e.method??"",direction:"OUT"};case"SHOP":return{channel:e.method??"",direction:"OUT"}}}function Ee(e){let{channel:t,direction:n}=Ke(e);return`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
${["CHECK-1",e.date,We(e.bank)||"BANK",n,t,e.amount||"1","FAILED",e.resolved??"",e.paid??""].map(je).join(",")}
`}var Ge={ATM:"the ATM debit without cash",RECEIVED:"the money that was due to you",SENT:"your payment",MANDATE:"the auto-debit after you cancelled the mandate",SHOP:"the payment at the shop",PROPERTY:"returning your property papers",CREDIT:"correcting your credit report"};function _e(e){return e.law==="PROPERTY_DOCS"?"PROPERTY":e.law==="CREDIT_REPORT"?"CREDIT":e.channel==="ATM"?"ATM":e.channel==="NACH_DEBIT_REVOKED"?"MANDATE":e.direction==="IN"?"RECEIVED":"SENT"}function Te(e,t,n){let a=x.laws[n.law],o={kind:e,today:t},s=n.settled_date===null;return[`To: The Grievance Redressal Officer, ${n.bank}`,`Date: ${F(o.today)}`,`Subject: Compensation due under ${a.id.split(",")[0]} (${a.name.toLowerCase()})`,"","Dear Sir or Madam,","",`On ${F(n.date)} ${o.kind==="PROPERTY"?"I repaid my loan in full":o.kind==="CREDIT"?"I filed a complaint asking you to correct my credit information":`${Ge[o.kind]} began${n.amount>100?` (amount ${U(n.amount)})`:""}`}. Under ${a.id.split(",")[0]} dated ${F(a.date)}, "${a.title}", ${n.law==="FAILED_PAYMENTS"?`Annex row ${n.annex}`:n.annex}, this had to be put right by ${F(n.deadline)}.`,s?`As of ${F(o.today)} it still has not been.`:`It was put right on ${F(n.settled_date)}.`,`That is ${Ve(n.days_late,"day")} late. At ${U(n.per_day)} per day the compensation is ${U(n.earned)}${n.received?`, of which ${U(n.received)} has been paid`:""}. I request that you credit ${U(n.due)} to my account${s?`, with ${U(n.per_day)} for each further day until this is resolved`:""}, and confirm in writing.`,a===x.laws.FAILED_PAYMENTS?"The circular requires this compensation to be paid without waiting for a complaint.":"","",`If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${Xe}.`,"","Yours faithfully,","[Your name]","[Account or loan number]","","Figures worked out by Harjana's rule engine from the dates above. Not legal advice."].filter((r,c,p)=>r!==""||p[c-1]!=="").join(`
`)}var le={date:["date","txn date","transaction date","tran date","value date","value dt","posting date"],narration:["narration","description","particulars","remarks","transaction details","details"],ref:["chq./ref.no.","chq/ref no","ref no","reference","ref no./cheque no.","cheque no","utr","chq no"],debit:["withdrawal amt.","withdrawal","withdrawals","debit","debit amount","dr","withdrawal amount (inr)","withdrawal amt"],credit:["deposit amt.","deposit","deposits","credit","credit amount","cr","deposit amount (inr)","deposit amt"]},de=/\b(REV|REVERSAL|REVERSED|RVSL|RETURN|RET|REFUND|RFND|CHARGEBACK)\b/i,ze=/\b(COMPENSATION|COMP|TAT|PENALTY)\b/i,ce=e=>e.trim().toLowerCase().replace(/\s+/g," ");function qe(e){let t=e.trim();if(A(t)!==null)return t;let n=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],a=/^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{2}|\d{4})$/.exec(t),o,s,r;if(a)o=+a[1],s=+a[2],r=+a[3];else if(a=/^(\d{1,2})[\-\s]([A-Za-z]{3})[A-Za-z]*[\-\s,]+(\d{2}|\d{4})$/.exec(t)){if(o=+a[1],s=n.indexOf(a[2].toLowerCase())+1,r=+a[3],!s)return null}else return null;r<100&&(r+=2e3);let c=`${r}-${String(s).padStart(2,"0")}-${String(o).padStart(2,"0")}`;return A(c)===null?null:c}function Ze(e){let t=e.toUpperCase();return/\b(ATW|ATM|NWD|EAW|CASH WDL)\b/.test(t)||/ATM\s*W/.test(t)?"ATM":/\bIMPS\b/.test(t)?"IMPS":/\bUPI\b/.test(t)?/\b(MERCHANT|PAY TO MERCHANT|POS|@(PAYTM|YBL|OKAXIS|RAZORPAY|PAYU)\b.*\b(STORE|SHOP|MART|LTD|PVT)\b)/.test(t)?"UPI_MERCHANT":"UPI_P2P":/\bPOS\b/.test(t)?"POS":/\b(ACH|NACH|ECS)\b/.test(t)?"NACH":"UNKNOWN"}var G=e=>(e.match(/\d{6,}/g)??[]).sort((t,n)=>n.length-t.length)[0]??"";function ue(e,t){let n=ne(e.replace(/^﻿/,"")),a=n.findIndex(m=>m.some(h=>le.date.includes(ce(h)))&&m.some(h=>le.narration.includes(ce(h))));if(a<0)throw new Error("No transaction table found: the statement needs a date column and a narration or description column.");let o=n[a].map(ce),s=m=>o.findIndex(h=>le[m].includes(h)),[r,c,p,l,w]=["date","narration","ref","debit","credit"].map(s);if(l<0||w<0)throw new Error("The statement needs separate withdrawal (debit) and deposit (credit) columns.");let _=[],y=[];n.slice(a+1).forEach((m,h)=>{let O=a+h+2,P=qe(m[r]??""),T=g=>{let I=(m[g]??"").trim();return I===""?0:W(I)},$=T(l),L=T(w);if(!P){m.some(g=>g.trim())&&y.push({line:O,reason:"no transaction date"});return}if($===null||L===null){y.push({line:O,reason:"amount is not a number"});return}_.push({line:O,date:P,narration:(m[c]??"").trim(),ref:(p>=0?m[p]??"":"").trim(),debit:$,credit:L})});let S=new Set,C=[],i=[],b=_.filter(m=>m.credit>0&&ze.test(m.narration)&&!de.test(m.narration));for(let m of _.filter(h=>h.credit>0&&de.test(h.narration))){let h=G(`${m.ref} ${m.narration}`),O=_.filter(g=>g.debit===m.credit&&!S.has(g.line)&&A(g.date)<=A(m.date)&&!de.test(g.narration)),P=h?O.filter(g=>G(`${g.ref} ${g.narration}`)===h):[],T=(P.length?P:h&&O.some(g=>G(`${g.ref} ${g.narration}`))?[]:O).sort((g,I)=>A(I.date)-A(g.date))[0];if(!T){i.push(m);continue}S.add(T.line);let $=G(`${T.ref} ${T.narration}`)||`L${T.line}`,L=b.filter(g=>$&&G(`${g.ref} ${g.narration}`)===$).reduce((g,I)=>g+I.credit,0);C.push({debit:T,reversal:m,channel:Ze(T.narration),compensation:L,ref:$})}C.sort((m,h)=>m.debit.line-h.debit.line);let u=m=>`"${m.replace(/"/g,'""')}"`,E=`ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid
`+C.map(m=>[`S${m.ref}`.slice(0,40),m.debit.date,t.replace(/[^A-Za-z ]+/g," ").trim()||"BANK","OUT",m.channel,V(m.debit.debit),"FAILED",m.reversal.date,m.compensation?V(m.compensation):""].map(u).join(",")).join(`
`)+`
`,v=_.map(m=>m.date).sort().at(-1)??null;return{lines:_.length,last_date:v,pairs:C,unmatched_reversals:i,skipped:y,csv:E}}function d(e,t="",n=""){let a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a}var z=(e,t)=>fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});function ye(e,t,n){let a=(s,r="")=>{let c=d("p",r,s);return t.append(c),c.scrollIntoView({behavior:"smooth",block:"nearest"}),c},o=new EventSource(`/api/runs/${e}/events`);o.onmessage=s=>{let r=JSON.parse(s.data);if(r.type==="started")a(r.mode==="agent"?`Agent run on TrueForge (${r.model}).`:"Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.");else if(r.type==="session")a(`TrueForge session ${r.id}`,"mono");else if(r.type==="tool")a(`\u2192 ${r.name}`,"mono");else if(r.type==="approval")Je(r,e,t);else if(r.type==="decision")a(r.allow?"\u2713 Allowed":`\u2717 Denied${r.reason?`: ${r.reason}`:""}`,r.allow?"ok":"err");else if(r.type==="done"){o.close();let c=r.cost_usd!=null?` \xB7 model cost $${Number(r.cost_usd).toFixed(4)}`:"";a(r.error?`Stopped: ${r.error}`:`Done in ${Math.round((r.ms??0)/1e3)} s${r.tokens?` \xB7 ${r.tokens.toLocaleString("en-IN")} tokens`:""}${c}. Letters and filings are in the claims desk.`,r.error?"err":"ok"),n?.(r)}}}function Je(e,t,n){let a=d("div","approve"),o=w=>"\u20B9"+Number(w).toLocaleString("en-IN",{maximumFractionDigits:2}),s=e.name==="file_claim"?`File a claim on ${e.args.bank} for ${o(e.args.amount)}`:e.name==="post_ledger_entry"?`Record ${o(e.args.total)} as money owed to you`:e.name;a.append(d("div","tag","Waiting for your approval"),d("b","",s)),e.name==="file_claim"&&e.args.claim_ids&&a.append(d("small","",`Covers ${e.args.claim_ids.join(", ")}`));let r=d("button","btn ok","Allow"),c=d("button","btn deny","Deny"),p=async w=>{r.setAttribute("disabled",""),c.setAttribute("disabled",""),await z(`/api/runs/${t}/approvals/${e.id}`,{allow:w,reason:w?"":"Declined by the account holder"})};r.onclick=()=>p(!0),c.onclick=()=>p(!1);let l=d("div","actions");l.append(r,c),a.append(l),n.append(a),a.scrollIntoView({behavior:"smooth",block:"nearest"})}var Ae=`Statement of account (synthetic data)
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
`;var Re=`Statement of account (synthetic data)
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
`;var f=e=>document.getElementById(e),Y=()=>{let e=new Date;return new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)},N=e=>"\u20B9"+(e/100).toLocaleString("en-IN",{maximumFractionDigits:2}),Oe="ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid",B={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},R=JSON.parse(B.get("harjana.sources")??"[]"),k=null,q=JSON.parse(B.get("harjana.filed")??"[]"),Z=()=>{B.set("harjana.sources",JSON.stringify(R)),B.set("harjana.filed",JSON.stringify(q))},Ie=()=>`${Oe}
${R.map(e=>e.rows.trim()).filter(Boolean).join(`
`)}
`,tt={FAILED_PAYMENTS:"\u{1F4B3}",PROPERTY_DOCS:"\u{1F3E0}",CREDIT_REPORT:"\u{1F4CA}"};function Se(e,t,n){let a=ue(e,t);R=R.filter(o=>o.type!=="statement"||o.label.split(" \xB7 ")[0]!==t),R.push({id:`st${Date.now().toString(36)}`,type:"statement",label:`${t} \xB7 ${n} \xB7 ${a.lines} lines, ${a.pairs.length} reversed debits`,rows:a.csv.split(`
`).slice(1).join(`
`)}),Z(),H()}function $e(e,t,n,a,o){let s=`${e==="loan"?"LN":"CR"}${Date.now().toString(36).toUpperCase()}`,r=Ee({kind:e==="loan"?"PROPERTY":"CREDIT",bank:t,date:n,resolved:a,lost:o,today:Y()});f(e).reset(),R.push({id:s,type:e,label:`${t} \xB7 ${e==="loan"?o?"loan closed, papers lost":"loan closed":"credit report complaint"} ${n}${a?`, put right ${a}`:", not put right yet"}`,rows:r.split(`
`)[1].replace('"CHECK-1"',`"${s}"`)}),Z(),H()}function nt(){if(!R.length)return"Connect a statement or add a loan or complaint to see what you are owed.";try{return se(ae("my-money.csv",Ie()),Y())}catch(e){if(e instanceof D)return`One of your dates is after today: ${e.message}`;throw e}}function H(){f("sources").replaceChildren(...R.map(l=>{let w=d("li"),_=d("button","x","Remove");return _.onclick=()=>{R=R.filter(y=>y.id!==l.id),Z(),H()},w.append(d("span","ic",l.type==="statement"?"\u{1F3E6}":l.type==="loan"?"\u{1F3E0}":"\u{1F4CA}"),d("span","",l.label),_),w})),f("nosources").hidden=R.length>0;let t=nt(),n=f("found");if(typeof t=="string"){f("total").textContent="\u20B90",f("totalsub").textContent=t,n.replaceChildren(),f("file").hidden=!0,f("others").replaceChildren();return}let a=t.ours.filter(l=>l.due>0),o=a.filter(l=>l.settled_date===null).reduce((l,w)=>l+w.per_day,0);f("total").textContent=N(t.totals.due),f("totalsub").textContent=a.length?`${a.length} claim${a.length===1?"":"s"} on ${new Set(a.map(l=>l.bank)).size===1?"one bank or lender":`${new Set(a.map(l=>l.bank)).size} banks and lenders`}${o?`, growing by ${N(o)} every day`:""}. Worked out on this device by the rule engine.`:"Nothing owed to you in what you connected. Harjana never claims money that is someone else's.",n.replaceChildren(...[...new Set(a.map(l=>l.bank))].map(l=>{let w=a.filter(S=>S.bank===l),_=d("div","bank"),y=d("div","bt");y.append(d("b","",l),d("span","amt",N(w.reduce((S,C)=>S+C.due,0)))),_.append(y);for(let S of w)_.append(at(S));return _}));let s=f("others"),r=t.not_ours.map(l=>`${l.ref}: ${l.channel.replace(/_/g," ").toLowerCase()} on ${l.bank}, owed to ${l.owed_to==="PAYEE"?"the person you paid":l.owed_to==="PAYER"?"the payer":"no one the rule names"} (${l.clause}). Not claimed.`),c=t.flags.filter(l=>l.left_out).map(l=>`${l.ref??"a row"}: ${l.code==="UNKNOWN_CHANNEL"?"the statement does not say enough to tell which rule applies (for an auto-debit: was the mandate cancelled first?). Not claimed.":l.reason}`),p=t.ours.filter(l=>l.due===0).map(l=>`${l.ref}: put right in time or already paid. Nothing owed.`);s.replaceChildren(...[...r,...c,...p].map(l=>d("li","",l))),f("others-w").hidden=!s.children.length,f("file").hidden=!a.length,f("file-go").textContent=k?`File ${a.length} claim${a.length===1?"":"s"} with Harjana`:"Filing runs on the Harjana server",f("file-go").toggleAttribute("disabled",!k),f("file-note").textContent=k?`${k.model?`The agent runs on TrueForge (${k.model}).`:"TrueForge is not running, so the tools run in order with no model."} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`:"This page is the static version: every figure is real, and each claim has a letter you can send yourself. Run `npm run web` to have the agent file and track them.",pe()}function at(e){let t=x.laws[e.law],n=d("div","claim"),a=e.settled_date===null,o=d("div","ch");o.append(d("span","ic",tt[e.law]??"\u2022"),d("b","",`${t.name}`),d("span","amt",N(e.due))),n.append(o),n.append(d("p","",`${e.ref} \xB7 started ${e.date}, deadline ${e.deadline} \xB7 ${e.days_late} days late \xD7 ${N(e.per_day)}${e.received?`, less ${N(e.received)} paid`:""}${a?" \xB7 still open":""}`)),a&&n.append(d("span","grow",`+${N(e.per_day)} a day`));let s=d("button","link","Letter"),r=d("pre","letter",Te(_e(e),Y(),e));r.hidden=!0,s.onclick=()=>{r.hidden=!r.hidden};let c=d("button","link","Copy");c.onclick=async()=>{try{await navigator.clipboard.writeText(r.textContent??""),c.textContent="Copied"}catch{r.hidden=!1}};let p=d("div","acts");return p.append(s,c),n.append(p,r),n.append(d("small","basis",`${e.clause} \xB7 ${t.id.split(",")[0]} \xB7 source ${e.cite}`)),n}async function rt(){let e=f("run");e.replaceChildren(),f("file-go").setAttribute("disabled","");let t=`me-${Y()}-${Date.now().toString(36)}.csv`,n=await z("/api/inputs",{name:t,text:Ie()}),a=await n.json();if(!n.ok){e.append(d("p","err",a.error));return}let o=await z("/api/runs",{file:a.file,as_of:Y(),mode:k?.model?"agent":"tools"}),s=await o.json();if(!o.ok){e.append(d("p","err",s.error));return}ye(s.id,e,()=>{q=[...new Set([...q,a.file])],Z(),pe()})}var ot=["Filed","Bank has 30 days","Ombudsman open","Paid"];async function pe(){let e=f("tracker");if(!k){e.replaceChildren(d("p","hint","Claims you file through Harjana are tracked here: what each bank has paid, what is still owed, and when the RBI Ombudsman route opens."));return}let t=JSON.parse(B.get("harjana.later")??"null"),n=t?.file??q.at(-1);if(!n){e.replaceChildren(d("p","hint","Nothing filed yet. File your claims above and they will be tracked here until they are paid."));return}let a=t?t.as_of:Y(),o=await fetch(`/api/followup?file=${encodeURIComponent(n)}${a?`&as_of=${a}`:""}`),s=await o.json();if(s.stop||!o.ok){e.replaceChildren(d("p","err",s.stop??s.error));return}let r=s.cases??[];if(!r.length){e.replaceChildren(d("p","hint","No filed claim matches these records yet."));return}let c=d("p","hint",`As of ${s.as_of}${t?", read from your newer statement":""}: ${N(s.totals.paid_since)} paid since filing, ${N(s.totals.due_now)} still owed.`);e.replaceChildren(c,...r.map(p=>{let l=p.stage==="CLOSED"?3:p.stage==="ESCALATE"||p.stage==="LAPSED"?2:1,w=d("div",`case ${p.stage.toLowerCase()}`),_=d("div","bt");_.append(d("b","",p.bank),d("span","amt",p.stage==="CLOSED"?"Paid":`${N(p.due_now)} owed`));let y=d("ol","steps");return ot.forEach((S,C)=>y.append(d("li",C<l?"done":C===l?"now":"",S))),w.append(_,y,d("p","",`Filed ${p.filed_on} (${p.filings.join(", ")}) \xB7 claimed ${N(p.claimed)} \xB7 paid since ${N(p.paid_since)}. ${p.stage==="WAITING"?`Ombudsman route opens ${p.opens}.`:p.stage==="ESCALATE"?`Take it to the RBI Ombudsman by ${p.last_day}: the escalation pack is ready in the claims desk.`:p.stage==="LAPSED"?"The Ombudsman window has passed.":"Closed."}`)),w}))}async function Ne(e){let t=ue(e,R.find(r=>r.type==="statement")?.label.split(" \xB7 ")[0]??"BANK"),n=[...t.csv.split(`
`).slice(1).filter(Boolean),...R.filter(r=>r.type!=="statement").map(r=>r.rows)],a=`me-later-${Date.now().toString(36)}.csv`,o=await z("/api/inputs",{name:a,text:`${Oe}
${n.join(`
`)}
`}),s=await o.json();if(!o.ok){f("tracker").append(d("p","err",s.error));return}B.set("harjana.later",JSON.stringify({file:s.file,as_of:t.last_date})),pe()}function Ce(e,t){let n=e.files?.[0];n&&(n.text().then(t),e.value="")}function it(){f("st-file").onchange=e=>Ce(e.target,t=>{try{Se(t,f("st-bank").value||"My bank","uploaded statement")}catch(n){alert(n.message)}}),f("st-sample").onclick=()=>Se(Ae,"HDFC Bank","sample statement, Nov to Dec 2026"),f("loan").onsubmit=e=>{e.preventDefault();let t=n=>f(n).value.trim();$e("loan",t("ln-bank"),t("ln-date"),f("ln-open").checked?"":t("ln-done"),f("ln-lost").checked)},f("credit").onsubmit=e=>{e.preventDefault();let t=n=>f(n).value.trim();$e("credit",t("cr-bank"),t("cr-date"),f("cr-open").checked?"":t("cr-done"),!1)},f("file-go").onclick=rt,f("later-file").onchange=e=>Ce(e.target,Ne),f("later-sample").onclick=()=>Ne(Re),f("reset").onclick=()=>{R=[],q=[];try{localStorage.removeItem("harjana.later")}catch{}Z(),H()},f("quick").href=location.pathname.endsWith("/")?"../check/":"/check",fetch("/api/status").then(e=>e.ok?e.json():null).then(e=>{k=e&&"max_rows"in e?{model:e.model}:null,f("later-w").hidden=!k,H()}).catch(()=>H()),H()}it();})();
