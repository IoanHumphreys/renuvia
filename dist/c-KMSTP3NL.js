/*r1*/
import{l as N,n as D,q as M,v as T}from"./c-2VX2RLB5.js";import{a as E,b as Y,c as S,d as I}from"./c-AAFMFFAF.js";import"./c-E34YKDR4.js";import"./c-NAJ5XUJI.js";import"./c-T4PIBL7T.js";import"./c-NXDNXNUX.js";import"./c-4SCTDC3T.js";import"./c-LCINK5OG.js";import"./c-IKIGKNUL.js";import"./c-7EIBXWT6.js";import"./c-P3L4YWNP.js";import{a as g,b as f,c as v,d as F,e as L,f as k,k as O,n as C,o as x,r as B,s as W,t as G,u as H,v as Q,x as P}from"./c-R4ZPLF4A.js";import"./c-LMGENGJV.js";import"./c-IYP74E6C.js";import"./c-WCDDBS5G.js";import"./c-PCJOF64R.js";import"./c-D3S6JCLC.js";import{c as $}from"./c-RBRED3DO.js";import{c as m,f as R,s as A}from"./c-T3QVEWKF.js";import"./c-AOPAD55D.js";import"./c-HYSIRDJJ.js";import{Ha as u,Ja as p,b as c,c as y,f as a}from"./c-PUCBQL4Z.js";import"./c-SANQD2RH.js";var r=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),h=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"long"}),z=e=>`£${(e/100).toFixed(2)}`,U=[{id:"messages",label:"Messages with Renu",icon:p.sparkle()},{id:"plan",label:"Plan and billing",icon:p.star()},{id:"receipts",label:"Receipts",icon:p.doc()},{id:"account",label:"Sign-in and privacy",icon:p.shield()}];function se(){let e=m()?.user||{};Y("Your account · Renuvia");let n=L(),[s,l]=c("messages"),[o,t]=c(!1);y(()=>{A().catch(()=>null).then(()=>F())},[]);let d=b=>{l(b),document.getElementById(`ac-${b}`)?.scrollIntoView({behavior:"smooth",block:"start"})},w=[...e.isAdmin&&E()?[{label:"Owner Hub",href:"/admin"}]:[],{label:"Open the App",href:"/"},{label:"Sign Out",onClick:I}],i=v();return a`<${S} brand="Renuvia" items=${i?U:U.filter(b=>b.id==="account")} current=${s} pick=${d} links=${w}>
    <header class="web-head">
      <h1>Your account</h1>
      <p>Signed in as @${e.username}${e.email?` · ${e.email}`:""}</p>
    </header>
    ${!i&&a`<section class="card web-card"><h2>Messages and plans</h2>
      <p class="web-muted">Paid plans haven’t started yet, so there’s nothing to pay for. Everything in Renuvia is yours to use.</p></section>`}
    ${i&&!n&&a`<section class="card web-card"><p class="web-muted">Loading your plan…</p></section>`}
    ${i&&n&&a`<div class="web-grid2">
      <${_} b=${n} />
      <${q} b=${n} />
    </div>
    <${V} b=${n} />`}
    <${j} />
    ${i&&n&&(o?a`<${K} b=${n} onClose=${()=>t(!1)} />`:a`<button type="button" class="lp-renu-btn" aria-label="Questions about your account" onClick=${()=>{u(),t(!0)}}><${$} size=${56} alive /></button>`)}
  <//>`}function _({b:e}){let n=e.renu||{used:0,allowance:0,left:0},s=n.allowance>0&&n.left/n.allowance<.2,l=n.allowance?Math.min(100,n.used/n.allowance*100):0,o=e.state==="trial"?`Your trial’s ${n.allowance} messages last until ${h(e.until)}.`:e.state!=="active"?"Choose a plan to talk to Renu again.":n.left===0&&n.freesAt?`More from ${h(n.freesAt)}.`:n.fullFrom?`Your full ${n.fullAllowance} open on ${h(n.fullFrom)}, after the first 14 days.`:e.interval==="year"||e.free?"Up to your allowance in any 30 days.":e.until?`Resets on ${h(e.until)}, when your plan renews.`:"";return a`<section id="ac-messages" class="card web-card" aria-labelledby="h-messages">
    <div class="web-card-h"><${$} size=${40} alive /><h2 id="h-messages">Messages with Renu</h2></div>
    <p class="web-big">${n.used} <span>of ${n.allowance} used</span></p>
    <div class=${`web-meter ${s?"low":""}`} role="meter" aria-label="Messages used" aria-valuemin="0" aria-valuemax=${n.allowance} aria-valuenow=${n.used}><i style=${`width:${l}%`}></i></div>
    <p class="web-muted">${n.left} left${n.extra?` (${n.extra} from top-ups)`:""}. ${o}</p>
    ${e.topup&&a`<button type="button" class=${`btn web-btn ${s?"btn-primary":"web-btn-line"}`} onClick=${x}>Buy 100 More Messages · ${C}</button>`}
  </section>`}function q({b:e}){if(e.state!=="active")return a`<section id="ac-plan" class="card web-card" aria-labelledby="h-plan">
      <h2 id="h-plan">Your plan</h2>
      <p class="web-big">${e.state==="trial"?"Free trial":"No plan"}</p>
      <p class="web-muted">${e.state==="trial"?`${k(e.until)} ${k(e.until)===1?"day":"days"} left, until ${r(e.until)}. No card needed until you choose a plan.`:"Your trial has ended. Everything you tracked is safe and waiting for you."}</p>
      <div class="web-btns"><button type="button" class="btn btn-primary web-btn" onClick=${()=>O()}>Choose a Plan</button></div>
    </section>`;if(e.free)return a`<section id="ac-plan" class="card web-card" aria-labelledby="h-plan">
      <h2 id="h-plan">Your plan</h2>
      <div class="web-plan-line"><p class="web-big">${e.planName}</p><p class="web-big">Free</p></div>
      <dl class="web-dl"><dt>Each 30 days</dt><dd>${e.renu?.allowance} messages with Renu</dd></dl>
      <p class="web-muted">Free on this account. Nothing to pay.</p>
    </section>`;let n=e.interval==="year";return a`<section id="ac-plan" class="card web-card" aria-labelledby="h-plan">
    <h2 id="h-plan">Your plan</h2>
    <div class="web-plan-line"><p class="web-big">${e.planName}</p><p class="web-big">${g[e.plan]?.[e.interval]} <span>a ${n?"year":"month"}</span></p></div>
    <dl class="web-dl">
      <dt>${e.cancelAtPeriodEnd?"Ends":"Renews"}</dt><dd>${e.until?r(e.until):"–"}</dd>
      <dt>Each month</dt><dd>${f[e.plan]?.renu||e.renu?.allowance} messages with Renu</dd>
    </dl>
    ${e.pastDue&&a`<p class="web-note warn">Your last payment didn’t go through. Update your card to keep your plan.</p>`}
    ${e.pending&&a`<p class="web-note">Switches to <b>${f[e.pending.plan]?.name} ${e.pending.interval==="year"?"yearly":"monthly"}</b> on ${r(e.pending.at)}. <button type="button" class="link" onClick=${G}>Keep Current Plan</button></p>`}
    ${e.cancelAtPeriodEnd&&a`<p class="web-note">Your plan ends on <b>${e.until?r(e.until):"the end of this period"}</b> and won’t renew.</p>`}
    <div class="web-btns">
      ${e.cancelAtPeriodEnd?a`<button type="button" class="btn btn-primary web-btn" onClick=${W}>Resume Plan</button>`:a`<button type="button" class="btn btn-primary web-btn" onClick=${()=>H(e)}>Change Plan</button>`}
      <button type="button" class=${`btn web-btn ${e.pastDue?"btn-primary":"web-btn-soft"}`} onClick=${B}>Update Card</button>
      ${!e.cancelAtPeriodEnd&&(e.refundable?a`<button type="button" class="btn web-btn web-btn-danger" onClick=${P}>Cancel and Get a Refund</button>`:a`<button type="button" class="btn web-btn web-btn-danger" onClick=${()=>Q(e)}>Cancel Plan</button>`)}
    </div>
    ${e.refundable&&a`<p class="web-muted small">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
  </section>`}function V({b:e}){let[n,s]=c(null),[l,o]=c("");return y(()=>{R("GET","/billing/receipts").then(t=>s(t.receipts),t=>o(t.message||"Couldn’t load your receipts. Try again."))},[e.state,e.plan,e.interval]),a`<section id="ac-receipts" class="card web-card" aria-labelledby="h-receipts">
    <div class="web-card-h spread"><h2 id="h-receipts">Receipts</h2>${e.refundable&&a`<button type="button" class="link" onClick=${P}>Ask for a Refund</button>`}</div>
    ${l&&a`<p class="auth-err">${l}</p>`}
    ${!n&&!l&&a`<p class="web-muted">Loading…</p>`}
    ${n&&!n.length&&a`<p class="web-muted">No payments yet.</p>`}
    ${n&&n.length>0&&a`<div class="web-table-box"><table class="web-table">
      <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th><th class="num">Receipt</th></tr></thead>
      <tbody>${n.map((t,d)=>a`<tr key=${d}><td>${r(t.at)}</td><td>${t.what}</td><td class="num">${z(t.amount)}</td>
        <td class="num">${t.url?a`<a href=${t.url} target="_blank" rel="noopener">View</a>`:"–"}</td></tr>`)}</tbody>
    </table></div>`}
  </section>`}function j(){let n=[["Email",(m()?.user||{}).email||"",N],["Password","Change",D],["Logged-in devices","Sign out everywhere",T]];return a`<section id="ac-account" class="card web-card web-rows" aria-labelledby="h-account">
    <h2 id="h-account">Sign-in and privacy</h2>
    ${n.map(([s,l,o])=>a`<button key=${s} type="button" class="web-row" onClick=${()=>{u(),o()}}><span>${s}</span><span class="web-muted">${l} ›</span></button>`)}
    <button type="button" class="web-row danger" onClick=${()=>{u(),M()}}><span>Delete account</span><span class="web-muted">${v()?"Ends your plan first":"Everything, for good"} ›</span></button>
  </section>`}function K({b:e,onClose:n}){let s=e.renu||{},l=e.state==="active",o=e.free?[["How many messages have I got left?",`You’ve ${s.left} of ${s.allowance} left, counted over the last 30 days.`],["When do I renew?",`Your ${e.planName} plan is free on this account, so there’s nothing to renew or pay.`]]:[["How many messages have I got left?",e.state==="ended"?"Your trial has ended, so there are none right now. Choose a plan to talk to Renu again.":`You’ve ${s.left} of ${s.allowance} left.${l&&e.interval==="month"&&e.until?` They reset on ${h(e.until)}.`:""}${e.topup?` Need more now? 100 extra are ${C}.`:""}`],[l?"When do I renew?":"When does my trial end?",l?e.cancelAtPeriodEnd?`Your plan ends on ${r(e.until)} and won’t renew.`:`Your ${e.planName} plan renews on ${r(e.until)} for ${g[e.plan]?.[e.interval]}.`:e.state==="trial"?`Your free week ends on ${r(e.until)}. Nothing is charged: there’s no card on file.`:"Your trial has ended. Choose a plan whenever you’re ready."],["How do I cancel?",l?e.cancelAtPeriodEnd?"It’s already cancelled. Tap Resume Plan if you change your mind.":`Tap Cancel Plan under Your plan. You keep everything until ${r(e.until)}, then you won’t be charged again.`:"There’s nothing to cancel: a free trial just ends, and nothing is charged."],["Can I get a refund?",e.refundable?"Yes. You’re within 14 days of subscribing, so Cancel and Get a Refund gives back what you paid, less what you’ve used.":"Refunds in the app are for the first 14 days of a plan. For anything else, email hello@renuvia.app and a person will reply."]],[t,d]=c(-1);return a`<aside class="card lp-ask web-help" aria-label="Questions about your account">
    <div class="lp-ask-head"><${$} size=${32} alive /><b>Your account</b><button type="button" class="link" onClick=${n}>Close</button></div>
    <div class="web-help-qs">${o.map(([w],i)=>a`<button key=${i} type="button" class=${`web-chip ${t===i?"on":""}`} onClick=${()=>{u(),d(i)}}>${w}</button>`)}</div>
    ${t>=0&&a`<p class="web-help-a" aria-live="polite">${o[t][1]}</p>`}
    <p class="web-muted small">Can’t find it? <a href="mailto:hello@renuvia.app">Email us</a> and a person will reply.</p>
  </aside>`}export{se as Portal};
