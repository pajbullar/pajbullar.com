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
  var mode = "secret", secret = null, down = {}, conn = null, peer = null, ready = false, oppReady = false, over = false;
  function el(id) { return document.getElementById(id); }
  function log(text) { var d = document.createElement("p"); d.textContent = text; el("vd-log").appendChild(d); }
  function status(text) { el("vd-status").textContent = text; }
  function send(obj) { if (conn && conn.open) conn.send(obj); }
  function render() {
    ["secret","flip","guess"].forEach(function (m) {
      el("vd-mode-" + m).classList.toggle("on", mode === m);
    });
    el("vd-board").innerHTML = people.map(function (p, i) {
      return "<div class='vd-card" + (down[i] ? " down" : "") + "' data-i='" + i + "'><div class='vd-face'>" + p[1] +
        "</div><div class='vd-name'>" + p[0] + "</div><div class='vd-job'>Yrke: " + p[2] +
        "</div><div class='vd-trait'>" + p[3] + "</div></div>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll(".vd-card"), function (c) {
      c.onclick = function () {
        var i = +c.getAttribute("data-i");
        if (over) return;
        if (mode === "secret") {
          secret = i;
          el("vd-secret").textContent = people[i][1] + " " + people[i][0];
          status("Hemlig person vald. Tryck på Klar när du är redo.");
        } else if (mode === "flip") {
          down[i] = !down[i]; render();
        } else {
          if (!conn) { status("Vänta tills din vän har öppnat länken."); return; }
          log("🎯 Du gissade på " + people[i][0] + ".");
          send({ type: "guess", index: i });
        }
      };
    });
  }
  function onData(data) {
    if (!data || !data.type) return;
    if (data.type === "ready") {
      oppReady = true;
      log("✅ Din vän är klar.");
      if (ready) { status("Båda är klara — fråga på! Fäll ner kort på ditt bräde."); mode = "flip"; render(); }
    } else if (data.type === "chat") {
      log("💬 Vännen: " + data.text);
    } else if (data.type === "answer") {
      log(data.yes ? "👍 Vännen svarar: Ja" : "👎 Vännen svarar: Nej");
    } else if (data.type === "guess") {
      var correct = data.index === secret;
      log("🎯 Vännen gissade på " + people[data.index][0] + " — " + (correct ? "rätt!" : "fel."));
      send({ type: "result", correct: correct, secret: secret });
      if (correct) { over = true; status("Din vän vann! Din hemliga person var " + people[secret][0] + "."); }
    } else if (data.type === "result") {
      if (data.correct) { over = true; status("🎉 Rätt! Du vann!"); log("🎉 Du vann!"); }
      else log("❌ Fel gissning. Fortsätt fråga.");
    } else if (data.type === "restart") {
      reset(false); log("🔄 Vännen startade ett nytt spel.");
    }
  }
  function setupConn(c) {
    conn = c;
    conn.on("open", function () {
      status("Din vän är här! Välj din hemliga person och tryck på Klar.");
      log("🔗 Ihopkopplade.");
      if (ready) send({ type: "ready" });
    });
    conn.on("data", onData);
    conn.on("close", function () { status("Förbindelsen bröts. Ladda om sidan för att börja om."); });
  }
  function reset(announce) {
    secret = null; down = {}; ready = false; oppReady = false; over = false; mode = "secret";
    el("vd-secret").textContent = "ingen vald";
    el("vd-log").innerHTML = "";
    status("Välj din hemliga person och tryck på Klar.");
    render();
    if (announce) send({ type: "restart" });
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (!el("vd-board")) return;
    render();
    ["secret","flip","guess"].forEach(function (m) {
      el("vd-mode-" + m).onclick = function () { mode = m; render(); };
    });
    el("vd-ready").onclick = function () {
      if (secret === null) { status("Välj en hemlig person först."); return; }
      ready = true; send({ type: "ready" });
      status(oppReady ? "Båda är klara — fråga på!" : "Klar! Väntar på din vän…");
      if (oppReady) { mode = "flip"; render(); }
    };
    el("vd-restart").onclick = function () { reset(true); };
    el("vd-ask").onclick = function () {
      var v = el("vd-q").value.trim(); if (!v) return;
      log("💬 Du: " + v); send({ type: "chat", text: v }); el("vd-q").value = "";
    };
    el("vd-yes").onclick = function () { log("👍 Du svarar: Ja"); send({ type: "answer", yes: true }); };
    el("vd-no").onclick = function () { log("👎 Du svarar: Nej"); send({ type: "answer", yes: false }); };
    el("vd-copy").onclick = function () {
      var input = el("vd-link"); input.select();
      if (navigator.clipboard) navigator.clipboard.writeText(input.value);
      else document.execCommand("copy");
      el("vd-copy").textContent = "Kopierad!";
    };
    var joinId = location.hash.replace("#", "");
    peer = new Peer();
    peer.on("open", function (id) {
      if (joinId) {
        el("vd-invite").hidden = true;
        status("Kopplar ihop er…");
        setupConn(peer.connect(joinId));
      } else {
        el("vd-link").value = location.origin + location.pathname + "#" + id;
        status("Skicka länken till en vän. När hen öppnar den kopplas ni ihop direkt.");
      }
    });
    peer.on("connection", setupConn);
    peer.on("error", function () { status("Något gick fel med uppkopplingen. Ladda om sidan och prova igen."); });
  });
})();
