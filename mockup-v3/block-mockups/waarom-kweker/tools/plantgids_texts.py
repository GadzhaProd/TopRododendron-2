# The texts of plantgids.html (tools/build_plantgids.py). Checked against open sources, listed per topic with their links in
# docs/plantgids-bronnen.md (RHS, American Rhododendron Society, university extension services, Groei & Bloei, Vewin /
# Waternet). Taken from the nursery's old site (rhododendrons/app/plantgids, components/faq-section.tsx) only what the
# sources carry; changed where they do not: the planting height (2–3 cm above the soil) and the planting time stay; "kills
# the plant within one or two seasons", "80 % die on clay", "never on the east side", "Dutch tap water is too hard" and
# "never with secateurs" are gone; the pruning window is "end of May – early July" (not "end of April – mid June"), and after
# hard pruning one year without flowers (not two to three). Owner (5 Dec): the spent flower trusses are taken off so the
# strength goes into the bush; that is written as the sources give it: the trusses with their forming seed pods, not the
# healthy buds. Nothing on Ponticum seeding in the wild (owner, 5 Dec: those who need it will find it). Copy: DRAFT, the owner
# confirms.
WA = '<a href="https://wa.me/31620297849" target="_blank" rel="noopener noreferrer">WhatsApp</a>'
TEL = '<a href="tel:+31620104312">06&nbsp;20&nbsp;10&nbsp;43&nbsp;12</a>'

TITLE = 'Plantgids: rhododendrons planten en verzorgen | Top Rhododendrons'
DESC = ('Zo plant en verzorgt u een rhododendron: de plek, het plantgat, water, bemesten, uitgebloeide bloemen weghalen, '
        'snoeien, een haag en de winter.')
LEAD = 'Zo plant u een rhododendron, en zo blijft hij gezond: de plek, het planten, water, voeding, snoeien en de winter.'

# "Het jaar rond": a job, its bars (from month, to month, the best time or "kan ook"), the same in words
CAL = [
    ('Planten', [(1, 12, False), (3, 4, True), (9, 10, True)], 'het hele jaar als de grond niet bevroren of doorweekt is; het best maart–april en september–oktober'),
    ('Bloei', [(4, 4, False), (5, 6, True)], 'mei–juni; Cunningham’s White al in april'),
    ('Uitgebloeide trossen weg', [(5, 6, True), (7, 7, False)], 'direct na de bloei, mei–juni, soms nog in juli'),
    ('Snoeien', [(5, 5, False), (6, 6, True), (7, 7, False)], 'direct na de bloei, van eind mei tot begin juli'),
    ('Bemesten, als het nodig is', [(3, 5, True), (6, 6, False)], 'maart–mei, uiterlijk begin juli'),
    ('Water bij droogte', [(4, 10, False), (7, 9, True)], 'april–oktober; in juli–september ook voor de knoppen van volgend jaar'),
    ('Aaltjes tegen taxuskever', [(4, 5, False), (8, 9, True)], 'het best eind augustus – begin september, anders april–mei'),
]

HAAG = [['40–60&nbsp;cm', '2', '50&nbsp;cm'], ['60–80&nbsp;cm', '1,5', 'ongeveer 65&nbsp;cm'], ['80–120&nbsp;cm', '1', '1&nbsp;meter']]

PROBLEMEN = [
    ['Halfronde happen uit de bladranden',
     'Taxuskever: de kevers eten ’s nachts aan het blad. Erger zijn de witte larven in de grond, die aan de wortels eten.',
     'Aaltjes (nematoden) in de vochtige grond: het best eind augustus – begin september, of in april–mei als de grond warmer is dan 10–12&nbsp;°C. Volg de verpakking. ’s Avonds kevers rapen met een zaklamp.'],
    ['Bloemknoppen worden bruin en droog en blijven zitten',
     'Knopsterfte, een schimmel. Mogelijk speelt de rhododendroncicade een rol: groen met oranje strepen, in de nazomer op de plant.',
     'Breek de bruine knoppen eruit en gooi ze bij het restafval.'],
    ['Jonge bladeren geel, de nerven groen',
     'Meestal grond die te kalkrijk is (pH te hoog), soms te nat of te diep geplant.',
     'IJzerchelaat helpt snel, maar tijdelijk; zure mulch en zwavel helpen op den duur. Kijk ook naar de plantdiepte en de afwatering.'],
    ['De plant verwelkt en takken sterven af, terwijl de grond nat is',
     'Wortelrot (Phytophthora) in natte, zware grond.',
     'Genezen kan niet. Voorkomen wel: hoog planten, op klei een verhoogd bed, niet te veel water. Zet op die plek geen nieuwe rhododendron.'],
    ['Bruine randen en vlekken op het blad',
     'In de zomer droogte met zon; na de winter uitdroging door vorst, zon en wind.',
     'Water geven, mulch, een beschutte plek; in de winter een windscherm voor jonge planten.'],
    ['Opgerolde, slappe bladeren bij vorst',
     'Normaal: zo beschermt de plant zich tegen uitdroging.',
     'Niets. Bij zachter weer gaan ze weer open.'],
]

# a section: its id, its title, in the margin when it is due, the blocks
SECTIONS = [
    ('jaar', 'Het jaar rond', 'Overzicht', [
        ('p', 'Wat u in welke maand doet. De maand waarin we nu zijn, is gemarkeerd.'),
        ('cal',),
    ]),
    ('plek', 'De plek', 'Voor het planten', [
        ('p', 'Een rhododendron staat het liefst in lichte halfschaduw, uit de wind. In diepe schaduw bloeit hij weinig en groeit hij ijl.'),
        ('p', 'Nova Zembla, Catawbiense Grandiflorum, Catawbiense Boursault en Roseum Elegans verdragen ook volle zon, als de grond niet uitdroogt. '
              'Ponticum en Ponticum Roseum staan ook goed in de schaduw.'),
        ('p', 'Ochtendzon en middagschaduw is een goede plek. Vermijd een hete muur op het zuiden of het westen, en een lage, open plek waar het vaak '
              'vriest: daar kan de vroege zon na een nachtvorst de jonge scheuten beschadigen.'),
        ('p', 'Plant niet direct tegen beton of een fundering: de kalk daaruit maakt de grond minder zuur.'),
    ]),
    ('planten', 'Planten', 'Maart–april, september–oktober', [
        ('sub', 'Wanneer'),
        ('p', 'Een rhododendron met kluit kunt u het hele jaar planten, behalve als de grond bevroren of doorweekt is. Het best is maart–april of '
              'september–oktober: de grond is dan vochtig en de wortels groeien in voordat het warm wordt. Plant u in de zomer, kijk dan de eerste '
              'weken om de paar dagen of de kluit zelf vochtig blijft.'),
        ('sub', 'Zo plant u'),
        ('steps', [
            'Zet de kluit een half uur in een kuip water, of geef hem ruim water tot hij helemaal nat is.',
            'Graaf een plantgat dat minstens twee keer zo breed is als de kluit, en niet dieper dan de kluit hoog is. Maak de bodem en de wanden los.',
            'Meng de grond uit het gat met zuur substraat, zoals ons <a href="substraat.html">tuinturf-substraat</a>. Wij rekenen 1&nbsp;zak van '
            '40&nbsp;liter per plant; een grote plant met een brede kluit heeft meer nodig. Is uw grond al zuur en humusrijk, dan is het niet nodig; '
            'anders is het een voorwaarde voor de <a href="garantie.html">aangroeigarantie</a>.',
            'Zet de plant in het gat, met de bovenkant van de kluit 2–3&nbsp;cm boven de grond eromheen, nooit dieper. Draag de plant aan de kluit, '
            'niet aan de stam.',
            'Haal touw, draad en kunststof gaas altijd weg. Jute mag onderin blijven, maar sla het bovenop en aan de zijkanten open en knip het weg: '
            'jute dat boven de grond uitsteekt, trekt de kluit droog.',
            'Vul het gat met het mengsel, druk het aan met uw handen, niet met uw voeten, en geef ruim water.',
            'Leg 5–7&nbsp;cm mulch van schors, naalden of bladcompost op de grond, tot zo ver als de takken reiken. Houd 5–10&nbsp;cm rond de stam vrij.',
        ]),
        ('sub', 'Op klei'),
        ('p', 'In zware klei blijft water in het plantgat staan, als in een emmer, en dan rotten de wortels. Plant daar hoger: op een heuvel of '
              'een verhoogd bed van ongeveer 30&nbsp;cm, van de eigen grond gemengd met substraat en fijne schors. Zo loopt overtollig water weg.'),
        ('note', 'Te diep planten is de meest gemaakte fout: de plant groeit dan nauwelijks en kan op den duur doodgaan. '
                 'Twijfelt u, plant dan liever iets te hoog dan te laag.'),
    ]),
    ('grond', 'Grond', 'pH 4,5–6', [
        ('p', 'Rhododendrons willen zure, losse grond met veel humus: een pH tussen 4,5 en 6. Zandgrond en veengrond zijn goed; substraat in het '
              'plantgat en mulch erop houden de grond zuur.'),
        ('p', 'Op kalkrijke grond, met een pH rond 7, lukt het pas goed in een verhoogd bed van minstens 30&nbsp;cm zure grond of substraat. '
              'De pH van een hele tuin blijvend verlagen is moeilijk.'),
        ('p', 'Worden de jonge bladeren geel terwijl de nerven groen blijven, dan is de grond meestal te kalkrijk: de plant kan het ijzer dan niet '
              'opnemen. IJzerchelaat helpt snel, maar tijdelijk; zure mulch en zwavel helpen op den duur. Gebruik geen kalk en geen houtas.'),
        ('p', 'Een paar oude, gele bladeren binnen in de struik die afvallen, zijn normaal.'),
    ]),
    ('water', 'Water geven', 'Vooral het eerste jaar', [
        ('p', 'Rhododendrons hebben ondiepe wortels. Het eerste en het tweede jaar leven ze vooral van het water in hun kluit: geef dan bij droog weer '
              'elke week ongeveer 25&nbsp;liter per m², op de kluit.'),
        ('p', 'Hangen de bladeren ’s ochtends al slap, of rollen ze in de zomer licht op, dan is het tijd om water te geven. Een uitgedroogde kluit '
              'neemt slecht water op: laat dan een tuinslang een paar uur zacht bij de stam lopen.'),
        ('p', 'Droogte in de nazomer kost bloemknoppen voor volgend jaar: geef ook in juli–september water als het droog is. Te veel water is ook '
              'schadelijk: de grond moet vochtig zijn, niet nat.'),
        ('p', 'Regenwater is het beste. Kraanwater kan in droge periodes ook; in sommige regio’s is het harder, dat ziet u bij uw waterbedrijf.'),
        ('p', 'Hark of schoffel niet onder de struik: dat beschadigt de ondiepe wortels. Mulch houdt het onkruid weg en de grond vochtig.'),
    ]),
    ('bemesten', 'Bemesten', 'Voorjaar, tot begin juli', [
        ('p', 'Op goede, zure grond heeft een rhododendron meestal geen mest nodig. Op schrale zandgrond, na flink snoeien of als de groei '
              'achterblijft, kan wat voeding helpen.'),
        ('p', 'Geef dan in het voorjaar, maart–mei, mest voor zuurminnende planten (rhododendronmest), volgens de verpakking, rond de kluit en niet '
              'erop. Niet meer na begin juli: late scheuten worden niet op tijd hard voor de winter.'),
        ('p', 'Te veel mest is schadelijker dan te weinig: de wortels en de bladeren verbranden. Geef nooit kalk.'),
    ]),
    ('uitbloeien', 'Uitgebloeide bloemen weghalen', 'Direct na de bloei', [
        ('p', 'Na de bloei groeien op de uitgebloeide bloemtrossen zaaddozen. Die kosten de plant kracht. Breek ze daarom direct na de bloei af: dan '
              'gaat die kracht naar de nieuwe scheuten en naar de bloemknoppen voor volgend jaar.'),
        ('p', 'Pak de uitgebloeide tros onderaan en breek hem af met een lichte draai, of duw hem met uw duim opzij. Dat gaat meestal makkelijk; met '
              'een snoeischaar kan het ook. Spaar de jonge scheuten en knoppen direct onder de tros.'),
        ('p', 'Hoe eerder, hoe makkelijker: zodra de nieuwe scheuten groeien, zitten ze in de weg. Het hoeft niet, maar de plant blijft netter en '
              'bloeit het jaar erna vaak voller.'),
        ('note', 'Haal alleen de uitgebloeide trossen weg, geen gezonde knoppen: de dikke, ronde knoppen aan de toppen zijn de bloemen van volgend '
                 'jaar. Bruine, droge knoppen die niet opengaan, mogen wel weg (zie <a href="#problemen">Problemen herkennen</a>).'),
    ]),
    ('snoeien', 'Snoeien', 'Eind mei – begin juli', [
        ('p', 'Een rhododendron hoeft niet gesnoeid te worden. Dode, zieke of hinderlijke takken mag u altijd weghalen.'),
        ('p', 'Wilt u hem in vorm houden, snoei dan direct na de bloei, van eind mei tot begin juli. Daarna maakt de plant de bloemknoppen voor '
              'volgend jaar; wie later snoeit, knipt die weg. Snoei niet in de nazomer of de herfst: nieuwe scheuten worden dan niet op tijd hard '
              'voor de winter.'),
        # (owner, 11 Dec) the owner's own photo: a nest in one of the nursery's rhododendrons, Wekerom, May (the birds unknown)
        ('fig', 'nest-wekerom', 'Nest met jonge vogels tussen de bladeren van een rhododendron',
         '<b>Een nest in een van onze rhododendrons.</b> Wekerom, mei.'),
        ('p', 'Kijk voor u snoeit eerst rustig tussen de takken. Een rhododendron is dicht en altijd groen; vogels bouwen er hun nest in, ook bij ons '
              'op het veld. Een nest dat in gebruik is, mag u niet verstoren: wacht dan met snoeien tot de jongen zijn uitgevlogen.'),
        ('sub', 'Een oude, kale struik verjongen'),
        ('p', 'Een rhododendron die onderin kaal is geworden, kunt u flink terugsnoeien. Het veiligst gaat dat in drie jaar: zaag elk jaar ongeveer '
              'een derde van de oudste takken laag af. Alles in één keer kan ook, vroeg in het voorjaar (half maart – begin april), tot 20–25&nbsp;cm '
              'boven de grond; op heel oude takken lopen niet altijd nieuwe scheuten uit.'),
        ('p', 'Na flink snoeien bloeit de plant meestal een jaar niet, soms een tot twee jaar minder. Geef daarna water, mulch en op schrale grond wat '
              'voeding.'),
    ]),
    ('haag', 'Een haag', 'Planten per meter', [
        ('p', 'Voor een haag plant u dichter dan voor een losse struik. Onze richtlijn voor één rij:'),
        ('table', '', ['Hoogte bij levering', 'Planten per meter', 'Afstand'], HAAG),
        ('p', 'Dichter geplant groeit de haag sneller dicht. Een losse struik krijgt meer ruimte: 1,5 tot 2,5&nbsp;meter, naar de breedte die hij '
              'volgroeid heeft. Hoeveel planten en zakken substraat u nodig heeft, rekent u uit met de <a href="index.html#haag">calculator op de '
              'homepage</a>.'),
        ('p', 'Een haag knipt u na de bloei, het liefst met een snoeischaar per tak: een heggenschaar knipt door de grote bladeren, en die worden '
              'bruin aan de randen. Kijk ook hier eerst of er vogels broeden (zie <a href="#snoeien">Snoeien</a>).'),
    ]),
    ('winter', 'De winter', 'December–februari', [
        ('p', 'Onze rhododendrons zijn winterhard (zie <a href="#soorten">de zeven soorten</a>). Bij strenge vorst rollen de bladeren op en hangen '
              'ze slap: dat is normaal, zo beschermt de plant zich. Bij zachter weer gaan ze weer open.'),
        ('p', 'Bruine randen en vlekken na de winter komen meestal door uitdroging: de grond is bevroren, terwijl zon en wind water uit de bladeren '
              'trekken. Daarom:'),
        ('ul', ['Geef in de herfst bij droog weer water, vooral voor de eerste strenge vorst.',
                'Leg in de late herfst een laag mulch over de wortels.',
                'Zet bij een jonge of net geplante struik op een open plek een scherm van jute of windgaas aan de zuidwest- en westkant, de kant van de '
                'wind, bovenaan open.',
                'Vliesdoek kan bij strenge vorst; haal het weg als het weer zachter wordt. Stapel geen bladeren dicht om een kleine plant: er moet '
                'lucht bij kunnen.']),
    ]),
    ('problemen', 'Problemen herkennen', 'Wat ziet u?', [
        ('table', 'pg-st', ['Wat ziet u', 'Waardoor', 'Wat doet u'], PROBLEMEN),
    ]),
    ('soorten', 'De zeven soorten', 'Naast elkaar', [
        ('p', 'Zo verschillen onze soorten. Op elke soortpagina vindt u de maten en de prijzen.'),
        ('soorten',),
    ]),
]

END = (f'Staat uw vraag er niet bij? Stuur een {WA} of bel {TEL}. Op onze planten zit 3&nbsp;maanden '
       '<a href="garantie.html">aangroeigarantie</a>, en <a href="substraat.html">tuinturf-substraat</a> voor het plantgat is ook los te koop.')
