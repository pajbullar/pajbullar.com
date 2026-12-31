---
layout: post
title: "Skriva med runor"
date: 2026-12-31 00:20:00 +0100
shelf: verktyg
---

<div class="runor-text" data-runor-lang="sv" markdown="1">

En kul grej med runor är att det är omöjligt att hålla reda på alla tidsepoker och medföljande förändringar i ljud och utseende på bokstäver om du faktiskt vill skriva korrekt med dom. Tydligen finns det lokala varianter också - något jag totalt ignorerat i den här guiden och istället använt standardformer som gäller för hela Sverige i stort.

Det här verktyget översätter ljud, inte bokstäver - på samma sätt runor användes i praktiken. Skriv en mening i rutan för att se hur det skulle sett ut i fyra olika perioder. Ai har sammanfattat mer info nedanför från riksantikvariets hemsida. Ha kul!

</div>
<div class="runor-text" data-runor-lang="en" markdown="1" hidden>

A fun thing about runes is that it is impossible to keep track of all the eras and the accompanying changes in sounds and letter shapes if you actually want to write correctly with them. Apparently there are local variants too — something I have totally ignored in this guide, using standard forms that apply to Sweden as a whole instead.

This tool translates sounds, not letters — the way runes were used in practice. Write a sentence in the box to see how it would have looked in four different periods. AI has summarised more information below from the Swedish National Heritage Board's website. Have fun!

</div>
<div class="runor-text" data-runor-lang="ru" markdown="1" hidden>

Забавная вещь с рунами: невозможно уследить за всеми эпохами и сопутствующими изменениями звуков и внешнего вида букв, если действительно хочешь писать ими правильно. Оказывается, есть ещё и местные варианты — то, что я в этом руководстве полностью проигнорировал, используя вместо этого стандартные формы, действующие для Швеции в целом.

Этот инструмент переводит звуки, а не буквы — так, как руны использовались на практике. Напишите предложение в поле, чтобы увидеть, как оно выглядело бы в четырёх разных периодах. ИИ обобщил дополнительную информацию ниже с сайта Шведского управления национального наследия. Приятного пользования!

</div>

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

<div class="runor-text" data-runor-lang="sv" markdown="1">

## Så läser du resultatet

Translittereringen överför runorna tecken för tecken till bokstäver. Den visar alltså vad som står ristat, inte exakt hur det lät. I den vikingatida raden täckte en runa ofta flera ljud: t-runan skrev både t och d, k-runan både k och g, i-runan i, e och ä, och u-runan u, o, y och ö. Därför blir ”sten” vikingatida *stin* — ristaren skrev ljudet, inte vår stavning.

Ordskiljarna är också periodbundna. Urnordiskt skrevs runorna ofta i en enda lång följd utan skiljetecken. Vikingatida blev ordskiljare vanliga, med flera former — två punkter, en punkt, kryss eller plus — och valet var ristarnas stil, ungefär som handstil. Medeltida, under latinskt inflytande, kommer mellanslaget. I verktyget kan du välja ordskiljare för de vikingatida versionerna; punkt är standard.

Stungna runor är bron mellan vikingatid och medeltid. En prick på en befintlig runa skapar ett nytt tecken: stungen i-runa blir e, stungen k-runa blir g. De dök upp i slutet av 1000-talet, men långt ifrån alla ristare använde dem, och den som gjorde det var inte alltid konsekvent. Kryssrutan visar hur en ristare då *kunde* ha skrivit. I medeltida skrift är stingningarna standard, i urnordiska fanns de inte alls.

## Ärligt om osäkerheten

Uttalet är rekonstruerat. Vi vet inte exakt hur det lät, och normaliseringen till runsvenska är ett idealspråk. Verktyget visar hur det troligen skulle ha skrivits, inte hur det bevisligen skrevs. Moderna ljud som sj, tj, engelskans sh och ch eller ryskans ж, ш och щ fanns inte i runsvenskan och ersätts med närmaste ljud, med en flagga som säger det. Dubbeltecknade konsonanter skrivs enkelt, som ristarna gjorde. Och engelskan har en bonus: th-ljudet är det gamla läspljudet þ, som har en egen runa ᚦ i alla perioder — ett ljud svenskan tappade men runstenarna bevarar.

Guiden bygger på Riksantikvarieämbetets sidor [Allmänt om runor](https://www.raa.se/kulturarv/runor-och-runstenar/runskolan/allmant-om-runor/) och [Att läsa runor och runinskrifter](https://www.raa.se/kulturarv/runor-och-runstenar/att-lasa-runor-och-runinskrifter/).

</div>
<div class="runor-text" data-runor-lang="en" markdown="1" hidden>

## How to read the result

The transliteration transfers the runes sign by sign into letters. It shows what is carved, not exactly how it sounded. In the Viking Age row, one rune often covered several sounds: the t-rune wrote both t and d, the k-rune both k and g, the i-rune i, e and ä, and the u-rune u, o, y and ö. That is why "sten" (stone) becomes Viking Age *stin* — the carver wrote the sound, not our spelling.

Word dividers are period-bound too. In Proto-Norse, runes were often written in one long sequence without dividers. In the Viking Age, dividers became common, in several forms — two dots, one dot, a cross or a plus — and the choice was the carver's style, rather like handwriting. In the Middle Ages, under Latin influence, the space arrives. In the tool you can choose the divider for the Viking Age versions; a dot is the default.

Dotted runes are the bridge between the Viking Age and the Middle Ages. A dot on an existing rune creates a new sign: dotted i-rune becomes e, dotted k-rune becomes g. They appeared in the late 1000s, but far from all carvers used them, and those who did were not always consistent. The checkbox shows how a carver then *could* have written. In medieval writing the dots are standard; in Proto-Norse they did not exist at all.

## Honest about the uncertainty

The pronunciation is reconstructed. We do not know exactly how it sounded, and the normalisation to runic Norse is an ideal language. The tool shows how it probably would have been written, not how it provably was written. Modern sounds such as Swedish sj and tj, English sh and ch, or Russian ж, ш and щ did not exist in runic Norse and are replaced with the closest sound, with a flag saying so. Double consonants are written single, as the carvers did. And English has a bonus: the th sound is the old þ sound, which has its own rune ᚦ in every period — a sound Swedish lost but the rune stones preserve.

The guide is based on the Swedish National Heritage Board's pages [Allmänt om runor](https://www.raa.se/kulturarv/runor-och-runstenar/runskolan/allmant-om-runor/) and [Att läsa runor och runinskrifter](https://www.raa.se/kulturarv/runor-och-runstenar/att-lasa-runor-och-runinskrifter/).

</div>
<div class="runor-text" data-runor-lang="ru" markdown="1" hidden>

## Как читать результат

Транслитерация передаёт руны знак за знаком в буквы. Она показывает, что вырезано, а не то, как именно это звучало. В ряду эпохи викингов одна руна часто охватывала несколько звуков: руна t писала и t, и d, руна k — и k, и g, руна i — i, e и ä, а руна u — u, o, y и ö. Поэтому «sten» (камень) в эпоху викингов становится *stin* — резчик писал звук, а не наше написание.

Разделители слов тоже привязаны к периоду. В древнескандинавском руны часто писали одной длинной последовательностью без разделителей. В эпоху викингов разделители стали обычными, в нескольких формах — две точки, одна точка, крест или плюс, — и выбор был стилем резчика, примерно как почерк. В Средние века, под латинским влиянием, появляется пробел. В инструменте можно выбрать разделитель для версий эпохи викингов; по умолчанию — точка.

Пунктированные руны — мост между эпохой викингов и Средневековьем. Точка на существующей руне создаёт новый знак: пунктированная руна i становится e, пунктированная руна k — g. Они появились в конце 1000-х годов, но далеко не все резчики ими пользовались, а те, кто пользовался, не всегда были последовательны. Флажок показывает, как резчик тогда *мог* написать. В средневековом письме точки стандартны; в древнескандинавском их не было вовсе.

## Честно о неопределённости

Произношение реконструировано. Мы не знаем точно, как это звучало, а нормализация к руническому древнескандинавскому — идеальный язык. Инструмент показывает, как это, вероятно, писалось, а не как это доказуемо писалось. Современных звуков, таких как шведские sj и tj, английские sh и ch или русские ж, ш и щ, в руническом древнескандинавском не было, и они заменяются ближайшим звуком, с пометкой об этом. Двойные согласные пишутся одной буквой, как делали резчики. А у английского есть бонус: звук th — это старый звук þ, у которого есть собственная руна ᚦ во всех периодах, — звук, который шведский потерял, а рунические камни сохранили.

Руководство основано на страницах Шведского управления национального наследия [Allmänt om runor](https://www.raa.se/kulturarv/runor-och-runstenar/runskolan/allmant-om-runor/) и [Att läsa runor och runinskrifter](https://www.raa.se/kulturarv/runor-och-runstenar/att-lasa-runor-och-runinskrifter/).

</div>
