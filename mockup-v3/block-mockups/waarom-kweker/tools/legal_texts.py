# Mockup tool (not site code): the Dutch texts of the two legal pages (owner, 3 Dec: "делай обе страницы"; no lawyer for the
# mockup: drafts from public official guidance, the owner approves, a lawyer's check before launch is optional,
# docs/live-site-backlog.md). Facts only from the approved decisions (docs/bestellen-besluiten-2026-11-29.md, the owner's
# answers of 3 Dec in docs/anketa-vladelca.md), the guarantee page (garantie.html) and the footer. Unknown facts are left
# out or marked "volgt" (the btw number). Used by tools/build_legal.py.
# Each article: (id, title, [blocks]); a block is a paragraph (str) or a list (list of str). Inline links are written as
# HTML here on purpose (a few anchors only).
TEL = '<a href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a>'
WA = '<a href="https://wa.me/31620297849" target="_blank" rel="noopener noreferrer">06&nbsp;20&nbsp;29&nbsp;78&nbsp;49</a>'
MAIL = '<a href="mailto:info@toprhododendrons.nl">info@toprhododendrons.nl</a>'
VERSION = '7 december 2026'

VOORWAARDEN = [
    ('wie', 'Wie wij zijn', [
        'Top Rhododendrons is een familiekwekerij van rhododendrons in Otterlo, sinds 2001.',
        ['Kwekerij, voor afhalen en bezoek: Apeldoornseweg, Wekerom',
         'Kantoor en postadres: Esserbroekweg 2, 6731 DB Otterlo',
         f'Telefoon: {TEL} · WhatsApp: {WA} · E-mail: {MAIL}',
         'KvK-nummer: 82480273 · btw-identificatienummer: volgt',
         'Open: maandag tot en met vrijdag 08:00–17:00, zaterdag 09:00–13:00'],
    ]),
    ('toepassing', 'Wanneer deze voorwaarden gelden', [
        'Deze voorwaarden gelden voor elke bestelling bij Top Rhododendrons: via de website, per telefoon, per WhatsApp of op de kwekerij.',
        'Bestelt u als bedrijf, dan gelden ook de afspraken in artikel 10.',
    ]),
    ('aanbod', 'Prijzen en aanbod', [
        'Alle prijzen zijn in euro en inclusief btw. Bezorgen kost € 75 per bestelling, overal op het vasteland van Nederland. '
        'Afhalen op de kwekerij is gratis. Bezorgen op de Waddeneilanden spreken wij persoonlijk met u af.',
        'Rhododendrons zijn levende planten. Bloei, kleur en vorm kunnen iets verschillen van de foto’s op de website.',
        'Staat er een duidelijke vergissing in een prijs of tekst, dan hoeft u en hoeven wij die niet na te komen. '
        'Wij nemen dan contact met u op.',
    ]),
    ('bestelling', 'Uw bestelling', [
        'De overeenkomst komt tot stand zodra u uw bestelling plaatst met de knop “Bestellen en betalen”. '
        'U krijgt direct een bevestiging per e-mail.',
        'Is een soort of maat toch niet meer leverbaar, dan bellen wij u. U kiest dan een andere plant, of u krijgt uw geld '
        'voor die plant binnen 14 dagen terug.',
    ]),
    ('betalen', 'Betalen', [
        ['iDEAL | Wero: u betaalt direct bij het bestellen.',
         'Per overschrijving: u betaalt binnen 7 dagen. Wij rooien uw planten zodra uw betaling binnen is.',
         'Bij ontvangst: u betaalt contant of met een betaalverzoek op uw telefoon, bij bezorging of bij het afhalen.'],
        'Bestelt u voor € 1.000 of meer en betaalt u bij ontvangst, dan vragen wij telefonisch een aanbetaling van 50%.',
    ]),
    ('bezorgen', 'Bezorgen en afhalen', [
        'Wij bellen u binnen één werkdag na uw bestelling en spreken samen de dag af. Bij uw bestelling kunt u een dag kiezen '
        'die u goed uitkomt; dat is een voorkeur, de dag zelf spreken wij telefonisch af.',
        'Wij bezorgen met eigen transport op werkdagen, niet op feestdagen. Op de afgesproken dag noemen wij het dagdeel; '
        'de chauffeur belt ongeveer een half uur voor aankomst. Zorgt u ervoor dat iemand thuis is en dat de plek goed '
        'bereikbaar is.',
        'Afhalen kan op de kwekerij aan de Apeldoornseweg in Wekerom, maandag tot en met vrijdag 08:00–17:00 en zaterdag '
        '09:00–13:00, op de afgesproken dag.',
        'Een bestelling van alleen substraat bezorgen wij niet; die haalt u af op de kwekerij, in elke hoeveelheid, ook los in uw '
        'aanhanger. Bestelt u planten met bezorging, dan komt het substraat mee.',
        'Wij rooien uw planten vlak voor de levering. Meestal bezorgen wij binnen een week of ligt uw bestelling binnen een '
        'week klaar. Bij vorst of veel regen kan de dag schuiven; dan bellen wij u.',
        'De planten zijn voor uw rekening en risico vanaf het moment dat u ze ontvangt.',
    ]),
    # (owner, 7 Dec: "Да, делай так") plants: cancelling costs nothing until they are dug; after delivery living plants have no
    # withdrawal right (BW 6:230p, onder f; the European Commission's guidance 2021/C 525/01, 5.11.3); to be confirmed by
    # the lawyer. Substrate keeps its 14 days (the law), so the site needs the withdrawal function: annuleren.html (removed
    # 7 Dec, back 12 Dec at the owner's word, as a small footer link), see docs/bestellen-besluiten-2026-11-29.md §5.
    ('bedenktijd', 'Annuleren en bedenktijd', [
        'Wij rooien uw planten vlak voor de afgesproken dag. Tot dat moment kunt u uw bestelling kosteloos annuleren, '
        f'helemaal of voor een deel. Laat het ons zo vroeg mogelijk weten: via <a href="annuleren.html">Koop ongedaan maken</a>, per e-mail ({MAIL}), per WhatsApp of telefonisch.',
        'Planten zijn levend en gaan zonder goede verzorging snel achteruit. Daarom geldt voor planten geen bedenktijd '
        '(artikel 6:230p, onder f, van het Burgerlijk Wetboek): na de levering kunt u de koop van planten niet zonder '
        'opgave van reden ongedaan maken. Is er iets mis met een plant, dan gelden uw wettelijke rechten en de aangroeigarantie '
        'gewoon.',
        'Voor substraat heeft u 14 dagen bedenktijd vanaf de dag dat u het ontvangt. In die tijd kunt u de koop zonder '
        'opgave van reden ongedaan maken: laat het ons weten op een van de manieren hierboven. U mag ook het modelformulier '
        'hieronder gebruiken.',
        # (owner, 8 Dec: no sealed bags; mostly loose, sometimes in bags they fill themselves) so no "geopend"
        'U brengt het substraat terug naar de kwekerij in Wekerom; de kosten daarvan zijn voor u. Is het substraat gebruikt '
        'of vermengd, dan mogen wij de waardevermindering verrekenen.',
        'Heeft u al betaald, dan betalen wij u binnen 14 dagen na uw melding terug. Bij substraat mogen wij wachten tot wij '
        'het terug hebben.',
    ]),
    ('garantie', 'Aangroeigarantie', [
        'Koopt u als particulier, dan krijgt u drie maanden aangroeigarantie na levering: slaat een rhododendron niet aan, '
        'dan vervangen wij hem kosteloos door een plant van dezelfde soort en maat.',
        'Wat de garantie inhoudt en wat wij daarvoor van u vragen, staat in de <a href="garantie.html">garantievoorwaarden</a>. '
        'De garantie geldt naast uw wettelijke rechten en beperkt die niet.',
    ]),
    ('klachten', 'Klachten en uw wettelijke rechten', [
        'Bekijk de planten als u ze ontvangt. Klopt er iets niet, meld het ons dan zo snel mogelijk, met een paar foto’s. '
        'Meldt u het binnen twee maanden nadat u het ontdekte, dan is dat op tijd.',
        'Voldoet een plant bij levering niet aan wat u mocht verwachten, dan heeft u op grond van de wet recht op kosteloze '
        'vervanging, en als dat niet mogelijk is op prijsvermindering of ontbinding.',
        'Wij reageren binnen twee werkdagen en zoeken samen met u een oplossing.',
    ]),
    ('zakelijk', 'Bestellen als bedrijf', [
        'Bestelt u als bedrijf, dan krijgt u een factuur op naam van uw bedrijf. Daarvoor vragen wij de bedrijfsnaam en het '
        'factuuradres, en zo nodig uw KvK- en btw-nummer.',
        'Controleer de planten bij ontvangst en meld het binnen 8 dagen als er iets niet klopt.',
        'De aangroeigarantie en de bedenktijd gelden niet voor zakelijke kopers.',
        'Voor 25 planten of meer, of voor betaling op rekening, maken wij een offerte. Wat daarin staat, gaat voor deze '
        'voorwaarden.',
    ]),
    ('aansprakelijkheid', 'Aansprakelijkheid', [
        'Gaat er bij ons iets mis, dan zijn wij aansprakelijk voor de schade die daar rechtstreeks uit volgt, tot ten hoogste '
        'het bedrag van uw bestelling. Dat geldt niet bij opzet of grove nalatigheid, en het beperkt nooit uw rechten als '
        'consument volgens de wet.',
    ]),
    ('privacy', 'Uw gegevens', [
        'Wij gebruiken uw gegevens alleen voor uw bestelling, de levering, de betaling en de garantie. Hoe wij dat doen, staat '
        'in onze <a href="privacy.html">privacyverklaring</a>.',
    ]),
    ('recht', 'Geschillen', [
        f'Komen wij er samen niet uit, laat het ons dan eerst weten ({MAIL}); wij zoeken altijd eerst een oplossing met u.',
        'Op elke bestelling is het Nederlands recht van toepassing. Een geschil kan worden voorgelegd aan de bevoegde rechter.',
    ]),
]

# the official model form for withdrawal (BW 6:230m; the text published by the government and the ACM), for goods
MODELFORMULIER = [
    'Aan: Top Rhododendrons, Esserbroekweg 2, 6731 DB Otterlo, info@toprhododendrons.nl',
    'Ik/Wij (*) deel/delen (*) u hierbij mede dat ik/wij (*) onze overeenkomst betreffende de verkoop van de volgende '
    'goederen herroep/herroepen (*):',
    'Besteld op (*) / Ontvangen op (*):',
    'Naam consument(en):',
    'Adres consument(en):',
    'Handtekening consument(en) (alleen wanneer dit formulier op papier wordt ingediend):',
    'Datum:',
]

PRIVACY = [
    ('wie', 'Wie uw gegevens gebruikt', [
        'Top Rhododendrons, Esserbroekweg 2, 6731 DB Otterlo, KvK-nummer 82480273, is verantwoordelijk voor uw gegevens.',
        f'Vragen over uw gegevens? Mail {MAIL} of bel {TEL}.',
    ]),
    ('welke', 'Welke gegevens wij gebruiken', [
        ['Als u bestelt: uw naam, adres, e-mailadres en telefoonnummer, uw bestelling, de dag die u verkiest, uw opmerking, '
         'de betaalwijze en of er betaald is.',
         'Als u als bedrijf bestelt: de bedrijfsnaam, het factuuradres en, als u die invult, uw KvK- en btw-nummer.',
         'Als u een beroep doet op de garantie of een klacht meldt: uw bericht en de foto’s die u stuurt.',
         'Als u een offerte aanvraagt of contact opneemt: uw naam, bedrijf, contactgegevens en uw bericht.'],
        'Uw bankgegevens bij iDEAL ziet u alleen bij uw eigen bank en onze betaaldienstverlener; wij zien ze niet.',
    ]),
    ('waarvoor', 'Waarvoor wij ze gebruiken', [
        ['Om uw bestelling uit te voeren: de dag afspreken, bezorgen of klaarzetten, en u op de hoogte houden.',
         'Om de betaling af te handelen en onze administratie bij te houden, zoals de wet van ons vraagt.',
         'Om de aangroeigarantie en klachten af te handelen.',
         'Om uw vraag of offerteaanvraag te beantwoorden.'],
        'Wij sturen u geen reclame of nieuwsbrieven, en wij verkopen uw gegevens aan niemand.',
    ]),
    ('bewaren', 'Hoe lang wij ze bewaren', [
        ['Gegevens van bestellingen en facturen: 7 jaar, omdat de wet dat voor de administratie verlangt.',
         'Berichten en foto’s over de garantie of een klacht: tot de zaak is afgehandeld, daarna bij de bestelling.',
         'Een offerteaanvraag waar geen bestelling van komt: ten hoogste 12 maanden.'],
    ]),
    ('delen', 'Met wie wij ze delen', [
        'Alleen met wie ons helpt uw bestelling uit te voeren: onze betaaldienstverlener, de partij die onze website en '
        'e-mail verzorgt, en onze boekhouder. Met hen maken wij afspraken over de veiligheid van uw gegevens.',
        'Wij bezorgen zelf, met eigen transport. Uw gegevens gaan niet naar landen buiten de Europese Unie, tenzij er '
        'passende waarborgen zijn.',
    ]),
    ('browser', 'Cookies en uw browser', [
        'Deze website plaatst geen cookies die u volgen. Uw winkelwagen en wat u bij het bestellen invult, onthoudt uw '
        'browser alleen zolang dit tabblad open is; daarna is het weg.',
        'Gaan wij ooit bezoekersstatistieken of andere cookies gebruiken, dan vragen wij eerst uw toestemming.',
    ]),
    ('veilig', 'Beveiliging', [
        'De website gebruikt een beveiligde verbinding. Alleen wie uw gegevens nodig heeft voor uw bestelling, kan erbij.',
    ]),
    ('rechten', 'Uw rechten', [
        'U mag uw gegevens inzien, laten verbeteren of laten verwijderen, voor zover wij ze niet wettelijk moeten bewaren. '
        'U kunt ook bezwaar maken tegen het gebruik, het gebruik laten beperken, of uw gegevens in een gangbaar bestand '
        'ontvangen.',
        f'Stuur uw verzoek naar {MAIL}. Wij reageren binnen een maand.',
    ]),
    ('klacht', 'Een klacht', [
        'Bent u niet tevreden over hoe wij met uw gegevens omgaan, laat het ons dan weten. U kunt ook een klacht indienen bij '
        'de <a href="https://autoriteitpersoonsgegevens.nl" target="_blank" rel="noopener noreferrer">Autoriteit Persoonsgegevens</a>.',
    ]),
    ('wijzigingen', 'Wijzigingen', [
        f'Wij passen deze verklaring aan als dat nodig is. Deze versie is van {VERSION}.',
    ]),
]
