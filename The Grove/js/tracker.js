/* Progress page: where you are, six gates, 17 pages, the 10-hour week, the private pilot log. Browser storage only.
   Gate passes come only from G.gateResult(scores + evidence). Page ticks and phase statuses never feed it. */
(function(){
  var G = window.Grove, K = G.K, CHECKS = window.CHECKS || {};
  var STATUS = ["not started", "in progress", "ready to check", "done"];
  var SCORE = [["", "not scored"], ["0", "0 · absent"], ["1", "1 · partial or assisted"], ["2", "2 · independent and defensible"]];
  var WEEK = [["practice", 5], ["learning", 2], ["research", 2, "market research and outreach"], ["content", 1]];
  var PILOT = [
    ["acq", "acquisition hours", "number"], ["delivery", "delivery hours", "number"], ["follow", "follow-up hours", "number"],
    ["quoted", "fee quoted ($)", "number"], ["collected", "fee collected ($)", "number"], ["expenses", "direct expenses ($)", "number"],
    ["minimum", "your own minimum ($/h)", "number"],
    ["signals", "buyer signals — compliments, a meeting, a request for scope, a written commitment, a payment (keep them separate)", "text"],
    ["objections", "objections and buyer feedback", "text"], ["next", "next step and follow-on demand", "text"]
  ];
  var PRIOR = "prior work — not a gate pass";

  var s = G.state();
  function $(id){ return document.getElementById(id); }
  function save(){ if(!G.saveState(s)){ var w = $("warn"); if(w) w.style.display = "block"; } }
  function el(tag, attrs, text){
    var e = document.createElement(tag);
    for(var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if(text != null) e.textContent = text;
    return e;
  }
  function field(id, label, control, hint){
    var wrap = el("div"); var l = el("label", {"for": id}, label);
    control.id = id; wrap.appendChild(l);
    if(hint){ var h = el("span", {"class":"hint", id:id + "-hint"}, hint); control.setAttribute("aria-describedby", h.id); wrap.appendChild(h); }
    wrap.appendChild(control); return wrap;
  }
  function msg(t){ $("io-msg").textContent = t; }
  function download(data, name){
    var blob = new Blob([JSON.stringify(data, null, 2)], {type:"application/json"});
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1500);
  }

  /* --- upgrade panel (v2 -> v3, export first) --- */
  function buildUpgrade(){
    var box = $("upgrade"), up = $("v2-upgrade");
    box.hidden = !G.pending();
    if(box.hidden) return;
    var ok = G.backupDone();
    up.disabled = !ok;
    $("v2-backup-state").textContent = ok ? "saved · grove-progress-v2-backup.json" : "not saved yet";
    $("v2-upgrade-why").textContent = ok ? "ready" : "available after you save the file";
  }
  $("v2-backup").addEventListener("click", function(){
    download(G.v2Export(), "grove-progress-v2-backup.json");
    G.markBackup(); buildUpgrade(); $("v2-upgrade").focus();
  });
  $("v2-upgrade").addEventListener("click", function(){
    var r = G.upgrade();
    if(!r.ok){ $("v2-upgrade-why").textContent = r.reason; return; }
    s = G.state(); all();
    msg("Progress upgraded. Your notes, time, weekly hours, pilot log and phase statuses carried over." + (r.priorWork ? " Old Module 01 is kept as " + PRIOR + "." : ""));
    $("now-h").setAttribute("tabindex", "-1"); $("now-h").focus();
  });

  /* --- gates --- */
  function buildGates(){
    var rows = $("gate-rows"); rows.innerHTML = "";
    if(s.pendingUpgrade){
      rows.appendChild(el("p", {"class":"card"}, "Gates open after you save your old progress and upgrade it, at the top of this page. Your pages, week and pilot log keep working meanwhile."));
      return;
    }
    G.PHASES.forEach(function(ph){
      var rec = s.phases[ph.id] || (s.phases[ph.id] = {status:"not started", evidence:"", comp:"", keep:"", fix:""});
      var g = G.gateOf(s, ph), pre = "g" + ph.n;
      var box = el("section", {"class":"gate-row", id:"gate-" + ph.n, "aria-labelledby":pre + "-h"});
      box.appendChild(el("h3", {id:pre + "-h"}, "Gate " + ph.n + " · " + ph.name));
      var pages = ph.pages.map(function(id){ return G.page(id).n; }).join(", ");
      box.appendChild(el("p", {"class":"chk"}, "Pages " + pages + ". Artifact: " + ph.artifact + ". The check: " + (CHECKS[ph.name] || ph.check)));
      if(ph.n === 1 && s.priorWork.p01) box.appendChild(el("p", {"class":"prior"}, "Old Module 01: " + PRIOR));
      if(ph.n === 6) box.appendChild(el("p", {"class":"chk"}, "This gate scores the simulated delivery only. Real buyer validation is reported in your private pilot log below and is never scored as success."));

      var grid = el("div", {"class":"field-grid"});
      var st = el("select");
      STATUS.forEach(function(v){ var o = el("option", {value:v}, v); if(v === rec.status) o.selected = true; st.appendChild(o); });
      st.addEventListener("change", function(){ rec.status = st.value; save(); summary(); });
      grid.appendChild(field(pre + "-st", "working status", st, "your own note on where the artifact is. not a pass."));

      var ev = el("input", {type:"text", placeholder:"e.g. business-comparison.csv, 3 Dec"}); ev.value = rec.evidence || "";
      ev.addEventListener("input", function(){ rec.evidence = ev.value; save(); summary(); });
      grid.appendChild(field(pre + "-art", "where the artifact is", ev));

      var cp = el("select");
      cp.appendChild(el("option", {value:""}, "not marked yet"));
      G.GATE_STATUS.forEach(function(v){ var o = el("option", {value:v}, v); if(v === g.status) o.selected = true; cp.appendChild(o); });
      cp.addEventListener("change", function(){ g.status = cp.value; touch(); });
      grid.appendChild(field(pre + "-cp", "competency", cp, "Introduced · Guided · Independent · Demonstrated"));

      var gev = el("input", {type:"text", placeholder:"e.g. rows R1–R24 rechecked against sources"}); gev.value = g.evidence;
      gev.addEventListener("input", function(){ g.evidence = gev.value; touch(); });
      grid.appendChild(field(pre + "-ev", "evidence checked for this score", gev, "required for a pass"));
      box.appendChild(grid);

      var fs = el("fieldset", {"class":"crit"}); fs.appendChild(el("legend", null, "score · 0, 1 or 2 on each"));
      var cg = el("div", {"class":"field-grid"});
      G.CRITERIA.forEach(function(c){
        var sel = el("select");
        SCORE.forEach(function(o){ var op = el("option", {value:o[0]}, o[1]); if(String(g.scores[c[0]] == null ? "" : g.scores[c[0]]) === o[0]) op.selected = true; sel.appendChild(op); });
        sel.addEventListener("change", function(){
          if(sel.value === "") delete g.scores[c[0]]; else g.scores[c[0]] = parseInt(sel.value, 10);
          touch();
        });
        cg.appendChild(field(pre + "-" + c[0], c[1] + (c[0] === "evidence" ? " (must be 2)" : ""), sel));
      });
      fs.appendChild(cg); box.appendChild(fs);

      var result = el("p", {"class":"gate-result", id:pre + "-result", "aria-live":"polite"});
      box.appendChild(result);

      var fg = el("div", {"class":"field-grid"});
      var fb = el("textarea", {rows:"2"}); fb.value = g.feedback;
      fb.addEventListener("input", function(){ g.feedback = fb.value; touch(); });
      var w1 = field(pre + "-fb", "feedback · the error, and why it matters", fb); w1.className = "wide"; fg.appendChild(w1);
      var rt = el("textarea", {rows:"2"}); rt.value = g.retry;
      rt.addEventListener("input", function(){ g.retry = rt.value; touch(); });
      var w2 = field(pre + "-rt", "retry · a different small scenario", rt, "not the same business or data again"); w2.className = "wide"; fg.appendChild(w2);
      box.appendChild(fg);

      if(rec.comp || rec.keep || rec.fix){
        box.appendChild(el("p", {"class":"earlier"}, "Earlier notes, before gates: " +
          [rec.comp && "competency " + rec.comp, rec.keep && "keep — " + rec.keep, rec.fix && "fix — " + rec.fix].filter(Boolean).join(" · ") + ". Kept, not scored."));
      }

      function paint(){
        var r = G.gateResult(g);
        box.dataset.pass = r.pass ? "yes" : "no";
        result.innerHTML = "";
        result.appendChild(document.createTextNode((r.pass ? "✓ Passed" : "○ " + r.label.charAt(0).toUpperCase() + r.label.slice(1)) + " · " + r.total + " / 10"));
        if(!r.pass && r.why.length) result.appendChild(el("span", {"class":"why"}, " — " + r.why.join("; ")));
      }
      function touch(){ g.updated = new Date().toISOString(); save(); paint(); summary(); }
      paint();
      rows.appendChild(box);
    });
  }

  /* --- pages --- */
  function buildPages(){
    var list = $("pages"); list.innerHTML = "";
    var times = G.read(K.time, {}) || {};
    G.PAGES.forEach(function(p){
      var li = el("li"); li.dataset.state = s.done[p.id] ? "done" : "not started";
      var cb = el("input", {type:"checkbox", id:"cb-" + p.id}); cb.checked = !!s.done[p.id];
      var lab = el("span", {"class":"t-label"});
      var l = el("label", {"for":"cb-" + p.id, "class":"visually-hidden"}, "read: " + p.n + " " + p.title);
      lab.appendChild(el("a", {href:p.href}, p.n + " — " + p.title));
      if(s.priorWork[p.id]){ lab.appendChild(document.createTextNode(" ")); lab.appendChild(el("span", {"class":"prior"}, PRIOR)); }
      var secs = times[p.id] || 0;
      var meta = (p.phase ? "phase " + p.phase : "shelf") + " · ~" + p.est + " min" + (secs >= 60 ? " · " + Math.round(secs/60) + " min logged" : "");
      cb.addEventListener("change", function(){
        if(cb.checked) s.done[p.id] = true; else delete s.done[p.id];
        li.dataset.state = cb.checked ? "done" : "not started"; save(); summary();
      });
      li.appendChild(cb); li.appendChild(l); li.appendChild(lab); li.appendChild(el("span", {"class":"ph"}, meta));
      list.appendChild(li);
    });
  }

  /* --- week --- */
  var wk = G.weekKey();
  function buildWeek(){
    var w = s.week[wk] || (s.week[wk] = {});
    var box = $("week"); box.innerHTML = "";
    WEEK.forEach(function(row){
      var inp = el("input", {type:"number", min:"0", step:"0.25", inputmode:"decimal"});
      inp.value = w[row[0]] || "";
      inp.addEventListener("input", function(){ var v = parseFloat(inp.value); w[row[0]] = isFinite(v) && v > 0 ? v : 0; save(); weekSum(); summary(); });
      box.appendChild(field("wk-" + row[0], (row[2] || row[0]) + " · " + row[1] + " h", inp));
    });
    weekSum();
  }
  function weekSum(){
    var t = G.weekLeft(s, wk).logged;
    $("week-total").textContent = t;
    $("week-note").textContent = t >= 10 ? "You hit the ceiling. Leave yourself a note and stop." : "";
    $("clock-total").textContent = G.fmtH(s.hours || 0);
  }

  /* --- pilot (private; never read by gates) --- */
  function buildPilot(){
    var box = $("pilot"); box.innerHTML = "";
    var vs = el("select");
    G.VALIDATION.forEach(function(v){ var o = el("option", {value:v}, v || "not recorded yet"); if(v === (s.pilot.validation || "")) o.selected = true; vs.appendChild(o); });
    vs.addEventListener("change", function(){ s.pilot.validation = vs.value; save(); });
    var vw = field("pl-validation", "real validation status · reported, not scored", vs); vw.className = "wide"; box.appendChild(vw);
    PILOT.forEach(function(f){
      var c = f[2] === "text" ? el("textarea", {rows:"3"}) : el("input", {type:"number", min:"0", step:"0.25", inputmode:"decimal"});
      c.value = s.pilot[f[0]] != null ? s.pilot[f[0]] : "";
      c.addEventListener("input", function(){ s.pilot[f[0]] = c.value; save(); pilotSum(); });
      var w = field("pl-" + f[0], f[1], c);
      if(f[2] === "text") w.className = "wide";
      box.appendChild(w);
    });
    pilotSum();
  }
  function num(k){ var v = parseFloat(s.pilot[k]); return isFinite(v) ? v : 0; }
  function pilotSum(){
    var net = num("collected") - num("expenses"), hrs = num("acq") + num("delivery") + num("follow");
    var hasFee = s.pilot.collected !== undefined && s.pilot.collected !== "";
    $("net").textContent = hasFee ? "$" + net.toFixed(2) : "no fee collected yet";
    var r = $("rate");
    if(hasFee && hrs > 0){
      var rate = net / hrs, min = num("minimum");
      r.textContent = "$" + rate.toFixed(2) + "/h over " + hrs + " h" + (min ? (rate >= min ? " · at or above your minimum" : " · below your minimum") : "");
    } else r.textContent = "—";
  }

  /* --- above the fold --- */
  function summary(){
    var ph = G.currentPhase(s), na = G.nextAction(s), n = $("now-next");
    n.innerHTML = "";
    if(ph) n.appendChild(document.createTextNode("Phase " + ph.n + " · " + ph.name + ". Next: "));
    n.appendChild(el("a", {href:na.href}, na.text));
    $("now-phase").textContent = ph ? "Phase " + ph.n + " · " + ph.name + " (gate " + ph.n + " of 6)" : "All six gates passed";
    $("now-est").textContent = na.est || "—";
    var wl = G.weekLeft(s, wk);
    $("now-left").textContent = G.fmtH(wl.left) + " (" + G.fmtH(wl.logged) + " logged)";
    if(ph){
      var g = G.gateOf(s, ph), r = G.gateResult(g);
      $("now-comp").textContent = (g.status || "not marked yet") + " · gate " + r.label + (r.scored ? " (" + r.total + "/10)" : "") +
        (ph.n === 1 && s.priorWork.p01 ? " · old Module 01: " + PRIOR : "");
    } else $("now-comp").textContent = "all gates passed";
    var latest = null;
    G.PHASES.forEach(function(p){ var g = G.gateOf(s, p); if((g.feedback.trim() || g.retry.trim()) && (!latest || g.updated > latest.g.updated)) latest = {p:p, g:g}; });
    $("now-fb").textContent = latest && latest.g.feedback.trim() ? "Gate " + latest.p.n + ": " + latest.g.feedback.trim() : "none yet";
    $("now-retry").textContent = latest && latest.g.retry.trim() ? "Gate " + latest.p.n + ": " + latest.g.retry.trim() : "none yet";

    var al = $("artifacts"); al.innerHTML = "";
    G.PHASES.forEach(function(p){
      var li = el("li"), r = G.gateResult(G.gateOf(s, p)), rec = s.phases[p.id] || {};
      li.appendChild(document.createTextNode((r.pass ? "✓ " : "○ ") + p.n + " · " + p.artifact + " — "));
      p.files.forEach(function(f, i){ if(i) li.appendChild(document.createTextNode(", ")); li.appendChild(el("a", {href:f[1]}, f[0])); });
      if(rec.evidence) li.appendChild(document.createTextNode(" · yours: " + rec.evidence));
      li.appendChild(el("span", {"class":"visually-hidden"}, r.pass ? " (gate passed)" : " (gate not passed)"));
      al.appendChild(li);
    });
  }

  function all(){ buildUpgrade(); buildGates(); buildPages(); buildWeek(); buildPilot(); summary(); }
  all(); save();

  $("export").addEventListener("click", function(){
    if(s.pendingUpgrade){ download(G.v2Export(), "grove-progress-v2-backup.json"); G.markBackup(); buildUpgrade(); msg("Saved your old progress. You can upgrade it at the top of the page."); return; }
    download(G.exportData(), "grove-progress.json"); msg("Saved grove-progress.json.");
  });
  $("import").addEventListener("click", function(){ $("importfile").click(); });
  $("importfile").addEventListener("change", function(e){
    var file = e.target.files && e.target.files[0]; if(!file) return;
    var fr = new FileReader();
    fr.onload = function(){
      var res = G.parseImport(fr.result);
      e.target.value = "";
      if(!res.ok){ msg(res.error); return; }
      if(!G.applyImport(res)){ msg("This browser would not save the file's progress. Nothing was changed."); return; }
      s = G.state(); all();
      msg(res.version === 2 ? "Loaded an older progress file and upgraded it." + (res.priorWork ? " Old Module 01 is kept as " + PRIOR + "." : "") + " Gates start empty." : "Loaded your progress file.");
    };
    fr.readAsText(file);
  });
  $("reset").addEventListener("click", function(){
    if(confirm("Clear every gate score, phase mark, page tick, note, weekly hour and pilot entry? Your older saved copy from before the upgrade is not touched.")){
      G.write(K.state, G.normalize({})); G.write(K.notes, {}); G.write(K.time, {}); G.write(K.place, {});
      s = G.state(); all(); msg("Everything on this page was cleared.");
    }
  });
})();
