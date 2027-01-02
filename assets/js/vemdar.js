(function () {
  var people = [
    ["Alma","👩‍🦰","Svetsare","Rött hår, gröna ögon. Gillar musik och att laga saker."],
    ["Björn","🧔","Mäklare","Skägg, blå ögon. Gillar hus och kaffe."],
    ["Cleo","👩🏾","Lärare","Lockigt hår, bruna ögon. Gillar böcker och dans."],
    ["David","👨‍🦲","Kock","Flint, bruna ögon. Gillar mat och fotboll."],
    ["Elsa","👵","Bibliotekarie","Grått hår, glasögon. Gillar böcker och te."],
    ["Felix","👱‍♂️","Personlig assistent","Blont hår, blå ögon. Gillar promenader och musik."],
    ["Greta","👩‍🦱","Sjuksköterska","Lockigt hår, gröna ögon. Gillar att hjälpa människor."],
    ["Hugo","🧑‍🦰","Elektriker","Rött hår, fräknar. Gillar teknik och spel."],
    ["Ida","👧","Student","Flätor, bruna ögon. Gillar tiktok och vänner."],
    ["Jonas","👨","Revisor","Mörkt hår, glasögon. Gillar siffror och lugn musik."],
    ["Klara","👱‍♀️","Frisör","Blont hår, blå ögon. Gillar smink och mode."],
    ["Leo","🧑🏽","Busschaufför","Mörkt hår, bruna ögon. Gillar att köra och resa."],
    ["Maja","👩","Svetsare","Brunt hår, gröna ögon. Gillar metall och rockmusik."],
    ["Nils","👴","Pensionär","Grått hår, skägg. Gillar trädgården och nyheter."],
    ["Olivia","👩🏽","Mäklare","Brunt hår, bruna ögon. Gillar hus och smink."],
    ["Pelle","👦","Student","Keps, blå ögon. Gillar fotboll och spel."],
    ["Rosa","👩‍🦳","Bagare","Vitt hår, glasögon. Gillar att baka och musik."],
    ["Sam","🧑","Programmerare","Glasögon, mörkt hår. Gillar datorer och kaffe."],
    ["Tina","👩‍🎤","Musiker","Färgat hår, smink. Gillar musik och tiktok."],
    ["Ulf","🧔‍♂️","Snickare","Skägg, blå ögon. Gillar trä och att bygga."],
    ["Vera","👱‍♀️","Revisor","Blont hår, glasögon. Gillar siffror och te."],
    ["Wilma","👩🏻","Personlig assistent","Svart hår, bruna ögon. Gillar människor och promenader."],
    ["Yusuf","🧔🏽","Läkare","Skägg, bruna ögon. Gillar att hjälpa människor och fotboll."],
    ["Zahra","🧕","Revisor","Lila slöja, bruna ögon. Gillar smink, tiktok, musik."]
  ];
  // role: "duo" (two players), "leader" (spectator host), "player" (in leader game)
  var role = "duo", mode = "secret", secret = null, down = {}, conn = null, peer = null;
  var ready = false, oppReady = false, over = false;
  var players = [null, null]; // leader: {conn, secret, down, ready}
  function el(id) { return document.getElementById(id); }
  function log(text) { var d = document.createElement("p"); d.textContent = text; el("vd-log").appendChild(d); }
  function status(text) { el("vd-status").textContent = text; }
  function send(obj) { if (conn && conn.open) conn.send(obj); }
  function sendState() {
    if (role === "player") send({ type: "state", secret: secret, down: down, ready: ready });
  }
  function cardHtml(p, i, isDown) {
    return "<div class='vd-card" + (isDown ? " down" : "") + "' data-i='" + i + "'><div class='vd-face'>" + p[1] +
      "</div><div class='vd-name'>" + p[0] + "</div><div class='vd-job'>Yrke: " + p[2] +
      "</div><div class='vd-trait'>" + p[3] + "</div></div>";
  }
  function render() {
    ["secret","flip","guess"].forEach(function (m) { el("vd-mode-" + m).classList.toggle("on", mode === m); });
    el("vd-board").innerHTML = people.map(function (p, i) { return cardHtml(p, i, down[i]); }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("#vd-board .vd-card"), function (c) {
      c.onclick = function () {
        var i = +c.getAttribute("data-i");
        if (over || role === "leader") return;
        if (mode === "secret") {
          secret = i;
          el("vd-secret").textContent = people[i][1] + " " + people[i][0];
          status("Hemlig person vald. Tryck på Klar när du är redo.");
          sendState();
        } else if (mode === "flip") {
          down[i] = !down[i]; render(); sendState();
        } else {
          if (!conn) { status("Vänta tills den andra spelaren är här."); return; }
          log("🎯 Du gissade på " + people[i][0] + ".");
          send({ type: "guess", index: i });
        }
      };
    });
  }
  function renderLeader() {
    [0, 1].forEach(function (n) {
      var pl = players[n], box = el("vd-player" + (n + 1));
      if (!pl) { box.innerHTML = "<h3>Spelare " + (n + 1) + "</h3><p>Väntar på spelaren…</p>"; return; }
      var sec = pl.secret === null || pl.secret === undefined ? "ingen vald än" : people[pl.secret][1] + " " + people[pl.secret][0];
      box.innerHTML = "<h3>Spelare " + (n + 1) + (pl.ready ? " ✓ klar" : "") + "</h3>" +
        "<p><b>Hemlig person:</b> " + sec + "</p><div class='vd-grid vd-mini'>" +
        people.map(function (p, i) { return cardHtml(p, i, pl.down && pl.down[i]); }).join("") + "</div>";
    });
  }
  function onData(data) {
    if (!data || !data.type) return;
    if (data.type === "ready") {
      oppReady = true; log("✅ Den andra spelaren är klar.");
      if (ready) { status("Båda är klara — fråga på! Fäll ner kort på ditt bräde."); mode = "flip"; render(); }
    } else if (data.type === "chat") log("💬 " + data.text);
    else if (data.type === "answer") log(data.yes ? "👍 Svar: Ja" : "👎 Svar: Nej");
    else if (data.type === "guess") {
      var correct = data.index === secret;
      log("🎯 Den andra spelaren gissade på " + people[data.index][0] + " — " + (correct ? "rätt!" : "fel."));
      send({ type: "result", correct: correct });
      if (correct) { over = true; status("Den andra spelaren vann! Din hemliga person var " + people[secret][0] + "."); }
    } else if (data.type === "result") {
      if (data.correct) { over = true; status("🎉 Rätt! Du vann!"); log("🎉 Du vann!"); }
      else log("❌ Fel gissning. Fortsätt fråga.");
    } else if (data.type === "restart") { reset(false); log("🔄 Nytt spel startat."); }
  }
  function leaderOnData(n, data) {
    var pl = players[n], other = players[1 - n];
    if (!pl || !data || !data.type) return;
    if (data.type === "state") {
      pl.secret = data.secret; pl.down = data.down || {}; pl.ready = data.ready;
      renderLeader(); return;
    }
    if (data.type === "ready") {
      pl.ready = true; log("✅ Spelare " + (n + 1) + " är klar."); renderLeader();
      if (other && other.conn.open) other.conn.send(data);
      return;
    }
    if (data.type === "chat") log("💬 Spelare " + (n + 1) + ": " + data.text);
    if (data.type === "answer") log((data.yes ? "👍" : "👎") + " Spelare " + (n + 1) + " svarar: " + (data.yes ? "Ja" : "Nej"));
    if (data.type === "guess") {
      log("🎯 Spelare " + (n + 1) + " gissade på " + people[data.index][0] + ".");
      if (other && other.secret !== null && other.secret !== undefined) {
        var correct = data.index === other.secret;
        log(correct ? "🎉 Spelare " + (n + 1) + " vann!" : "❌ Fel gissning.");
        pl.conn.send({ type: "result", correct: correct });
        other.conn.send({ type: "guess", index: data.index });
        return;
      }
    }
    if (other && other.conn.open) other.conn.send(data);
  }
  function setupConn(c) {
    conn = c;
    conn.on("open", function () {
      status(role === "player" ? "Du är med i spelet! Välj din hemliga person och tryck på Klar."
                               : "Din vän är här! Välj din hemliga person och tryck på Klar.");
      log("🔗 Ihopkopplade.");
      if (ready) send({ type: "ready" });
      sendState();
    });
    conn.on("data", onData);
    conn.on("close", function () { status("Förbindelsen bröts. Ladda om sidan för att börja om."); });
  }
  function reset(announce) {
    secret = null; down = {}; ready = false; oppReady = false; over = false; mode = "secret";
    el("vd-secret").textContent = "ingen vald";
    el("vd-log").innerHTML = "";
    status("Välj din hemliga person och tryck på Klar.");
    render(); sendState();
    if (announce) send({ type: "restart" });
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (!el("vd-board")) return;
    render();
    ["secret","flip","guess"].forEach(function (m) { el("vd-mode-" + m).onclick = function () { mode = m; render(); }; });
    el("vd-ready").onclick = function () {
      if (secret === null) { status("Välj en hemlig person först."); return; }
      ready = true; send({ type: "ready" }); sendState();
      status(oppReady ? "Båda är klara — fråga på!" : "Klar! Väntar på den andra spelaren…");
      if (oppReady) { mode = "flip"; render(); }
    };
    var restartFn = function () {
      if (role === "leader") {
        players.forEach(function (pl) { if (pl) { pl.secret = null; pl.down = {}; pl.ready = false; pl.conn.send({ type: "restart" }); } });
        el("vd-log").innerHTML = ""; renderLeader(); log("🔄 Nytt spel startat.");
      } else reset(true);
    };
    el("vd-restart").onclick = restartFn;
    if (el("vd-restart-leader")) el("vd-restart-leader").onclick = restartFn;
    el("vd-ask").onclick = function () {
      var v = el("vd-q").value.trim(); if (!v) return;
      log("💬 Du: " + v); send({ type: "chat", text: v }); el("vd-q").value = "";
    };
    el("vd-yes").onclick = function () { log("👍 Du svarar: Ja"); send({ type: "answer", yes: true }); };
    el("vd-no").onclick = function () { log("👎 Du svarar: Nej"); send({ type: "answer", yes: false }); };
    Array.prototype.forEach.call(document.querySelectorAll(".vd-copy"), function (b) {
      b.onclick = function () {
        var input = el(b.getAttribute("data-copy")); input.select();
        if (navigator.clipboard) navigator.clipboard.writeText(input.value); else document.execCommand("copy");
        b.textContent = "Kopierad!";
      };
    });
    var hash = location.hash.replace("#", "");
    var params = {};
    hash.split("&").forEach(function (kv) { var p = kv.split("="); if (p[0]) params[p[0]] = p[1] || ""; });
    peer = new Peer();
    if (params.ledare !== undefined && hash.indexOf("ledare") === 0) {
      role = "leader";
      el("vd-game").hidden = true;
      el("vd-leader").hidden = false;
      el("vd-invite").hidden = true;
      status("Du är gruppledare. Skicka en länk till varje spelare.");
      renderLeader();
      peer.on("open", function (id) {
        el("vd-link1").value = location.origin + location.pathname + "#spela=" + id + "&plats=1";
        el("vd-link2").value = location.origin + location.pathname + "#spela=" + id + "&plats=2";
      });
      peer.on("connection", function (c) {
        c.on("open", function () {
          var n = players[0] && players[0].conn.open ? 1 : 0;
          players[n] = { conn: c, secret: null, down: {}, ready: false };
          log("🔗 Spelare " + (n + 1) + " är här.");
          c.on("data", function (d) { leaderOnData(n, d); });
          renderLeader();
        });
      });
    } else if (params.spela) {
      role = "player";
      el("vd-invite").hidden = true;
      status("Kopplar ihop er…");
      peer.on("open", function () { setupConn(peer.connect(params.spela)); });
    } else if (hash) {
      el("vd-invite").hidden = true;
      status("Kopplar ihop er…");
      peer.on("open", function () { setupConn(peer.connect(hash)); });
    } else {
      peer.on("open", function (id) {
        el("vd-link").value = location.origin + location.pathname + "#" + id;
        el("vd-leader-link").value = location.origin + location.pathname + "#ledare";
        status("Skicka länken till en vän. När hen öppnar den kopplas ni ihop direkt.");
      });
      peer.on("connection", setupConn);
    }
    peer.on("error", function () { status("Något gick fel med uppkopplingen. Ladda om sidan och prova igen."); });
  });
})();
