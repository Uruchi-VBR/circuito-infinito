// Lectores de listas, equivalencias de nombres y medidas de peanas (procede de War Room, El Circuito Infinito)
window.NUCLEO=(()=>{
function transport(t){return /transport|starweaver|sagitaur|land fortress|skorpius dunerider|ghost ark|immolator|serpent|falcon|rhino|impulsor|repulsor|land raider|venom|raider|chimera|trukk|devilfish|razerback|razorback/i.test(t.canonical||t.name)&&!/red corsairs|serberys|venomthrope|serpent.s scale/i.test(t.name)}
// Adaptación del flujo de ECI Cards. Los nombres se conservan en su idioma de origen.
const sizes={"aestred thurga and agathae dolan: aestred thurga": [32.0, 32.0], "aestred thurga and agathae dolan: agathae dolan": [25.0, 25.0], "arco-flagellants": [25.0, 25.0], "battle sisters squad": [32.0, 32.0], "canoness": [32.0, 32.0], "canoness with jump pack": [32.0, 32.0], "celestian insidiants": [32.0, 32.0], "celestian sacresants": [32.0, 32.0], "daemonifuge": [32.0, 32.0], "dialogus": [40.0, 40.0], "dogmata": [32.0, 32.0], "dominion squad": [32.0, 32.0], "hospitaller": [50.0, 50.0], "imagifier": [32.0, 32.0], "junith eruita": [50.0, 50.0], "intranzia fraye": [60.0, 60.0], "ministorum priest": [32.0, 32.0], "mortifiers": [50.0, 50.0], "morvenn vahl": [60.0, 60.0], "palatine": [32.0, 32.0], "paragon warsuits": [50.0, 50.0], "penitent engines": [50.0, 50.0], "repentia squad: repentia superior": [32.0, 32.0], "repentia squad: sister repentia": [28.5, 28.5], "retributor squad": [32.0, 32.0], "saint celestine": [40.0, 40.0], "saint celestine: geminae superia": [32.0, 32.0], "sanctifiers": [25.0, 25.0], "seraphim squad": [32.0, 32.0], "sisters novitiate squad: novitiate superior": [32.0, 32.0], "sisters novitiate squad: sister novitiate": [28.5, 28.5], "triumph of saint katherine": [120.0, 92.0], "zephyrim squad": [32.0, 32.0], "aleya": [32.0, 32.0], "allarus custodians": [40.0, 40.0], "blade champion": [40.0, 40.0], "custodian guard": [40.0, 40.0], "custodian wardens": [40.0, 40.0], "knight-centura": [32.0, 32.0], "prosecutors": [32.0, 32.0], "shield-captain": [40.0, 40.0], "shield-captain in allarus terminator armour": [40.0, 40.0], "shield-captain on dawneagle jetbike": [75.0, 42.0], "trajann valoris": [40.0, 40.0], "valerian": [40.0, 40.0], "venerable contemptor dreadnought": [60.0, 60.0], "vertus praetors": [75.0, 42.0], "vigilators": [32.0, 32.0], "witchseekers": [32.0, 32.0], "agamatus custodians": [75.0, 42.0], "aquilon custodians": [50.0, 50.0], "ares gunship": [160.0, 160.0], "caladius grav-tank": [170.0, 109.0], "contemptor-achillus dreadnought": [60.0, 60.0], "contemptor-galatus dreadnought": [60.0, 60.0], "coronus grav-carrier": [170.0, 109.0], "custodian guard with adrasite and pyrithite spears": [40.0, 40.0], "orion assault dropship": [160.0, 160.0], "pallas grav-attack": [105.0, 70.0], "sagittarum custodians": [40.0, 40.0], "telemon heavy dreadnought": [100.0, 100.0], "venatari custodians": [40.0, 40.0], "archaeopter fusilave": [170.0, 109.0], "archaeopter stratoraptor": [170.0, 109.0], "archaeopter transvector": [170.0, 109.0], "belisarius cawl": [105.0, 70.0], "corpuscarii electro-priests": [32.0, 32.0], "cybernetica datasmith": [32.0, 32.0], "fulgurite electro-priests": [32.0, 32.0], "hastarii exterminators": [32.0, 32.0], "hastarii fusiliers": [32.0, 32.0], "ironstrider ballistarii": [105.0, 70.0], "kastelan robots": [60.0, 60.0], "kataphron breachers": [60.0, 60.0], "kataphron destroyers": [60.0, 60.0], "onager dunecrawler": [130.0, 130.0], "pteraxii skystalkers": [40.0, 40.0], "pteraxii sterylizors": [40.0, 40.0], "serberys raiders": [60.0, 35.5], "serberys sulphurhounds": [60.0, 35.5], "servitor battleclade: servitor underseer / gun servitors": [32.0, 32.0], "servitor battleclade: combat servitors": [25.0, 25.0], "sicarian infiltrators": [40.0, 40.0], "sicarian ruststalkers": [40.0, 40.0], "skitarii marshal": [32.0, 32.0], "skitarii rangers": [25.0, 25.0], "skitarii rangers/skitarii vanguard: transuranic arquebus": [60.0, 35.5], "skitarii vanguard": [25.0, 25.0], "sydonian dragoons with radium jezzails": [105.0, 70.0], "sydonian dragoons with taser lances": [105.0, 70.0], "sydonian skatros": [40.0, 40.0], "tech-priest dominus": [50.0, 50.0], "tech-priest enginseer": [32.0, 32.0], "tech-priest manipulus": [50.0, 50.0], "technoarcheologist": [32.0, 32.0], "thulia ghuld": [80.0, 80.0], "asurmen": [40.0, 40.0], "autarch": [32.0, 32.0], "autarch wayleaper": [32.0, 32.0], "avatar of khaine": [80.0, 80.0], "baharroth": [40.0, 40.0], "corsair skyreavers": [28.5, 28.5], "corsair voidreavers": [28.5, 28.5], "corsair voidscarred": [28.5, 28.5], "crimson hunter": [120.0, 92.0], "d-cannon platform": [40.0, 40.0], "dark reapers": [28.5, 28.5], "death jester": [25.0, 25.0], "dire avengers": [28.5, 28.5], "eldrad ulthran": [32.0, 32.0], "farseer": [25.0, 25.0], "fire dragons": [28.5, 28.5], "fuegan": [40.0, 40.0], "guardian defenders": [28.5, 28.5], "guardian defenders: heavy weapon platform": [40.0, 40.0], "hemlock wraithfighter": [120.0, 92.0], "howling banshees": [28.5, 28.5], "jain zar": [40.0, 40.0], "kharseth": [32.0, 32.0], "lhykhis": [40.0, 40.0], "maugan ra": [40.0, 40.0], "prince yriel": [40.0, 40.0], "rangers": [28.5, 28.5], "shadow weaver platform": [40.0, 40.0], "shadowseer": [25.0, 25.0], "solitaire": [25.0, 25.0], "spiritseer": [25.0, 25.0], "starfang": [105.0, 70.0], "storm guardians": [28.5, 28.5], "storm guardians: serpent\u2019s scale platform": [40.0, 40.0], "striking scorpions": [28.5, 28.5], "swooping hawks": [32.0, 32.0], "the visarch": [32.0, 32.0], "the yncarne": [80.0, 80.0], "troupe": [25.0, 25.0], "troupe master": [25.0, 25.0], "vibro cannon platform": [40.0, 40.0], "vyper": [105.0, 70.0], "war walker": [60.0, 60.0], "warlock": [32.0, 32.0], "warlock conclave": [32.0, 32.0], "warp spiders": [28.5, 28.5], "wraithblades": [40.0, 40.0], "wraithguard": [40.0, 40.0], "wraithknight": [120.0, 92.0], "wraithknight with ghostglaive": [120.0, 92.0], "wraithlord": [60.0, 60.0], "ynnari archon": [32.0, 32.0], "ynnari incubi": [28.5, 28.5], "ynnari kabalite warriors": [25.0, 25.0], "ynnari succubus": [25.0, 25.0], "ynnari wyches": [25.0, 25.0], "yvraine": [75.0, 42.0], "armoured sentinels": [80.0, 80.0], "artillery team": [130.0, 130.0], "attilan rough riders": [60.0, 35.5], "bullgryn squad": [40.0, 40.0], "cadian castellan": [28.5, 28.5], "cadian command squad": [28.5, 28.5], "cadian heavy weapons squad": [50.0, 50.0], "cadian recon squad": [28.5, 28.5], "cadian shock troops": [25.0, 25.0], "catachan command squad": [25.0, 25.0], "catachan heavy weapons squad": [60.0, 60.0], "catachan jungle fighters": [25.0, 25.0], "commissar": [28.5, 28.5], "commissar graves on foot": [32.0, 32.0], "commissar yarrick": [32.0, 32.0], "death korps of krieg": [25.0, 25.0], "death riders": [60.0, 35.5], "field ordnance battery": [100.0, 100.0], "gaunt\u2019s ghosts": [28.5, 28.5], "kasrkin": [28.5, 28.5], "krieg combat engineers": [25.0, 25.0], "krieg command squad": [25.0, 25.0], "krieg command squad: lord commissar": [32.0, 32.0], "krieg heavy weapons squad": [50.0, 50.0], "krieg heavy weapons squad: fire coordinator": [25.0, 25.0], "lord marshal dreir": [75.0, 42.0], "lord solar leontus": [80.0, 80.0], "militarum tempestus command squad": [25.0, 25.0], "nork deddog": [40.0, 40.0], "ogryn bodyguard": [40.0, 40.0], "ogryn squad": [40.0, 40.0], "primaris psyker": [32.0, 32.0], "ratlings": [25.0, 25.0], "ratlings: tankstopper rifle": [28.5, 28.5], "scout sentinels": [80.0, 80.0], "sly marbo": [32.0, 32.0], "tempestus aquilons": [28.5, 28.5], "tempestus scions": [25.0, 25.0], "ursula creed": [32.0, 32.0], "valkyrie": [120.0, 92.0], "avenger strike fighter": [120.0, 92.0], "castellan": [40.0, 40.0], "chaplain grimaldus": [40.0, 40.0], "chaplain grimaldus: cenobyte servitors": [28.5, 28.5], "crusade ancient": [40.0, 40.0], "crusader squad: initiates": [32.0, 32.0], "crusader squad: neophytes": [28.5, 28.5], "crusader squad: sword brother": [40.0, 40.0], "execrator": [40.0, 40.0], "gladiator lancer": [100.0, 100.0], "gladiator reaper": [100.0, 100.0], "gladiator valiant": [100.0, 100.0], "high marshal helbrecht": [60.0, 60.0], "impulsor": [100.0, 100.0], "marshal": [40.0, 40.0], "repulsor": [100.0, 100.0], "repulsor executioner": [100.0, 100.0], "sternguard veteran squad": [32.0, 32.0], "sword brethren": [40.0, 40.0], "terminator squad": [40.0, 40.0], "the emperor\u2019s champion": [40.0, 40.0], "astorath": [40.0, 40.0], "blood angels captain": [40.0, 40.0], "chief librarian mephiston": [40.0, 40.0], "commander dante": [50.0, 50.0], "death company captain": [40.0, 40.0], "death company captain with jump pack": [40.0, 40.0], "death company dreadnought": [90.0, 90.0], "death company marines": [32.0, 32.0], "death company marines with bolt rifles": [32.0, 32.0], "death company marines with jump packs": [32.0, 32.0], "lemartes": [40.0, 40.0], "sanguinary guard": [40.0, 40.0], "sanguinary priest": [40.0, 40.0], "the sanguinor": [40.0, 40.0], "be\u2019lakor": [100.0, 100.0], "beasts of nurgle": [60.0, 60.0], "bloodcrushers": [90.0, 52.5], "bloodletters": [32.0, 32.0], "bloodmaster": [40.0, 40.0], "bloodthirster": [120.0, 92.0], "blue horrors": [25.0, 25.0], "burning chariot": [120.0, 92.0], "changecaster": [32.0, 32.0], "contorted epitome": [75.0, 42.0], "daemon prince of chaos": [60.0, 60.0], "daemon prince of chaos with wings": [60.0, 60.0], "daemonettes": [25.0, 25.0], "epidemius": [60.0, 60.0], "exalted flamer": [75.0, 42.0], "fateskimmer": [120.0, 92.0], "fiends": [75.0, 42.0], "flamers": [32.0, 32.0], "flesh hounds": [60.0, 35.5], "great unclean one": [130.0, 130.0], "hellflayers": [120.0, 92.0], "horticulous slimux": [105.0, 70.0], "infernal enrapturess": [60.0, 35.5], "kairos fateweaver": [100.0, 100.0], "karanak": [75.0, 42.0], "keeper of secrets": [100.0, 100.0], "lord of change": [100.0, 100.0], "nurglings": [40.0, 40.0], "pink horrors": [32.0, 32.0], "plaguebearers": [32.0, 32.0], "poxbringer": [32.0, 32.0], "rendmaster on blood throne": [120.0, 92.0], "rotigus": [130.0, 130.0], "seekers": [60.0, 35.5], "shalaxi helbane": [100.0, 100.0], "skarbrand": [100.0, 100.0], "skull cannon": [120.0, 92.0], "skullmaster": [90.0, 52.5], "skulltaker": [40.0, 40.0], "sloppity bilepiper": [32.0, 32.0], "soul grinder": [160.0, 160.0], "spoilpox scrivener": [40.0, 40.0], "syll\u2019esske": [50.0, 50.0], "the changeling": [40.0, 40.0], "the masque of slaanesh": [32.0, 32.0], "tormentbringer": [120.0, 92.0], "tranceweaver": [32.0, 32.0], "knight abominant": [170.0, 109.0], "knight desecrator": [170.0, 109.0], "knight despoiler": [170.0, 109.0], "knight rampager": [170.0, 109.0], "knight ruinator": [170.0, 109.0], "knight tyrant": [170.0, 109.0], "war dog brigand": [100.0, 100.0], "war dog executioner": [100.0, 100.0], "war dog huntsman": [100.0, 100.0], "war dog karnivore": [100.0, 100.0], "war dog stalker": [100.0, 100.0], "chaos cerastus knight acheron": [170.0, 109.0], "chaos cerastus knight atrapos": [170.0, 109.0], "chaos cerastus knight castigator": [170.0, 109.0], "chaos cerastus knight lancer": [170.0, 109.0], "chaos questoris knight magaera": [170.0, 109.0], "chaos questoris knight styrix": [170.0, 109.0], "war dog moirax": [100.0, 100.0], "abaddon the despoiler": [60.0, 60.0], "accursed cultists: mutant": [25.0, 25.0], "accursed cultists: torment": [40.0, 40.0], "chaos bikers": [75.0, 42.0], "chaos lord": [40.0, 40.0], "chaos lord in terminator armour": [40.0, 40.0], "chaos lord with jump pack": [40.0, 40.0], "chaos spawn": [50.0, 50.0], "chaos terminator squad": [40.0, 40.0], "chosen": [32.0, 32.0], "cultist firebrand": [32.0, 32.0], "cultist mob": [25.0, 25.0], "cypher": [32.0, 32.0], "dark apostle": [40.0, 40.0], "dark apostle: dark disciple": [25.0, 25.0], "dark commune: blessed blade": [28.5, 28.5], "dark commune: cult demagogue, mindwitch, iconarch": [32.0, 32.0], "defiler": [160.0, 160.0], "fabius bile": [40.0, 40.0], "fabius bile: surgeon acolyte": [32.0, 32.0], "fellgor beastmen": [32.0, 32.0], "forgefiend": [120.0, 92.0], "haarken worldclaimer": [40.0, 40.0], "havocs": [40.0, 40.0], "helbrute": [60.0, 60.0], "heldrake": [120.0, 92.0], "heretic astartes daemon prince": [60.0, 60.0], "heretic astartes daemon prince with wings": [60.0, 60.0], "huron blackheart": [50.0, 50.0], "kravek morne": [50.0, 50.0], "legionaries": [32.0, 32.0], "lord discordant on helstalker": [120.0, 92.0], "master of executions": [40.0, 40.0], "master of possession": [40.0, 40.0], "masters of the maelstrom: garlon souleater, garreon the corpsemaster,": [40.0, 40.0], "masters of the maelstrom: the enforcer": [32.0, 32.0], "maulerfiend": [120.0, 92.0], "mutilators": [50.0, 50.0], "nemesis claw": [32.0, 32.0], "obliterators": [50.0, 50.0], "possessed": [40.0, 40.0], "raptors": [32.0, 32.0], "red corsairs raiders": [40.0, 40.0], "red corsairs reave-captain": [32.0, 32.0], "sorcerer in terminator armour": [40.0, 40.0], "traitor enforcer": [32.0, 32.0], "traitor enforcer: traitor ogryn": [40.0, 40.0], "traitor guardsmen squad": [25.0, 25.0], "vashtorr the arkifane": [80.0, 80.0], "venomcrawler": [100.0, 100.0], "warp talons": [32.0, 32.0], "warpsmith": [60.0, 35.5], "asmodai": [50.0, 50.0], "azrael": [50.0, 50.0], "belial": [50.0, 50.0], "deathwing knights": [40.0, 40.0], "deathwing terminator squad": [40.0, 40.0], "ezekiel": [25.0, 25.0], "inner circle companions": [40.0, 40.0], "lazarus": [40.0, 40.0], "lion el\u2019jonson": [60.0, 60.0], "nephilim jetfighter": [120.0, 92.0], "ravenwing black knights": [75.0, 42.0], "ravenwing command squad": [75.0, 42.0], "ravenwing dark talon": [120.0, 92.0], "biologus putrifier": [40.0, 40.0], "blightlord terminators": [40.0, 40.0], "daemon prince of nurgle": [60.0, 60.0], "daemon prince of nurgle with wings": [60.0, 60.0], "deathshroud terminators": [40.0, 40.0], "foetid bloat-drone": [60.0, 60.0], "foetid bloat-drone with heavy blight launcher": [60.0, 60.0], "foul blightspawn": [40.0, 40.0], "icon bearer": [32.0, 32.0], "lord of contagion": [40.0, 40.0], "lord of poxes": [40.0, 40.0], "lord of virulence": [50.0, 50.0], "malignant plaguecaster": [32.0, 32.0], "mortarion": [100.0, 100.0], "myphitic blight-haulers": [80.0, 80.0], "noxious blightbringer": [40.0, 40.0], "plague marines": [32.0, 32.0], "plague surgeon": [40.0, 40.0], "poxwalkers": [25.0, 25.0], "tallyman": [40.0, 40.0], "typhus": [50.0, 50.0], "corvus blackstar": [120.0, 92.0], "deathwatch terminator squad": [40.0, 40.0], "deathwatch veterans": [32.0, 32.0], "decimus kill team: kill team sergeant and deathwatch veterans": [32.0, 32.0], "decimus kill team: gravis veterans": [40.0, 40.0], "fortis kill team": [32.0, 32.0], "indomitor kill team": [40.0, 40.0], "spectrus kill team": [32.0, 32.0], "spectrus kill team: kill team infiltrators with bolt sniper rifles": [40.0, 40.0], "talonstrike kill team": [32.0, 32.0], "talonstrike kill team: kill team heavy intercessors with jump packs": [40.0, 40.0], "watch captain artemis": [32.0, 32.0], "watch master": [32.0, 32.0], "archon": [32.0, 32.0], "drazhar": [40.0, 40.0], "haemonculus": [25.0, 25.0], "hand of the archon": [25.0, 25.0], "incubi": [28.5, 28.5], "kabalite warriors": [25.0, 25.0], "lady malys": [32.0, 32.0], "lelith hesperax": [32.0, 32.0], "mandrakes": [28.5, 28.5], "razorwing jetfighter": [120.0, 92.0], "scourges with heavy weapons": [32.0, 32.0], "scourges with shardcarbines": [32.0, 32.0], "succubus": [25.0, 25.0], "voidraven bomber": [120.0, 92.0], "wracks": [25.0, 25.0], "wyches": [25.0, 25.0], "chaos terminators": [40.0, 40.0], "daemon prince of slaanesh": [60.0, 60.0], "daemon prince of slaanesh with wings": [60.0, 60.0], "flawless blades": [40.0, 40.0], "fulgrim": [130.0, 130.0], "infractors": [32.0, 32.0], "lord exultant": [40.0, 40.0], "lord kakophonist": [40.0, 40.0], "lucius the eternal": [50.0, 50.0], "noise marines": [40.0, 40.0], "tormentors": [32.0, 32.0], "aberrants": [32.0, 32.0], "abominant": [40.0, 40.0], "achilles ridgerunners": [120.0, 92.0], "acolyte hybrids with autopistols": [32.0, 32.0], "acolyte hybrids with hand flamers": [32.0, 32.0], "acolyte iconward": [32.0, 32.0], "atalan jackals": [60.0, 35.5], "atalan jackals: wolfquad": [60.0, 60.0], "benefictus": [32.0, 32.0], "biophagus": [25.0, 25.0], "clamavus": [32.0, 32.0], "hybrid metamorphs": [32.0, 32.0], "jackal alphus": [60.0, 35.5], "kelermorph": [32.0, 32.0], "locus": [32.0, 32.0], "magus": [32.0, 32.0], "neophyte hybrids": [25.0, 25.0], "neophyte hybrids: heavy stubber, mining laser, seismic cannon": [32.0, 32.0], "nexos": [40.0, 40.0], "patriarch": [50.0, 50.0], "primus": [32.0, 32.0], "purestrain genestealers": [32.0, 32.0], "reductus saboteur": [32.0, 32.0], "sanctus": [32.0, 32.0], "brother-captain": [40.0, 40.0], "brotherhood champion": [32.0, 32.0], "brotherhood chaplain": [40.0, 40.0], "brotherhood librarian": [40.0, 40.0], "brotherhood techmarine": [32.0, 32.0], "brotherhood terminator squad": [40.0, 40.0], "castellan crowe": [40.0, 40.0], "grand master": [40.0, 40.0], "grand master in nemesis dreadknight": [120.0, 92.0], "grand master voldus": [40.0, 40.0], "interceptor squad": [32.0, 32.0], "nemesis dreadknight": [120.0, 92.0], "paladin squad": [40.0, 40.0], "purgation squad": [32.0, 32.0], "purifier squad": [32.0, 32.0], "stormhawk interceptor": [120.0, 92.0], "stormraven gunship": [120.0, 92.0], "stormtalon gunship": [120.0, 92.0], "strike squad": [32.0, 32.0], "venerable dreadnought": [60.0, 60.0], "aquila kill team: kill team sergeant and deathwatch veterans": [32.0, 32.0], "aquila kill team: gravis veterans": [40.0, 40.0], "callidus assassin": [32.0, 32.0], "culexus assassin": [32.0, 32.0], "deathwatch kill team": [32.0, 32.0], "eversor assassin": [32.0, 32.0], "exaction squad": [28.5, 28.5], "exaction squad: cyber-mastiff": [25.0, 25.0], "grey knights terminator squad": [40.0, 40.0], "imperial navy breachers": [25.0, 25.0], "imperial navy breachers: navis las-volley, endurant shield": [28.5, 28.5], "inquisitor": [32.0, 32.0], "inquisitor coteaz": [40.0, 40.0], "inquisitor draxus": [32.0, 32.0], "inquisitor greyfax": [32.0, 32.0], "inquisitor kroyle": [60.0, 60.0], "inquisitorial agents": [25.0, 25.0], "inquisitorial agents: gun servitors": [32.0, 32.0], "navigator": [32.0, 32.0], "rogue trader entourage": [25.0, 25.0], "sisters of battle squad": [32.0, 32.0], "subductor squad": [28.5, 28.5], "subductor squad: cyber-mastiff": [25.0, 25.0], "vigilant squad": [28.5, 28.5], "vigilant squad: cyber-mastiff": [25.0, 25.0], "vindicare assassin": [32.0, 32.0], "voidsmen-at-arms": [25.0, 25.0], "armiger helverin": [100.0, 100.0], "armiger warglaive": [100.0, 100.0], "canis rex": [170.0, 109.0], "sir hekhtur": [25.0, 25.0], "knight castellan": [170.0, 109.0], "knight crusader": [170.0, 109.0], "knight defender": [170.0, 109.0], "knight destrier": [150.0, 95.0], "knight errant": [170.0, 109.0], "knight gallant": [170.0, 109.0], "knight paladin": [170.0, 109.0], "knight preceptor": [170.0, 109.0], "knight valiant": [170.0, 109.0], "knight warden": [170.0, 109.0], "armiger moirax": [100.0, 100.0], "cerastus knight acheron": [170.0, 109.0], "cerastus knight atrapos": [170.0, 109.0], "cerastus knight castigator": [170.0, 109.0], "cerastus knight lancer": [170.0, 109.0], "questoris knight magaera": [170.0, 109.0], "questoris knight styrix": [170.0, 109.0], "arkanyst evaluator": [32.0, 32.0], "berehk stornbr\u00f6w": [40.0, 40.0], "br\u00f4khyr iron-master": [32.0, 32.0], "br\u00f4khyr iron-master: e-cog": [25.0, 25.0], "br\u00f4khyr iron-master: ironkin assistant": [28.5, 28.5], "br\u00f4khyr thunderkyn": [40.0, 40.0], "buri aegnirssen": [40.0, 40.0], "cthonian beserks": [28.5, 28.5], "cthonian beserks: mole grenade launcher": [50.0, 50.0], "cthonian earthshakers": [80.0, 80.0], "einhyr champion": [40.0, 40.0], "einhyr hearthguard": [32.0, 32.0], "grimnyr": [40.0, 40.0], "grimnyr: corv": [25.0, 25.0], "hearthkyn warriors": [28.5, 28.5], "hernkyn pioneers": [90.0, 52.5], "hernkyn yaegirs": [28.5, 28.5], "ironkin steeljacks with heavy volkanite disintegrators": [40.0, 40.0], "ironkin steeljacks with melee weapons": [40.0, 40.0], "k\u00e2hl": [40.0, 40.0], "kapricus carrier": [105.0, 70.0], "kapricus defenders": [105.0, 70.0], "memnyr strategist": [32.0, 32.0], "\u00fbthar the destined": [40.0, 40.0], "c\u2019tan shard of the deceiver": [40.0, 40.0], "c\u2019tan shard of the nightbringer": [90.0, 90.0], "c\u2019tan shard of the void dragon": [80.0, 80.0], "canoptek doomstalker": [90.0, 90.0], "canoptek macrocytes": [28.5, 28.5], "canoptek reanimator": [60.0, 60.0], "canoptek scarab swarms": [40.0, 40.0], "canoptek spyders": [60.0, 60.0], "canoptek tomb crawlers": [50.0, 50.0], "canoptek wraiths": [50.0, 50.0], "chronomancer": [40.0, 40.0], "cryptothralls": [32.0, 32.0], "deathmarks": [32.0, 32.0], "doom scythe": [120.0, 92.0], "flayed ones": [28.5, 28.5], "geomancer": [50.0, 50.0], "hexmark destroyer": [50.0, 50.0], "illuminor szeras": [80.0, 80.0], "immortals": [32.0, 32.0], "imotekh the stormlord": [40.0, 40.0], "lokhust heavy destroyers": [60.0, 60.0], "lychguard": [32.0, 32.0], "monolith": [160.0, 160.0], "necron warriors": [32.0, 32.0], "nekrosor ammentar": [80.0, 80.0], "night scythe": [120.0, 92.0], "obelisk": [120.0, 92.0], "ophydian destroyers": [50.0, 50.0], "orikan the diviner": [40.0, 40.0], "overlord": [40.0, 40.0], "overlord with translocation shroud": [40.0, 40.0], "plasmancer": [32.0, 32.0], "psychomancer": [40.0, 40.0], "royal warden": [32.0, 32.0], "skorpekh destroyers": [50.0, 50.0], "skorpekh lord": [60.0, 60.0], "technomancer": [50.0, 50.0], "tesseract vault": [120.0, 92.0], "the silent king: szarekh": [100.0, 100.0], "the silent king: triarchal menhir": [50.0, 50.0], "transcendent c\u2019tan": [60.0, 60.0], "trazyn the infinite": [25.0, 25.0], "triarch praetorians": [32.0, 32.0], "bannernob": [40.0, 40.0], "beast snagga boyz": [32.0, 32.0], "beastboss": [50.0, 50.0], "beastboss on squigosaur": [80.0, 80.0], "bigboss": [40.0, 40.0], "big mek": [50.0, 50.0], "big mek dakkarig": [90.0, 90.0], "big mek in mega armour": [40.0, 40.0], "big mek with shokk attack gun": [40.0, 40.0], "blitza-bommer": [120.0, 92.0], "boomdakka snazzwagon": [150.0, 95.0], "boss snikrot": [40.0, 40.0], "boyz": [32.0, 32.0], "boyz: boss nob (armageddon)": [40.0, 40.0], "breaka boyz": [32.0, 32.0], "breaka boyz: boss nob": [40.0, 40.0], "burna boyz": [32.0, 32.0], "burna-bommer": [120.0, 92.0], "dakkajet": [120.0, 92.0], "deff dread": [60.0, 60.0], "deffkilla wartrike": [150.0, 95.0], "deffkoptas": [75.0, 42.0], "flash gitz": [40.0, 40.0], "ghazghkull thraka": [80.0, 80.0], "ghazghkull thraka: makari": [25.0, 25.0], "gorkanaut": [170.0, 109.0], "gretchin": [25.0, 25.0], "gretchin: runtherd": [32.0, 32.0], "hunta rig": [170.0, 109.0], "kill rig": [170.0, 109.0], "killa kans": [60.0, 60.0], "kommandos": [32.0, 32.0], "kustom boosta-blasta": [150.0, 95.0], "lootas": [32.0, 32.0], "meganobz": [40.0, 40.0], "megatrakk scrapjet": [150.0, 95.0], "mek": [32.0, 32.0], "morkanaut": [170.0, 109.0], "mozrog skragbad": [80.0, 80.0], "nobz": [32.0, 32.0], "painboss": [40.0, 40.0], "painboy": [32.0, 32.0], "rukkatrukk squigbuggy": [150.0, 95.0], "shokkjump dragsta": [150.0, 95.0], "squighog boyz": [75.0, 42.0], "squighog boyz: nob on smasha squig": [90.0, 52.5], "stormboyz": [32.0, 32.0], "tankbustas": [32.0, 32.0], "tankbustas: boss nob": [40.0, 40.0], "warbikers": [75.0, 42.0], "warboss": [40.0, 40.0], "warboss (armageddon)": [50.0, 50.0], "warboss in mega armour": [50.0, 50.0], "wartrakk": [105.0, 70.0], "wazdakka gutsmek": [120.0, 120.0], "wazbom blastajet": [120.0, 92.0], "weirdboy": [40.0, 40.0], "weirdboy (armageddon)": [50.0, 50.0], "wurrboy": [32.0, 32.0], "zodgrod wortsnagga": [50.0, 50.0], "adrax agatone": [40.0, 40.0], "aethon shaan": [50.0, 50.0], "aggressor squad": [40.0, 40.0], "ancient": [40.0, 40.0], "ancient in terminator armour": [40.0, 40.0], "apothecary": [40.0, 40.0], "apothecary biologis": [40.0, 40.0], "assault intercessor squad": [32.0, 32.0], "assault intercessors with jump packs": [32.0, 32.0], "ballistus dreadnought": [90.0, 90.0], "bladeguard ancient": [40.0, 40.0], "bladeguard veteran squad": [40.0, 40.0], "brutalis dreadnought": [90.0, 90.0], "caanok var": [50.0, 50.0], "captain": [40.0, 40.0], "captain in gravis armour": [40.0, 40.0], "captain in phobos armour": [40.0, 40.0], "captain in terminator armour": [50.0, 50.0], "captain titus": [40.0, 40.0], "captain with jump pack": [40.0, 40.0], "cato sicarius": [40.0, 40.0], "centurion assault squad": [50.0, 50.0], "centurion devastator squad": [50.0, 50.0], "chaplain": [40.0, 40.0], "chaplain in terminator armour": [40.0, 40.0], "chaplain on bike": [90.0, 52.5], "chaplain with jump pack": [32.0, 32.0], "chaplain with jump pack (armageddon)": [40.0, 40.0], "chief librarian tigurius": [40.0, 40.0], "company heroes": [40.0, 40.0], "darnath lysander": [50.0, 50.0], "desolation squad": [32.0, 32.0], "devastator squad": [32.0, 32.0], "dreadnought": [60.0, 60.0], "eliminator squad": [40.0, 40.0], "eradicator squad": [40.0, 40.0], "eradicator squad with heavy bolters": [40.0, 40.0], "firestrike servo-turrets": [80.0, 80.0], "heavy intercessor squad": [40.0, 40.0], "hellblaster squad": [32.0, 32.0], "inceptor squad": [40.0, 40.0], "incursor squad": [32.0, 32.0], "infernus squad": [32.0, 32.0], "infiltrator squad": [32.0, 32.0], "intercessor squad": [32.0, 32.0], "invictor tactical warsuit": [90.0, 90.0], "iron father feirros": [40.0, 40.0], "judiciar": [40.0, 40.0], "kayvaan shrike": [40.0, 40.0], "kor\u2019sarro khan": [40.0, 40.0], "land speeder": [105.0, 70.0], "librarian": [40.0, 40.0], "librarian in phobos armour": [40.0, 40.0], "librarian in terminator armour": [40.0, 40.0], "lieutenant": [40.0, 40.0], "lieutenant in phobos armour": [40.0, 40.0], "lieutenant in reiver armour": [40.0, 40.0], "lieutenant with combi-weapon": [40.0, 40.0], "marneus calgar in armour of antilochus": [50.0, 50.0], "outrider squad": [90.0, 52.5], "pedro kantor": [32.0, 32.0], "redemptor dreadnought": [90.0, 90.0], "reiver squad": [32.0, 32.0], "roboute guilliman": [60.0, 60.0], "scout squad": [28.5, 28.5], "storm speeder hailstrike": [90.0, 90.0], "storm speeder hammerstrike": [90.0, 90.0], "storm speeder thunderstrike": [90.0, 90.0], "suboden khan": [90.0, 52.5], "suppressor squad": [40.0, 40.0], "tactical squad": [32.0, 32.0], "techmarine": [40.0, 40.0], "terminator assault squad": [40.0, 40.0], "tor garadon": [40.0, 40.0], "uriel ventris": [40.0, 40.0], "vanguard veteran squad with jump packs": [32.0, 32.0], "victrix honour guard": [40.0, 40.0], "vulkan he\u2019stan": [40.0, 40.0], "wardens of ultramar: ancient gadriel, veteran sergeant metaurus": [40.0, 40.0], "wardens of ultramar: gaius silva, aemelia minervas, dainal kornelius,": [28.5, 28.5], "arjac rockfist": [50.0, 50.0], "bjorn the fell-handed": [60.0, 60.0], "blood claws": [32.0, 32.0], "fenrisian wolves": [40.0, 40.0], "grey hunters": [32.0, 32.0], "iron priest": [32.0, 32.0], "logan grimnar": [80.0, 80.0], "murderfang": [60.0, 60.0], "njal stormcaller": [40.0, 40.0], "ragnar blackmane": [40.0, 40.0], "thunderwolf cavalry": [60.0, 60.0], "ulrik the slayer": [32.0, 32.0], "wolf guard battle leader": [40.0, 40.0], "wolf guard headtakers": [40.0, 40.0], "wolf guard headtakers: hunting wolves": [60.0, 35.5], "wolf guard terminators": [40.0, 40.0], "wolf priest": [40.0, 40.0], "wolf scouts": [32.0, 32.0], "wolf scouts: hunting wolves": [60.0, 35.5], "wulfen": [40.0, 40.0], "wulfen dreadnought": [60.0, 60.0], "wulfen with storm shields": [40.0, 40.0], "breacher team": [25.0, 25.0], "broadside battlesuits": [60.0, 60.0], "cadre fireblade": [25.0, 25.0], "commander farsight": [60.0, 60.0], "commander in coldstar battlesuit": [60.0, 60.0], "commander in enforcer battlesuit": [60.0, 60.0], "commander shadowsun": [50.0, 50.0], "crisis fireknife battlesuits": [50.0, 50.0], "crisis starscythe battlesuits": [50.0, 50.0], "crisis sunforge battlesuits": [50.0, 50.0], "darkstrider": [32.0, 32.0], "ethereal": [40.0, 40.0], "firesight team": [40.0, 40.0], "ghostkeel battlesuit": [105.0, 70.0], "kroot carnivores": [28.5, 28.5], "kroot farstalkers": [28.5, 28.5], "kroot farstalkers: kroot kill-broker": [32.0, 32.0], "kroot flesh shaper": [32.0, 32.0], "kroot hounds": [28.5, 28.5], "kroot lone-spear": [90.0, 52.5], "kroot trail shaper": [32.0, 32.0], "kroot war shaper": [32.0, 32.0], "krootox rampagers": [50.0, 50.0], "krootox riders": [50.0, 50.0], "pathfinder team": [25.0, 25.0], "razorshark strike fighter": [120.0, 92.0], "riptide battlesuit": [120.0, 92.0], "stealth battlesuits": [32.0, 32.0], "stormsurge": [170.0, 109.0], "strike team": [25.0, 25.0], "sun shark bomber": [120.0, 92.0], "the twin lance: ri\u2019lantar / ri\u2019locai": [60.0, 60.0], "the twin lance: mv15 gun drone": [32.0, 32.0], "vespid stingwings": [28.5, 28.5], "ax-1-0 tiger shark": [160.0, 160.0], "ta\u2019unar supremacy armour": [160.0, 160.0], "tiger shark": [160.0, 160.0], "ahriman": [40.0, 40.0], "daemon prince of tzeentch": [60.0, 60.0], "daemon prince of tzeentch with wings": [60.0, 60.0], "exalted sorcerer": [32.0, 32.0], "exalted sorcerer on disc of tzeentch": [40.0, 40.0], "infernal master": [40.0, 40.0], "magnus the red": [100.0, 100.0], "mutalith vortex beast": [120.0, 92.0], "rubric marines": [32.0, 32.0], "scarab occult terminators": [40.0, 40.0], "sekhetar robots": [40.0, 40.0], "tzaangor enlightened": [40.0, 40.0], "tzaangor enlightened with fatecaster greatbows": [40.0, 40.0], "tzaangor shaman": [40.0, 40.0], "tzaangors": [32.0, 32.0], "barbgaunts": [40.0, 40.0], "biovores": [80.0, 80.0], "broodlord": [75.0, 42.0], "carnifexes": [105.0, 70.0], "deathleaper": [60.0, 60.0], "exocrine": [120.0, 92.0], "genestealers": [32.0, 32.0], "harpy": [120.0, 92.0], "haruspex": [120.0, 92.0], "hive crone": [120.0, 92.0], "hive guard": [50.0, 50.0], "hive tyrant": [60.0, 60.0], "hormagaunts": [28.5, 28.5], "hyperadapted raveners": [40.0, 40.0], "lictor": [50.0, 50.0], "maleceptor": [120.0, 92.0], "mawloc": [120.0, 92.0], "mucolid spores": [40.0, 40.0], "neurogaunts": [25.0, 25.0], "neurogaunts: nodebeasts": [28.5, 28.5], "neurolictor": [50.0, 50.0], "neurotyrant": [50.0, 50.0], "norn assimilator": [100.0, 100.0], "norn emissary": [100.0, 100.0], "old one eye": [105.0, 70.0], "parasite of mortrex": [40.0, 40.0], "psychophage": [120.0, 92.0], "pyrovores": [80.0, 80.0], "raveners": [40.0, 40.0], "ripper swarms": [40.0, 40.0], "screamer-killer": [90.0, 90.0], "spore mines": [25.0, 25.0], "termagants": [28.5, 28.5], "tervigon": [120.0, 92.0], "the red terror": [100.0, 100.0], "the swarmlord": [60.0, 60.0], "toxicrene": [120.0, 92.0], "trygon": [120.0, 92.0], "tyranid prime with lash whip": [50.0, 50.0], "tyranid warriors with melee bio-weapons": [50.0, 50.0], "tyranid warriors with ranged bio-weapons": [50.0, 50.0], "tyrannocyte": [100.0, 100.0], "tyrannofex": [120.0, 92.0], "tyrant guard": [50.0, 50.0], "venomthropes": [40.0, 40.0], "von ryan\u2019s leapers": [40.0, 40.0], "winged hive tyrant": [60.0, 60.0], "winged tyranid prime": [50.0, 50.0], "zoanthropes": [40.0, 40.0], "angron": [100.0, 100.0], "daemon prince of khorne": [60.0, 60.0], "daemon prince of khorne with wings": [60.0, 60.0], "eightbound": [40.0, 40.0], "exalted eightbound": [40.0, 40.0], "goremongers": [32.0, 32.0], "jakhals": [28.5, 28.5], "jakhals: dishonoured": [40.0, 40.0], "kh\u00e2rn the betrayer": [40.0, 40.0], "khorne berzerkers": [32.0, 32.0], "lord invocatus": [90.0, 52.5], "lord on juggernaut": [90.0, 52.5], "slaughterbound": [50.0, 50.0]};
const fold=s=>String(s??'').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[’‘'`]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const EQUIV=[],aliases=new Map(Object.keys(sizes).map(n=>[fold(n),n]));
for(let line of [
 'warp spiders|arañas de disformidad|arañas del vacío|araignées spectrales|warpspinnen',
 'avatar of khaine|avatar de khaine|avatar des khaine','autarch|autarca|autarque',
 'rangers|exploradores aeldari','falcon|halcón gravítico','fire prism|prisma de fuego',
 'howling banshees|espectros aullantes|espectros aulladores|banshees|banshees huantes|banshees urlanti|banshees heulende|heulende banshees|banshees uivantes|嚎叫女妖|ハウリング・バンシー',
 'fire dragons|dragones llameantes|dragons de feu|feuerdrachen|draghi di fuoco|dragões de fogo|火龙',
 'dire avengers|vengadores implacables|vengeurs lugubres|asurjans jäger|vendicatori implacabili',
 'striking scorpions|escorpiones asesinos|scorpions foudroyants|skorpionkrieger',
 'dark reapers|segadores siniestros|faucheurs noirs|schwarze khaindar',
 'swooping hawks|halcones cazadores|aigles chasseurs',
 'guardian defenders|guardianes defensores|gardiens défenseurs|difensori guardiani',
 'storm guardians|guardianes de asalto|gardiens de choc',
 'farseer|vidente|grand prophète|runenprophet|veggente|grande vidente',
 'warlock conclave|cónclave de brujos','prince yriel|príncipe yriel|prinz yriel',
 'corsair voidscarred|corsarios del vacío marcados|corsarios voidscarred|voidscarred',
 'corsair voidreavers|corsarios voidreavers|voidreavers',
 'intercessor squad|escuadra de intercesores|escouade intercessor|intercessortrupp|squadra intercessor|intercessors|esquadrão de intercessores',
 'assault intercessor squad|escuadra de intercesores de asalto|assault intercessors',
 'terminator squad|escuadra de exterminadores|escouade terminator|terminatortrupp',
 'captain|capitán|capitaine|capitano|capitão','lieutenant|teniente|tenente',
 'custodian guard|guardia custodia|gardes custodiens','custodian wardens|custodios guardianes',
 'kabalite warriors|guerreros de la cábala|guerreros kabalitas|kabalitas|guerriers kabalites',
 'plague marines|marines de plaga|marines de la plaga','necron warriors|guerreros necrones|guerriers nécrons',
 'aquilon custodians|aquilon terminators with solarite power gauntlets',
 'war walker|war walkers|bípodes de combate','eradicator squad|eradicator squad with melta rifles',
 'prosecutors|prosecutor squad','vigilators|vigilator squad','witchseekers|witchseeker squad',
 'venatari custodians|venatari with verutum lances',
 'repentia squad: sister repentia|repentia squad',
 'wave serpent|serpiente|serpent eldar','chaos rhino|rhino du chaos|rhino del caos|rhino del caos de los marines espaciales',
 'scout squad|scouts|escuadra de exploradores|escouade de scouts|squadra esploratori|scouttrupp',
 'eradicator squad|erradicadores|escuadra de erradicadores|escouade eradicator|eradicatoren',
 'incursor squad|incursors|escuadra de incursors|escouade incursor','infiltrator squad|infiltrators|escuadra de infiltradores',
 'outrider squad|outriders|escuadra de batidores','terminator assault squad|escuadra de exterminadores de asalto',
 'custodian guard|custodian guard sodality|guardia custodios|gardes custodiens',
 'allarus custodians|custodios allarus|custodiens allarus|custodes allarus',
 'caladius grav-tank|caladius annihilator grav-tank','incubi|íncubos|incubes','mandrakes|mandrágoras|mandragores',
 'archon|arconte|voïvode','scourges with heavy weapons|azotes con armas pesadas|fléaux avec armes lourdes',
 'scourges with shardcarbines|azotes con carabinas cristalinas','noise marines|marines ruidosos|marines del ruido|ruidosos',
 'flawless blades|espadas perfectas|lames parfaites','infractors|infractores','tormentors|atormentadores',
 'lucius the eternal|lucius el eterno|lucius l’éternel','lord exultant|señor exultante'
]){let [name,...names]=line.split('|');for(let s of names){aliases.set(fold(s),name);EQUIV.push([s,name])}}
const canonical=s=>aliases.get(fold(s))||String(s).toLowerCase();
const profileKey='eci.warroom.bases.v1';
function profiles(){try{return new Map(JSON.parse(localStorage.getItem(profileKey)||'[]'))}catch{return new Map()}}
const pointWord='(?:pts?\\.?|points?|puntos?|punt[io]|pontos?|punkte?n?|pkt\\.?|pnt\\.?|очк(?:о|а|ов)|оч\\.?|балл(?:а|ов)?|分|点|點|ポイント|포인트|قطعة|نقاط|puan|poäng|bod(?:u|y)?|pktów|punktów)';
const valueRx=new RegExp('(?:[([（]\\s*([0-9][0-9., ]*)\\s*'+pointWord+'?\\s*[)\\]）]|(?:^|\\s+|[-–—:：]\\s*)([0-9][0-9., ]*)\\s*'+pointWord+'(?=\\s|$|:))','i');
const asNumber=v=>Number(String(v??'').replace(/[^0-9]/g,''));
const headerRx=/^(?:strike force|battle size|incursion|onslaught|combat patrol|fuerza de choque|fuerza de ataque|patrulla de combate|forza d attacco|forza dattacco|force de frappe|force de combat|forca de ataque|stossverband|einsatzverband|schlachtgrosse|angriffsstreitmacht|total|gesamt|totale|итого|合計|总计|合计|army roster|army points|points limit|esportato|exporte|exportiert|exportado|exported|exportad|app version|version|detachment|destacamento|enhancement|mejora|optimisation|verbesserung|miglioria|warlord|señor de la guerra)(?: |$)/;
const groupRx=/^(?:attached units?|unidad(?:es)? adjuntas?|unites? (?:attachees?|jointes?|rattachees?)|unita (?:aggregat[ae]|unit[ae])|angeschlossene einheit(?:en)?|unidades? anexadas?|присоединенн\p{L}* отряд\p{L}*|合流ユニット|附属单位|附屬單位)\s*(\d*)$/u;
const categoryRx=/^(?:characters?|personajes?|personnages?|personaggi|charaktermodelle|battleline|linea de batalla|infanteria|otras hojas de datos|otras unidades|other datasheets|other units|dedicated transports?|transportes asignados|allied units|autres fiches techniques|autres unites|altre schede tecniche|weitere datenblatter|units?|unidades|epic hero|fortifications?|vehicles?)$/;
const weaponRx=/\b(?:token|tokens|marker|drone|drones|turret|rifle|pistol|pistols|pistola|gun|guns|grenade|blade|sword|icon|knives|spewer|arquebus|feet|dagger|shotgun|firearm|weapon|weapons|melta|blades|fists|bolters|gauntlet|talon|system|stubbers?|missiles?|lascannons?|cannons?|shootas?|attacks?|rockets?|sponsons?|boltguns?|cables?|claws|autocannons?|scythes|shootas?|swords|guns|arma|espada|bolter|boltgun|cannon|lance|launcher|fist|shield|flamer|axe|talons|wargear|armour|armadura|fusion|shuriken|chainsword|catapult|carbine|blaster|spear|hacha|fusil|fucile|kanone|pistole|gewehr|epee)\b/;
const countRx=/^(\d{1,3})\s*(?:[x×х*]\s*|\s+)(.+)$/i;
// Only when there is no explicit model count. These are editable estimates.
function equipmentEstimate(u,cand){
 const n=canonical(u.name),gear=new Map();
 for(let c of cand){let k=fold(c.name);gear.set(k,(gear.get(k)||0)+c.n)}
 const get=k=>gear.get(k)||0;
 let count=0,reason='';
 const melee=get('nemesis force weapon'),bolters=get('storm bolter');
 if(n==='flawless blades'&&get('blissblade')===get('bolt pistol')){
  count=get('blissblade');reason='parejas de Blissblade y pistola'
 }else if(n==='infractors'&&get('duelling sabre')&&get('duelling sabre')===get('bolt pistol')&&
 u.lines.some(l=>/^(?:1x? )?plasma pistol$/.test(fold(l)))&&u.lines.some(l=>/^(?:1x? )?power sword$/.test(fold(l)))){
  count=get('duelling sabre')+1;reason='sables de duelo y una espada de energía'
 }else if(n==='purifier squad'&&get('purifying flame')===bolters+get('psycannon')&&get('purifying flame')===melee+get('close combat weapon')){
  count=get('purifying flame');reason='Purifying Flame y dos recuentos de armas coincidentes'
 }else if(['strike squad','interceptor squad'].includes(n)&&bolters===melee){
  count=melee;reason='pares de Storm Bolter y Nemesis Force Weapon'
 }else if(n==='brotherhood terminator squad'&&bolters&&melee===bolters+1&&u.lines.some(l=>/narthecium/i.test(l))){
  count=melee;reason='armas Némesis y diferencia de un bólter con narthecium'
 }else if(n==='chaos spawn'&&cand.length===1){
  count=get('hideous mutations');reason='Hideous Mutations, una por miniatura como hipótesis'
 }
 if(!count||count>40)return false;
 u.n=count;u.guess=true;u.equipmentHint=true;u.evidence='Estimación por equipo · '+count+' por '+reason+'. Comprueba la composición.';return true
}
function modelCount(u){
 if(u.n)return;
 let cand=[],last=null;
 for(let line of u.lines||[]){
  if(/^[\s]*[◦▪▫‣]/.test(line)){if(last)last.kids=true;continue}
  let s=line.replace(/^[\s•·★*-]+/,'').trim(),m=s.match(countRx),indent=line.search(/\S/);
  if(last&&indent>last.indent&&m){last.kids=true;continue}
  last=null;if(!m||/^[~]/.test(m[2]))continue;
  cand.push(last={n:+m[1],name:m[2].split(':')[0].trim(),indent})
 }
 let stem=s=>fold(s).split(' ').filter(k=>k.length>2&&!/^(squad|team|unit|the|with|and|companys|space|with|del|los|de|von|des)$/.test(k)).map(k=>k.replace(/ies$/,'y').replace(/s$/,''));
 let words=stem(u.name.split(/ with /i)[0]+' '+canonical(u.name).split(/ with /i)[0]);
 let models=cand.filter(c=>{
  let k=fold(c.name);
  if(mixedSize(canonical(u.name),c.name))return true;
  if(/(?:token|drone|support turret|marcador|ficha de santuario)/.test(k))return false;
  if(k==='flamer')return fold(u.name)==='flamers';
  if(c.kids||/^(?:chaos spawn|engendro del caos|engendros del caos|troupe players?|player|troupe master|kabalite warrior|kabalyte warrior|voidscarred felarch|voidreaver felarch|sybarite|sibarita|hékatrix|exarch|exarca|exarque)$/.test(k)||/^(flawless blade|tomb blade|wulfen with storm shield|obsessionist|hek[aá]trix|plague champion|aspiring sorcerer|sorcerer in terminator armour|scarab occult sorcerer|seraphim superior|sister superior|zephyrim superior|repentia superior|sister repentia)$/.test(k)||/^(?:theyn|hesyr|twistbray|aspiring sorcerer|neurothrope|bloodreaper|plagueridden|piper|runtherd|shaper|long quill|long quill with .*|sorcerer|direwolf|boss nob|nob|iridescent horror|kroot long quill|purestrain patriarch|paragon superior|justicar|knight master|knight of the flame|tzaangor enlightened aviarch|aviarch|tzaangor shaman|skitarii ranger alpha|wulfen pack leader|dishonoured|tempestor|gunfighter|pyrocaster|stormboy|meganob|boy|company veteran with .*|eradicator with .*)$/.test(k)||/\b(?:exarch|exarca|exarque|sergeant|sargento|sergente|felarch|sybarite|sybarita|hekatrix|hekatriz|heavy weapon platform|serpents scale platform|kurnathi|shade runner|way seeker|wayseeker|soul weaver|fate dealer|ancient|company champion|aspiring champion)\b/.test(k))return true;
  return !weaponRx.test(k)&&stem(k).some(w=>words.includes(w))
 });
 if(models.length){u.n=models.reduce((s,c)=>s+c.n,0);u.models=models;u.evidence=models.map(c=>c.n+' × '+c.name).join(' · ')}
 else if(equipmentEstimate(u,cand))return;
 else if(u.role==='Líder'||transport({name:canonical(u.name)})||u.character||/^(?:farseer|autarch|prince yriel|jain zar|fuegan|asurmen|captain|lieutenant|eldrad ulthran|avatar of khaine|war walker|wraithknight|archon|typhus|maulerfiend|canoptek reanimator|telemon heavy dreadnought|mortarion|trajan[n]? valoris)$/.test(canonical(u.name))){u.n=1;u.guess=true}
 else if(u.lines?.length&&!/squad|team|infantry|esc(uadra|ouade)|blades|infractors|flawless|warriors|guardians|banshees|dragons|intercessors|marines|hormagaunts|harlequins|troupe|purifier|terminators/i.test(u.name)&&cand.length&&cand.every(c=>weaponRx.test(fold(c.name))||c.n===1)){u.n=1;u.guess=true}
}
function normalizeList(raw){
 return raw.normalize('NFKC').replace(/[\u200b-\u200f\ufeff\u2060]/g,'').replace(/[‐‑‒]/g,'-').replace(/\r\n?/g,'\n').replace(/[٠-٩۰-۹]/g,d=>d.charCodeAt(0)%16).replace(/\*\*/g,'').replace(/\\$/gm,'').replace(/[\t\u00a0]/g,' ')
}
function readTextList(raw){
 let lines=normalizeList(raw).split('\n'),items=[],cur=null,group='',character=false,total=0,skip=false;
 let start=lines.findIndex(l=>headerRx.test(fold(l))&&/\d{3}/.test(l)&&!/^total/i.test(l.trim())&&valueRx.test(l));
 let pointLines=lines.filter(l=>valueRx.test(l)).length;
 const compact=!pointLines||lines.filter(l=>valueRx.test(l)).every(l=>/^[+]|^(?:total|gesamt|strike force)|[1-9][., ]?\d{3}/i.test(l));
 for(let [idx,line] of lines.entries()){
  let t=line.trim().replace(/^#{1,6}\s*/,'').replace(/^[-•*+]\s*(?=\S)/,'').trim(),key=fold(t);
  if(!t){skip=false;continue}
  if(t.length>5000)throw Error('Hay una línea demasiado larga. Comprueba los saltos de línea.');
  if(/^(errors?|warnings?|errores|avisos|advertencias)$/.test(key)){skip=true;continue}
  if(skip||/^(?:has elegido|you have chosen|invalid |invalido |exported |exportad)/.test(key))continue;
  let explicit=t.match(/^(?:[+ ]*(?:total(?: army)?(?: points| puntos| pts)?|points total|puntos totales|gesamtpunkte)\s*[:=]?\s*([0-9][0-9., ]*)|([0-9][0-9., ]*)\s+total (?:points|puntos))/i);
  if(explicit){total=asNumber(explicit[1]||explicit[2]);continue}
  let a=key.match(groupRx);
  if(a){group=a[1];cur=null;character=false;continue}
  if(categoryRx.test(key)||(!valueRx.test(t)&&/^[A-ZÀ-Þ ]{4,}$/.test(t)&&!/^\s*[•◦]/.test(line))){group='';cur=null;character=/charact|personaj|personnag|personagg|charakter/.test(key);continue}
  let role=key.match(/^(?:attached as|adjunt[ao] como|aggregat[ao] come|(?:r?attachee?|joint[e]?) (?:en tant que|comme)|angeschlossen als|angegliedert als|anexad[oa] como|присоединен как|合流時の役割|作为)\s*(.+)/u);
  if(cur&&role){cur.role=/leader|lider|meneur|anfuhrer|comandante|лидер|指揮官|领袖|リーダー/.test(role[1])?'Líder':/support|apoyo|apoyo|soutien|unterstutz|supporto|suporte/.test(role[1])?'Apoyo':'Escolta';continue}
  if(headerRx.test(key)||/^\+/.test(line.trim())||/\b(?:detachment points?|puntos de destacamento|punti distaccamento)\b/i.test(t)){continue}
  let pm=t.match(valueRx);
  if(!pm&&!/^[•◦▪]/.test(line.trim())&&/^[^•◦▪]/.test(t)&&!/^\s/.test(line)){let guess=t.match(/[(\[](\d{1,3})\s*[\p{L}]{1,14}[)\]]\s*$/u);if(guess&&!/mm|cp|oc|dp|pl|um/i.test(guess[0]))pm=guess}
  if(pm&&/^[(\[]\d+[)\]]$/.test(pm[0])){let tail=t.slice(pm.index+pm[0].length);if(valueRx.test(tail)){let m=tail.match(valueRx);m.index+=t.length-tail.length;pm=m}}
  let pts=pm?asNumber(pm[1]||pm[2]):null;
  if(pts>=1000&&pointLines>1||pm&&pts>=500&&!items.length&&lines.slice(idx+1).some(l=>headerRx.test(fold(l))&&/\d{3}/.test(l))){if(!total)total=pts;continue}
  if(pm&&/^\s*[•◦▪*]/.test(line)&&cur&&/enhancement|mejora|relic|upgrade|artefact|option|wargear|equip/.test(key))continue;
  let name=pm?t.slice(0,pm.index).trim():t;
  if(pm&&!name)name=t.slice(pm[0].length).replace(/^[:\s-]+/,'');
  name=name.replace(/^(?:char(?:acter)?|personaje|perso|unit)\s*\d+\s*[:.]\s*/i,'').replace(/\s*\[\d+\]\s*$/,'').replace(/[ :–-]+$/,'').trim();
  let qty=name.match(/^(\d{1,3})\s*[x×х*]\s*(.+)$/i)||name.match(/^([1-9]\d?)\s+(.+)$/);
  let suffix=name.match(/^(.+?)\s+[x×х]\s*(\d+)$/i);
  if(qty)name=qty[2];else if(suffix)name=suffix[1];
  if(idx<start&&!pm&&!compact)continue;
  let isDetail=cur&&!pm&&(!compact||/^\s+[•◦▪*-]?|^[◦▪]/.test(line));
  if(!pm&&(!qty&&!suffix||isDetail)&&!(qty&&!/^\s|^[•◦▪]/.test(line)&&cur?.role&&aliases.has(fold(name)))){if(cur)cur.lines.push(line);continue}
  if(!pm&&qty&&weaponRx.test(fold(name))&&!aliases.has(fold(name))&&cur){cur.lines.push(line);continue}
  if(!name||name.length>220||!/[\p{L}]/u.test(name)||(!pm&&weaponRx.test(fold(name))&&!aliases.has(fold(name))))continue;
  cur={name,n:+(qty?.[1]||suffix?.[2]||0),pts,idx,group,character,role:'',lines:[]};items.push(cur)
 }
 for(let u of items){
  if(canonical(u.name)==='sorcerer'){
   if(/thousand sons|mil hijos/i.test(raw))u.contextSize=[32,32];
   else if(/chaos space marines|marines espaciales del caos/i.test(raw))u.contextSize=[40,40]
  }
  modelCount(u);if(!u.role)u.group=''}
 return {items,total,lines}
}
function tableList(text){
 let rows=text.trim().split(/\r?\n/).filter(s=>s.trim());
 let sep=rows[0]?.includes('\t')?'\t':rows[0]?.includes(';')?';':',';
 let data=rows.map(s=>{
  let row=[],buf='',quoted=false;
  for(let i=0;i<s.length;i++){
   let c=s[i];if(c==='"'){if(quoted&&s[i+1]==='"'){buf+=c;i++}else quoted=!quoted}
   else if(c===sep&&!quoted){row.push(buf.trim());buf=''}else buf+=c
  }row.push(buf.trim());return row
 });
 let keys=(data[0]||[]).map(fold);
 let col=rx=>keys.findIndex(s=>rx.test(s));
 let name=col(/^(name|nombre|unit|unidad|unite|nome|einheit|название|名称|名前)$/),n=col(/^(n|qty|count|number|models|cantidad|numero|miniaturas|quantite|anzahl|количество|数量)$/);
 if(name>=0&&n>=0){
  let w=col(/^(base|base mm|width|width mm|ancho|ancho mm|peana|diameter|diametro)$/),h=col(/^(height|height mm|largo|largo mm|alto|alto mm)$/),pts=col(/^(points|pts|puntos|punti|punkte)$/),side=col(/^(side|bando)$/);
  return data.slice(1).map(r=>({name:r[name],n:+r[n],w:r[w],h:r[h],pts:r[pts],side:r[side]}))
 }
 if(data.length>1&&data[0].length>=2&&!/^\d+$/.test(data[0][1])&&data.slice(1).every(r=>r.length===data[0].length&&/^\d+$/.test(r[1]))&&data[0].length<=5&&name<0&&n<0&&data[0].length===2)return data.slice(1).map(([name,n])=>({name,n:+n,guess:true}));
 if(data.length&&data.every(r=>r.length>=2&&r.length<=5&&/^\d+$/.test(r[1])&&(!r[2]||/^\d+([.,]\d+)?$/.test(r[2]))))return data.map(([name,n,w,h,side])=>({name,n:+n,w,h,side}));
}
function structuredList(data){
 if(data.players){let all=data.players.filter(p=>p.list);return {many:all}}
 if(typeof data.list==='string')return readTextList(data.list);
 let items=[],root=data.roster||data;
 function walk(s){
  if(!s||typeof s!=='object')return;
  let kind=fold(s.type),children=s.selections||[];
  if(kind==='unit'||kind==='model'){
   let n=children.filter(k=>k.type==='model').reduce((a,c)=>a+Number(c.number||1),0)||Number(s.number||0);
   let pts=s.costs?.find(c=>/pts|points/i.test(c.name))?.value;
   items.push({name:s.name,n,pts,lines:children.map(k=>k.name),guess:!children.some(k=>k.type==='model')&&kind!=='model'});return
  }
  for(let c of [...(s.forces||[]),...children])walk(c)
 }
 if(root.forces||root.selections)walk(root);
 else for(let r of (Array.isArray(root)?root:root.units||root.unidades||root.rows||[])){
  if(typeof r==='string'){items.push(...readTextList(r).items);continue}
  let name=r.name||r.nombre||r.unit||r.unidad||r.nom||r.nome||r.label;
  if(!name)throw Error('Hay una fila sin nombre. Revisa el formato JSON.');
  let count=Array.isArray(r.models)?r.models.reduce((s,m)=>s+Number(m.count||m.n||1),0):r.models;
  items.push({name,n:+(r.n??r.count??r.quantity??r.cantidad??count??0),pts:r.pts??r.points??r.puntos,w:r.w??r.width??r.base,h:r.h??r.height,group:r.group,role:r.role,side:r.side,lines:[]})
 }
 return {items,total:+root.total||0,lines:[]}
}
function rosterXML(s){
 if(/<!DOCTYPE|<!ENTITY/i.test(s))throw Error('XML con declaración externa no admitido.');
 let doc=new DOMParser().parseFromString(s,'application/xml');
 if(doc.querySelector('parsererror'))throw Error('XML incompleto.');
 let items=[];
 for(let el of doc.getElementsByTagNameNS('*','selection')){
  let kind=el.getAttribute('type');if(!['unit','model'].includes(kind))continue;
  if(el.parentElement.closest('selection[type=unit],selection[type=model]'))continue;
  let children=Array.from(el.getElementsByTagNameNS('*','selection')).filter(c=>c.getAttribute('type')==='model');
  let cost=Array.from(el.querySelectorAll(':scope > costs > cost')).find(c=>/pts|points/i.test(c.getAttribute('name')));
  items.push({name:el.getAttribute('name'),n:children.reduce((a,c)=>a+Number(c.getAttribute('number')||1),0)||Number(el.getAttribute('number')||0),pts:cost?.getAttribute('value'),guess:!children.length&&kind!=='model',lines:children.map(c=>c.getAttribute('name'))})
 }
 return {items,lines:[]}
}
function parseRoster(text){
 let s=text.trim();
 if(s.length>3000000)throw Error('La lista supera los 3 millones de caracteres.');
 if(!s)throw Error('Pega una lista o abre un archivo.');
 if(/^(?:\{|\[\s*[{"])|^\[\s*\]$/.test(s))return structuredList(JSON.parse(s));
 if(/^<\??[a-z]/i.test(s))return rosterXML(s);
 let items=tableList(s);return items?{items,lines:[]}:readTextList(s)
}
async function unzipRoster(bytes){
 let v=new DataView(bytes.buffer),i=bytes.length-22;
 while(i>=0&&v.getUint32(i,true)!==0x06054b50)i--;
 if(i<0)throw Error('Archivo comprimido incompleto.');
 let p=v.getUint32(i+16,true),result=[];
 for(let k=0;k<v.getUint16(i+10,true);k++){
  if(v.getUint32(p,true)!==0x02014b50)throw Error('Índice ZIP inválido.');
  let l=v.getUint16(p+28,true),name=new TextDecoder().decode(bytes.slice(p+46,p+46+l));
  if(/\.(ros|json|xml|txt)$/i.test(name)&&!name.startsWith('__MACOSX/')){
   let off=v.getUint32(p+42,true),start=off+30+v.getUint16(off+26,true)+v.getUint16(off+28,true),method=v.getUint16(p+10,true);
   if(![0,8].includes(method)||v.getUint32(p+24,true)>3000000||result.length)throw Error('Usa un ZIP con una sola lista de hasta 3 MB.');
   let stream=new Blob([bytes.slice(start,start+v.getUint32(p+20,true))]).stream();
   if(method)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
   let reader=stream.getReader(),size=0;
   for(;;){let {done,value}=await reader.read();if(done)break;size+=value.length;if(size>3000000){reader.cancel();throw Error('Lista demasiado grande.')}result.push(value)}
  }
  p+=46+l+v.getUint16(p+30,true)+v.getUint16(p+32,true)
 }
 if(!result.length)throw Error('El ZIP no contiene una lista legible.');
 return new Uint8Array(await new Blob(result).arrayBuffer())
}
async function listFile(file){
 if(file.size>15000000)throw Error('Archivo demasiado grande. Máximo 15 MB.');
 let bytes=new Uint8Array(await file.arrayBuffer());
 if(bytes[0]===80&&bytes[1]===75)bytes=await unzipRoster(bytes);
 if(new TextDecoder().decode(bytes.subarray(0,5))==='%PDF-'){
  let lib=await pdfLibrary(),doc=await lib.getDocument({data:bytes,isEvalSupported:false,useSystemFonts:true}).promise;
  try{
   if(doc.numPages>60)throw Error('Elige un PDF de hasta 60 páginas.');
   let lines=[];
   for(let i=1;i<=doc.numPages;i++){
    let page=await doc.getPage(i),content=await page.getTextContent(),line='',last=null;
    for(let t of content.items){if(!t.str)continue;
     if(last&&(last.hasEOL||Math.abs(last.transform[5]-t.transform[5])>3)){lines.push(line);line=''}
     if(line&&t.transform[4]-last.transform[4]-last.width>1)line+=' ';
     line+=t.str;last=t
    }lines.push(line)
   }
   if(!lines.join('').trim())throw Error('Este PDF no tiene texto seleccionable.');
   return lines.join('\n')
  }finally{await doc.destroy()}
 }
 return new TextDecoder(bytes[0]===255&&bytes[1]===254?'utf-16le':bytes[0]===254&&bytes[1]===255?'utf-16be':'utf-8').decode(bytes)
}


const vehicles={
 "castigator": [
  "Hull",
  55
 ],
 "exorcist": [
  "Hull",
  55
 ],
 "immolator": [
  "Hull",
  55
 ],
 "sororitas rhino": [
  "Hull",
  55
 ],
 "anathema psykana rhino": [
  "Hull",
  56
 ],
 "venerable land raider": [
  "Hull",
  56
 ],
 "skorpius disintegrator": [
  "Hull",
  57
 ],
 "skorpius dunerider": [
  "Hull",
  57
 ],
 "reaver titan": [
  "Hull",
  58
 ],
 "warbringer nemesis titan": [
  "Hull",
  58
 ],
 "warhound titan": [
  "Hull",
  58
 ],
 "warlord titan": [
  "Hull",
  58
 ],
 "falcon": [
  "Large Flying Base",
  59
 ],
 "farseer skyrunner": [
  "Small Flying Base",
  59
 ],
 "fire prism": [
  "Large Flying Base",
  59
 ],
 "night spinner": [
  "Large Flying Base",
  59
 ],
 "shining spears": [
  "Large Flying Base",
  59
 ],
 "shroud runners": [
  "Large Flying Base",
  59
 ],
 "skyweavers": [
  "Large Flying Base",
  59
 ],
 "starweaver": [
  "Large Flying Base",
  59
 ],
 "voidweaver": [
  "Large Flying Base",
  60
 ],
 "warlock skyrunners": [
  "Small Flying Base",
  60
 ],
 "wave serpent": [
  "Large Flying Base",
  60
 ],
 "windriders": [
  "Small Flying Base",
  60
 ],
 "ynnari raider": [
  "Large Flying Base",
  60
 ],
 "ynnari reavers": [
  "Small Flying Base",
  60
 ],
 "ynnari venom": [
  "Large Flying Base",
  60
 ],
 "phantom titan": [
  "Hull",
  60
 ],
 "revenant titan": [
  "Hull",
  60
 ],
 "aegis defence line": [
  "Hull",
  61
 ],
 "baneblade": [
  "Hull",
  61
 ],
 "banehammer": [
  "Hull",
  61
 ],
 "banesword": [
  "Hull",
  61
 ],
 "basilisk": [
  "Hull",
  61
 ],
 "centaur rsv": [
  "Hull",
  61
 ],
 "chimera": [
  "Hull",
  61
 ],
 "commissar graves": [
  "Hull",
  61
 ],
 "deathstrike": [
  "Hull",
  61
 ],
 "doomhammer": [
  "Hull",
  61
 ],
 "hellhammer": [
  "Hull",
  61
 ],
 "hellhound": [
  "Hull",
  61
 ],
 "hippogriff afv": [
  "Hull",
  61
 ],
 "hydra": [
  "Hull",
  61
 ],
 "leman russ battle tank": [
  "Hull",
  61
 ],
 "leman russ commander": [
  "Hull",
  61
 ],
 "leman russ demolisher": [
  "Hull",
  62
 ],
 "leman russ eradicator": [
  "Hull",
  62
 ],
 "leman russ executioner": [
  "Hull",
  62
 ],
 "leman russ exterminator": [
  "Hull",
  62
 ],
 "leman russ punisher": [
  "Hull",
  62
 ],
 "leman russ vanquisher": [
  "Hull",
  62
 ],
 "manticore": [
  "Hull",
  62
 ],
 "rogal dorn battle tank": [
  "Hull",
  62
 ],
 "rogal dorn commander": [
  "Hull",
  62
 ],
 "shadowsword": [
  "Hull",
  62
 ],
 "stormlord": [
  "Hull",
  62
 ],
 "stormsword": [
  "Hull",
  62
 ],
 "taurox": [
  "Hull",
  62
 ],
 "taurox prime": [
  "Hull",
  62
 ],
 "wyvern": [
  "Hull",
  62
 ],
 "cyclops demolition vehicle": [
  "Hull",
  62
 ],
 "land raider crusader": [
  "Hull",
  63
 ],
 "baal predator": [
  "Hull",
  64
 ],
 "feculent gnarlmaw": [
  "Hull",
  65
 ],
 "fluxmaster": [
  "Large Flying Base",
  65
 ],
 "plague drones": [
  "Large Flying Base",
  65
 ],
 "screamers": [
  "Small Flying Base",
  65
 ],
 "skull altar": [
  "Hull",
  65
 ],
 "the blue scribes": [
  "Large Flying Base",
  66
 ],
 "chaos acastus knight asterius": [
  "Hull",
  67
 ],
 "chaos acastus knight porphyrion": [
  "Hull",
  67
 ],
 "chaos land raider": [
  "Hull",
  68
 ],
 "chaos predator annihilator": [
  "Hull",
  68
 ],
 "chaos predator destructor": [
  "Hull",
  68
 ],
 "chaos rhino": [
  "Hull",
  68
 ],
 "chaos vindicator": [
  "Hull",
  68
 ],
 "khorne lord of skulls": [
  "Hull",
  68
 ],
 "noctilith crown": [
  "Hull",
  69
 ],
 "land speeder vengeance": [
  "Large Flying Base",
  70
 ],
 "ravenwing darkshroud": [
  "Large Flying Base",
  70
 ],
 "sammael": [
  "Large Flying Base",
  70
 ],
 "miasmic malignifier": [
  "Hull",
  71
 ],
 "plagueburst crawler": [
  "Hull",
  71
 ],
 "cronos": [
  "Large Flying Base",
  73
 ],
 "hellions": [
  "Small Flying Base",
  73
 ],
 "raider": [
  "Large Flying Base",
  73
 ],
 "ravager": [
  "Large Flying Base",
  73
 ],
 "reavers": [
  "Small Flying Base",
  73
 ],
 "talos": [
  "Large Flying Base",
  73
 ],
 "venom": [
  "Large Flying Base",
  73
 ],
 "goliath rockgrinder": [
  "Hull",
  75
 ],
 "goliath truck": [
  "Hull",
  75
 ],
 "land raider": [
  "Hull",
  76
 ],
 "land raider redeemer": [
  "Hull",
  76
 ],
 "razorback": [
  "Hull",
  76
 ],
 "rhino": [
  "Hull",
  76
 ],
 "grey knights thunderhawk gunship": [
  "Unique",
  76
 ],
 "imperial rhino": [
  "Hull",
  77
 ],
 "inquisitorial chimera": [
  "Hull",
  77
 ],
 "sisters of battle immolator": [
  "Hull",
  77
 ],
 "acastus knight asterius": [
  "Hull",
  78
 ],
 "acastus knight porphyrion": [
  "Hull",
  78
 ],
 "hekaton land fortress": [
  "Hull",
  79
 ],
 "sagitaur": [
  "Hull",
  79
 ],
 "annihilation barge": [
  "Large Flying Base",
  80
 ],
 "catacomb command barge": [
  "Large Flying Base",
  80
 ],
 "convergence of dominion": [
  "Hull",
  80
 ],
 "doomsday ark": [
  "Large Flying Base",
  80
 ],
 "ghost ark": [
  "Large Flying Base",
  80
 ],
 "lokhust destroyers": [
  "Large Flying Base",
  80
 ],
 "lokhust lord": [
  "Large Flying Base",
  80
 ],
 "tomb blades": [
  "Small Flying Base",
  81
 ],
 "triarch stalker": [
  "Hull",
  81
 ],
 "seraptek heavy construct": [
  "Hull",
  81
 ],
 "battlewagon": [
  "Hull",
  82
 ],
 "big’ed bossbunka": [
  "Hull",
  82
 ],
 "mek gunz": [
  "Hull",
  82
 ],
 "stompa": [
  "Hull",
  83
 ],
 "trukk": [
  "Hull",
  83
 ],
 "gargantuan squiggoth": [
  "Hull",
  83
 ],
 "drop pod": [
  "Hull",
  84
 ],
 "hammerfall bunker": [
  "Hull",
  85
 ],
 "invader atv": [
  "Hull",
  85
 ],
 "predator annihilator": [
  "Hull",
  85
 ],
 "predator destructor": [
  "Hull",
  85
 ],
 "vindicator": [
  "Hull",
  86
 ],
 "whirlwind": [
  "Hull",
  86
 ],
 "astraeus": [
  "Hull",
  86
 ],
 "thunderhawk gunship": [
  "Unique",
  86
 ],
 "devilfish": [
  "Large Flying Base",
  88
 ],
 "hammerhead gunship": [
  "Large Flying Base",
  88
 ],
 "piranhas": [
  "Large Flying Base",
  88
 ],
 "sky ray gunship": [
  "Large Flying Base",
  88
 ],
 "tidewall droneport": [
  "Hull",
  88
 ],
 "tidewall gunrig": [
  "Hull",
  88
 ],
 "tidewall shieldline": [
  "Hull",
  88
 ],
 "manta": [
  "Unique",
  89
 ],
 "gargoyles": [
  "Small Flying Base",
  91
 ],
 "sporocyst": [
  "Hull",
  91
 ],
 "harridan": [
  "Unique",
  92
 ],
 "hierophant": [
  "Hull",
  92
 ]
};
for(const name of Object.keys(vehicles))if(!aliases.has(fold(name)))aliases.set(fold(name),name);
function vehicleProfile(it,cache){
 const [kind,page]=Object.hasOwn(vehicles,it.canon)?vehicles[it.canon]:[];
 const flying=kind==='Large Flying Base'?60:kind==='Small Flying Base'?32:0;
 const body=bodySizes.get(it.canon);
 const base=it.contextSize|| (flying?[flying,flying]:Object.hasOwn(sizes,it.canon)?sizes[it.canon]:[]);
 const mem=cache.get(fold(it.canon))||cache.get(it.key);
 const trace=mem?.[3];
 const saved=trace&&mem[2]==='tank'&&Array.isArray(trace)&&trace.length>=3&&trace.length<=120&&trace.every(p=>Array.isArray(p)&&p.length===2&&p.every((v,i)=>Number.isFinite(v)&&Math.abs(v)<=mem[i]/2+.001));
 const flexible=!!body||!!saved||!!kind||transport({name:it.canon})||/\btank\b/i.test(it.name);
 const box=flexible&&(!base.length||(it.w&&it.h&&it.w!==it.h)||(!it.w&&mem&&(mem[2]==='tank'||(!mem[2]&&mem[0]!==mem[1]))));
 const useBody=body&&(!mem||mem[2]==='shell'||it.w)&&(!it.w||it.w!==it.h);
 return {body,kind,page,base,mem,flying,flexible,shape:useBody?'shell':saved&&!it.w?'trace':box?'tank':'inf'}
}

// Community dimensions in mm. Never treated as a calibrated trace.
const bodySizes=new Map();
function chassis(keys,w,h,type='tracks',basis='Medición comunitaria'){
 for(const name of keys.split('|'))bodySizes.set(name,{w,h,type,basis})
}
chassis('impulsor',95,150,'grav');
chassis('repulsor executioner',114,183,'grav','Referencia con armamento y equipos traseros');
chassis('repulsor',114,171.45,'grav','Largo del Repulsor y ancho de referencia del Executioner');
chassis('devilfish',130,175,'grav','Incluye cañón frontal y propulsores');
chassis('wave serpent',140,180,'skimmer','Hasta los generadores laterales, envolvente convexa');
chassis('plagueburst crawler',121.92,152.4,'tracks','Incluye pala y armamento lateral');
chassis('baneblade|banehammer|banesword|doomhammer|hellhammer|shadowsword|stormlord|stormsword',180,240,'tracks','Chasis Baneblade con barquillas');
chassis('goliath truck',76.2,139.7,'lorry');
chassis('taurox|taurox prime',70,115,'lorry');
chassis('basilisk|deathstrike|hydra|manticore|wyvern',90,130,'tracks','Referencia de chasis Chimera, sin salientes');
chassis('whirlwind|sisters of battle immolator',70,115,'tracks','Referencia de chasis Rhino, sin salientes');
chassis('rhino|chaos rhino|sororitas rhino|anathema psykana rhino|imperial rhino',70,115);
chassis('razorback|baal predator|predator annihilator|predator destructor|chaos predator annihilator|chaos predator destructor|vindicator|chaos vindicator|castigator|immolator|exorcist',70,115,'tracks','Referencia de chasis Rhino, sin salientes');
chassis('skorpius disintegrator|skorpius dunerider',90,155,'barge');
chassis('gunwagon|battlewagon',76.2,165.1,'lorry');
chassis('trukk',63.5,139.7,'lorry');
chassis('invader atvs|invader atv',63.5,88.9,'lorry');
chassis('land raider|land raider redeemer|land raider crusader|chaos land raider|venerable land raider',100,170,'tracks','Chasis orientativo sin armas laterales');
chassis('hekaton land fortress',105,170,'lorry');
chassis('sagitaur',70,110,'lorry');
chassis('rogal dorn battle tank|rogal dorn commander',100,145,'tracks','Referencia sin cañón ni barquillas');
chassis('chimera|inquisitorial chimera|hellhound',90,130,'tracks','Referencia de chasis Chimera');
for(let k of Object.keys(vehicles))if(k.startsWith('leman russ'))chassis(k,101.6,120.65,'tracks','Referencia sin armas laterales');
const defaultsMM={'nazdreg':[60,60],'kaius konorius':[40,40],'captain on bike':[90,52.5],'runtherd':[32,32],'dragon knights':[75,42],'marneus calgar':[50,50],'aestred thurga and agathae dolan':[32,32],'the twin lance':[60,60],'masters of the maelstrom':[40,40],'servitor battleclade':[32,32],'wardens of ultramar':[28.5,28.5]};
for(const [k,v] of Object.entries(defaultsMM)){sizes[k]=v;aliases.set(fold(k),k)}
const subunits={
 'masters of the maelstrom':[/^(garreon the corpsemaster|garlon souleater|katar garrix|captain sargotta|the enforcer)$/,k=>k==='the enforcer'?32:40],
 'wardens of ultramar':[/^(veteran sergeant metaurus|ancient gadriel|gaius silva|dainal ko(rn|m)elius|aemelia minervas|lucia vestha)$/,k=>/metaurus|gadriel/.test(k)?40:28.5],
 'servitor battleclade':[/^(servitor underseer|gun servitors?|combat servitors?)$/,k=>k.startsWith('combat')?25:32],
 'the twin lance':[/^ri(lantar|locai)$/,()=>60]
};
function mixedSize(n,m){
 let k=fold(m),sub=Object.hasOwn(subunits,n)&&subunits[n];
 if(sub&&sub[0].test(k))return Array(2).fill(sub[1](k))
}

async function pdfLibrary(){ let lib=await import(new URL('pdf.mjs',document.baseURI).href);lib.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.mjs',document.baseURI).href;return lib}

// Medida con la que juega una unidad: peana, casco o lo que haya guardado el usuario
function peana(name){
 const plano=String(name).replace(/\s*\[.*?\]/g,''),canon=canonical(plano),p=vehicleProfile({name:plano,canon},profiles()),m=p.mem,f=a=>a[0]===a[1]?'Ø '+a[0]:a.join(' × ');
 if(m)return {txt:(m[2]==='tank'||m[2]==='shell'?'Casco ':'Peana ')+f([m[0],m[1]])+' mm',w:m[0],h:m[1],mia:true};
 if(p.shape==='shell'&&p.body)return {txt:'Casco ≈ '+p.body.w+' × '+p.body.h+' mm'+(p.base.length?' · peana '+f(p.base)+' mm':''),w:p.body.w,h:p.body.h};
 if(p.base.length)return {txt:'Peana '+f(p.base)+' mm'+(p.flying?' (voladora)':''),w:p.base[0],h:p.base[1]};
 return null
}
function setPeana(name,w,h){
 const c=profiles(),k=fold(canonical(String(name).replace(/\s*\[.*?\]/g,'')));if(w>=10&&w<=250&&h>=10&&h<=250)c.set(k,[w,h,w===h||Math.max(w,h)<=170&&Math.min(w,h)<=60?'inf':'tank']);else c.delete(k);
 localStorage.setItem(profileKey,JSON.stringify([...c]))
}
return {EQUIV,aliases,asNumber,bodySizes,canonical,categoryRx,chassis,countRx,defaultsMM,equipmentEstimate,fold,groupRx,headerRx,listFile,mixedSize,modelCount,normalizeList,parseRoster,pdfLibrary,pointWord,profileKey,profiles,readTextList,rosterXML,sizes,structuredList,subunits,tableList,transport,unzipRoster,valueRx,vehicleProfile,vehicles,weaponRx,peana,setPeana};
})();
