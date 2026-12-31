(function () {
  var chosenSep = "·", lang = "sv";
  var sepOptions = [":", "·", "×", "+", ""];
  var defaults = { sv: "Lowe reste denna stenen", en: "Lowe raised this stone", ru: "лиса бежит по льду" };
  var periods = [
    { name: { sv: "Urnordiska, ca 200–700", en: "Proto-Norse, c. 200–700", ru: "Древнескандинавский, ок. 200–700" },
      sub: { sv: "Äldre runraden, 24 tecken · ofta utan ordskiljare", en: "Elder futhark, 24 signs · often no word dividers", ru: "Старший футарк, 24 знака · часто без разделителей" },
      sep: "",
      map: { a:"ᚨ",b:"ᛒ",c:"ᚲ",d:"ᛞ",e:"ᛖ",f:"ᚠ",g:"ᚷ",h:"ᚺ",i:"ᛁ",j:"ᛃ",k:"ᚲ",l:"ᛚ",m:"ᛗ",n:"ᚾ",o:"ᛟ",p:"ᛈ",q:"ᚲ",r:"ᚱ",s:"ᛊ",t:"ᛏ",u:"ᚢ",v:"ᚹ",w:"ᚹ",y:"ᚢ",z:"ᛉ",å:"ᚨ",ä:"ᛖ",ö:"ᛟ",þ:"ᚦ" },
      trans: { c:"k",q:"k",w:"w",z:"ʀ" } },
    { name: { sv: "Vikingatida kortkvist, 800–900-tal", en: "Viking Age short-twig, 800s–900s", ru: "Эпоха викингов, коротковетвистые, 800–900-е" },
      sub: { sv: "Yngre runraden, 16 tecken", en: "Younger futhark, 16 signs", ru: "Младший футарк, 16 знаков" },
      viking: true,
      map: { a:"ᚭ",b:"ᛒ",c:"ᚴ",d:"ᛐ",e:"ᛁ",f:"ᚠ",g:"ᚴ",h:"ᚼ",i:"ᛁ",j:"ᛁ",k:"ᚴ",l:"ᛚ",m:"ᛘ",n:"ᚿ",o:"ᚢ",p:"ᛒ",q:"ᚴ",r:"ᚱ",s:"ᛌ",t:"ᛐ",u:"ᚢ",v:"ᚠ",w:"ᚠ",y:"ᚢ",z:"ᛌ",å:"ᚭ",ä:"ᛅ",ö:"ᚢ",þ:"ᚦ" },
      trans: { a:"ą",c:"k",d:"t",e:"i",g:"k",j:"i",o:"u",p:"b",q:"k",v:"f",w:"f",y:"u",z:"s",å:"ą",ä:"a",ö:"u" } },
    { name: { sv: "Vikingatida långkvist, 1000-tal", en: "Viking Age long-branch, 1000s", ru: "Эпоха викингов, длинноветвистые, 1000-е" },
      sub: { sv: "Yngre runraden, 16 tecken", en: "Younger futhark, 16 signs", ru: "Младший футарк, 16 знаков" },
      viking: true,
      map: { a:"ᛅ",b:"ᛒ",c:"ᚴ",d:"ᛏ",e:"ᛁ",f:"ᚠ",g:"ᚴ",h:"ᚼ",i:"ᛁ",j:"ᛁ",k:"ᚴ",l:"ᛚ",m:"ᛘ",n:"ᚾ",o:"ᚬ",p:"ᛒ",q:"ᚴ",r:"ᚱ",s:"ᛋ",t:"ᛏ",u:"ᚢ",v:"ᚠ",w:"ᚠ",y:"ᚢ",z:"ᛋ",å:"ᚬ",ä:"ᛅ",ö:"ᚢ",þ:"ᚦ" },
      trans: { c:"k",d:"t",e:"i",g:"k",j:"i",o:"o",p:"b",q:"k",v:"f",w:"f",y:"u",z:"s",å:"o",ä:"a",ö:"u" } },
    { name: { sv: "Medeltida, 1100–1500-tal", en: "Medieval, 1100s–1500s", ru: "Средневековые, 1100–1500-е" },
      sub: { sv: "Stungna runor · mellanslag", en: "Dotted runes · spaces", ru: "Пунктированные руны · пробелы" },
      sep: " ",
      map: { a:"ᛅ",b:"ᛒ",c:"ᚴ",d:"ᛑ",e:"ᛂ",f:"ᚠ",g:"ᚵ",h:"ᚼ",i:"ᛁ",j:"ᛁ",k:"ᚴ",l:"ᛚ",m:"ᛘ",n:"ᚾ",o:"ᚬ",p:"ᛔ",q:"ᚴ",r:"ᚱ",s:"ᛋ",t:"ᛏ",u:"ᚢ",v:"ᚡ",w:"ᚡ",y:"ᛦ",z:"ᛋ",å:"ᚬ",ä:"ᛂ",ö:"ᚢ",þ:"ᚦ" },
      trans: { c:"k",q:"k",w:"v",z:"s",å:"o",ä:"e",ö:"u" } }
  ];
  var dottedMap = { e:["ᛂ","e"], g:["ᚵ","g"], y:["ᛦ","y"], ö:["ᛦ","y"] };
  var ruMap = { а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"ö",ж:"§",з:"z",и:"i",й:"j",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"ts",ч:"¤",ш:"§",щ:"§",ъ:"",ы:"y",ь:"",э:"e",ю:"ju",я:"ja" };
  var cyr = { a:"а",b:"б",d:"д",e:"е",f:"ф",g:"г",h:"х",i:"и",j:"й",k:"к",l:"л",m:"м",n:"н",o:"о",p:"п",r:"р",s:"с",t:"т",u:"у",v:"в",w:"в",y:"ю","ą":"а","ʀ":"р","ŋ":"нг","þ":"тх"," ":" " };
  function toCyr(s) { return s.split("").map(function (ch) { return cyr[ch] || ch; }).join(""); }
  var L = {
    sv: { lang:"Inmatningsspråk:", inp:"Skriv en mening på svenska", sep:"Ordskiljare i vikingatida versioner:", none:"ingen", dotted:"Stungna runor även i sen vikingatid", trans:"Translitterering",
      note:"Stungna runor är prickar som skapar nya tecken för ljud runraden saknade. De dök upp i slutet av 1000-talet, men långt ifrån alla ristare använde dem. I medeltida skrift är de standard, i urnordiska fanns de inte.<table><tr><td class='bigrune'>ᛁ → ᛂ</td><td>e skilt från i</td></tr><tr><td class='bigrune'>ᚴ → ᚵ</td><td>g skilt från k</td></tr><tr><td class='bigrune'>ᚢ → ᛦ</td><td>y och ö skilt från u och o</td></tr><tr><td class='bigrune'>ᛏ → ᛑ</td><td>d skilt från t (medeltida)</td></tr><tr><td class='bigrune'>ᛒ → ᛔ</td><td>p skilt från b (medeltida)</td></tr></table>" },
    en: { lang:"Input language:", inp:"Write a sentence in English", sep:"Word divider in Viking Age versions:", none:"none", dotted:"Dotted runes in late Viking Age too", trans:"Transliteration",
      note:"Dotted runes are dots that create new signs for sounds the rune row lacked. They appeared in the late 1000s, but far from all carvers used them. In medieval writing they are standard; in Proto-Norse they did not exist.<table><tr><td class='bigrune'>ᛁ → ᛂ</td><td>e separate from i</td></tr><tr><td class='bigrune'>ᚴ → ᚵ</td><td>g separate from k</td></tr><tr><td class='bigrune'>ᚢ → ᛦ</td><td>y and ö separate from u and o</td></tr><tr><td class='bigrune'>ᛏ → ᛑ</td><td>d separate from t (medieval)</td></tr><tr><td class='bigrune'>ᛒ → ᛔ</td><td>p separate from b (medieval)</td></tr></table>" },
    ru: { lang:"Язык ввода:", inp:"Напишите предложение по-русски", sep:"Разделитель слов в версиях эпохи викингов:", none:"нет", dotted:"Пунктированные руны и в позднюю эпоху викингов", trans:"Транслитерация",
      note:"Пунктированные руны — это точки, создающие новые знаки для звуков, которых не хватало в руническом ряду. Они появились в конце 1000-х годов, но далеко не все резчики ими пользовались. В средневековом письме они стандартны, в древнескандинавском их не было.<table><tr><td class='bigrune'>ᛁ → ᛂ</td><td>е отдельно от и</td></tr><tr><td class='bigrune'>ᚴ → ᚵ</td><td>г отдельно от к</td></tr><tr><td class='bigrune'>ᚢ → ᛦ</td><td>ю и ё отдельно от у и о</td></tr><tr><td class='bigrune'>ᛏ → ᛑ</td><td>д отдельно от т (средневековые)</td></tr><tr><td class='bigrune'>ᛒ → ᛔ</td><td>п отдельно от б (средневековые)</td></tr></table>" }
  };
  function toSounds(text) {
    var t = text.toLowerCase();
    if (lang === "sv") return t.replace(/x/g,"ks").replace(/sj|skj|stj/g,"§").replace(/tj|kj/g,"¤").replace(/ng/g,"ŋ").replace(/ck/g,"k");
    if (lang === "en") return t.replace(/th/g,"þ").replace(/sh/g,"§").replace(/ch/g,"¤").replace(/ng/g,"ŋ").replace(/x/g,"ks").replace(/ph/g,"f").replace(/ck/g,"k").replace(/qu/g,"kv").replace(/j/g,"d¤");
    var out = "";
    t.split("").forEach(function (ch) { if (ch === " ") out += " "; else if (ruMap[ch] !== undefined) out += ruMap[ch]; });
    return out;
  }
  function convert(text, p, useDotted) {
    var sep = p.viking ? (chosenSep ? " " + chosenSep + " " : "") : p.sep;
    var runes = "", trans = "", notes = [];
    function note(n) { if (notes.indexOf(n) < 0) notes.push(n); }
    var t = toSounds(text).replace(/([bcdfghjklmnpqrstvwxz])\1+/g, "$1");
    var low = text.toLowerCase();
    if (lang === "ru") {
      if (/[жшщ]/.test(low)) note("звуков ж/ш/щ не было — ближе всего с");
      if (low.indexOf("ч") >= 0) note("звука ч не было — ближе всего ти");
      if (low.indexOf("ы") >= 0) note("ы пишется руной у/ю");
      if (/[ьъ]/.test(low)) note("мягкий/твёрдый знак без руны — опускается");
    }
    if (lang === "en") {
      if (/sh/.test(low)) note("sh did not exist in runic Norse — closest s");
      if (/ch/.test(low)) note("ch did not exist — closest ti");
      if (/th/.test(low)) note("th is the old þ sound — it has its own rune ᚦ");
    }
    if (lang === "sv" && low.indexOf("x") >= 0) note("x = k+s, två runor");
    t.split("").forEach(function (ch) {
      if (ch === " ") { runes += sep; trans += " "; return; }
      if (ch === "§") { runes += "ᛋ"; trans += "s"; if (lang === "sv") note("sj-ljudet fanns inte — närmast s"); return; }
      if (ch === "¤") { runes += "ᛏᛁ"; trans += "ti"; if (lang === "sv") note("tj-ljudet fanns inte — närmast ti"); return; }
      if (ch === "ŋ") { var urn = p.name.sv.indexOf("Urn") === 0; runes += urn ? "ᛜ" : "ᚾᚴ"; trans += urn ? "ŋ" : "nk"; return; }
      if (p.viking && useDotted && dottedMap[ch]) {
        runes += dottedMap[ch][0]; trans += dottedMap[ch][1];
        note(lang === "ru" ? "пунктированная руна для " + toCyr(ch) : lang === "en" ? "dotted rune for " + ch : "stungen runa för " + ch);
        return;
      }
      if (p.map[ch]) {
        runes += p.map[ch]; trans += (ch === "þ" ? "þ" : p.trans[ch] || ch);
        if (ch === "w" && lang === "sv") note("w skrevs som v-ljud");
        if ("åäö".indexOf(ch) >= 0 && p.name.sv.indexOf("Medel") !== 0 && lang === "sv") note(ch + " med " + (p.trans[ch] || ch) + "-runan");
        if (ch === "e" && p.viking && !useDotted) note(lang === "ru" ? "е руной и (без точки)" : lang === "en" ? "e written with the i-rune (undotted)" : "e med i-runan (ostungen)");
      }
    });
    return { runes: runes, trans: lang === "ru" ? toCyr(trans) : trans, notes: notes };
  }
  function el(id) { return document.getElementById(id); }
  function render() {
    var l = L[lang];
    el("runor-langlabel").textContent = l.lang;
    el("runor-inlabel").textContent = l.inp;
    el("runor-seplabel").textContent = l.sep;
    el("runor-dottedlabel").textContent = l.dotted;
    el("runor-notebox").innerHTML = l.note;
    el("runor-langs").innerHTML = [["sv","Svenska"],["en","English"],["ru","Русский"]].map(function (pair) {
      return "<button type='button' class='runor-btn" + (lang === pair[0] ? " on" : "") + "' data-lang='" + pair[0] + "'>" + pair[1] + "</button>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (b) {
      b.onclick = function () { lang = b.getAttribute("data-lang"); el("runor-inp").value = defaults[lang]; render(); };
    });
    el("runor-seps").innerHTML = sepOptions.map(function (s) {
      return "<button type='button' class='runor-btn" + (s === chosenSep ? " on" : "") + "' data-sep='" + s + "'>" + (s || l.none) + "</button>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("[data-sep]"), function (b) {
      b.onclick = function () { chosenSep = b.getAttribute("data-sep"); render(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-runor-lang]"), function (d) {
      d.hidden = d.getAttribute("data-runor-lang") !== lang;
    });
    var v = el("runor-inp").value || "";
    var useDotted = el("runor-dotted").checked;
    el("runor-out").innerHTML = periods.map(function (p) {
      var r = convert(v, p, useDotted);
      return "<div class='runor-card'><h3>" + p.name[lang] + "</h3><div class='runor-small'>" + p.sub[lang] + "</div>" +
        "<div class='runor-runes'>" + (r.runes || "—") + "</div>" +
        "<div>" + l.trans + ": <b>" + r.trans + "</b></div>" +
        (r.notes.length ? "<div class='runor-small'>⚑ " + r.notes.join(" · ") + "</div>" : "") + "</div>";
    }).join("");
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (!el("runor-inp")) return;
    el("runor-inp").addEventListener("input", render);
    el("runor-dotted").addEventListener("change", render);
    render();
  });
})();
