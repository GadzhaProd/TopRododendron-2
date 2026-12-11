# Languages on competitors' sites (11 Dec 2026)

Owner's question: which languages do competitors use on their sites? Internal research; never name competitors on the site.

Method: each homepage fetched once (`<html lang>`, `hreflang` links, language or country switch in the page). Sites that
answered with a bot check or 403 were not worked around; for those, search results only.

| Site | Languages | How |
|---|---|---|
| rhododendronwal.nl | Dutch only | `lang="nl"`, no switch, no hreflang |
| kwekerijnovazembla.nl | Dutch only | `lang="nl-NL"`, no switch |
| parkgraveland.nl | Dutch only | `lang="nl-NL"`, no switch |
| bomenbezorgd.nl | Dutch only | `lang="NL"`, no switch |
| directplant.nl | Dutch only | `lang="nl"`, no switch |
| tuinplantenwinkel.nl | Dutch only | `lang="nl"`, no switch |
| garmundo.nl | Dutch; separate shops in German (.de, .at, .ch), Flemish Dutch (.be), Danish (.dk), Swedish (.se) | hreflang to each country domain |
| Heijnen (heijnen-planten.nl) | Dutch; separate shops: haagplanten-heijnen.be, heckenpflanzen-heijnen.de, plantesdehaies-heijnen.fr, hackvaxter-heijnen.se | from search results (the .nl site answered 403) |
| Hedgy (hedgy-haagplanten.nl) | Dutch; separate German shop hedgy-heckenpflanzen.de, plus Swiss and Austrian ones (operator TOTALPLANTS B.V., per Trusted Shops) | from search results (the .nl site shows a bot check) |
| haag-planten.nl | not checked | 403; search results show nothing about other languages |
| hachmann.de | not checked | the connection did not complete; a German nursery |

Findings:
- Every specialist and every nursery of our size is Dutch only. None has an English or German switch on its Dutch site.
- Only the large webshops sell abroad, and they do it with a separate shop per country on its own domain and in that
  country's language, not with a language switch on one site.
- No one in this list offers English.

Sources (search): trustedshops.de/company/totalplants_b_v_/, heckenpflanzen-heijnen.de/rhododendron,
haagplanten-heijnen.be/rhododendron, plantesdehaies-heijnen.fr/rhododendron, hackvaxter-heijnen.se/rhododendron.
