---
layout: post
title: "Skriva med runor"
date: 2026-12-31 00:20:00 +0100
shelf: verktyg
---

Runor är inte ett alfabet, utan flera. Under mer än tusen år förändrades runraden i Sverige: den urnordiska med 24 tecken, den vikingatida med 16, och den medeltida där stungna runor till slut gav lika många tecken som det latinska alfabetet. Samma ljud kunde skrivas med olika runor i olika tider, och samma runa kunde stå för olika ljud.

Det här verktyget översätter ljud, inte bokstäver. Skriv en mening på svenska, engelska eller ryska, så visas den i fyra perioder — urnordiska, vikingatida kortkvist, vikingatida långkvist och medeltida — med translitterering under varje version. Flaggorna berättar var ett modernt ljud saknades och närmaste runa fick ta över.

<div class="runor-verktyg">
  <div class="runor-small" id="runor-langlabel">Inmatningsspråk:</div>
  <div id="runor-langs"></div>
  <label class="runor-small" id="runor-inlabel" for="runor-inp">Skriv en mening på svenska</label>
  <input type="text" id="runor-inp" value="Lowe reste denna stenen">
  <div class="runor-small" id="runor-seplabel">Ordskiljare i vikingatida versioner:</div>
  <div id="runor-seps"></div>
  <label class="runor-small"><input type="checkbox" id="runor-dotted" checked> <span id="runor-dottedlabel">Stungna runor även i sen vikingatid</span></label>
  <div class="runor-note" id="runor-notebox"></div>
  <div id="runor-out"></div>
</div>
<script src="{{ '/assets/js/runor.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>

## Så läser du resultatet

Translittereringen överför runorna tecken för tecken till bokstäver. Den visar alltså vad som står ristat, inte exakt hur det lät. I den vikingatida raden täckte en runa ofta flera ljud: t-runan skrev både t och d, k-runan både k och g, i-runan i, e och ä, och u-runan u, o, y och ö. Därför blir ”sten” vikingatida *stin* — ristaren skrev ljudet, inte vår stavning.

Ordskiljarna är också periodbundna. Urnordiskt skrevs runorna ofta i en enda lång följd utan skiljetecken. Vikingatida blev ordskiljare vanliga, med flera former — två punkter, en punkt, kryss eller plus — och valet var ristarnas stil, ungefär som handstil. Medeltida, under latinskt inflytande, kommer mellanslaget. I verktyget kan du välja ordskiljare för de vikingatida versionerna; punkt är standard.

Stungna runor är bron mellan vikingatid och medeltid. En prick på en befintlig runa skapar ett nytt tecken: stungen i-runa blir e, stungen k-runa blir g. De dök upp i slutet av 1000-talet, men långt ifrån alla ristare använde dem, och den som gjorde det var inte alltid konsekvent. Kryssrutan visar hur en ristare då *kunde* ha skrivit. I medeltida skrift är stingningarna standard, i urnordiska fanns de inte alls.

## Ärligt om osäkerheten

Uttalet är rekonstruerat. Vi vet inte exakt hur det lät, och normaliseringen till runsvenska är ett idealspråk. Verktyget visar hur det troligen skulle ha skrivits, inte hur det bevisligen skrevs. Moderna ljud som sj, tj, engelskans sh och ch eller ryskans ж, ш och щ fanns inte i runsvenskan och ersätts med närmaste ljud, med en flagga som säger det. Dubbeltecknade konsonanter skrivs enkelt, som ristarna gjorde. Och engelskan har en bonus: th-ljudet är det gamla läspljudet þ, som har en egen runa ᚦ i alla perioder — ett ljud svenskan tappade men runstenarna bevarar.

Guiden bygger på Riksantikvarieämbetets sidor [Allmänt om runor](https://www.raa.se/kulturarv/runor-och-runstenar/runskolan/allmant-om-runor/) och [Att läsa runor och runinskrifter](https://www.raa.se/kulturarv/runor-och-runstenar/att-lasa-runor-och-runinskrifter/).
