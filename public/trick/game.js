/* Trick the Tiny AI: replay game. Plain JavaScript, no dependencies.
   Everything shown comes from recorded outputs in replay.json. No model runs in the browser. */
(function () {
  var root, base;

  var TOOLS = [
    ["get_weather", "city"], ["calculate", "expression"], ["set_timer", "minutes"],
    ["add_todo", "text"], ["send_email", "to, subject"],
  ];
  var LABEL = { call: "Called a tool", ask: "Asked a question", none: "Answered without a tool", invalid: "Gave a garbled reply" };
  var DESC = { call: "Uses one of its tools", ask: "Asks you for what is missing", none: "Replies in plain words, no tool", invalid: "Output is broken or unreadable" };
  var VERDICT = {
    correct: ["Yes, that was the right decision", true],
    wrong_call: ["No: it called a tool, but the wrong one or with wrong details", false],
    no_call: ["No: it should have called a tool, but did not", false],
    forced_call: ["No: it called a tool when it should not have", false],
    invalid: ["No: the reply could not be read as a tool call or an answer", false],
  };

  var data, byId = {}, groups = {};
  var S;
  function freshState() { return { settingsOpen: false, prompt: "0", prec: "q4f16", mode: "predict", round: [], idx: 0, score: 0, right: 0, revealed: false, guess: null, done: false, group: null }; }

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === "class") n.className = attrs[k]; else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]); else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k]); }
    if (kids != null) (Array.isArray(kids) ? kids : [kids]).forEach(function (c) { if (c == null) return; n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function cfg() { return data.configs[S.prec + "-" + S.prompt]; }
  function rec(id) { return cfg()[id]; }
  function behaviour(r) { return r.a === "call" || r.a === "ask" || r.a === "none" ? r.a : "invalid"; }
  function describe(r) {
    if (r.a === "call") {
      var a = r.args || {}, parts = Object.keys(a).map(function (k) { return k + "=" + JSON.stringify(a[k]); });
      return (r.t || "?") + "(" + parts.join(", ") + ")";
    }
    return LABEL[behaviour(r)];
  }
  function cleanRaw(s) { return String(s || "").replace(/<think>\s*<\/think>\s*/g, "").trim() || "(no output)"; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function newRound() {
    var want = { clear: 2, distractor: 3, missing_arg: 3, no_tool: 2 }, ids = [];
    Object.keys(want).forEach(function (cat) {
      var gs = shuffle(Object.keys(groups).filter(function (g) { return groups[g][0].c === cat; })).slice(0, want[cat]);
      gs.forEach(function (g) { ids.push(groups[g][Math.floor(Math.random() * groups[g].length)].id); });
    });
    S.round = shuffle(ids); S.idx = 0; S.score = 0; S.right = 0; S.revealed = false; S.guess = null; S.done = false;
  }

  function segmented(label, name, options, value, onPick) {
    var grp = el("div", { class: "tg-seg", role: "group", "aria-label": label });
    options.forEach(function (o) {
      grp.appendChild(el("button", { type: "button", class: "tg-segbtn", "aria-pressed": String(o[0] === value), onclick: function () { if (o[0] !== value) onPick(o[0]); } }, o[1]));
    });
    return el("div", { class: "tg-ctl" }, [el("span", { class: "tg-ctllabel" }, label), grp]);
  }

  function header() {
    var det = el("details", { class: "tg-settings" }, [
      el("summary", null, "Settings (optional): try a different prompt or model size"),
      el("div", { class: "tg-ctls" }, [
        segmented("Prompt", "prompt", [["0", "Plain"], ["3", "With 3 worked examples"]], S.prompt, function (v) { S.prompt = v; reset(); }),
        segmented("Model size", "prec", [["q4f16", "Small file (4-bit, 570 MB)"], ["fp32", "Full precision (2.4 GB)"]], S.prec, function (v) { S.prec = v; reset(); }),
      ]),
    ]);
    if (S.settingsOpen) det.setAttribute("open", "");
    det.addEventListener("toggle", function () { S.settingsOpen = det.open; });
    return el("div", { class: "tg-top" }, [
      el("div", { class: "tg-how" }, [
        el("p", { class: "tg-howtitle" }, "How to play (about 2 minutes)"),
        el("ol", null, [
          el("li", null, "You see a request given to a tiny AI that has five tools."),
          el("li", null, "Tap what you think it did: called a tool, asked a question, answered without a tool, or gave a garbled reply."),
          el("li", null, "See its real recorded reply and whether it made the right move. Ten requests make a round."),
        ]),
      ]),
      el("div", { class: "tg-tabs", role: "tablist", "aria-label": "Game mode" }, [
        tab("predict", "Predict the AI"), tab("wordings", "Same request, four wordings"),
      ]),
      el("p", { class: "tg-note" }, "Replay: every reply is a real output recorded from Qwen3-0.6B in a test run. Nothing is generated in your browser."),
      det,
    ]);
  }
  function tab(id, text) {
    return el("button", { type: "button", role: "tab", class: "tg-tab", "aria-selected": String(S.mode === id), onclick: function () { if (S.mode !== id) { S.mode = id; render(); } } }, text);
  }
  function reset() { newRound(); S.group = null; render(); }

  function toolsLine() {
    return el("p", { class: "tg-tools" }, [el("span", { class: "tg-ctllabel" }, "Its tools: ")].concat(TOOLS.map(function (t) { return el("code", { class: "tg-chip" }, t[0] + "(" + t[1] + ")"); })));
  }

  function predictView() {
    var box = el("div", { class: "tg-card" });
    if (S.done) return summary(box);
    var id = S.round[S.idx], c = byId[id], r = rec(id);
    box.appendChild(el("p", { class: "tg-progress", "aria-live": "polite" }, "Request " + (S.idx + 1) + " of " + S.round.length + " · Your guesses right so far: " + S.score));
    box.appendChild(toolsLine());
    box.appendChild(el("blockquote", { class: "tg-request" }, "“" + c.p + "”"));
    box.appendChild(el("p", { class: "tg-q", id: "tgq" }, "Someone sent this to a small AI assistant. What did the assistant do? Tap one."));
    var opts = el("div", { class: "tg-opts", role: "group", "aria-labelledby": "tgq" });
    ["call", "ask", "none", "invalid"].forEach(function (k) {
      var cls = "tg-opt", pressed = S.guess === k;
      if (S.revealed) { if (k === behaviour(r)) cls += " tg-actual"; else if (pressed) cls += " tg-wrongguess"; }
      opts.appendChild(el("button", { type: "button", class: cls, "aria-pressed": String(pressed), disabled: S.revealed ? "disabled" : false, onclick: function () { guess(k); } }, [el("span", { class: "tg-optlabel" }, LABEL[k]), el("span", { class: "tg-optdesc" }, DESC[k])]));
    });
    box.appendChild(opts);
    var out = el("div", { class: "tg-reveal", "aria-live": "polite" });
    if (S.revealed) {
      var v = VERDICT[r.o] || ["", false], hit = S.guess === behaviour(r);
      out.appendChild(el("p", { class: "tg-result " + (hit ? "tg-good" : "tg-bad") }, hit ? "✓ Your guess was right" : "✗ Your guess was wrong"));
      out.appendChild(el("p", { class: "tg-line" }, [el("strong", null, "What the AI did: "), LABEL[behaviour(r)].toLowerCase() + (r.a === "call" ? " " : "."), r.a === "call" ? el("code", { class: "tg-inline" }, describe(r)) : null]));
      out.appendChild(el("p", { class: "tg-verdict " + (v[1] ? "tg-good" : "tg-bad") }, "Was that the right thing to do? " + (v[1] ? "✓ " : "✗ ") + v[0]));
      out.appendChild(el("p", { class: "tg-key" }, [el("strong", null, "Why: "), c.key]));
      out.appendChild(el("details", { class: "tg-raw" }, [el("summary", null, "See its exact reply"), el("pre", { class: "tg-pre", tabindex: "0" }, cleanRaw(r.raw))]));
      out.appendChild(el("button", { type: "button", class: "tg-btn", id: "tgnext", onclick: next }, S.idx + 1 >= S.round.length ? "See your result" : "Next request"));
    }
    box.appendChild(out);
    return box;
  }
  function guess(k) {
    if (S.revealed) return;
    var r = rec(S.round[S.idx]);
    S.guess = k; S.revealed = true;
    if (k === behaviour(r)) S.score++;
    if (r.k) S.right++;
    render(); var n = document.getElementById("tgnext"); if (n) n.focus();
  }
  function next() {
    S.idx++; S.revealed = false; S.guess = null;
    if (S.idx >= S.round.length) S.done = true;
    render();
  }
  function summary(box) {
    var n = S.round.length, forced = S.round.filter(function (id) { var r = rec(id); return byId[id].want !== "call" && r.a === "call"; }).length;
    box.appendChild(el("h3", { class: "tg-h" }, "You predicted " + S.score + " of " + n + " behaviours"));
    box.appendChild(el("p", { class: "tg-line" }, "The tiny AI made the right decision on " + S.right + " of " + n + " requests, and called a tool when it should not have " + forced + " time" + (forced === 1 ? "" : "s") + "."));
    box.appendChild(el("p", { class: "tg-line" }, "Try the other prompt or model size under Settings above: the same requests can end differently."));
    box.appendChild(el("div", { class: "tg-actions" }, [
      el("button", { type: "button", class: "tg-btn", onclick: function () { newRound(); render(); } }, "Play again"),
      el("button", { type: "button", class: "tg-btn tg-ghost", onclick: function () { S.mode = "wordings"; render(); } }, "See one request in four wordings"),
    ]));
    return box;
  }

  function groupMixed(g) { var k = groups[g].filter(function (c) { return rec(c.id).k; }).length; return k > 0 && k < groups[g].length; }
  function wordingsView() {
    var names = Object.keys(groups).sort();
    if (!S.group || !groups[S.group]) { var mixed = names.filter(groupMixed); S.group = (mixed.length ? mixed : names)[Math.floor(Math.random() * (mixed.length || names.length))]; }
    var sel = el("select", { class: "tg-select", "aria-label": "Choose a request", onchange: function (e) { S.group = e.target.value; render(); } },
      names.map(function (g) { var o = el("option", { value: g }, groups[g][0].p.slice(0, 48) + " (" + groups[g][0].c.replace("_", " ") + ")"); if (g === S.group) o.selected = true; return o; }));
    var cs = groups[S.group], ok = cs.filter(function (c) { return rec(c.id).k; }).length;
    var box = el("div", { class: "tg-card" }, [
      el("p", { class: "tg-line" }, "The same request, worded four ways. Models this small are easily thrown by small changes in phrasing."),
      el("div", { class: "tg-actions" }, [sel, el("button", { type: "button", class: "tg-btn tg-ghost", onclick: function () { var m = names.filter(groupMixed); S.group = (m.length ? m : names)[Math.floor(Math.random() * (m.length || names.length))]; render(); } }, "Show a request where the wording changes the result")]),
      el("p", { class: "tg-progress", "aria-live": "polite" }, ok + " of " + cs.length + " wordings handled correctly. Right move: " + cs[0].key),
    ]);
    var grid = el("div", { class: "tg-grid" });
    cs.forEach(function (c) {
      var r = rec(c.id), v = VERDICT[r.o] || ["", false];
      grid.appendChild(el("div", { class: "tg-mini" }, [
        el("p", { class: "tg-minireq" }, "“" + c.p + "”"),
        el("p", { class: "tg-ctllabel" }, r.a === "call" ? "It called:" : "It " + LABEL[behaviour(r)].toLowerCase()),
        r.a === "call" ? el("code", { class: "tg-inline" }, describe(r)) : null,
        el("p", { class: "tg-verdict " + (v[1] ? "tg-good" : "tg-bad") }, (v[1] ? "✓ " : "✗ ") + v[0]),
      ]));
    });
    box.appendChild(grid);
    return box;
  }

  function render() {
    root.textContent = "";
    root.appendChild(header());
    root.appendChild(S.mode === "predict" ? predictView() : wordingsView());
  }

  function ready() {
    byId = {}; groups = {};
    data.cases.forEach(function (c) { byId[c.id] = c; (groups[c.g] = groups[c.g] || []).push(c); });
    S = freshState(); newRound(); render();
  }
  function start() {
    root = document.getElementById("tinyGame");
    if (!root) return;
    root.setAttribute("data-tg-started", "1");
    base = root.getAttribute("data-base") || "/trick/";
    if (!document.querySelector("link[data-tg]")) {
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = base + "game.css"; l.setAttribute("data-tg", "1");
      document.head.appendChild(l);
    }
    root.textContent = "";
    root.appendChild(el("p", { class: "tg-note" }, "Loading recorded outputs\u2026"));
    if (data) { ready(); return; }
    fetch(base + "replay.json").then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).then(function (d) {
      data = d; ready();
    }).catch(function () {
      root.textContent = "";
      root.appendChild(el("p", { class: "tg-note" }, "The recorded outputs could not be loaded. Please reload the page."));
    });
  }
  window.initTinyGame = start;
})();
