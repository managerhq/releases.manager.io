---
title: "Kuingia salama zaidi, na programu zenye shughuli nyingi zinapunguza kasi ya Manager kwa kiasi kidogo kuliko awali"
description: "Kuondoka na kubadilisha nywila sasa kunafika kwenye kila kifaa ulichoingia nacho. Na programu nyingine inapoitumia Manager maombi mengi kwa mfululizo, maombi hayo sasa yanapeana zamu, kwa hiyo watu wanaotumia Manager wanacheleweshwa kidogo kuliko awali."
strings:
  "A copy of the laptop's login": "Nakala ya kuingia kwa kompyuta mpakato"
  "Before": "Awali"
  "Change password on the office computer": "Badilisha nywila kwenye kompyuta ya ofisini"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Kila kifaa lazima kiingie tena kwa nywila mpya. Awali, kifaa kilichokuwa kimeshaingia hakikuguswa kabisa na uwekaji upya wa nywila."
  "Laptop": "Kompyuta mpakato"
  "Log out on the laptop": "Ondoka kwenye kompyuta mpakato"
  "Logged in": "Imeingia"
  "Logged out": "Imeondolewa"
  "Now": "Sasa"
  "Office computer": "Kompyuta ya ofisini"
  "Phone": "Simu"
  "Pick one of the three to see what happens to each device.": "Chagua mojawapo ya haya matatu ili kuona kinachotokea kwa kila kifaa."
  "Refused": "Imekataliwa"
  "Reset a forgotten password": "Weka upya nywila uliyoisahau"
  "Start again": "Anza upya"
  "Still works": "Bado inafanya kazi"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Kompyuta mpakato inaondolewa kwa vyovyote vile, na vifaa vyako vingine haviguswi. Tofauti iko nyuma ya pazia: awali, kompyuta mpakato ilisahau tu kuingia kwake, na nakala ya kuingia huko ingeendelea kukubaliwa. Sasa kuingia kwenyewe kunafutwa."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Kompyuta ya ofisini, ulipofanyia mabadiliko, inabaki imeingia. Kompyuta mpakato na simu lazima ziingie tena kwa nywila mpya. Awali, ziliendelea tu kama kawaida."
  "What do you do?": "Unafanya nini?"
  "You are logged in on three devices": "Umeingia kwenye vifaa vitatu"
labels:
  "Logout": "Ondoka"
sourceHash: "3e71089c334a"
---
Maboresho matatu kwa biashara zinazotumia Manager mtandaoni: toleo la wingu na toleo la seva. Mawili yanafanya kuingia kwako kuwe salama zaidi. Moja linafanya watu wacheleweshwe kidogo kuliko awali wakati programu nyingine zinaitumia Manager kwa wingi.

## Kubadilisha nywila kunaviondoa vifaa vyako vingine

Sababu ya kawaida ya kubadilisha nywila ni wasiwasi kwamba mtu mwingine anaijua. Hadi sasa, kuibadilisha hakukumgusa yeyote aliyekuwa ameshaingia. Alibaki ndani tu.

Kuanzia toleo hili:

- **Badilisha nywila yako**, nawe unaondolewa kila mahali pengine. Kifaa ulichofanyia mabadiliko kinabaki kimeingia.
- **Weka upya nywila uliyoisahau**, nawe unaondolewa kila mahali. Unaingia tena kwa nywila mpya.

Jaribu:

<div data-widget="sessions"></div>

| Unachofanya | Vifaa vingine hapo awali | Vifaa vingine sasa |
|---|---|---|
| Unabadilisha nywila yako | Vinabaki vimeingia | Vinaondolewa |
| Unaweka upya nywila uliyoisahau | Vinabaki vimeingia | Vinaondolewa |

::: action
Hakuna cha kuweka. Tarajia tu kuingia tena kwenye vifaa vyako vingine baada ya kubadilisha nywila.
:::

## Kuondoka sasa ni kuondoka kweli

`Logout` sasa inafuta kuingia kwako ndani ya Manager yenyewe, si kwenye kivinjari unachotumia tu.

Hapo awali, kivinjari kilisahau kwamba ulikuwa umeingia, lakini Manager ingeendelea kukubali kuingia kulekule kama mtu angefanikiwa kukunakili. Hilo lilihitaji juhudi na nia mbaya, lakini kwenye kompyuta ya pamoja au ya kuazima ndilo hasa unalotaka kulizuia. Sasa limezuiwa: ukishaondoka, kuingia huko kumekwisha kila mahali.

## Programu zenye shughuli nyingi zinapunguza kasi ya Manager kwa kiasi kidogo kuliko awali

Biashara nyingi huunganisha programu nyingine na Manager: duka la mtandaoni linalotengeneza ankara, au skripti inayoingiza miamala ya benki usiku. Programu hizi zinaweza kutuma maombi kwa kasi kubwa kuliko mtu anavyobofya.

Mambo mawili yamebadilika ili watu wanaofanya kazi ndani ya Manager walihisi hilo kidogo kuliko awali:

- **Maombi ya programu yanapeana zamu.** Programu inapotuma maombi mengi kuliko seva inavyoweza kuyashughulikia kwa wakati mmoja, yale ya ziada husubiri kwenye foleni fupi. Programu inapata majibu yake baadaye kidogo tu. Watu wanaotumia Manager kwenye kivinjari hawasubiri kwenye foleni hiyo.
- **Programu zinatambuliwa haraka zaidi.** Kukagua nywila ni polepole kwa makusudi, ili kumchelewesha yeyote anayejaribu kuibahatisha. Programu ilikuwa ikipitia ukaguzi huo kwa kila ombi moja. Sasa Manager inaikumbuka programu ambayo imeshairuhusu kuingia, kwa hiyo ukaguzi unafanyika mara moja. Nywila zisizo sahihi bado zinakaguliwa kikamilifu, kila mara.

**Kwa nini hili ni muhimu:** uingizaji wa data wa usiku au muunganisho wenye shughuli nyingi usiwe kamwe sababu ya skrini yako kuwa nzito.

::: note Kwa wasanidi programu
Tuma maombi machache kwa wakati mmoja, si mamia. Manager ikijibu kwamba ina shughuli nyingi mno (hali ``429``), subiri sekunde moja kisha tuma ombi tena. Tazama [mwongozo wa API](https://guides.manager.io/admin/api/).
:::
