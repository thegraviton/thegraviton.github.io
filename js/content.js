// GRAVITON · game content (English)
// ─────────────────────────────────────────────────────────────
// VOCABULARY — semantic clusters.
//   "@tags|DIMS" starts a cluster; the words below inherit its tags and DIMS.
//   "word:DIMS" overrides the dims for that word. Use _ for spaces (black_hole).
//   A word listed in several clusters collects all their tags (first dims win).
//   DIMS = 5 digits 0-9: size · age · abstraction · speed · everydayness
window.VOCAB_CLUSTERS = `
@nav,travel,geo|58606
north south east west pole bearing route navigation journey explorer expedition voyage direction
orientation border territory road highway path trail track map:38117 atlas:37204 globe:28124
compass:28114 gps:61259 country:99708 world:99708 adventure:59705 travel:59658 traveler:38345
wanderer:38345 exile:38703 lost:39806 tourist:37347 passport:16106 suitcase:26107 treasure:39304
island:79105 destination:59805 tour:49606 guide:38506 lighthouse:58114 beacon:48214 signpost:28105
@inst,sci|26103
compass sextant:27112 astrolabe:28111 telescope:36103 microscope:25102 binoculars:25104 lens:17105
camera:24117 thermometer:25105 barometer:26103 scale:28104 ruler:26106 clock:17129 watch:13149
stopwatch:13246 hourglass:29113 sundial:29103 pendulum:27342 needle:18116 magnet:27115
gyroscope:25162 radar:52193 sonar:52153 antenna:42205 battery:13107 laser:11292 tool:28108
@mag,sci,energy|58804
magnet magnetism:88804 compass needle iron:08104 pole north aurora:89451 electricity:72898
current:78555 field:99905 charge:09805 spark:09392
@astro|99412
star:99536 sun:99439 moon:99418 planet:99413 earth:99408 mars mercury venus jupiter saturn uranus
neptune pluto:69412 comet:59281 asteroid:69261 meteor:49291 meteorite:39281 galaxy:99512
nebula:98612 supernova:98591 black_hole:94711 quasar:99591 pulsar:39592 universe:99805
cosmos:99805 space:99805 orbit:89564 eclipse:99432 constellation:99603 satellite:52183
rocket:61292 spaceship:62282 astronaut:31242 alien:60822 ufo:50832 telescope observatory:65102
astronomy:59802 gravity:98903 graviton:00891 big_bang:99891 milky_way:99512 sky:99509 aurora
light_year:99805 cosmic:99805 crater:79103 equinox:99604 solstice:99604 season:79704
starlight:59695 stardust:09504 wormhole:94811 dark_matter:99901 exoplanet:99412 sunspot:69404
@light,optic|49699
light:59699 lamp:26118 lantern:25116 flashlight:24117 torch:24118 candle:18107 beacon
lighthouse streetlamp:42107 bulb:14108 laser neon:12205 photon:00894 ray:39691 glow:29705
sparkle:09797 shine:19707 brightness:59805 reflection:29698 refraction:48791 prism:26102
spectrum:57751 rainbow:79435 color:59709 shadow:49559 darkness:99619 silhouette:37504 mirror:28109
glass:18106 lens window:27109 sunrise:89539 sunset:89539 dawn:89538 dusk:89538 flash:09496
@dark|99609
darkness night:99429 shadow eclipse black:19907 void:99905 silhouette ghost:39724 cave:69103 dusk
midnight:59709 nightmare:29838 mystery:59904 abyss:89802
@weather,water,air|79339
weather:89559 cloud:79239 rain:69249 storm:79465 thunder:59454 lightning:59492 snow:59226
hail:08254 fog:79318 mist:69318 drizzle:59238 rainbow drop:09138 raindrop:09138 puddle:38107
umbrella:26107 wind:59468 breeze:59447 hurricane:89472 tornado:79472 typhoon:89472 monsoon:89356
drought:89703 humidity:69705 vapor:07343 steam:08353 frost:08204 blizzard:79363 climate:99804
sky forecast:59607 temperature:69808 season flood:79358 sunshine:89439
@water,sea|79248
water:59149 sea:99248 ocean:99247 wave:59256 tide:89325 beach:79108 shore:69105 coast:89106
harbor:78126 port:78126 island current tsunami:88274 foam:09246 surf:31265 ripple:19445
whirlpool:69354 vortex:69563 drain:24205 river:89357 lake:79106 pond:49105 waterfall:69256
fountain:47205 swim:39258 sail:39345 boat:49146 ship:59146 shipwreck:58353 submarine:62162
anchor:38004 sailor:38404 captain:38404 pirate:39243 fish:19148 whale:59135 dolphin:39164
shark:49163 octopus:29133 crab:18145 shell:18105 pearl:08103 coral:29102 sand:09107 salt:09108
bath:38108 soap:16108 bubble:05247 lifeguard:38405
@cold,water|58107
ice iceberg:89102 glacier:89201 snow frost freezer:31107 fridge:42108 cold:99608 winter:79707
pole penguin:28123 polar_bear:48133 snowman:38102 skate:23254 ski:33264 freezing:59706 blizzard
scarf:27106 igloo:38102 hail crystal:18106 december:69709 snowflake:08205 arctic:99102
@geo|79106
mountain:89106 volcano:79143 lava:59232 magma:69221 eruption:79363 crater ash:09124
earthquake:89464 rock:59006 stone:09007 geyser:58242 sulfur:09102 cliff:89102 canyon:89102
valley:89105 cave hill:69107 desert:89213 dune:69112 oasis:69103 sahara:99102 mirage:58702 sand
cactus:38003 camel:49124 thirst:09707 heat:59745 drought jungle:89205 forest:79105 field:79107
earth fossil:19002 mine:68103 gold:09104 diamond:08102 crystal ruby:08102 emerald:08102
jewel:18104 carbon:09702 mineral:09703 continent:99806 landscape:89706
@fire,heat,energy|59368
fire flame:09368 bonfire:39305 fireplace:46106 candle smoke:08336 ash wildfire:79474
firewood:39105 match:04157 lava volcano heat sun explosion:59493 firework:37394 fireworks:37394
firecracker:14394 gunpowder:08302 spark burn:29468 dragon:69402 oven:47107 stove:37107
barbecue:37106 ember:09324 torch
@time,measure|29709
time:99959 clock watch hour:07709 minute:07809 second:07809 day:59709 week:69709 month:69709
year:79709 century:79804 decade:69804 millennium:89804 calendar:29619 date:28709 schedule:25607
agenda:25107 birthday:07708 anniversary:07706 deadline:07807 alarm:13348 stopwatch hourglass
sundial pendulum past:99907 present:09958 future:99907 eternity:99901 forever:99901 age:29807
waiting:39908 history:99805 moment:09907 now:09908 yesterday:09908 tomorrow:09908 morning:59609
night season new_year:57707 timer:13348 weekend:59708 holiday:59607
@mind|39969
mind brain:29276 memory:39958 remembrance:39958 forgetting:39907 nostalgia:29905 dream:29838
sleep:39919 nightmare imagination:29935 fantasy:39915 wish:29907 idea:19977 thought:29979
wisdom:29904 knowledge:79903 intelligence:29905 genius:29604 madness:29806 curiosity:29805
attention:09907 focus:09906 meditation:29903 consciousness:39901 soul:39902 spirit:39902
truth:99906 lie:19907 secret:19806 mystery riddle:29805 puzzle:28706 logic:59903 reason:59905
@emotion|29906
love:59905 hate:39906 fear:59908 joy:19806 sadness:19906 anger:19866 hope:59905
loneliness:59906 solitude:59906 alone:39906 peace:99905 calm:59906 passion:19815 courage:19905
nostalgia romance:19804 kiss:09168 hug:09178 tear:09247 laugh:09668 smile:09179 heart:29259
happiness:19906 boredom:09906 surprise:09857 jealousy:09903 pride:19905 friendship:59905
@sound,music|49779
sound:49779 noise:49369 silence:59907 echo:49665 voice:29559 shout:09579 whisper:07428
song:29718 melody:29747 rhythm:29767 note:07806 music:49748 piano:35206 guitar:35207 drum:29205
violin:35204 trumpet:35204 orchestra:65305 concert:64705 dance:49568 singer:38605 choir:58305
radio:42286 microphone:23206 speaker:23207 headphones:12208 bell:38205 siren:38345 alarm ear:19209
bat:28153 canyon cave thunder applause:09758 lullaby:28503
@life,body|39219
body:39219 heart blood:19156 brain eye:19159 ear hand:29109 foot:29109 face:29219 skin:29108
bone:19003 skeleton:39002 tooth:19107 hair:19108 stomach:29209 lung:19206 muscle:19307
pulse:19358 breath:09358 baby:28107 child:38107 mother:38208 father:38208 family:58307
parent:38208 birth:29805 death:99902 life:99904 youth:29804 health:59905 hospital:73107
doctor:39205 medicine:09205 virus:09755 dna:02902 cell:09803 pupil:09203 eyelid:09208 tear
vision:19806 sight:19806 glasses:26108 blink:09199 hunger:09807 appetite:09807 thirst sleep
tiredness:29807 dream childhood:39805 adoption:38704 growth:59804
@food|18108
food:58108 meal:18108 bread:08109 breakfast:07109 lunch:07109 dinner:07109 feast:49204
diet:09806 egg:19109 omelette:07107 yolk:08105 cheese:18108 milk:09108 coffee:07109 tea:08109
sugar:07108 chocolate:05108 apple:07109 fruit:08108 rice:09109 soup:18108 pizza:16108
cake:15108 pie:15107 honey:09106 salt pepper:08106 eat:09309 starvation:09803 famine:89803
craving:09807 champagne:06205 gum:04107 snack:05308 banana:07109 orange:07109 lemon:07108
@animal,life|29156
animal:59157 dog:28159 cat:28159 horse:49166 pony:39155 stallion:49166 donkey:39145
zebra:49165 unicorn:49802 bird:19178 chicken:28159 hen:28159 nest:19103 eagle:38184 owl:28123
penguin camel lion:39143 tiger:39163 wolf:38164 bear:48143 cheetah:38194 snake:29143
lizard:19154 reptile:49144 dinosaur:69202 butterfly:09234 caterpillar:08115 moth:08236
bee:09156 ant:09146 spider:09146 dragonfly:08284 insect:09165 cocoon:08003 whale dolphin shark
fish rabbit:28168 mouse:18168 elephant:59134 monkey:39165 frog:18146 duck:18157 cow:48138
@plant,life|59105
tree:59109 forest leaf:08108 branch:19107 wood:49107 root:18303 trunk:39103 oak:59103
pine:59104 bark:09105 seed:09103 flower:08108 rose:08106 garden:38107 plant:28108 grass:29109
jungle mushroom:08104 cactus spring:79707 autumn:79707 summer:79708 harvest:59805 christmas_tree:47205
@home,city|58009
home:58009 house:58009 roof:48107 door:37109 window kitchen:38109 bed:38009 pillow:28009
chair:38009 table:38009 room:48109 shelter:58103 neighborhood:69307 city:89307 town:69307
village:69307 street:58108 bridge:78107 tower:69105 castle:78002 palace:78103 church:68106
museum:64105 school:57107 library:67105 factory:74305 market:69108 airport:81306 stadium:72206
prison:68102 cemetery:69102 garden nest stable:48104 orphanage:57102
@transport,machine|42269
car:42269 bus:52268 train:63265 bicycle:33148 bike:33148 wheel:29158 axle:27404 tire:23257
gear:17304 motor:35374 engine:35374 cart:49145 wagon:48124 carriage:48124 truck:42267
plane:62186 airplane:62186 helicopter:51384 rocket boat ship submarine roll:09775 spin:09775
spoke:28104 mill:68243 windmill:68243 machine:47404 robot:31263 race:39806 speed:59895
velocity:59895 acceleration:59894 bullet:12293 record:09806 road highway kite:28254
balloon:28125 skateboard:22256 jet:52294 motorcycle:32277 traffic:52508 ticket:16107
@math,sci|29906
number:19906 zero:09904 one:09904 eight:09904 pi:08902 circle:29906 sphere:29905 loop:19906
disk:19105 ball:19168 hoop:28104 ring:18105 geometry:69901 mathematics:79903 infinity:99900
limit:59903 equation:09902 symmetry:59903 equilibrium:59903 balance:29905 scale center:59905
spiral:39905 triangle:29906 square:29906 science:79900 physics:79902 chemistry:69902
biology:59902 einstein:33802 newton:37802 galileo:47302 scientist:34605 experiment:29705
theory:79901 atom:09801 energy:89859 mass:58902 weight:59707 fall:29766 apple distance:79807
measure:59806 diameter:49804 round:19906 forever
@myth,dark|59803
ghost spirit phantom:39724 haunted:49304 spooky:29704 halloween:49707 witch:38603
vampire:38602 monster:49603 zombie:38603 skeleton cemetery dragon unicorn magic:59903
wizard:38602 spell:29803 myth:79803 legend:79803 god:99902 angel:39803 demon:39802 curse:29802
fairy:19803 leprechaun:19802 treasure pumpkin:28105 sheet:27107 boo:09704
@writing,comm|27708
word:29749 letter:17217 book:37208 diary:25307 paper:17108 pen:14108 pencil:15109
notebook:24107 story:29807 poem:28804 poet:38603 language:79806 message:17669 signal:38667
code:09806 password:05908 spy:38605 confession:19803 whisper telephone:22279 phone:10279
internet:91789 computer:31289 archive:35404 photo:14118 selfie:03128 portrait:27305 image:27706
newspaper:26208 printing:46204 legend
@art,color|28307
art:59705 paint:28307 painting:28305 painter:38604 color red:19907 blue:19907 green:19907
yellow:19907 white:19907 black gold silver:08104 rainbow sculpture:47003 statue:47003 film:23707
cinema:53607 theater:59704 fashion:39706 clothes:38209 dress:27106 hat:27105 cap:26107
helmet:26104 crown:28103 hood:27106 scarf shoe:27109 boot:27108 jewel bracelet:18104
necklace:18104 wedding:47805 marriage:59805 proposal:09805 finger:19109 costume:27206
@play|29707
game:29707 play:29707 chess:28703 knight:38403 dice:19305 card:17306 toy:27108 doll:28208
puzzle riddle sport:59706 football:46356 race yoga:29903 gymnast:38505 seesaw:38104 swing:38204
celebration:39707 party:29708 festival:49706 christmas:48707 easter:48704 valentine:28706
new_year carnival:59606 gift:18108 magician:38603 rabbit tightrope:38304 juggler:38404
@war,history|79503
war:89543 peace soldier:38404 sword:29202 shield:28103 king:29504 queen:29504 knight castle
empire:89803 history pyramid:78002 ruins:59002 ancient:99902 justice:99905 freedom:99905
power:99905 law:89903 fine:07806 police:48306
@void|99900
void nothing:99900 emptiness:99900 vacuum:99805 hole:38503 space silence infinity zero absence:99900
@origin|59805
beginning:99905 start:09906 origin:99904 creation:99904 genesis:99904 first:09906 opening:09806
introduction:09807 birth dawn end:99906 death big_bang seed egg morning kickoff:09706
@extinct,history,life|69202
dinosaur fossil extinction:99802 asteroid bone skeleton museum jurassic:99802 reptile meteor crater
lizard bird dragon t_rex:69203 triceratops:69202
@trace,travel,body|19107
footprint:19007 foot step:09709 boot track trail sand moon astronaut shoe mark:09706 walk:09409
snow path fingerprint:09106
@home,life,emotion|58009
home house family earth shelter roof nest planet kitchen bed door neighborhood country city
@speed,sci|59895
speed velocity fast:09896 slow:09807 race car light rocket acceleration time distance bullet cheetah
record lightning hurry:09787 quick:09887
@secret,mind|19806
secret mystery whisper hidden:19806 spy lie truth password silence confession diary riddle code
privacy:59905 rumor:19707
`;

// ─────────────────────────────────────────────────────────────
// BODY VISUAL KINDS: star · planet · moon · ringed · blackhole · galaxy · nebula · pulsar · void · double · wave
// Puzzle fields: t target · a accepted variants · c category · d difficulty (1-7)
//   h hints [opening, telemetry 1, telemetry 2] · n near words (closest first)
//   b body [name, type, distance, fact, pun, kind, colour]
window.PUZZLES = [
 // ── EASY (difficulty 1-2)
 {t:"compass",c:"Invention",d:1,h:["Has one opinion and never changes it.", "It doesn't care where you're going — only where one direction is.", "Its trembling finger is pulled by the planet itself."],
  n:"magnet north map sextant astrolabe navigation needle magnetism gps pole bearing explorer ship star",
  b:["Polaris","Yellow supergiant · triple system","≈ 430 light-years","It sits almost exactly above Earth's north pole, so it barely seems to move. Because Earth's axis wobbles, in about 12,000 years Vega will take over as the 'North Star'.","Today you orbit the star that never loses its bearings.","star","#ffd45a"]},
 {t:"volcano",c:"Place",d:1,h:["Quiet for centuries, then says everything at once.", "Pompeii never saw it coming.", "The ground's own chimney."],
  n:"lava magma eruption mountain crater ash earthquake fire geyser rock sulfur island heat",
  b:["Io","Moon of Jupiter","≈ 630 million km (average)","The most volcanically active world in the Solar System, with over 400 active volcanoes, kneaded into action by Jupiter's tides.","A world with a fiery temper.","moon","#f2c84a"]},
 {t:"wheel",c:"Invention",d:1,h:["Humanity's oldest way of going round in circles.", "The square version never caught on.", "It turns so you don't have to drag."],
  n:"axle car cart bicycle tire circle gear train roll wagon motor mill spoke",
  b:["Saturn","Gas giant","≈ 1.4 billion km","Its rings are countless chunks of ice and rock. Saturn's average density is lower than water's: in a big enough bathtub, it would float.","The lord of the rings.","ringed","#e6c88a"]},
 {t:"desert",c:"Place",d:1,h:["Plenty of seas, not a single wave.", "Where water is worth more than gold.", "Lawrence of Arabia crossed one."],
  n:"sand dune sun camel oasis thirst heat drought cactus sahara mars rock mirage",
  b:["Mars","Rocky planet","55–400 million km","A cold desert from pole to pole: its dust storms can swallow the whole planet for weeks. It's home to Olympus Mons, the largest known volcano in the Solar System.","Red sand all the way to the horizon.","planet","#e0703a"]},
 {t:"cloud",c:"Phenomenon",d:2,h:["Weighs tons above your head and nobody worries.", "Your photos may already live in one.", "What fog becomes when it gets ambitious."],
  n:"rain sky fog storm vapor water wind snow lightning smoke hail mist weather",
  b:["Titan","Moon of Saturn","≈ 1.4 billion km","Its atmosphere is thicker than Earth's, with clouds and methane rain that fill real lakes and seas.","It rains here too… just methane.","moon","#e3b45c"]},
 {t:"rain",c:"Phenomenon",d:1,h:["Falls all day and never gets hurt.", "Gene Kelly famously sang in it.", "The sky's way of watering the garden."],
  n:"cloud water drop umbrella storm puddle hail thunder sky snow river rainbow drizzle",
  b:["Venus","Rocky planet","38–261 million km","Its clouds are made of sulfuric acid, but the rain never reaches the ground: it evaporates on the way down. The surface is about 465 °C — hotter than Mercury.","It rains, but nothing ever gets wet.","planet","#f0d48a"]},
 {t:"ice",c:"Phenomenon",d:2,h:["Breaking it is how strangers start talking.", "The Titanic met a very big piece of it.", "Water that stood still too long in the cold."],
  n:"snow cold water glacier winter iceberg freezer pole penguin hail frost crystal skate",
  b:["Pluto","Dwarf planet","≈ 5.9 billion km (average)","In 2015 New Horizons revealed that part of Pluto's famous 'heart' is a vast glacier of frozen nitrogen that slowly flows.","A heart of ice — literally.","moon","#e8cdb4"]},
 {t:"clock",c:"Invention",d:2,h:["Has a face and hands but no body.", "Runs without legs and never leaves the wall.", "Daylight saving annoys it twice a year."],
  n:"time hour minute second alarm calendar gear pendulum hourglass stopwatch watch sundial schedule",
  b:["Mercury","Rocky planet","77–222 million km","It circles the Sun in just 88 days but spins so slowly that one solar day there lasts about 176 Earth days — two of its years!","The planet where clocks lose their minds.","planet","#b5b0a8"]},
 {t:"egg",c:"Object",d:1,h:["Must be broken before it's any use.", "Humpty Dumpty was one.", "Easter hunts are built around it."],
  n:"chicken hen nest shell yolk bird breakfast omelette birth dinosaur easter seed baby",
  b:["Egg Nebula","Pre-planetary nebula","≈ 3,000 light-years","A dying star wrapped in a dusty cocoon, shooting searchlight-like beams through its shell — a rare snapshot of a star turning into a planetary nebula.","A star that's about to hatch.","nebula","#ffd9a0"]},
 {t:"eye",c:"Body",d:2,h:["Has a lid, a lash and a pupil, but never went to school.", "A hurricane has a calm one in its middle.", "You need a mirror to see your own."],
  n:"vision pupil eyelid tear glasses lens light sight face camera blink color telescope",
  b:["Cat's Eye Nebula","Planetary nebula","≈ 3,300 light-years","One of the most intricate nebulae known: shells of gas thrown off by a dying star, layered like the rings of an onion.","The universe is looking right back at you.","nebula","#6ad8c8"]},
 {t:"horse",c:"Animal",d:1,h:["Has a mane but isn't royal.", "Troy let a wooden one in.", "Engines are still measured in its power."],
  n:"saddle stallion pony rider gallop knight cowboy donkey mane carriage zebra stable unicorn",
  b:["Horsehead Nebula","Dark nebula in Orion","≈ 1,400 light-years","A cloud of cold dust silhouetted against glowing hydrogen. The 'head' alone is about 3.5 light-years tall.","Hold your horses: this one is light-years tall.","nebula","#d8506a"]},
 {t:"ring",c:"Object",d:2,h:["Has no beginning and no end, yet it often marks one.", "Saturn wears several; Frodo carried one.", "You can wear it, give it a call, or fight inside it."],
  n:"wedding jewel finger gold circle diamond proposal marriage bell saturn hoop crown bracelet",
  b:["Ring Nebula","Planetary nebula (M57)","≈ 2,300 light-years","The glowing shell of gas puffed out by a Sun-like star at the end of its life. Our own Sun may leave something similar in about 5 billion years.","Put a ring on it — the universe already did.","nebula","#7ad0ff"]},

 // ── MEDIUM (difficulty 3-5)
 {t:"lighthouse",c:"Place",d:3,h:["Guards the coast without ever leaving its post.", "Its keepers lived famously lonely lives.", "Winks at ships all night long."],
  n:"light coast ship harbor lantern sea shipwreck signal tower lamp cliff night beacon",
  b:["Crab Pulsar","Neutron star (pulsar)","≈ 6,500 light-years","It spins about 30 times per second, sweeping beams of radiation across space like a cosmic lighthouse. It's what remains of a supernova recorded by Chinese astronomers in 1054.","The most punctual lighthouse in the galaxy.","pulsar","#7cc8ff"]},
 {t:"rainbow",c:"Phenomenon",d:3,h:["Appears when the sun and the rain call a truce.", "Nobody has reached either end, though there's supposedly gold there.", "Seven bands that are really infinitely many."],
  n:"rain color light prism sun sky cloud refraction raindrop spectrum storm aurora paint",
  b:["Albireo","Double star in Cygnus","≈ 430 light-years","Through a small telescope it splits into a striking pair: one golden star, one blue. One of the prettiest doubles in the sky.","A colourful couple.","double","#c9b3ff"]},
 {t:"tide",c:"Phenomenon",d:4,h:["Comes and goes twice a day without leaving home.", "It and time wait for no one.", "The Moon tugs at it from very far away."],
  n:"moon ocean sea wave beach gravity shore water coast current sand tsunami harbor",
  b:["Europa","Moon of Jupiter","≈ 630 million km (average)","Beneath its icy crust lies an ocean that probably holds more liquid water than all of Earth's oceans, kept liquid by Jupiter's tidal squeezing.","A hidden ocean with the tide on its side.","moon","#e6d3b8"]},
 {t:"telescope",c:"Invention",d:5,h:["Brings close what you'll never touch.", "Hubble and Webb are famous ones.", "Pirates extended one to scan the horizon."],
  n:"lens star galaxy astronomy microscope planet observatory galileo binoculars moon sky mirror camera satellite",
  b:["Andromeda Galaxy","Spiral galaxy","≈ 2.5 million light-years","The most distant thing you can see with the naked eye. It's heading our way and will merge with the Milky Way in about 4.5 billion years.","So far away — and yet on its way.","galaxy","#b89cff"]},
 {t:"fire",c:"Phenomenon",d:3,h:["Always hungry; give it a drink and it dies.", "Prometheus got into trouble over it.", "Our ancestors tamed it long before they tamed dogs."],
  n:"flame bonfire heat smoke ash fireplace candle wildfire firewood lava match volcano light sun",
  b:["The Sun","Yellow dwarf star","≈ 150 million km (8 light-minutes)","The Sun doesn't burn like a bonfire: it fuses hydrogen into helium, turning about 4 million tons of matter into energy every second.","A fire that never needed a match.","star","#ffb020"]},
 {t:"wave",c:"Phenomenon",d:4,h:["Breaks without ever breaking.", "You can do one in a stadium or send one with your hand.", "Surfers wait hours for the right one."],
  n:"sea beach surf ocean tide foam tsunami shore wind water ripple boat sand",
  b:["GW150914","Gravitational wave · black hole merger","≈ 1.3 billion light-years","On 14 September 2015, LIGO detected a ripple in spacetime itself for the first time: two black holes of about 36 and 29 solar masses merging. Einstein predicted it a century earlier.","The biggest wave ever caught — by a detector.","wave","#7c6cff"]},
 {t:"map",c:"Invention",d:5,h:["Fits a whole country in your pocket.", "Has a legend, but it isn't a myth.", "The territory never looks quite like it."],
  n:"compass atlas globe territory country route explorer treasure gps journey border road world",
  b:["Milky Way","Barred spiral galaxy","You're inside it (≈ 26,000 ly from the centre)","The Gaia spacecraft has charted nearly 2 billion stars in our galaxy — the biggest map ever made, yet only about 1% of the total.","You are here (give or take).","galaxy","#e0cfa0"]},
 {t:"mirror",c:"Invention",d:3,h:["Always agrees with you — the wrong way round.", "Vampires don't show up in it.", "Break one and it's seven years of bad luck."],
  n:"reflection glass image water light lens silver face lake window portrait selfie",
  b:["Enceladus","Moon of Saturn","≈ 1.4 billion km","The most reflective body in the Solar System: fresh ice, renewed by geysers erupting from its south pole, bounces back almost all the sunlight it receives.","The shiniest mirror in the neighbourhood.","moon","#d8ecff"]},
 {t:"echo",c:"Phenomenon",d:4,h:["Always gets the last word.", "A Greek nymph could only repeat what she heard.", "Canyons are famous for answering back."],
  n:"sound voice cave shout mountain canyon reflection music silence radar bat valley ear",
  b:["Cosmic Microwave Background","Light from the early universe","In every direction","The 'echo' of the Big Bang: light released about 380,000 years after the universe began. It was found by accident in 1965 by two engineers who first blamed the hiss in their antenna on pigeon droppings.","The oldest echo there is.","nebula","#ffa07a"]},
 {t:"calendar",c:"Invention",d:5,h:["Organises things that haven't happened yet.", "Julius Caesar and Pope Gregory both reformed it.", "Twelve pages, crossed out one square at a time."],
  n:"date day month year week schedule clock time moon season sun birthday century",
  b:["Sirius","Binary star","≈ 8.6 light-years","The brightest star in the night sky. In ancient Egypt its first appearance at dawn each year heralded the Nile flood and marked the new year.","The star that put the Nile on the calendar.","star","#b8dcff"]},
 {t:"diamond",c:"Object",d:3,h:["Coal's most successful cousin.", "Forever, according to the adverts.", "It cuts glass and costs a fortune."],
  n:"jewel carbon stone gold ring crystal pearl sparkle mine treasure ruby emerald money",
  b:["Lucy (BPM 37093)","White dwarf","≈ 50 light-years","Its carbon core has crystallised: in effect, a diamond the size of a star. Its nickname comes from a famous Beatles song.","A diamond in the sky, just like the song.","star","#c8eaff"]},
 {t:"wind",c:"Phenomenon",d:4,h:["You feel it, but you've never seen it.", "It can be second, broken, or in your sails.", "Air in a hurry."],
  n:"air hurricane storm windmill sail cloud tornado breeze kite cold wave smoke bird",
  b:["Neptune","Ice giant","≈ 4.5 billion km","Home to the fastest winds in the Solar System — over 2,000 km/h. It was the first planet found by mathematics, in 1846.","Where the wind blows supersonic.","planet","#4a8cff"]},
 {t:"music",c:"Concept",d:5,h:["Can be read without words.", "Said to soothe the savage beast.", "Notes that aren't addressed to anyone."],
  n:"song melody piano guitar rhythm note sound drum concert dance voice orchestra silence radio",
  b:["Perseus Cluster","Galaxy cluster","≈ 240 million light-years","Its central black hole sends pressure waves through hot gas that correspond to a B-flat about 57 octaves below middle C — the deepest note known in the universe.","The lowest note in the cosmos.","galaxy","#d88aff"]},
 {t:"bubble",c:"Object",d:3,h:["Its whole life ends in a pop.", "Markets fear it; children chase it.", "A thin skin wrapped around a breath."],
  n:"soap foam air balloon sphere water champagne gum bath float wash spin",
  b:["Bubble Nebula","Emission nebula (NGC 7635)","≈ 7,100 light-years","A shell of gas about 7 light-years wide, blown outward by the fierce wind of a massive young star inside it.","A bubble that refuses to pop.","nebula","#ff8ab0"]},
 {t:"butterfly",c:"Animal",d:4,h:["Starts life as a very hungry eater.", "Chaos theory blames it for storms.", "A swimming stroke is named after it."],
  n:"caterpillar moth flower insect bee cocoon garden color bird dragonfly spring",
  b:["Butterfly Nebula","Planetary nebula (NGC 6302)","≈ 3,400 light-years","Its 'wings' are gas thrown off by one of the hottest stars known in our galaxy, with a surface over 200,000 °C.","Spreading its wings across light-years.","nebula","#ffb070"]},
 {t:"fireworks",a:["firework"],c:"Invention",d:4,h:["Celebrates by exploding.", "Born from Chinese gunpowder experiments.", "They light up midnight on New Year's Eve."],
  n:"explosion rocket sparkle celebration night festival gunpowder color firecracker star new_year light",
  b:["Fireworks Galaxy","Spiral galaxy (NGC 6946)","≈ 25 million light-years","Astronomers have seen around ten supernovae explode in it in the last century — far more than in a typical galaxy.","A galaxy that never stops celebrating.","galaxy","#ff7aa8"]},
 {t:"hat",c:"Object",d:3,h:["Tops off any outfit.", "Magicians keep rabbits in one.", "A mad one hosted a famous tea party."],
  n:"cap head helmet crown magician rabbit cowboy sun clothes hood fashion wizard",
  b:["Sombrero Galaxy","Spiral galaxy (M104)","≈ 30 million light-years","Seen almost edge-on, its bright bulge and dark dust lane make it look like a giant wide-brimmed hat.","Hats off to this one.","galaxy","#f5e0b0"]},
 {t:"whirlpool",c:"Phenomenon",d:5,h:["Water that can't stop spinning.", "Charybdis swallowed ships as one.", "A tiny one forms when you pull the plug."],
  n:"water spiral drain vortex tornado current ocean ship storm hurricane spin galaxy wave",
  b:["Whirlpool Galaxy","Spiral galaxy (M51)","≈ 30 million light-years","A grand spiral caught tugging on a smaller companion galaxy, whose gravity helps sculpt its spectacular arms.","A cosmic plughole.","galaxy","#9ad0ff"]},

 // ── HARD (difficulty 6-7)
 {t:"shadow",c:"Phenomenon",d:6,h:["Taller at sunset than at noon.", "Peter Pan lost his.", "It exists only because something gets in the way."],
  n:"light darkness sun eclipse silhouette night reflection flashlight streetlamp mirror body tree ghost",
  b:["Sagittarius A*","Supermassive black hole","≈ 26,000 light-years","About 4 million times the Sun's mass, at the heart of the Milky Way. In 2022 the Event Horizon Telescope released the first image of its 'shadow'.","The heaviest shadow in the galaxy.","blackhole","#ff8a3d"]},
 {t:"time",c:"Concept",d:6,h:["Everyone loses it; nobody finds it.", "It flies when you're having fun.", "Einstein showed that it stretches."],
  n:"clock hour past future second eternity century calendar minute memory history age waiting present",
  b:["Cygnus X-1","Stellar black hole","≈ 7,200 light-years","The first object widely accepted as a black hole. Close to a black hole, time runs slower: gravity stretches the seconds.","Here, time takes its time.","blackhole","#6aa0ff"]},
 {t:"infinity",c:"Concept",d:7,h:["However far you go, you never get there.", "Buzz Lightyear wanted to go to it, and beyond.", "Its symbol is an eight taking a nap."],
  n:"eternity universe number mathematics space nothing void limit zero eight time circle forever",
  b:["Observable Universe","Everything we can see","≈ 93 billion light-years across","It holds hundreds of billions of galaxies. Nobody knows whether the whole universe is infinite: we only see the part whose light has had time to reach us.","To infinity — and the part we can't see.","galaxy","#8a7bff"]},
 {t:"memory",c:"Concept",d:6,h:["Holds things you can never touch.", "Elephants supposedly never lose theirs.", "Computers measure theirs in gigabytes."],
  n:"remembrance brain forgetting mind history past nostalgia photo diary dream time archive computer book",
  b:["Betelgeuse","Red supergiant","≈ 550 light-years","The light you see tonight left it centuries ago: you're looking at a memory of the star. If it went supernova, it could be visible even in daylight.","What you see is what it was.","star","#ff5a2a"]},
 {t:"silence",c:"Concept",d:7,h:["Breaks the moment you say its name.", "Golden, they say, while speech is only silver.", "In space, nothing can break it."],
  n:"noise sound peace calm void night music echo voice secret solitude meditation space ear",
  b:["Boötes Void","Cosmic supervoid","≈ 700 million light-years","A region about 330 million light-years across with only a few dozen known galaxies where, on average, there should be thousands.","The quietest neighbourhood in the known universe.","void","#3a2f7a"]},
 {t:"dream",c:"Concept",d:6,h:["You travel every night without leaving your bed.", "Martin Luther King had one.", "Freud thought it revealed our hidden wishes."],
  n:"sleep night bed nightmare pillow mind fantasy wish memory imagination moon tiredness",
  b:["Proxima Centauri b","Rocky exoplanet","≈ 4.2 light-years","It orbits the closest star to the Sun, inside its habitable zone: the nearest potentially habitable exoplanet we know of. The great dream of interstellar travel.","The closest dream — only 4 light-years away.","planet","#c88a6a"]},
 {t:"gravity",c:"Concept",d:7,h:["Nobody sees it, yet everybody obeys it.", "An apple supposedly made it famous.", "The reason what goes up must come down."],
  n:"weight fall apple newton orbit mass planet moon earth einstein tide satellite black_hole graviton",
  b:["PSR J0740+6620","Neutron star","≈ 4,600 light-years","It packs about 2 solar masses into a ball roughly 25 km across — the size of a city. A teaspoon of it would weigh billions of tons.","Gravity here is no joke — it's dead serious.","pulsar","#9ad8ff"]},
 {t:"birth",c:"Concept",d:6,h:["Everyone has one; nobody remembers theirs.", "Stars have theirs inside nebulae.", "Celebrated every year with candles."],
  n:"baby mother life birthday hospital egg childhood family beginning seed death origin creation",
  b:["Pillars of Creation","Star-forming region · Eagle Nebula","≈ 6,500 light-years","Towering columns of gas and dust, several light-years tall, where new stars are being born right now.","A cosmic maternity ward.","nebula","#c9a070"]},
 {t:"orphan",c:"Concept",d:7,h:["Has a story, but no parents in it.", "Annie, Oliver and Harry all began this way.", "A child no family claims."],
  n:"parent family child home adoption loneliness lost alone mother father wanderer exile orphanage",
  b:["PSO J318.5−22","Free-floating planet","≈ 80 light-years","A planet several times Jupiter's mass drifting through space with no star to orbit. Our galaxy may hold billions of these wanderers.","No star to call home.","planet","#8a6aa0"]},
 {t:"speed",c:"Concept",d:6,h:["You can gain it, lose it, and get fined for it.", "Light holds the record.", "Distance divided by time."],
  n:"velocity fast race car light rocket acceleration time distance bullet cheetah record lightning",
  b:["S5-HVS1","Hypervelocity star","≈ 29,000 light-years","Flung out of the Milky Way's centre by Sagittarius A* at about 1,700 km/s — fast enough to escape the galaxy forever.","Talk about a speeding ticket.","star","#e8f0ff"]},
 {t:"hunger",c:"Feeling",d:6,h:["The emptier it is, the louder it complains.", "A famous dystopian trilogy named its games after it.", "Breakfast is its first enemy."],
  n:"food appetite stomach meal eat starvation thirst famine bread feast diet craving",
  b:["J0529-4351","Quasar","≈ 12 billion light-years","Powered by the fastest-growing black hole known: it swallows the equivalent of about one Sun every day.","The biggest appetite in the universe.","blackhole","#ffd166"]},
 {t:"secret",c:"Concept",d:7,h:["Once shared, it stops being itself.", "It can be kept, told, or let out of the bag.", "Whispered, never shouted."],
  n:"mystery whisper hidden spy lie truth password silence confession diary riddle code privacy",
  b:["Bullet Cluster","Colliding galaxy clusters","≈ 3.7 billion light-years","When two galaxy clusters smashed together, most of their mass ended up somewhere we can't see — some of the strongest evidence for invisible dark matter.","The universe's best-kept secret.","galaxy","#ff6ad8"]},
];

// Special days override the rotation (MM-DD). They're rarer, so they're worth ×1.5 mass.
window.SPECIALS = {
 "01-01":{label:"New Year's Day",t:"beginning",a:["start"],c:"Concept",d:4,h:["Every story has exactly one.", "The Big Bang was the grandest one.", "The opposite of the end."],
  n:"start origin birth creation dawn genesis first big_bang seed opening introduction morning end",
  b:["JADES-GS-z14-0","One of the most distant galaxies known","Its light travelled ≈ 13.5 billion years","The James Webb Space Telescope sees it as it was less than 300 million years after the Big Bang — a glimpse of the cosmic beginning.","A brand-new year, seen from the beginning of time.","galaxy","#ffb36a"]},
 "02-14":{label:"Valentine's Day",t:"heart",c:"Body",d:3,h:["Can be broken, stolen or given away.", "Lions, Tin Men and playing cards all have one.", "It beats about 100,000 times a day."],
  n:"love blood body valentine emotion pulse rose kiss passion soul romance courage",
  b:["Heart Nebula","Emission nebula (IC 1805)","≈ 7,500 light-years","A glowing cloud of hydrogen about 200 light-years across, sculpted by radiation from young, massive stars at its centre.","Love is in the (interstellar) air.","nebula","#ff5a7a"]},
 "03-14":{label:"Pi Day",t:"circle",c:"Shape",d:3,h:["Has no corners to hide in.", "Pi measures its edge.", "Round, with no beginning and no end."],
  n:"round ring wheel sphere pi geometry orbit loop disk ball hoop diameter compass",
  b:["Hoag's Object","Ring galaxy","≈ 600 million light-years","A nearly perfect ring of young blue stars around an old yellow core. Astronomers still debate how it got its shape.","A galaxy that came full circle.","galaxy","#ffd27a"]},
 "03-20":{label:"March Equinox",t:"balance",c:"Concept",d:4,h:["Easy to lose — try finding it on one foot.", "Tightrope walkers live by it.", "Scales exist to show it."],
  n:"equilibrium scale weight equal justice yoga gymnast seesaw center symmetry tightrope",
  b:["Earth","Our home planet","0 km — you're standing on it","Its axis is tilted about 23.4°. At the equinox neither hemisphere leans towards the Sun, so day and night are nearly equal everywhere.","Perfectly balanced, as all equinoxes should be.","planet","#4a9cff"]},
 "04-22":{label:"Earth Day",t:"home",c:"Place",d:3,h:["Where the heart is, they say.", "Dorothy said there's no place like it.", "Where you return at the end of the day."],
  n:"house family earth shelter roof nest planet kitchen bed door neighborhood country city",
  b:["Pale Blue Dot","Earth, seen by Voyager 1","≈ 6 billion km away (1990)","In 1990 Voyager 1 looked back and photographed Earth as a speck smaller than a pixel. Every human who has ever lived was in that dot.","Home sweet home — all 0.12 pixels of it.","planet","#6ab0ff"]},
 "06-30":{label:"Asteroid Day",t:"dinosaur",c:"Animal",d:3,h:["Ruled for 150 million years, then had a very bad day.", "Birds are what's left of them.", "Jurassic Park brought them back."],
  n:"fossil extinction asteroid reptile bone skeleton museum dragon jurassic lizard meteor crater bird",
  b:["Chicxulub impactor","Asteroid (≈ 10 km wide)","Hit Earth 66 million years ago","It struck what is now Mexico's Yucatán Peninsula and triggered the extinction of the non-bird dinosaurs. Birds are the dinosaurs that made it.","The rock that really rocked their world.","moon","#8a7a6a"]},
 "07-20":{label:"Moon Landing Day",t:"footprint",a:["footprints","footstep"],c:"Object",d:4,h:["The more you take, the more you leave behind.", "Neil Armstrong left a famous one.", "Snow and mud keep them best."],
  n:"foot step boot track trail sand moon astronaut shoe mark walk snow path",
  b:["The Moon","Earth's natural satellite","≈ 384,000 km","The Apollo astronauts' footprints could last millions of years: with no wind or rain, almost nothing disturbs the lunar dust.","One small step, one very lasting print.","moon","#d8d8d8"]},
 "10-31":{label:"Halloween",t:"ghost",c:"Myth",d:3,h:["Walks through walls without opening a door.", "Scrooge was visited by three.", "A sheet with two eye holes."],
  n:"spirit haunted soul spooky phantom halloween death skeleton shadow cemetery witch vampire monster",
  b:["Ghost of Jupiter","Planetary nebula (NGC 3242)","A few thousand light-years","Through a small telescope this dying star's glowing shell looks like a pale, spectral copy of Jupiter.","Spooky, but entirely real.","nebula","#7ae0d8"]},
 "12-21":{label:"December Solstice",t:"winter",c:"Season",d:3,h:["The season that tells you to stay in.", "A famous TV series warned it was coming.", "Snow, scarves and very short days."],
  n:"snow cold ice december christmas frost season scarf blizzard autumn spring summer freezing",
  b:["Uranus","Ice giant","≈ 2.9 billion km","Tilted about 98°, it rolls around the Sun on its side: each pole gets about 21 years of continuous winter darkness.","Winter is coming… for 21 years.","planet","#8adfe8"]},
 "12-25":{label:"Christmas",t:"tree",c:"Plant",d:3,h:["Has bark, but never barks.", "Grows rings, but never marries.", "A forest is just a lot of them."],
  n:"forest leaf branch wood root trunk oak pine christmas plant seed bark garden",
  b:["Christmas Tree Cluster","Star cluster (NGC 2264)","≈ 2,500 light-years","Young stars arranged in a rough cone, like a cosmic tree decorated with glowing gas.","A tree with real stars as ornaments.","nebula","#7aff9a"]},
};

// Meteor shower peaks (approximate, MM-DD) → double mass, meteors in the sky.
window.SHOWERS = {
 "01-03":["Quadrantids","asteroid 2003 EH1"], "04-22":["Lyrids","comet Thatcher"],
 "05-06":["Eta Aquariids","Halley's Comet"], "07-30":["Southern Delta Aquariids","comet 96P/Machholz (probably)"],
 "08-12":["Perseids","comet Swift–Tuttle"], "08-13":["Perseids","comet Swift–Tuttle"],
 "10-08":["Draconids","comet Giacobini–Zinner"], "10-21":["Orionids","Halley's Comet"],
 "11-17":["Leonids","comet Tempel–Tuttle"], "12-13":["Geminids","asteroid 3200 Phaethon"],
 "12-14":["Geminids","asteroid 3200 Phaethon"], "12-22":["Ursids","comet 8P/Tuttle"],
};

window.LEVELS = [
 ["Cosmic Dust",0,"✨"],["Meteoroid",100,"☄️"],["Asteroid",300,"🪨"],["Moon",600,"🌙"],
 ["Dwarf Planet",1000,"🟤"],["Planet",1500,"🌍"],["Gas Giant",2200,"🪐"],["Brown Dwarf",3000,"🟠"],
 ["Star",4000,"⭐"],["Red Giant",5500,"🔴"],["Neutron Star",7500,"💫"],["Black Hole",10000,"⚫"],["Quasar",14000,"🌌"],
];

// Wordplay pools — picked per day so everyone sees the same line.
window.PUNS = {
 taglines:["Every concept has its pull.","Words with gravitas.","Think outside the orbit.","Small words, big attraction.","Come for the clue, stay for the gravity."],
 win:[["Out of this world!","Stellar landing!","Gravitas achieved.","You're a natural satellite."],
      ["Space-tacular!","Nice orbit, captain.","Smooth re-entry.","Rocket science? Easy."],
      ["Houston, we have a landing.","Bumpy, but you stuck it.","A little turbulence, a lot of heart."],
      ["Barely made the atmosphere.","A close shave with the void.","Landed… technically."]],
 lose:["Lost in space.","Drifting with the stardust.","The void wins this round.","Gravity was not on your side."],
 unknown:["“%” isn't on our star charts. No fuel burned.","Our telescopes can't find “%”. Try another word — no fuel spent.","“%”? Never heard of that planet. Free retry."],
 dup:["That one's already in orbit.","Déjà-vu in deep space: you already launched that."],
 low:["Fuel's running low, pilot.","Easy on the throttle…","Running on fumes and hope."],
};
