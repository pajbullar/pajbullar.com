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
  // One shared board. Everyone with the link sees and clicks the same cards.
  // The first browser (the one that created the link) relays changes to the others.
  var down = {}, peer = null, hostConn = null, guests = [], isHost = false;
  function el(id) { return document.getElementById(id); }
  function status(t) { el("vd-status").textContent = t; }
  function count() { return isHost ? guests.filter(function (c) { return c.open; }).length + 1 : null; }
  function render() {
    el("vd-board").innerHTML = people.map(function (p, i) {
      return "<div class='vd-card" + (down[i] ? " down" : "") + "' data-i='" + i + "'><div class='vd-face'>" + p[1] +
        "</div><div class='vd-name'>" + p[0] + "</div><div class='vd-job'>Yrke: " + p[2] +
        "</div><div class='vd-trait'>" + p[3] + "</div></div>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("#vd-board .vd-card"), function (c) {
      c.onclick = function () {
        var i = +c.getAttribute("data-i");
        down[i] = !down[i];
        render();
        broadcast({ type: "flip", index: i, down: down[i] });
      };
    });
  }
  function broadcast(obj, except) {
    if (isHost) guests.forEach(function (c) { if (c.open && c !== except) c.send(obj); });
    else if (hostConn && hostConn.open) hostConn.send(obj);
  }
  function onData(data, from) {
    if (!data || !data.type) return;
    if (data.type === "flip") {
      down[data.index] = data.down;
      render();
      if (isHost) broadcast(data, from);
    } else if (data.type === "state") {
      down = data.down || {};
      render();
    } else if (data.type === "reset") {
      down = {};
      render();
      if (isHost) broadcast(data, from);
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (!el("vd-board")) return;
    render();
    el("vd-reset").onclick = function () {
      down = {}; render(); broadcast({ type: "reset" });
    };
    Array.prototype.forEach.call(document.querySelectorAll(".vd-copy"), function (b) {
      b.onclick = function () {
        var input = el(b.getAttribute("data-copy")); input.select();
        if (navigator.clipboard) navigator.clipboard.writeText(input.value); else document.execCommand("copy");
        b.textContent = "Kopierad!";
      };
    });
    var joinId = location.hash.replace("#", "");
    peer = new Peer();
    peer.on("open", function (id) {
      if (joinId) {
        el("vd-link").value = location.href;
        status("Kopplar ihop er…");
        hostConn = peer.connect(joinId);
        hostConn.on("open", function () { status("Ni ser samma spelbräde. Klicka på ett kort för att vända det."); });
        hostConn.on("data", function (d) { onData(d, hostConn); });
        hostConn.on("close", function () { status("Förbindelsen bröts. Ladda om sidan."); });
      } else {
        isHost = true;
        el("vd-link").value = location.origin + location.pathname + "#" + id;
        status("Skicka länken till de andra. Alla med länken ser och kan klicka på samma spelbräde.");
      }
    });
    peer.on("connection", function (c) {
      if (!isHost) return;
      guests.push(c);
      c.on("open", function () {
        c.send({ type: "state", down: down });
        status("Ni är " + count() + " personer på samma spelbräde. Klicka på ett kort för att vända det.");
      });
      c.on("data", function (d) { onData(d, c); });
      c.on("close", function () { status("Ni är " + count() + " personer på samma spelbräde."); });
    });
    peer.on("error", function () { status("Något gick fel med uppkopplingen. Ladda om sidan och prova igen."); });
  });
})();
