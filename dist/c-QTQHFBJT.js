/*r1*/
import{b as lt,f as ut}from"./c-QR736NYY.js";import{a as pt,d as mt,f as kt}from"./c-PTNXMUOC.js";import{a as ct,b as I,c as m,d as b,e as B,f as $t,g as dt,l as G}from"./c-QMCXPARG.js";import{a as ot,b as at,e as w,f as it,g as rt}from"./c-KPRUPBKN.js";import"./c-WZJMED4U.js";import{e as _,f as E,l as tt,o as H,q as et,r as nt,s as R,x as st}from"./c-TA4XT36J.js";import"./c-DG7DRYJZ.js";import"./c-IFUQRFNM.js";import"./c-AAFMFFAF.js";import"./c-E34YKDR4.js";import"./c-NAJ5XUJI.js";import"./c-O7GUPIO2.js";import"./c-NXDNXNUX.js";import"./c-4SCTDC3T.js";import{a as J,b as Q,c as V,d as Z}from"./c-LCINK5OG.js";import"./c-IKIGKNUL.js";import"./c-7EIBXWT6.js";import"./c-P3L4YWNP.js";import"./c-5O6T7NSP.js";import"./c-LMGENGJV.js";import"./c-IYP74E6C.js";import"./c-WCDDBS5G.js";import"./c-PCJOF64R.js";import{m as j}from"./c-D3S6JCLC.js";import{d as q}from"./c-RBRED3DO.js";import"./c-T3QVEWKF.js";import"./c-AOPAD55D.js";import"./c-HYSIRDJJ.js";import{Ca as Y,G as M,H as T,Ha as g,Ia as K,Ja as $,L,N as F,Na as k,P as O,Qa as f,R as W,Ra as U,S as P,Ua as v,V as h,Wa as z,_a as S,b as y,bb as X,c as D,f as n,oa as A}from"./c-PUCBQL4Z.js";import"./c-SANQD2RH.js";function x(){let[s,t]=y(W());return D(()=>P(t),[]),s}function ft(){k(s=>n`<${yt} close=${s} />`,{tall:!0})}function yt({close:s}){let t=x(),i=Date.now(),o=B(t,i),a=J(t,i),r=Z(t,i),l=t.fitness.routines.some(e=>e.days?.length),c=e=>{let u=L(new Date(i),T(e));return u===0?"Today":u===1?"Tomorrow":F(T(e),{weekday:"long"})};return n`
    <${f} title="This week" right=${n`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${$t} days=${o.days} plan=${a} missed=${r} />
        <${dt} items=${[{n:o.list.length,l:o.list.length===1?"workout":"workouts"},{n:o.sets,l:"sets"},{n:o.mins,l:o.mins===1?"minute":"minutes"},{n:I(o.volume),l:"lifted"}]} />
      </div>
      ${o.streak>0&&n`<p class="muted center">${m(o.streak,"week")} in a row with a workout</p>`}
      ${t.fitness.routines.length>0&&n`<${v} header="Coming up"
        footer=${r.length?`Missed ${r.length===1?`${F(T(r[0].k),{weekday:"long"})}’s ${r[0].r.name}`:`${r.length} planned workouts`} this week? No stress. Pick it up when you can, or move it in your plan.`:a.length?l?"From the days you planned.":"Suggested from how often you usually train. Plan your own days to fix them.":l?"Nothing else planned this week.":"You’ve done your usual for this week."}>
        ${a.map(e=>n`<div class="row fx-up" key=${e.k+e.r.id}>
          <span class=${`row-ic ${e.planned?"tinted":"fx-up-sug"}`} style="--c:#30D158">${$.calendar()}</span>
          <span class="row-main"><span class="row-title">${e.r.name}</span><span class="row-sub">${c(e.k)}${e.planned?"":" · suggested"}</span></span>
          ${e.k===M(new Date(i))&&n`<button class="btn btn-tinted sm" disabled=${!!t.fitness.active} onClick=${()=>{s(),setTimeout(()=>w(e.r),350)}}>Start</button>`}
        </div>`)}
        <button class="row tap" onClick=${gt}><span class="row-main"><span class="row-title fx-up-plan">${$.pencil()} ${l?"Change Your Plan":"Plan Your Week"}</span></span><span class="row-chev">${$.chevron()}</span></button>
      <//>`}
      <${v} header="Done">
        ${o.list.length?[...o.list].sort((e,u)=>u.start-e.start).map(e=>n`<${G} key=${e.id} w=${e} s=${t} now=${i} onClick=${()=>ht(e.id)} />`):n`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      <//>
    </div>`}function gt(){k(s=>n`<${vt} close=${s} />`,{tall:!0})}function vt({close:s}){let t=x(),i=(a,r)=>{g(6),h(l=>{let c=l.fitness.routines.find(u=>u.id===a);if(!c)return;let e=c.days||[];c.days=(e.includes(r)?e.filter(u=>u!==r):[...e,r]).sort()})},o=t.fitness.routines.some(a=>a.days?.length);return n`<${f} title="Plan your week" right=${n`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Tap the days you'll do each routine. They show in This week, and a gym goal follows them. Reminders are in Profile → Notifications.</p>
      ${t.fitness.routines.map(a=>n`<${v} key=${a.id} header=${a.name}>
        <div class="nudge-days">${"MTWTFSS".split("").map((r,l)=>n`<button key=${l} class=${`nudge-day ${a.days?.includes(l)?"on":""}`} aria-pressed=${!!a.days?.includes(l)}
          aria-label=${`${a.name} on ${["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][l]}`} onClick=${()=>i(a.id,l)}>${r}</button>`)}</div>
      <//>`)}
      ${o&&n`<button class="fx-discard" onClick=${()=>{g(),h(a=>{a.fitness.routines.forEach(r=>{delete r.days})}),S("Plan cleared. This week goes back to suggestions")}}>Clear Plan</button>`}
    </div>`}function bt(){k(s=>n`<${St} close=${s} />`,{tall:!0})}function St({close:s}){let t=x(),i=Date.now(),o=R(t);return n`<${f} title="History" right=${n`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${o.length?o.map(a=>n`<${G} key=${a.id} w=${a} s=${t} now=${i} onClick=${()=>ht(a.id)} />`):n`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`}function ht(s){k(t=>n`<${xt} id=${s} close=${t} />`,{tall:!0})}function xt({id:s,close:t}){let i=x(),o=i.fitness.workouts.find(e=>e.id===s);if(!o)return null;let a=H(o,i),r={id:o.rid,name:o.name,ex:o.ex.map(e=>({x:e.x,sets:e.sets.length,reps:""}))},l=()=>j({title:"Delete workout",text:`Delete “${o.name}” from your history? Any bests set in it go too.`,confirm:"Delete Workout",onConfirm:()=>{t(),h(e=>{e.fitness.workouts=e.fitness.workouts.filter(u=>u.id!==s)}),S("Workout deleted")}}),c=()=>{h(e=>{e.fitness.routines.push({id:O(),name:o.name,ex:r.ex})}),g(15),S("Saved as a routine")};return n`
    <${f} title=${o.name} right=${n`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${F(new Date(o.start),{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${a.mins} min · ${m(a.sets,"set")}${a.volume?` · ${I(a.volume)}`:""}</p>
      ${o.ex.map((e,u)=>{let d=E(e.x,i);return n`<div class="card fx-wex" key=${u}>
          <div class="fx-wex-h"><${ot} e=${d} /><b>${d.n}</b></div>
          ${e.sets.map((p,C)=>n`<div class="fx-wset ${p.pb?"pb":""}" key=${C}><span>${C+1}</span><span>${tt(p,d.t)}</span>${p.pb&&n`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`})}
      <button class="btn btn-primary block" disabled=${!!i.fitness.active} onClick=${()=>{t(),setTimeout(()=>w(r),350)}}>${$.refresh()} Do This Workout Again</button>
      ${!o.rid&&n`<button class="btn btn-tinted block" onClick=${c}>Save as a Routine</button>`}
      <button class="btn btn-tinted block" onClick=${()=>Ct(s)}>${$.clock()} Edit Time</button>
      <button class="btn btn-plain danger block" onClick=${l}>Delete Workout</button>
    </div>`}function Ct(s){k(t=>n`<${Dt} id=${s} close=${t} />`)}function Dt({id:s,close:t}){let i=x(),o=i.fitness.workouts.find(d=>d.id===s),a=o?H(o,i).mins:0,[r,l]=y({h:a>=60?String(Math.floor(a/60)):"",m:String(a%60)});if(!o)return null;let c=et(r.h,r.m),e=()=>{c!=null&&(h(d=>{nt(d.fitness.workouts.find(p=>p.id===s),c)}),g(12),S("Time updated"),t())},u=(d,p,C)=>n`<${z} label=${p}><input type="number" inputmode="numeric" min="0" max=${C} step="1" placeholder="0" aria-label=${p} enterkeyhint="done"
    value=${r[d]} onInput=${N=>l({...r,[d]:N.target.value})} onKeyDown=${N=>{N.key==="Enter"&&e()}} /><//>`;return n`
    <${f} title="Workout time" left=${n`<button class="link" onClick=${t}>Cancel</button>`} right=${n`<button class="link b" disabled=${c==null} onClick=${e}>Save</button>`} />
    <div class="sheet-body">
      <${v} footer=${c==null?"Enter at least 1 minute, and no more than 24 hours.":"How long the workout really took, for when Finish was pressed late. You can leave hours empty and type minutes alone."}>
        ${u("h","Hours",24)}
        ${u("m","Minutes",1440)}
      <//>
    </div>`}var Tt=X(()=>import("./c-D2RKJXEM.js"),"openFitnessProgress");function Vt({s}){let t=K(6e4),i=s.fitness,o=i.active,a=Q(s,t),r=a?.r||st(s),l=B(s,t),c=R(s)[0],e=s.goals.filter(p=>Y(p,s).pct<1).length,u=i.workouts.filter(p=>p.start>t-30*864e5).length,d=n`<div class="fx-title-btns"><button class="icon-btn accent" aria-label="Start an empty workout" onClick=${()=>w()}>${$.plus()}</button></div>`;return n`<${U} title="Fitness" titleRight=${d}>
    <${Ft} a=${o} next=${r} when=${a&&!a.today?V(a.k,t):"Up next"} s=${s} />

    <div class="fx-tiles-grid">
      <${b} icon=${$.calendar()} color="#FFD60A" title="This week" value=${m(l.list.length,"workout")}
        sub=${l.streak?`${m(l.streak,"week")} in a row`:`${l.sets} sets · ${l.mins} min`} onClick=${ft} />
      <${b} icon=${$.dumbbell()} color="#3B9BFF" title="Routines" value=${i.routines.length?`${i.routines.length} saved`:"None yet"}
        sub=${i.routines.length?r?`Next: ${r.name}`:"":"Pick a starter plan"} onClick=${i.routines.length?pt:mt} />
      <${b} icon=${$.clock()} color="#FF9F0A" title="History" value=${m(i.workouts.length,"workout")}
        sub=${c?`Last: ${ct(c.start,t).toLowerCase()}`:"Nothing logged yet"} onClick=${bt} />
      <${b} icon=${$.search()} color="#BF5AF2" title="Exercises" value=${String(_.length+i.custom.length)}
        sub="How-to and muscles" onClick=${at} />
      <${b} icon=${$.progress()} color="#30D158" title="Progress" value=${m(u,"workout")}
        sub="last 30 days · charts" onClick=${Tt} />
      <${b} icon=${$.goals()} color="#FF375F" title="Goals & Habits" value=${e?`${e} active`:"None yet"}
        sub=${e?"Tick off habits and track targets":"Set goals for 2027 or any date"} onClick=${Wt} />
    </div>
  <//>`}function Ft({a:s,next:t,when:i,s:o}){if(s)return n`<button class="card fx-live tap" onClick=${it}>
    <span class="fx-live-dot"></span>
    <span class="row-main"><span class="row-title">${s.name}</span><span class="row-sub">In progress · <${rt} start=${s.start} /></span></span>
    <span class="btn btn-primary sm">Resume</span>
  </button>`;let a=q()&&!o.bot?.blocked&&!(A(o.profile)!=null&&A(o.profile)<18)&&!!o.bot?.agreedAt;return n`<div class="card fx-hero">
    <span class="fx-hero-k">${t?i:"Ready when you are"}</span>
    <b>${t?t.name:"Start a workout"}</b>
    <span class="fx-hero-s">${t?`${m(t.ex.length,"exercise")} · ${t.ex.slice(0,3).map(r=>E(r.x,o).n).join(", ")}${t.ex.length>3?"…":""}`:"Add exercises as you go, or pick a routine."}</span>
    <div class="fx-hero-btns">
      <button class="btn fx-hero-btn" onClick=${()=>w(t)}>Start Workout</button>
      ${a&&n`<button class="btn fx-hero-btn renu" onClick=${()=>kt()}>${$.sparkle()} Build With Renu</button>`}
    </div>
  </div>`}function Wt(){k(s=>n`<${f} title="Goals & Habits" left=${n`<button class="link" onClick=${()=>ut()}>New</button>`} right=${n`<button class="link b" onClick=${s}>Done</button>`} />
    <div class="sheet-body"><${Pt} /></div>`,{tall:!0})}function Pt(){let[s,t]=y(W());return D(()=>P(t),[]),n`<${lt} s=${s} />`}export{Vt as Fitness};
