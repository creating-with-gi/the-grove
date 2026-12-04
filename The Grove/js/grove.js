/* The Grove — shared data and browser storage. Static, local, no network.
   Progress schema v3 (state key aeo-grove-v3). Notes, time, place, timer and legend keep their v2 keys.
   The v2 state key is never rewritten by this file once v3 exists, so a rollback stays possible. */
(function(){
  /* Tests set window.GROVE_PREFIX to an "aeo-grove-test-…" prefix so real learner data is never touched. */
  var TP = window.GROVE_PREFIX;
  if(typeof TP !== "string"){ var m = /[?&]testprefix=(aeo-grove-test-[\w-]+)/.exec(location.search || ""); TP = m ? m[1] : ""; }
  var PX = /^aeo-grove-test-[\w-]+$/.test(TP) ? TP : "aeo-grove-";

  /* est = minutes for the lesson itself (reading + the short check). Provisional until the rewritten lessons settle. */
  var PAGES = [
    {id:"p00", n:"00", title:"Start here", phase:1, est:15},
    {id:"p01", n:"01", title:"Think like a business owner", phase:1, est:90},
    {id:"p02", n:"02", title:"Reading a business before testing", phase:1, est:40},
    {id:"p03", n:"03", title:"Think like a researcher", phase:2, est:120},
    {id:"p04", n:"04", title:"Think like an analyst", phase:3, est:120},
    {id:"p05", n:"05", title:"What AEO actually is", phase:4, est:25},
    {id:"p06", n:"06", title:"How AI decides what to say", phase:4, est:25},
    {id:"p07", n:"07", title:"The four question types", phase:4, est:25},
    {id:"p08", n:"08", title:"The prompt log", phase:4, est:90},
    {id:"p09", n:"09", title:"The six gaps", phase:4, est:25},
    {id:"p10", n:"10", title:"Fix, Build, Influence", phase:5, est:25},
    {id:"p11", n:"11", title:"Saying it in plain English", phase:5, est:25},
    {id:"p12", n:"12", title:"Measuring the delta", phase:5, est:25},
    {id:"p13", n:"13", title:"The Customer Clarity Audit", phase:6, est:35},
    {id:"p14", n:"14", title:"Getting clients", phase:6, est:30},
    {id:"p15", n:"15", title:"Glossary", phase:0, est:15},
    {id:"p16", n:"16", title:"The video garden", phase:0, est:20}
  ];
  PAGES.forEach(function(p){ p.href = "module-" + p.n + ".html"; });

  /* work = the gate artifact estimate; artifacts = where the evidence for the gate lives. */
  var PHASES = [
    {id:"ph1", n:1, name:"Understand", pages:["p00","p01","p02"],
     assignment:"Compare three businesses from different industries; pick one and write a scope note.",
     check:"can name buyer, fit and scope.", work:"60–90 min",
     artifact:"business comparison + scope note", files:[["business-comparison.csv","templates/business-comparison.csv"]]},
    {id:"ph2", n:2, name:"Investigate", pages:["p03"],
     assignment:"Write a research plan and log 20–30 distinct customer observations, or document why there are fewer.",
     check:"can gather a traceable, ethical sample.", work:"90–120 min",
     artifact:"research plan + log", files:[["research-log.csv","templates/research-log.csv"]]},
    {id:"ph3", n:3, name:"Analyze", pages:["p04"],
     assignment:"Build a customer question map and three evidence-backed findings.",
     check:"can reproduce a count and defend three bounded findings.", work:"90–120 min",
     artifact:"findings table + question map", files:[["findings.csv","templates/findings.csv"]]},
    {id:"ph4", n:4, name:"Test", pages:["p05","p06","p07","p08","p09"],
     assignment:"Run one documented experiment: 4 prompts × 2 engines × 2 runs.",
     check:"can repeat a baseline and distinguish output from cause.", work:"2–3 h",
     artifact:"16-row experiment log", files:[["baseline-log.csv","templates/baseline-log.csv"]]},
    {id:"ph5", n:5, name:"Solve", pages:["p10","p11","p12"],
     assignment:"Deliver one complete Customer Clarity Audit with a measurement plan.",
     check:"can explain one action and its evidence without jargon.", work:"3–4 h",
     artifact:"audit + measurement plan", files:[["recommendations.csv","templates/recommendations.csv"],["measurement-plan.csv","templates/measurement-plan.csv"]]},
    {id:"ph6", n:6, name:"Validate", pages:["p13","p14"],
     assignment:"Run one simulated end-to-end engagement; report real buyer validation separately.",
     check:"can cost the pilot and read buyer signals without calling interest a sale.", work:"2–3 h",
     artifact:"simulated delivery (scored) · real validation status (reported, never scored)", files:[["engagement walkthrough","module-13.html"]]}
  ];

  var GATE_STATUS = ["Introduced", "Guided", "Independent", "Demonstrated"];
  var CRITERIA = [
    ["evidence", "evidence integrity"], ["reasoning", "reasoning"], ["commercial", "commercial relevance"],
    ["feasibility", "feasibility"], ["communication", "communication"]
  ];
  var VALIDATION = ["", "no buyer contact yet", "outreach sent, no reply", "buyer signals only", "written commitment", "paid pilot"];

  var K = {
    state:PX + "v3", v2:PX + "v2", v1:PX + "v1",
    notes:PX + "notes-v2", time:PX + "time-v2", place:PX + "place-v2", timer:PX + "timer-v2", legend:PX + "legend-v2",
    backup:PX + "v2-backup-at"
  };

  function read(k, fb){ try{ var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; }catch(e){ return fb; } }
  function write(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } }
  function obj(x){ return !!x && typeof x === "object" && !Array.isArray(x); }
  function copy(x){ return JSON.parse(JSON.stringify(x)); }

  /* ---------- v1 -> v2 (unchanged rules; only runs when v1 data exists) ---------- */
  var OLD = {m00:"p00", m01:"p05", m02:"p06", m03:"p07", m04:"p02", m05:"p08", m06:"p09",
             m07:"p10", m08:"p12", m09:"p11", m10:"p13", m11:"p15", m12:"p14", m13:"p16"};
  function migrateV1(){
    if(read(K.v2, null) || read(K.state, null)) return false;
    var o = read(K.v1, null), on = read(PX + "notes-v1", null), ot = read(PX + "time-v1", null), op = read(PX + "place-v1", null);
    if(!o && !on && !ot && !op) return false;
    var s = {done:{}, hours:0, phases:{}, week:{}, pilot:{}};
    if(obj(o)){
      if(typeof o.hours === "number") s.hours = o.hours;
      if(o.done) Object.keys(OLD).forEach(function(k){ if(o.done[k] === true || o.done[k] === "done") s.done[OLD[k]] = true; });
    }
    var nn = {}, nt = {}, np = {};
    if(on) Object.keys(OLD).forEach(function(k){ if(on[k]) nn[OLD[k]] = on[k]; });
    if(ot) Object.keys(OLD).forEach(function(k){ if(ot[k]) nt[OLD[k]] = ot[k]; });
    if(op && op.current && OLD[op.current]) np.current = OLD[op.current];
    write(K.v2, s);
    if(!read(K.notes, null)) write(K.notes, nn);
    if(!read(K.time, null)) write(K.time, nt);
    if(!read(K.place, null)) write(K.place, np);
    return true;
  }

  /* ---------- v3 shape ---------- */
  function emptyGate(){ return {status:"", scores:{}, feedback:"", retry:"", evidence:"", updated:""}; }
  function normalize(s){
    if(!obj(s)) s = {};
    s.schema = 3;
    ["done","priorWork","phases","week","pilot","gates"].forEach(function(k){ if(!obj(s[k])) s[k] = {}; });
    if(typeof s.hours !== "number" || !isFinite(s.hours)) s.hours = 0;
    PHASES.forEach(function(ph){
      var g = s.gates["g" + ph.n];
      if(!obj(g)) g = s.gates["g" + ph.n] = emptyGate();
      if(!obj(g.scores)) g.scores = {};
      ["status","feedback","retry","evidence","updated"].forEach(function(k){ if(typeof g[k] !== "string") g[k] = ""; });
      if(GATE_STATUS.indexOf(g.status) < 0) g.status = "";
      CRITERIA.forEach(function(c){ var v = g.scores[c[0]]; if(v !== 0 && v !== 1 && v !== 2) delete g.scores[c[0]]; });
    });
    if(s.pilot.validation != null && VALIDATION.indexOf(s.pilot.validation) < 0) s.pilot.validation = "";
    return s;
  }
  /* v2 tracker -> v3 tracker. Pure. A tick on p01 becomes prior work: never a phase completion, never mastery. */
  function migrateV2(v2){
    var o = obj(v2) ? copy(v2) : {};
    var s = {schema:3, done:{}, priorWork:{}, hours:typeof o.hours === "number" ? o.hours : 0,
             phases:obj(o.phases) ? o.phases : {}, week:obj(o.week) ? o.week : {}, pilot:obj(o.pilot) ? o.pilot : {}, gates:{}};
    if(obj(o.done)) Object.keys(o.done).forEach(function(id){
      if(o.done[id] !== true) return;
      if(id === "p01") s.priorWork.p01 = true; else s.done[id] = true;
    });
    s.migratedFrom = 2; s.migratedAt = new Date().toISOString();
    return normalize(s);
  }
  function v2HasContent(v2){
    if(!obj(v2)) return false;
    if(obj(v2.done) && Object.keys(v2.done).some(function(k){ return v2.done[k] === true; })) return true;
    if(typeof v2.hours === "number" && v2.hours > 0) return true;
    if(obj(v2.phases) && Object.keys(v2.phases).some(function(k){
      var r = v2.phases[k]; return obj(r) && ((r.status && r.status !== "not started") || r.evidence || r.comp || r.keep || r.fix);
    })) return true;
    if(obj(v2.week) && Object.keys(v2.week).some(function(w){
      var x = v2.week[w]; return obj(x) && Object.keys(x).some(function(k){ return x[k] > 0; });
    })) return true;
    if(obj(v2.pilot) && Object.keys(v2.pilot).some(function(k){ return v2.pilot[k] !== "" && v2.pilot[k] != null; })) return true;
    var n = read(K.notes, {}) || {}, t = read(K.time, {}) || {};
    if(Object.keys(n).some(function(k){ return typeof n[k] === "string" && n[k].trim(); })) return true;
    return Object.keys(t).some(function(k){ return t[k] > 0; });
  }

  /* Boot: v1 -> v2 if needed; then either v3 exists, or v2 with real content waits for an exported backup, or v3 starts clean. */
  function boot(){
    migrateV1();
    if(read(K.state, null)) return "v3";
    var v2 = read(K.v2, null);
    if(v2HasContent(v2)) return "pending";
    write(K.state, v2 ? migrateV2(v2) : normalize({}));
    return "v3";
  }
  function pending(){ return !read(K.state, null) && v2HasContent(read(K.v2, null)); }

  /* While an upgrade is pending, pages keep reading and writing the v2 state exactly as before, so nothing is lost or skipped. */
  function stateKey(){ return pending() ? K.v2 : K.state; }
  function state(){
    if(pending()){
      var o = read(K.v2, {}) || {};
      ["done","phases","week","pilot"].forEach(function(k){ if(!obj(o[k])) o[k] = {}; });
      if(typeof o.hours !== "number") o.hours = 0;
      o.priorWork = {}; o.gates = {}; o.pendingUpgrade = true;
      return o;
    }
    return normalize(read(K.state, null));
  }
  function saveState(s){
    if(s && s.pendingUpgrade){
      var o = copy(s); delete o.priorWork; delete o.gates; delete o.pendingUpgrade;
      return write(K.v2, o);
    }
    return write(K.state, normalize(s));
  }

  /* ---------- backup, upgrade, export, import ---------- */
  function v2Export(){
    return {version:2, tracker:read(K.v2, {}) || {}, notes:read(K.notes, {}) || {}, time:read(K.time, {}) || {}, place:read(K.place, {}) || {}};
  }
  function markBackup(){ write(K.backup, new Date().toISOString()); }
  function backupDone(){ return !!read(K.backup, null); }
  function upgrade(){
    if(!pending()) return {ok:false, reason:"nothing to upgrade"};
    if(!backupDone()) return {ok:false, reason:"save your old progress to a file first"};
    var s = migrateV2(read(K.v2, {}));
    if(!write(K.state, s)) return {ok:false, reason:"this browser would not save"};
    return {ok:true, priorWork:!!s.priorWork.p01};
  }
  function exportData(){
    return {version:3, app:"the-grove", exportedAt:new Date().toISOString(), tracker:normalize(read(K.state, null)),
            notes:read(K.notes, {}) || {}, time:read(K.time, {}) || {}, place:read(K.place, {}) || {}};
  }
  function strMap(x){ if(!obj(x)) return false; return Object.keys(x).every(function(k){ return typeof x[k] === "string"; }); }
  function numMap(x){ if(!obj(x)) return false; return Object.keys(x).every(function(k){ return typeof x[k] === "number" && isFinite(x[k]); }); }
  /* Parse and validate an import. Pure: returns {ok, version, data:{tracker,notes,time,place}} or {ok:false, error}. Never writes. */
  function parseImport(text){
    var d;
    try{ d = typeof text === "string" ? JSON.parse(text) : text; }catch(e){ return {ok:false, error:"That file could not be read. It should be the JSON file saved from this page."}; }
    if(!obj(d) || !obj(d.tracker)) return {ok:false, error:"That file is not a progress file from this page."};
    if(d.version !== 2 && d.version !== 3) return {ok:false, error:"That file is from an older version of the grove that this page can't read. Its progress was carried over the first time you opened version 2."};
    var t = d.tracker;
    if((t.done != null && !obj(t.done)) || (t.hours != null && typeof t.hours !== "number") ||
       (t.phases != null && !obj(t.phases)) || (t.week != null && !obj(t.week)) || (t.pilot != null && !obj(t.pilot)) ||
       (t.gates != null && !obj(t.gates)) || (t.priorWork != null && !obj(t.priorWork)))
      return {ok:false, error:"That file looks damaged: some of its progress fields are the wrong shape. Nothing was changed."};
    var notes = d.notes == null ? {} : d.notes, time = d.time == null ? {} : d.time, place = d.place == null ? {} : d.place;
    if(!strMap(notes) || !numMap(time) || !obj(place)) return {ok:false, error:"That file looks damaged: its notes or times are the wrong shape. Nothing was changed."};
    var tracker = d.version === 2 ? migrateV2(t) : normalize(copy(t));
    return {ok:true, version:d.version, priorWork:!!tracker.priorWork.p01, data:{tracker:tracker, notes:notes, time:time, place:place}};
  }
  function applyImport(res){
    if(!res || !res.ok) return false;
    return write(K.state, res.data.tracker) && write(K.notes, res.data.notes) && write(K.time, res.data.time) && write(K.place, res.data.place);
  }

  /* ---------- gates ---------- */
  /* A pass needs all five criteria scored, an evidence reference, total >= 8, no zero and evidence integrity = 2.
     Page ticks, phase statuses and checklists are never consulted. */
  function gateResult(g){
    g = g || {};
    var sc = obj(g.scores) ? g.scores : {}, total = 0, scored = 0, zero = false;
    CRITERIA.forEach(function(c){ var v = sc[c[0]]; if(v === 0 || v === 1 || v === 2){ scored++; total += v; if(v === 0) zero = true; } });
    var complete = scored === CRITERIA.length, hasEv = typeof g.evidence === "string" && g.evidence.trim().length > 0;
    var pass = complete && hasEv && total >= 8 && !zero && sc.evidence === 2;
    var why = [];
    if(!complete) why.push((CRITERIA.length - scored) + " of 5 criteria not scored yet");
    if(!hasEv) why.push("no evidence reference");
    if(complete && total < 8) why.push("total under 8");
    if(zero) why.push("a criterion scored 0");
    if(sc.evidence === 0 || sc.evidence === 1) why.push("evidence integrity must be 2");
    return {total:total, scored:scored, complete:complete, pass:pass, why:why,
            label: pass ? "passed" : (scored === 0 && !hasEv ? "not scored yet" : "not passed yet")};
  }

  /* ---------- where she is ---------- */
  function page(id){ return PAGES.filter(function(p){ return p.id === id; })[0] || null; }
  function phaseOf(n){ return PHASES.filter(function(p){ return p.n === n; })[0] || null; }
  function phaseStatus(s, ph){ return (s.phases[ph.id] && s.phases[ph.id].status) || "not started"; }
  function gateOf(s, ph){ return (s.gates && s.gates["g" + ph.n]) || emptyGate(); }
  /* Current phase = the first phase whose gate has not passed. A phase marked "done" without a passing gate is still current. */
  function currentPhase(s){
    for(var i = 0; i < PHASES.length; i++){ if(!gateResult(gateOf(s, PHASES[i])).pass) return PHASES[i]; }
    return null;
  }
  function started(s){
    var notes = read(K.notes, {}) || {};
    if(Object.keys(s.done).length || Object.keys(s.priorWork || {}).length) return true;
    if(Object.keys(notes).some(function(k){ return notes[k] && String(notes[k]).trim(); })) return true;
    if(PHASES.some(function(ph){ return phaseStatus(s, ph) !== "not started"; })) return true;
    var pl = read(K.place, {}) || {};
    return !!pl.current;
  }
  function resumePage(s){
    var ph = currentPhase(s);
    if(!ph) return null;
    var pl = read(K.place, {}) || {};
    if(pl.current && ph.pages.indexOf(pl.current) > -1 && !s.done[pl.current]) return page(pl.current);
    for(var i = 0; i < ph.pages.length; i++){ if(!s.done[ph.pages[i]]) return page(ph.pages[i]); }
    return page(ph.pages[ph.pages.length - 1]);
  }
  /* The one next action: unread lesson in the current phase, else a pending retry, else the gate artifact. */
  function nextAction(s){
    var ph = currentPhase(s);
    if(!ph) return {kind:"finished", text:"All six gates have passed. Open your audit and validation notes.", href:"tracker.html#gates", est:""};
    var unread = ph.pages.filter(function(id){ return !s.done[id]; });
    if(unread.length){
      var p = resumePage(s); if(s.done[p.id]) p = page(unread[0]);
      return {kind:"lesson", phase:ph, page:p, text:"Read " + p.n + " · " + p.title + (s.priorWork && s.priorWork[p.id] ? " (rewritten since you last read it)" : ""),
              href:p.href, est:"about " + p.est + " min"};
    }
    var g = gateOf(s, ph);
    if(g.retry && g.retry.trim() && !gateResult(g).pass)
      return {kind:"retry", phase:ph, text:"Retry for gate " + ph.n + ": " + g.retry.trim(), href:"tracker.html#gate-" + ph.n, est:"30–60 min"};
    return {kind:"gate", phase:ph, text:"Gate " + ph.n + ": " + ph.assignment, href:"homework.html#phase-" + ph.n, est:ph.work};
  }
  function weekKey(d){
    d = d || new Date();
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
    var y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    var w = Math.ceil(((t - y0) / 86400000 + 1) / 7);
    return t.getUTCFullYear() + "-W" + (w < 10 ? "0" : "") + w;
  }
  var BUDGET = 10;
  function weekLeft(s, wk){
    var w = (s.week && s.week[wk || weekKey()]) || {}, t = 0;
    Object.keys(w).forEach(function(k){ var v = parseFloat(w[k]); if(isFinite(v) && v > 0) t += v; });
    return {logged:Math.round(t*100)/100, left:Math.max(0, Math.round((BUDGET - t)*100)/100)};
  }
  function fmtH(h){ return (h % 1 === 0 ? h : h.toFixed(2).replace(/0$/, "")) + " h"; }

  /* ---------- page furniture ---------- */
  function legend(){
    var d = document.querySelector("details.legend");
    if(!d) return;
    if(read(K.legend, false) === true) d.open = true;
    d.addEventListener("toggle", function(){ write(K.legend, d.open); });
  }
  function ticker(){
    var b = document.querySelector(".ticker-toggle");
    if(!b) return;
    b.addEventListener("click", function(){
      var t = document.querySelector(".ticker");
      var paused = t.classList.toggle("paused");
      b.setAttribute("aria-pressed", paused ? "true" : "false");
      b.textContent = paused ? "play" : "pause";
    });
  }

  /* Module pages: timer, notes, place. Behaviour unchanged from v2; only the state read/write goes through state()/saveState(). */
  function modulePage(id){
    var pl = read(K.place, {}) || {};
    var s0 = state();
    if(!s0.done[id] && page(id).phase !== 0){ pl.current = id; }
    pl.lastSeen = new Date().toISOString();
    write(K.place, pl);

    var clock = document.getElementById("clock"), startBtn = document.getElementById("tstart"),
        stopBtn = document.getElementById("tstop"), note = document.getElementById("tnote"), tick = null;
    function fmt(sec){ var m = Math.floor(sec/60), x = sec%60; return (m<10?"0":"")+m+":"+(x<10?"0":"")+x; }
    function elapsed(st){
      if(!st || st.id !== id || !st.startedAt) return 0;
      return Math.max(0, Math.round((Date.now() - new Date(st.startedAt).getTime())/1000));
    }
    function paint(){
      var st = read(K.timer, null), running = st && st.id === id;
      clock.textContent = fmt(elapsed(st));
      if(running){
        startBtn.hidden = true; stopBtn.hidden = false;
        note.textContent = "the clock is running. it stops when you log it or go home.";
        if(!tick) tick = setInterval(function(){ clock.textContent = fmt(elapsed(read(K.timer, null))); }, 1000);
      } else {
        startBtn.hidden = false; stopBtn.hidden = true;
        if(tick){ clearInterval(tick); tick = null; }
      }
    }
    function stop(){
      var st = read(K.timer, null);
      if(!st || st.id !== id) return false;
      var sec = elapsed(st);
      write(K.timer, null);
      if(sec >= 30){
        var time = read(K.time, {}) || {};
        time[id] = (time[id] || 0) + sec; write(K.time, time);
        var s = state();
        s.hours = Math.round((s.hours + sec/3600)*100)/100; saveState(s);
        note.textContent = "logged " + Math.max(1, Math.round(sec/60)) + " min to your progress. nice.";
      } else {
        note.textContent = "too short to log — that's fine.";
      }
      paint(); return true;
    }
    startBtn.addEventListener("click", function(){ write(K.timer, {id:id, startedAt:new Date().toISOString()}); paint(); stopBtn.focus(); });
    stopBtn.addEventListener("click", function(){ stop(); startBtn.focus(); });
    [].forEach.call(document.querySelectorAll(".stop-first"), function(a){ a.addEventListener("click", function(){ stop(); }); });

    var ta = document.getElementById("note-" + id), saved = document.getElementById("saved-" + id);
    if(ta){
      var notes = read(K.notes, {}) || {};
      ta.value = notes[id] || "";
      var t, markT;
      ta.addEventListener("input", function(){
        notes = read(K.notes, {}) || {};
        notes[id] = ta.value; write(K.notes, notes);
        saved.textContent = "saved";
        clearTimeout(t); t = setTimeout(function(){ saved.textContent = ""; }, 1500);
        clearTimeout(markT);
        markT = setTimeout(function(){
          if(ta.value.trim().length < 3) return;
          var s = state();
          if(s.done[id] === true) return;
          s.done[id] = true; saveState(s);
          var p2 = read(K.place, {}) || {};
          if(p2.current === id){
            var i = PAGES.indexOf(page(id)), nxt = null;
            for(var j = i + 1; j < PAGES.length; j++){ if(PAGES[j].phase !== 0 && !s.done[PAGES[j].id]){ nxt = PAGES[j]; break; } }
            p2.current = nxt ? nxt.id : null; write(K.place, p2);
          }
          saved.textContent = "saved · page marked read";
        }, 900);
      });
    }
    paint();
  }

  /* index.html "your place" block: phase, the one next action, its time estimate and the week's remaining budget. */
  function homePlace(){
    var G = window.Grove, s = G.state();
    var ph = G.currentPhase(s), na = G.nextAction(s), wl = G.weekLeft(s);
    var line = document.getElementById("comeback-line"), btn = document.getElementById("comeback-btn"),
        phNow = document.getElementById("phase-now"), asg = document.getElementById("assign-now"),
        soft = document.getElementById("comeback-soft"), tm = document.getElementById("place-time");
    function put(el, parts){
      el.innerHTML = "";
      parts.forEach(function(x){
        if(x.b){ var b = document.createElement("strong"); b.textContent = x.b; el.appendChild(b); }
        else el.appendChild(document.createTextNode(x));
      });
    }
    put(tm, [{b:"Next step:"}, " " + (na.est || "—") + " · ", {b:"left this week:"}, " " + G.fmtH(wl.left) + " of " + G.BUDGET]);
    soft.textContent = "No streaks.";
    if(!ph){
      phNow.textContent = "All six gates have passed";
      line.textContent = "After Phase 6: open your audit and validation notes.";
      asg.hidden = true;
      btn.textContent = "open your audit and validation notes"; btn.href = "tracker.html";
      return;
    }
    phNow.textContent = "Phase " + ph.n + " · " + ph.name;
    put(asg, [{b:"The one open assignment: "}, ph.assignment]);
    if(s.pendingUpgrade){
      line.textContent = "Your progress needs one quick save before the grove can upgrade it. Nothing is lost.";
      btn.textContent = "save and upgrade my progress"; btn.href = "tracker.html#upgrade";
      return;
    }
    if(!G.started(s)) return;
    line.textContent = "Coming back? The one next action: " + na.text + ".";
    btn.textContent = na.kind === "lesson" ? "pick up where you stopped" : "open the next step"; btn.href = na.href;
  }

  var status = boot();

  window.Grove = {PAGES:PAGES, PHASES:PHASES, K:K, PREFIX:PX, GATE_STATUS:GATE_STATUS, CRITERIA:CRITERIA, VALIDATION:VALIDATION, BUDGET:BUDGET,
    read:read, write:write, state:state, saveState:saveState, stateKey:stateKey, page:page,
    phaseOf:phaseOf, phaseStatus:phaseStatus, gateOf:gateOf, gateResult:gateResult, currentPhase:currentPhase, started:started,
    resumePage:resumePage, nextAction:nextAction, homePlace:homePlace, weekKey:weekKey, weekLeft:weekLeft, fmtH:fmtH, modulePage:modulePage,
    boot:boot, pending:pending, bootStatus:status, migrateV1:migrateV1, migrateV2:migrateV2, normalize:normalize, v2HasContent:v2HasContent,
    v2Export:v2Export, markBackup:markBackup, backupDone:backupDone, upgrade:upgrade,
    exportData:exportData, parseImport:parseImport, applyImport:applyImport};

  if(typeof document !== "undefined"){ legend(); ticker(); }
})();
