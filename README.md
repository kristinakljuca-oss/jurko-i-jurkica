# Jurko i Jurkica – listići za ispis (predškola i 1.–4. razred OŠ)

Besplatne web-aplikacije koje izrađuju **listiće za ispis** za djecu: od predškole do 4. razreda osnovne škole.
Roditelj ili učitelj odabere dijete (dob ili razred), predmet i vrstu zadatka, a aplikacija složi listić spreman za ispis.
*Free printable worksheet generators for Croatian preschool and primary school (grades 1–4).*

## Isprobaj odmah (radi u pregledniku, bez prijave)

| Aplikacija | Za koga | Adresa |
|---|---|---|
| Jurko i Jurkica – predškola | djeca od 3 do 7 godina | https://jurko.pages.dev |
| Prvaši | 1. razred | https://jurko-prvas.pages.dev |
| Drugaši | 2. razred | https://jurko-drugas.pages.dev |
| Trećaši | 3. razred | https://jurko-trecas.pages.dev |
| Četvrtaši | 4. razred | https://jurko-cetvrtas.pages.dev |

## Što aplikacije rade
- **Predškola:** grafomotorika, tiskana slova, brojanje i računanje do 20, svijet oko nas (dani u tjednu, godišnja doba, zdravlje, promet, osjećaji), logika, bojanke. Bez pisanja riječi izvan „Pisanja” – dijete boji, zaokružuje ili reže i lijepi.
- **1.–4. razred:** hrvatski jezik, matematika, priroda i društvo, prema kurikulumu; razine težine i prilagodba djetetu (dijete još ne čita → upute sličicama).
- Ilustracije u jednom stilu, 3D sličice, scene iz priča (Pospanko), bojanke likova.
- Sve se izvršava u pregledniku (HTML/JavaScript, canvas), nema servera ni baze.

## Sadržaj repozitorija
```
predskola/   gotova aplikacija za predškolu (index.html + slike)
prvasi/      gotova aplikacija za 1. razred
drugasi/     gotova aplikacija za 2. razred
trecasi/     gotova aplikacija za 3. razred
cetvrtasi/   gotova aplikacija za 4. razred
izvorni-kod/ izvorni JavaScript i Python skripte za izgradnju (build_*.py spajaju datoteke u jedan index.html)
```
Svaka mapa aplikacije je samostalna statična stranica: dovoljno ju je posluživati bilo kojim web-poslužiteljem
(npr. `python3 -m http.server` u toj mapi) ili objaviti na Cloudflare Pages / GitHub Pages.

Slike (`jurko_slike*.json`, `bojanke_likovi.json`, `fluent.json`, `pospanko/`) učitavaju se iz iste mape;
bez njih aplikacija i dalje radi, samo s jednostavnijim sličicama.

## Autorica
Kristina Kljuca · izrađeno uz pomoć Claudea (Anthropic).
