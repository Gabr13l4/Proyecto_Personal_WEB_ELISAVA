/* In Common: language switch (EN / PL).
   The site is written in English. When Polish is chosen, this file swaps every
   visible text, label and message for its Polish version, including text that
   the scripts add later (tips, planner, map messages). To add a language, add
   another dictionary below and a button in the switch. */
(function(){
const KEY="in-common-lang";
const LANGS=["en","pl"];
let lang=localStorage.getItem(KEY);
if(!LANGS.includes(lang))lang="en";
window.__lang=lang;
document.documentElement.lang=lang;

/* ---------- switch in the top bar ---------- */
function addSwitch(){
  const bar=document.querySelector(".topbar");if(!bar||bar.querySelector(".lang-switch"))return;
  const box=document.createElement("div");box.className="lang-switch";box.setAttribute("role","group");box.setAttribute("aria-label",lang==="pl"?"Język strony":"Page language");
  LANGS.forEach((l,i)=>{if(i){const s=document.createElement("span");s.setAttribute("aria-hidden","true");s.textContent="/";box.append(s);}
    const b=document.createElement("button");b.type="button";b.textContent=l.toUpperCase();b.dataset.lang=l;b.setAttribute("aria-pressed",String(l===lang));
    b.setAttribute("aria-label",l==="pl"?"Polski":"English");b.setAttribute("data-noi18n","");
    b.addEventListener("click",()=>{if(l===lang)return;localStorage.setItem(KEY,l);sessionStorage.setItem("in-common-lang-y",String(scrollY));location.reload();});
    box.append(b);});
  const prof=bar.querySelector("#profile-btn");prof?prof.before(box):bar.append(box);
}
const y=sessionStorage.getItem("in-common-lang-y");
if(y!==null){sessionStorage.removeItem("in-common-lang-y");if("scrollRestoration" in history)history.scrollRestoration="manual";addEventListener("load",()=>setTimeout(()=>scrollTo({top:+y,behavior:"instant"}),60));}
document.addEventListener("DOMContentLoaded",addSwitch);

if(lang==="en")return;

/* ---------- Polish ---------- */
const odl=Date.prototype.toLocaleDateString,ods=Date.prototype.toLocaleString;
const loc=l=>(!l||l==="en"||(Array.isArray(l)&&!l.length))?"pl-PL":l;
Date.prototype.toLocaleDateString=function(l,o){return odl.call(this,loc(l),o);};
Date.prototype.toLocaleString=function(l,o){return ods.call(this,loc(l),o);};

const T={
/* menu and top */
"CELIAC":"CELIAKIA","HASHIMOTO’S":"HASHIMOTO","Home":"Start","My story":"Moja historia","Celiac":"Celiakia",
"01 · CELIAC":"01 · CELIAKIA","What is celiac disease?":"Czym jest celiakia?","Animated gut: healthy, gluten, healing":"Animowane jelito: zdrowe, z glutenem, gojenie",
"Gluten-free map":"Mapa bez glutenu","Find places near you":"Znajdź miejsca w pobliżu","Glossary":"Słowniczek","Words you’ll hear, illustrated":"Słowa, które usłyszysz, z ilustracją",
"Hashimoto’s":"Hashimoto","02 · HASHIMOTO’S":"02 · HASHIMOTO","What is Hashimoto’s?":"Czym jest Hashimoto?","Animated thyroid and hormone":"Animowana tarczyca i hormon",
"Mind-body tracker":"Dziennik ciała i głowy","Daily check-in and wellbeing log":"Codzienny check-in i samopoczucie","Medication & meals":"Leki i posiłki",
"Medication periods and timing":"Okresy leczenia i pory leków","Lab results":"Wyniki badań","TSH, T4, antibodies over time":"TSH, T4 i przeciwciała w czasie",
"Summary for my doctor":"Podsumowanie dla lekarza","Print or copy your chosen period":"Wydrukuj lub skopiuj wybrany okres",
"What do they share?":"Co je łączy?","Genes, immune system, gut → thyroid":"Geny, odporność, jelito → tarczyca","Living with both":"Życie z obiema",
"Symptoms that add up or pull apart":"Objawy, które się sumują lub rozchodzą","Before your visit":"Przed wizytą","Plan questions, take notes":"Zaplanuj pytania, rób notatki",
"In Common home":"In Common, strona główna","Main menu":"Menu główne","Log in or create an account":"Zaloguj się lub załóż konto",
/* hero */
"Two conditions,":"Dwie choroby,","connected.":"połączone.","CELIAC DISEASE · HASHIMOTO’S · GLUTEN":"CELIAKIA · HASHIMOTO · GLUTEN",
"In Common is a website for people living with celiac disease and Hashimoto’s. The two often come together: one reacts to gluten in the gut, the other slowly affects the thyroid.":"In Common to strona dla osób z celiakią i chorobą Hashimoto. Te dwie choroby często idą w parze: jedna reaguje na gluten w jelicie, druga powoli atakuje tarczycę.",
"Here you can learn how they are linked, find gluten-free places, track symptoms and medication, and bring a clear summary to your doctor.":"Tutaj dowiesz się, jak są ze sobą powiązane, znajdziesz miejsca bez glutenu, zapiszesz objawy i leki, a do lekarza zabierzesz przejrzyste podsumowanie.",
"Explore the connection":"Zobacz, co je łączy","Why I made this":"Dlaczego to zrobiłam","THE WHEAT EAR":"KŁOS","THE QUESTION":"PYTANIE","THE THYROID":"TARCZYCA","THE PILL":"TABLETKA",
"How can one place connect celiac disease and Hashimoto’s, so food, symptoms and medication feel simpler?":"Jak jedno miejsce może połączyć celiakię i Hashimoto, żeby jedzenie, objawy i leki stały się prostsze?",
/* story */
"00 / WHERE THIS COMES FROM":"00 / SKĄD TO SIĘ WZIĘŁO","Built":"Budowane","over the years.":"przez lata.",
"In Common grew out of years of living with celiac disease and Hashimoto’s. These are a few moments from that story. Hover or tap a card to open it.":"In Common wyrosło z lat życia z celiakią i Hashimoto. Oto kilka momentów z tej historii. Najedź na kartę albo jej dotknij, żeby ją otworzyć.",
"thyroid":"tarczyca","THE FIRST SIGNS":"PIERWSZE SYGNAŁY","Before the names":"Zanim padły nazwy","Hover to reveal ↗":"Najedź, żeby odkryć ↗","Story coming soon":"Historia wkrótce",
"A DIAGNOSIS":"DIAGNOZA","Celiac, named":"Celiakia ma nazwę","A SECOND DIAGNOSIS":"DRUGA DIAGNOZA","Hashimoto’s, named":"Hashimoto ma nazwę","EVERYDAY LIFE":"CODZIENNOŚĆ",
"WHERE THIS BEGAN":"OD CZEGO SIĘ ZACZĘŁO","Why In Common":"Dlaczego In Common",
/* celiac */
"01 / CELIAC, IN CONTEXT":"01 / CELIAKIA W SKRÓCIE",
"An autoimmune condition. When someone with celiac disease eats gluten, a protein in wheat, barley and rye, their immune system attacks the lining of their own small intestine.":"Choroba autoimmunologiczna. Gdy osoba z celiakią zjada gluten, białko z pszenicy, jęczmienia i żyta, jej układ odpornościowy atakuje błonę śluzową własnego jelita cienkiego.",
"About 1 in 100 people":"Około 1 na 100 osób",
"has it, and many don’t know yet. It runs in families and often travels with other autoimmune conditions, like Hashimoto’s.":"ją ma, a wiele z nich jeszcze o tym nie wie. Występuje rodzinnie i często towarzyszy innym chorobom autoimmunologicznym, takim jak Hashimoto.",
"The villi flatten.":"Kosmki się spłaszczają.",
"These tiny folds absorb food. When they’re damaged, iron, B12, vitamin D and medicines get through less well.":"Te maleńkie wypustki wchłaniają jedzenie. Gdy są uszkodzone, żelazo, B12, witamina D i leki przechodzą gorzej.",
"The only treatment is a strict, lifelong gluten-free diet.":"Jedynym leczeniem jest ścisła dieta bezglutenowa przez całe życie.",
"Without gluten the attack stops and the lining slowly heals.":"Bez glutenu atak ustaje, a błona śluzowa powoli się goi.",
"Healthy gut":"Zdrowe jelito","Celiac + gluten":"Celiakia + gluten","Gluten-free, healing":"Bez glutenu, gojenie","INSIDE THE GUT":"W JELICIE","BLOODSTREAM":"KREW",
"Absorbed into the blood":"Wchłaniane do krwi","high":"wysoko","low":"nisko","medium":"średnio","Nutrients & medicine":"Składniki odżywcze i leki",
"Tall, finger-like villi give food and medicine a large surface to pass through.":"Wysokie, palczaste kosmki dają jedzeniu i lekom dużą powierzchnię, przez którą mogą przejść.",
"Gluten (gold) sets off an immune attack that flattens the villi. Much less gets through, including iron, vitamins and levothyroxine.":"Gluten (złoty) wywołuje atak odpornościowy, który spłaszcza kosmki. Przechodzi znacznie mniej, także żelazo, witaminy i lewotyroksyna.",
"Without gluten the attack stops and the villi slowly grow back. This usually takes months, sometimes a couple of years.":"Bez glutenu atak ustaje, a kosmki powoli odrastają. Zwykle trwa to miesiące, czasem kilka lat.",
"Choose what happens in the gut":"Wybierz, co dzieje się w jelicie",
/* map */
"Find your next":"Znajdź swoje kolejne","gluten-free place.":"miejsce bez glutenu.",
"Choose a city, zoom in, and explore places tagged with gluten-free options around the world.":"Wybierz miasto, przybliż mapę i odkrywaj miejsca z opcjami bezglutenowymi na całym świecie.",
"FROM MY EXPERIENCE":"Z MOJEGO DOŚWIADCZENIA","A note from my own experience":"Notatka z mojego doświadczenia","From my experience. Reveal note":"Z mojego doświadczenia. Odkryj notatkę",
"LIVE MAP":"MAPA NA ŻYWO","WORLD MAP":"MAPA ŚWIATA","World map":"Mapa świata","100% gluten-free":"100% bez glutenu","Gluten-free options":"Opcje bezglutenowe","Limited options":"Ograniczone opcje",
"Place data © OpenStreetMap contributors · Basemap © Esri":"Dane miejsc © współtwórcy OpenStreetMap · Mapa © Esri","About place data ↗":"O danych miejsc ↗",
"Listings are community-mapped and may be incomplete or out of date. A gluten-free tag is not a safety certification; confirm preparation and cross-contact directly with the venue.":"Miejsca dodaje społeczność, więc lista może być niepełna lub nieaktualna. Oznaczenie „bez glutenu” to nie certyfikat bezpieczeństwa; sposób przygotowania i ryzyko zanieczyszczenia potwierdź bezpośrednio w lokalu.",
"FIND GLUTEN-FREE OPTIONS":"ZNAJDŹ OPCJE BEZGLUTENOWE","Explore places nearby.":"Odkryj miejsca w pobliżu.","Search for a city or place":"Wyszukaj miasto lub miejsce",
"Search a city or place":"Wyszukaj miasto lub miejsce","Search":"Szukaj","Search this area":"Szukaj w tym obszarze","All places":"Wszystkie miejsca","Dedicated GF":"Tylko bezglutenowe",
"Restaurants":"Restauracje","Shops":"Sklepy","Cafés":"Kawiarnie","Cafes":"Kawiarnie","Bakeries":"Piekarnie",
"This map shows OpenStreetMap tags, not community reviews from Find Me Gluten Free. Search terms and map areas are sent to OpenStreetMap services to find results; your location is only used if you tap ◎ and is never stored.":"Mapa pokazuje oznaczenia z OpenStreetMap, a nie opinie z Find Me Gluten Free. Wyszukiwane hasła i obszary mapy trafiają do usług OpenStreetMap; twoja lokalizacja jest używana tylko po dotknięciu ◎ i nigdy nie jest zapisywana.",
"Interactive map showing gluten-free places as pins":"Interaktywna mapa z miejscami bez glutenu","Zoom in":"Przybliż","Zoom out":"Oddal",
"Show gluten-free places near me":"Pokaż miejsca bez glutenu w pobliżu","Show places near me":"Pokaż miejsca w pobliżu","Filter gluten-free places":"Filtruj miejsca bez glutenu",
"Finding your location…":"Szukam twojej lokalizacji…","Looking for mapped gluten-free options in this area…":"Szukam opcji bezglutenowych w tym obszarze…",
"Map data could not be loaded. Please try again.":"Nie udało się wczytać danych mapy. Spróbuj ponownie.","No gluten-free tags found here yet. Try another area.":"Nie ma tu jeszcze oznaczeń bezglutenowych. Spróbuj w innym obszarze.",
"Search an area to find places tagged with gluten-free options.":"Przeszukaj obszar, żeby znaleźć miejsca z opcjami bezglutenowymi.","Searching this area…":"Przeszukuję ten obszar…",
"Showing mapped gluten-free options in this area.":"Pokazuję opcje bezglutenowe w tym obszarze.","The map search timed out. Please try again.":"Wyszukiwanie trwało za długo. Spróbuj ponownie.",
"The map service could not complete the search.":"Usługa mapy nie mogła dokończyć wyszukiwania.","The map service is busy. Please wait a little and try again.":"Usługa mapy jest zajęta. Poczekaj chwilę i spróbuj ponownie.",
"Your browser can’t share its location. Search a city instead.":"Przeglądarka nie może udostępnić lokalizacji. Wyszukaj miasto.",
"Zoom in closer to a city or neighborhood before searching for places.":"Przybliż mapę do miasta lub dzielnicy, zanim zaczniesz szukać.","Zoom in to a city or neighborhood to see gluten-free places.":"Przybliż mapę do miasta lub dzielnicy, żeby zobaczyć miejsca bez glutenu.",
"Place search is temporarily unavailable. Try panning the map instead.":"Wyszukiwanie miejsc chwilowo nie działa. Spróbuj przesunąć mapę.","No matching place found. Try another city or search the map directly.":"Nie znaleziono takiego miejsca. Spróbuj innego miasta albo szukaj bezpośrednio na mapie.",
"How is this prepared, and what information can I verify before choosing?":"Jak to jest przygotowywane i co mogę sprawdzić przed wyborem?",
/* glossary */
"WORDS YOU’LL HEAR":"SŁOWA, KTÓRE USŁYSZYSZ","A small celiac glossary.":"Mały słowniczek celiakii.",
"Tap the numbered pins to explore the words that come up in kitchens, on labels and at the doctor’s.":"Dotknij ponumerowanych pinezek, żeby poznać słowa, które padają w kuchni, na etykietach i u lekarza.",
"IN THE KITCHEN":"W KUCHNI","OATS":"OWIES","may contain traces":"może zawierać śladowe ilości","AT THE DOCTOR’S":"U LEKARZA","LOOKS SIMILAR,":"WYGLĄDA PODOBNIE,","BUT ISN’T CELIAC":"ALE TO NIE CELIAKIA",
"FOOD & KITCHEN":"JEDZENIE I KUCHNIA","BODY & TESTS":"CIAŁO I BADANIA","LOOKS SIMILAR, BUT ISN’T CELIAC":"WYGLĄDA PODOBNIE, ALE TO NIE CELIAKIA","See all words as a list":"Zobacz wszystkie słowa jako listę",
"A protein found in wheat, barley and rye (and spelt, kamut and triticale). It is what triggers the immune reaction in celiac disease.":"Białko obecne w pszenicy, jęczmieniu i życie (a także w orkiszu, kamucie i pszenżycie). To ono wywołuje reakcję odpornościową w celiakii.",
"Cross-contact":"Zanieczyszczenie krzyżowe",
"When gluten-free food picks up gluten from something else: a shared toaster, fryer oil, a knife, a chopping board or flour in the air. Often called cross-contamination. Even crumbs can matter.":"Gdy jedzenie bez glutenu styka się z glutenem: we wspólnym tosterze, w oleju z frytownicy, przez nóż, deskę do krojenia albo mąkę w powietrzu. Często nazywane kontaminacją. Nawet okruszki mają znaczenie.",
"Dedicated gluten-free":"W pełni bezglutenowe","A kitchen, fryer, bakery or factory line that never handles gluten. It carries the lowest risk of cross-contact.":"Kuchnia, frytownica, piekarnia lub linia produkcyjna, która nigdy nie ma styczności z glutenem. Niesie najmniejsze ryzyko zanieczyszczenia.",
"“May contain”":"„Może zawierać”","May contain":"Może zawierać","A precautionary label meaning a product could have picked up gluten during production. It is voluntary and used differently by different brands.":"Ostrzeżenie, że produkt mógł mieć kontakt z glutenem podczas produkcji. Jest dobrowolne i różne marki używają go różnie.",
"The legal limit for a “gluten-free” label in the EU, UK and US: less than 20 parts per million of gluten.":"Prawny limit dla oznaczenia „bez glutenu” w UE, Wielkiej Brytanii i USA: mniej niż 20 części glutenu na milion.",
"Hidden gluten":"Ukryty gluten","Gluten in places you might not expect: soy sauce, malt (made from barley), beer, stock cubes, sauces, soups, sweets and some medicines.":"Gluten tam, gdzie się go nie spodziewasz: sos sojowy, słód (z jęczmienia), piwo, kostki rosołowe, sosy, zupy, słodycze i niektóre leki.",
"Oats":"Owies","Naturally free of gluten but often contaminated with wheat on farms and in mills. Choose oats labelled gluten-free. A small number of people react to oats themselves.":"Naturalnie nie zawiera glutenu, ale często jest zanieczyszczony pszenicą na polach i w młynach. Wybieraj owies oznaczony jako bezglutenowy. Niewielka część osób reaguje na sam owies.",
"Crossed grain symbol":"Przekreślony kłos","A licensed logo used by coeliac societies across Europe to mark products tested as gluten-free.":"Licencjonowane logo, którym europejskie stowarzyszenia osób z celiakią oznaczają produkty przebadane jako bezglutenowe.",
"Villi":"Kosmki jelitowe","Tiny finger-like folds lining the small intestine that absorb nutrients. In active celiac disease they become inflamed and flattened.":"Maleńkie, palczaste wypustki wyściełające jelito cienkie, które wchłaniają składniki odżywcze. W aktywnej celiakii ulegają zapaleniu i spłaszczeniu.",
"The main blood test for celiac disease. It looks for antibodies the body makes in response to gluten, usually checked together with total IgA.":"Główne badanie krwi w kierunku celiakii. Wykrywa przeciwciała, które organizm wytwarza w odpowiedzi na gluten; zwykle oznacza się je razem z całkowitym IgA.",
"Endoscopy & biopsy":"Endoskopia i biopsja","A thin camera passed into the small intestine to take tiny samples, so the villi can be checked under a microscope. Often used to confirm the diagnosis in adults.":"Cienka kamera wprowadzana do jelita cienkiego, żeby pobrać maleńkie wycinki i obejrzeć kosmki pod mikroskopem. U dorosłych często potwierdza diagnozę.",
"Gluten challenge":"Prowokacja glutenowa","Eating gluten again for several weeks before testing, if you had already stopped. Tests can miss celiac disease on a gluten-free diet. Only do it with medical guidance.":"Ponowne jedzenie glutenu przez kilka tygodni przed badaniem, jeśli już go odstawiono. Na diecie bezglutenowej testy mogą nie wykryć celiakii. Tylko pod opieką lekarza.",
"Dermatitis herpetiformis":"Opryszczkowate zapalenie skóry","An itchy, blistering skin rash that is the skin form of celiac disease. It also improves on a gluten-free diet.":"Swędząca wysypka z pęcherzykami, czyli skórna postać celiakii. Także ustępuje na diecie bezglutenowej.",
"Malabsorption":"Zaburzenia wchłaniania","When the gut cannot take in enough nutrients, such as iron, B12, folate, calcium or vitamin D, or medicines like levothyroxine.":"Gdy jelito nie wchłania wystarczająco składników, takich jak żelazo, B12, kwas foliowy, wapń czy witamina D, albo leków, np. lewotyroksyny.",
"Gluten sensitivity":"Nadwrażliwość na gluten","Non-coeliac gluten sensitivity: symptoms after eating gluten, but without the antibodies or gut damage of celiac disease.":"Nieceliakalna nadwrażliwość na gluten: objawy po zjedzeniu glutenu, ale bez przeciwciał i uszkodzenia jelita typowych dla celiakii.",
"Wheat allergy":"Alergia na pszenicę","An allergic reaction to wheat proteins that can cause hives, swelling or breathing problems. A different mechanism from celiac disease.":"Reakcja alergiczna na białka pszenicy, która może wywołać pokrzywkę, obrzęk lub problemy z oddychaniem. To inny mechanizm niż w celiakii.",
"Previous word":"Poprzednie słowo","Next word":"Następne słowo","Show on the illustration":"Pokaż na ilustracji",
/* hashimoto */
"02 / HASHIMOTO’S, IN CONTEXT":"02 / HASHIMOTO W SKRÓCIE",
"An autoimmune condition. The immune system slowly attacks the thyroid. That is the butterfly-shaped gland at the front of the neck that makes the hormones setting the body’s pace.":"Choroba autoimmunologiczna. Układ odpornościowy powoli atakuje tarczycę, czyli gruczoł w kształcie motyla z przodu szyi, który wytwarza hormony nadające tempo całemu ciału.",
"Thyroid hormones (T4 and T3)":"Hormony tarczycy (T4 i T3)","travel in the blood and help set energy, body temperature, heart rate, digestion and mood.":"krążą we krwi i wpływają na energię, temperaturę ciała, tętno, trawienie i nastrój.",
"As the gland is damaged it makes less hormone.":"Uszkodzony gruczoł wytwarza mniej hormonu.","This is hypothyroidism: tiredness, feeling cold, weight changes, brain fog.":"To niedoczynność tarczycy: zmęczenie, marznięcie, zmiany wagi, mgła mózgowa.",
"A daily levothyroxine tablet":"Codzienna tabletka lewotyroksyny","replaces the missing hormone. Blood tests (TSH) guide the dose. It’s much more common in women.":"uzupełnia brakujący hormon. Dawkę ustala się na podstawie badań krwi (TSH). Choroba jest znacznie częstsza u kobiet.",
"Healthy thyroid":"Zdrowa tarczyca","With levothyroxine":"Z lewotyroksyną","← TO THE BODY":"← DO CIAŁA","TO THE BODY →":"DO CIAŁA →","THYROID":"TARCZYCA","Hormone in the blood":"Hormon we krwi",
"steady":"stabilnie","falling":"spada","rising":"rośnie","Thyroid hormone":"Hormon tarczycy","Immune cells":"Komórki odpornościowe","Levothyroxine":"Lewotyroksyna","Choose the state of the thyroid":"Wybierz stan tarczycy",
"A healthy thyroid releases a steady stream of hormone into the blood, and the body keeps its usual pace.":"Zdrowa tarczyca uwalnia do krwi stały strumień hormonu, a ciało utrzymuje swoje zwykłe tempo.",
"Immune cells gather in the thyroid and slowly damage it. It makes less hormone, and everything can start to feel slower.":"Komórki odpornościowe gromadzą się w tarczycy i powoli ją uszkadzają. Wytwarza mniej hormonu i wszystko może zacząć zwalniać.",
"The immune attack continues, but a daily levothyroxine tablet tops the hormone back up. Blood tests show whether the dose is right.":"Atak odpornościowy trwa, ale codzienna tabletka lewotyroksyny uzupełnia hormon. Badania krwi pokazują, czy dawka jest dobra.",
"The thyroid slows down.":"Tarczyca zwalnia.",
/* tools */
"Make room for":"Zrób miejsce","your patterns.":"na swoje wzorce.",
"Take a quick check-in, jot down what stands out, or explore practical questions for your next conversation.":"Zrób szybki check-in, zanotuj, co się wyróżnia, albo przejrzyj praktyczne pytania na kolejną rozmowę z lekarzem.",
"Showing":"Pokazuję","7 days":"7 dni","30 days":"30 dni","3 months":"3 miesiące","All":"Wszystko","Custom":"Własny","Choose the time period to look at":"Wybierz okres","Period start":"Początek okresu","Period end":"Koniec okresu",
"Choose a daily support tool":"Wybierz narzędzie","A 30-SECOND CHECK-IN":"CHECK-IN W 30 SEKUND","Where are you,":"Gdzie jesteś","right now?":"w tej chwili?",
"Move the sliders and let the zipper bring your feelings together. Every day can look different.":"Przesuń suwaki i pozwól, by zamek błyskawiczny połączył twoje odczucia. Każdy dzień może wyglądać inaczej.",
"A snapshot for you, not a diagnosis.":"Migawka dla ciebie, nie diagnoza.","Energy":"Energia","Inner weather":"Wewnętrzna pogoda","Lightness":"Lekkość","Connection":"Więź",
"Your check-in will appear here.":"Tu pojawi się twój check-in.","Save this check-in for":"Zapisz ten check-in na","one day":"jeden dzień","a period":"okres","one day / a period":"jeden dzień / okres",
"Save today’s check-in":"Zapisz dzisiejszy check-in","Save for this period":"Zapisz na ten okres","Changes save automatically in this browser.":"Zmiany zapisują się automatycznie w tej przeglądarce.",
"Your month at a glance":"Twój miesiąc w skrócie","Select a day to add a note.":"Wybierz dzień, żeby dodać notatkę.","Private journal note":"Prywatna notatka",
"Saved in this browser and not sent to a server.":"Zapisana w tej przeglądarce, nie trafia na serwer.","Check-ins in this period":"Check-iny w tym okresie","high · empty = no entry":"wysoko · puste = brak wpisu",
"Your feelings coming together":"Twoje odczucia się łączą","Choose a journal date":"Wybierz datę w dzienniku","What would you like to remember about today?":"Co chcesz zapamiętać z dzisiejszego dnia?",
"no entry":"brak wpisu","Previous month":"Poprzedni miesiąc","Next month":"Następny miesiąc","today":"dziś","note":"notatka",
"A bright moment is here.":"Jasna chwila.","Making space for a slower moment.":"Robię miejsce na wolniejszą chwilę.","There’s a little more room to breathe.":"Jest trochę więcej miejsca na oddech.",
"Taking things one breath at a time.":"Oddech po oddechu.","You’re finding your balance.":"Odnajdujesz równowagę.",
"YOUR ROUTINE, YOUR TIMING":"TWOJA RUTYNA, TWOJE PORY","Keep the whole":"Cały obraz","picture together.":"w jednym miejscu.",
"Log a medication period and a daily check-in to notice what you may want to discuss with your care team.":"Zapisz okres przyjmowania leku i codzienny check-in, żeby zauważyć, o czym warto porozmawiać z lekarzem.",
"This journal does not recommend or change medication.":"Ten dziennik nie zaleca ani nie zmienia leków.","Medication period":"Okres przyjmowania leku","Medication name":"Nazwa leku",
"Started":"Początek","Ended (optional)":"Koniec (opcjonalnie)","Dose / unit":"Dawka / jednostka","Days taken":"Dni przyjmowania",
"Mon":"Pn","Tue":"Wt","Wed":"Śr","Thu":"Cz","Fri":"Pt","Sat":"Sb","Sun":"Nd",
"Questions or notes":"Pytania lub notatki","Save medication period":"Zapisz okres leczenia","Daily wellbeing check-in":"Codzienne samopoczucie",
"Record how the day felt alongside your routine.":"Zapisz, jak minął dzień, obok swojej rutyny.","Mood":"Nastrój","Sleep":"Sen","Focus":"Skupienie","Digestion":"Trawienie","Stress":"Stres",
"Daily note":"Notatka dnia","Save this log for":"Zapisz ten wpis na","Save today’s log":"Zapisz dzisiejszy wpis","Saved daily logs":"Zapisane wpisy","Medication timeline":"Oś czasu leków",
"Your saved periods will appear here.":"Tu pojawią się zapisane okresy.","No medication periods overlap this time.":"Żaden okres leczenia nie przypada na ten czas.",
"Name from your prescription":"Nazwa z recepty","As prescribed":"Zgodnie z zaleceniem","Anything to bring up at your next appointment?":"Coś do poruszenia na następnej wizycie?","Optional note about today":"Opcjonalna notatka o dzisiejszym dniu",
"Medication period saved in this browser.":"Okres leczenia zapisany w tej przeglądarce.","Today’s log saved in this browser.":"Dzisiejszy wpis zapisany w tej przeglądarce.",
"This browser could not save the entry. Check its storage settings.":"Przeglądarka nie mogła zapisać wpisu. Sprawdź ustawienia pamięci.","This browser could not save the log. Check its storage settings.":"Przeglądarka nie mogła zapisać wpisu. Sprawdź ustawienia pamięci.",
"Please add your name.":"Dodaj swoje imię.","Medication periods":"Okresy leczenia","Daily logs":"Wpisy dzienne","Check-ins":"Check-iny",
"A routine can raise questions.":"Rutyna może rodzić pytania.","Choices take more than a label.":"Wybór to coś więcej niż etykieta.","Fatigue. Brain fog. More questions.":"Zmęczenie. Mgła mózgowa. Więcej pytań.",
"A SHARED SIGNAL":"WSPÓLNY SYGNAŁ","FOOD + DAILY LIFE":"JEDZENIE + CODZIENNOŚĆ","IMMUNE SYSTEM":"UKŁAD ODPORNOŚCIOWY",
"What changed around the same time I started feeling different?":"Co zmieniło się mniej więcej wtedy, gdy samopoczucie zaczęło być inne?",
"When energy or focus shifts, several parts of daily life can be worth looking at together. A pattern is a place to start a conversation, not a diagnosis.":"Gdy zmienia się energia albo skupienie, warto spojrzeć razem na kilka obszarów codzienności. Wzorzec to punkt wyjścia do rozmowy, nie diagnoza.",
"Which timing instructions should I follow, and what should I discuss before changing anything?":"Których zaleceń co do pór się trzymać i co omówić, zanim cokolwiek zmienię?",
"Your notes flag a possible overlap between levothyroxine timing and celiac-related absorption. Capture the routine you were given and questions for your clinician or pharmacist.":"Twoje notatki wskazują możliwy związek między porą przyjmowania lewotyroksyny a wchłanianiem przy celiakii. Zapisz otrzymane zalecenia i pytania do lekarza lub farmaceuty.",
"Your project notes call for bringing dining and packaged-food questions into one place, so information is easier to review when you need it.":"Pytania o jedzenie na mieście i produkty paczkowane warto zebrać w jednym miejscu, żeby łatwo było do nich wrócić.",
/* labs */
"YOUR NUMBERS, OVER TIME":"TWOJE WYNIKI W CZASIE","See your thyroid":"Zobacz historię","story in numbers.":"tarczycy w liczbach.",
"Log your blood test results and watch how they change between appointments. Thyroid numbers make more sense as a line than as a single result.":"Zapisuj wyniki badań krwi i obserwuj, jak zmieniają się między wizytami. Wyniki tarczycy mówią więcej jako linia niż jako pojedyncza liczba.",
"Reference ranges differ between labs. Add the range printed on your own result.":"Zakresy referencyjne różnią się między laboratoriami. Wpisz zakres z własnego wyniku.",
"Test":"Badanie","Free T4":"FT4","Free T3":"FT3","Anti-TPO":"Anty-TPO","Ferritin":"Ferrytyna","Vitamin D":"Witamina D","Vitamin B12":"Witamina B12","Result":"Wynik","Date":"Data",
"Lab range":"Zakres laboratorium","(optional)":"(opcjonalnie)","Add result":"Dodaj wynik","your lab’s range":"zakres laboratorium","no range added":"brak zakresu",
"Lowest value of the lab range":"Dolna granica zakresu","Highest value of the lab range":"Górna granica zakresu","Choose a test to see":"Wybierz badanie","Chart of your results for the selected test":"Wykres wyników wybranego badania",
"Thyroid-stimulating hormone, made by the pituitary gland. It rises when the thyroid isn’t making enough hormone, which is why it’s usually the main number watched when thyroid medication is adjusted.":"Hormon tyreotropowy, wytwarzany przez przysadkę. Rośnie, gdy tarczyca wytwarza za mało hormonu, dlatego to zwykle główny wynik przy ustalaniu dawki leku.",
"The main hormone the thyroid makes, and the one levothyroxine replaces. Measured in its free, active form.":"Główny hormon tarczycy, ten, który zastępuje lewotyroksyna. Mierzy się jego wolną, aktywną postać.",
"The more active thyroid hormone, mostly made from T4 inside the body. Not every check-up includes it.":"Bardziej aktywny hormon tarczycy, powstający głównie z T4 w organizmie. Nie każde badanie kontrolne go obejmuje.",
"Antibodies against thyroid peroxidase. Raised levels are the typical sign of Hashimoto’s autoimmunity. They describe the condition rather than guide the dose.":"Przeciwciała przeciwko peroksydazie tarczycowej. Podwyższony poziom to typowy znak autoimmunologii w Hashimoto. Opisują chorobę, ale nie służą do ustalania dawki.",
"Your iron stores. Low iron is common with celiac disease and can cause tiredness that feels a lot like thyroid symptoms.":"Twoje zapasy żelaza. Niedobór żelaza jest częsty w celiakii i może dawać zmęczenie bardzo podobne do objawów tarczycowych.",
"Needed for nerves and energy. Celiac disease and other autoimmune conditions can make it harder to absorb.":"Potrzebna nerwom i energii. Celiakia i inne choroby autoimmunologiczne mogą utrudniać jej wchłanianie.",
"Add the date of the test.":"Dodaj datę badania.","Enter a number for the result.":"Wpisz wynik jako liczbę.","Result saved in this browser.":"Wynik zapisany w tej przeglądarce.","This browser couldn’t save the result.":"Przeglądarka nie mogła zapisać wyniku.",
/* summary */
"FOR YOUR NEXT APPOINTMENT":"NA NASTĘPNĄ WIZYTĘ","Your period at a glance":"Twój okres w skrócie","Print":"Drukuj","Copy as text":"Kopiuj jako tekst",
"Your entries are saved only in this browser and are not sent to a server.":"Twoje wpisy są zapisywane tylko w tej przeglądarce i nie trafiają na serwer.","Next: explore the overlap":"Dalej: zobacz, co wspólne",
"Mind-body check-ins":"Check-iny ciała i głowy","Daily wellbeing":"Codzienne samopoczucie","No check-ins in this period.":"Brak check-inów w tym okresie.","No daily logs in this period.":"Brak wpisów w tym okresie.",
"No medication periods in this period.":"Brak okresów leczenia w tym czasie.","No lab results in this period.":"Brak wyników badań w tym okresie.",
"Made with In Common. A personal record, not a diagnosis.":"Przygotowane w In Common. Osobisty zapis, nie diagnoza.","Copied.":"Skopiowano.","Copied":"Skopiowano",
/* in common */
"What do they have in common?":"Co mają ze sobą wspólnego?",
"Two different organs, one shared story. Celiac disease and Hashimoto’s are both cases of the immune system turning on the body. They often show up in the same person.":"Dwa różne narządy, jedna wspólna historia. W celiakii i Hashimoto układ odpornościowy zwraca się przeciwko własnemu ciału. Często pojawiają się u tej samej osoby.",
"Shared genes.":"Wspólne geny.","Some of the same immune genes, such as HLA-DQ2 and HLA-DQ8, are linked to both. Having one condition raises the chance of the other.":"Z obiema chorobami wiążą się te same geny odpornościowe, np. HLA-DQ2 i HLA-DQ8. Jedna choroba zwiększa ryzyko drugiej.",
"The same misfire.":"Ten sam błąd.","In both, immune cells attack healthy tissue: the gut lining in celiac disease, the thyroid in Hashimoto’s.":"W obu komórki odpornościowe atakują zdrową tkankę: błonę śluzową jelita w celiakii, tarczycę w Hashimoto.",
"One affects the other.":"Jedna wpływa na drugą.","An inflamed gut absorbs less levothyroxine, iron and selenium, so untreated celiac disease can make thyroid treatment harder to balance.":"Jelito w stanie zapalnym wchłania mniej lewotyroksyny, żelaza i selenu, więc nieleczona celiakia może utrudniać ustawienie leczenia tarczycy.",
"Shared genes":"Wspólne geny","The same misfire":"Ten sam błąd","Gut → thyroid":"Jelito → tarczyca","SHARED GENES":"WSPÓLNE GENY","CELIAC · GUT":"CELIAKIA · JELITO","HASHIMOTO’S · THYROID":"HASHIMOTO · TARCZYCA",
"CELIAC DISEASE":"CELIAKIA","WHAT THEY SHARE":"CO JE ŁĄCZY","Shared immune genes":"Wspólne geny odpornościowe","Choose what the two conditions share":"Wybierz, co łączy obie choroby",
"The same immune genes (HLA-DQ2, HLA-DQ8) sit behind both conditions, which is why one often follows the other.":"Za obiema chorobami stoją te same geny odpornościowe (HLA-DQ2, HLA-DQ8), dlatego jedna często pojawia się po drugiej.",
"In both conditions immune cells leave the same source and attack healthy tissue: the gut on one side, the thyroid on the other.":"W obu chorobach komórki odpornościowe wychodzą z tego samego źródła i atakują zdrową tkankę: z jednej strony jelito, z drugiej tarczycę.",
"Levothyroxine, iron and selenium all pass through the gut. When it is inflamed some are lost on the way, so the thyroid side gets less.":"Lewotyroksyna, żelazo i selen przechodzą przez jelito. Gdy jest w stanie zapalnym, część z nich ginie po drodze i tarczyca dostaje mniej.",
"Living with both.":"Życie z obiema.","Some things add up.":"Niektóre rzeczy się sumują.",
"With celiac disease and Hashimoto’s together, symptoms can stack, pull in opposite directions or hide each other. Knowing which is which makes the signals easier to read.":"Gdy celiakia i Hashimoto występują razem, objawy mogą się nakładać, ciągnąć w przeciwne strony albo nawzajem ukrywać. Gdy wiesz, co jest czym, łatwiej odczytać sygnały.",
"Weight":"Waga","pulls apart":"rozchodzi się","adds up":"sumuje się","Iron":"Żelazo","Mood & focus":"Nastrój i skupienie","Bones":"Kości","Hair & skin":"Włosy i skóra","Feeling cold":"Marznięcie",
"PULL IN OPPOSITE DIRECTIONS":"CIĄGNĄ W PRZECIWNE STRONY","ADDS UP":"SUMUJE SIĘ","With both":"Przy obu","WHAT HELPS":"CO POMAGA","Choose a symptom":"Wybierz objaw",
"Lose":"Spadek","Gain":"Wzrost","Drained":"Wyczerpanie","Energised":"Energia","Constipation":"Zaparcia","Diarrhoea":"Biegunka","Low":"Niskie","Healthy":"Zdrowe","Foggy, low":"Mgła, przygnębienie",
"Clear":"Jasność","Weaker":"Słabsze","Stronger":"Mocniejsze","Dry, thinning":"Suche, przerzedzone","Always cold":"Ciągle zimno","Comfortable":"Komfortowo",
"A slower metabolism makes weight easier to gain and harder to lose.":"Wolniejszy metabolizm sprawia, że łatwiej przytyć, a trudniej schudnąć.",
"Poor absorption can make it hard to keep weight on. Many people gain once they go gluten-free and the gut heals.":"Słabe wchłanianie może utrudniać utrzymanie wagi. Wiele osób przybiera na wadze po przejściu na dietę bezglutenową, gdy jelito się goi.",
"The two can cancel each other out, so the scale may look “normal” while both are active, then swing when one is treated.":"Obie mogą się nawzajem znosić, więc waga może wyglądać „normalnie”, choć obie są aktywne, a potem zmienić się gwałtownie, gdy jedna zostanie wyleczona.",
"Watch the trend, not single days. A change after going gluten-free or a new dose is common and worth mentioning.":"Obserwuj trend, a nie pojedyncze dni. Zmiana po przejściu na dietę bezglutenową albo po nowej dawce jest częsta i warto o niej wspomnieć.",
"Low thyroid hormone slows the whole body down.":"Niski poziom hormonu tarczycy spowalnia całe ciało.","Low iron, B12 and folate from poor absorption add their own tiredness.":"Niedobór żelaza, B12 i kwasu foliowego przez słabe wchłanianie dokłada własne zmęczenie.",
"Tiredness stacks. It is real, not laziness, and it often lifts once both are treated and nutrients are topped up.":"Zmęczenie się kumuluje. Jest prawdziwe, to nie lenistwo, i często mija, gdy obie choroby są leczone, a niedobory uzupełnione.",
"Ask for ferritin, B12, folate and vitamin D alongside your thyroid tests.":"Poproś o ferrytynę, B12, kwas foliowy i witaminę D razem z badaniami tarczycy.",
"A slower gut often means constipation.":"Wolniejsze jelita często oznaczają zaparcia.","Gluten damage often causes diarrhoea, bloating or pain, though some people get constipation instead.":"Uszkodzenie przez gluten często daje biegunkę, wzdęcia lub ból, choć u niektórych pojawiają się zaparcia.",
"The signals can alternate or blur together, so it is hard to tell which condition is speaking.":"Sygnały mogą się przeplatać albo zlewać, więc trudno powiedzieć, która choroba się odzywa.",
"A short note of what, when and what you ate helps your doctor untangle it.":"Krótka notatka o tym, co się działo, kiedy i po jakim posiłku, pomaga lekarzowi to rozplątać.",
"Hypothyroidism is linked with anaemia, and low iron can slow thyroid hormone production.":"Niedoczynność tarczycy wiąże się z anemią, a niedobór żelaza może spowalniać wytwarzanie hormonów tarczycy.",
"Iron is absorbed in the very part of the gut that celiac disease affects most.":"Żelazo wchłania się właśnie w tej części jelita, którą celiakia uszkadza najbardziej.",
"Low iron is very common with both, and it can make the thyroid side harder to settle.":"Niedobór żelaza jest bardzo częsty przy obu chorobach i może utrudniać wyrównanie tarczycy.",
"If iron tablets don’t seem to work, mention celiac disease. Take them at least 4 hours apart from levothyroxine.":"Jeśli tabletki z żelazem nie działają, wspomnij o celiakii. Przyjmuj je w odstępie co najmniej 4 godzin od lewotyroksyny.",
"Low thyroid hormone is linked with low mood and brain fog.":"Niski poziom hormonu tarczycy wiąże się z obniżonym nastrojem i mgłą mózgową.","Nutrient gaps and inflammation can affect mood and concentration.":"Niedobory i stan zapalny mogą wpływać na nastrój i koncentrację.",
"Brain fog can feel stronger with both. It usually clears as levels settle. You are not imagining it.":"Mgła mózgowa może być silniejsza przy obu chorobach. Zwykle ustępuje, gdy wyniki się wyrównają. Nie wydaje ci się.",
"Note the days it is worst. Patterns are easier to discuss than a general “I feel off”.":"Zapisuj dni, kiedy jest najgorzej. O wzorcach łatwiej rozmawiać niż o ogólnym „czuję się nie tak”.",
"Too high a levothyroxine dose over a long time can thin the bones.":"Zbyt wysoka dawka lewotyroksyny przez długi czas może osłabiać kości.","Less calcium and vitamin D are absorbed while the villi are damaged.":"Gdy kosmki są uszkodzone, wchłania się mniej wapnia i witaminy D.",
"Bone strength is worth keeping an eye on, especially if celiac disease went undiagnosed for years.":"Warto pilnować kondycji kości, zwłaszcza jeśli celiakia przez lata nie była rozpoznana.",
"Ask whether vitamin D, calcium or a bone density scan makes sense for you.":"Zapytaj, czy witamina D, wapń albo densytometria mają sens w twoim przypadku.",
"Dry skin and thinning hair are classic signs of low thyroid hormone.":"Sucha skóra i przerzedzone włosy to klasyczne objawy niedoboru hormonu tarczycy.","Low iron and zinc can thin hair, and celiac disease has its own itchy rash.":"Niedobór żelaza i cynku może przerzedzać włosy, a celiakia ma własną swędzącą wysypkę.",
"Hair changes can have two causes at once, which also means two things that can be fixed.":"Zmiany we włosach mogą mieć dwie przyczyny naraz, czyli też dwie rzeczy, które da się naprawić.",
"Hair often takes a few months to recover after levels improve. Be patient with it.":"Włosy często potrzebują kilku miesięcy, żeby wrócić do formy po poprawie wyników. Daj im czas.",
"Thyroid hormone sets how much heat the body makes.":"Hormon tarczycy decyduje, ile ciepła wytwarza ciało.","Anaemia from low iron can make you feel cold too.":"Anemia z niedoboru żelaza też może sprawiać, że marzniesz.",
"Two reasons to reach for a jumper. Worth mentioning if it is new or getting worse.":"Dwa powody, żeby sięgnąć po sweter. Warto o tym wspomnieć, jeśli to coś nowego albo się nasila.",
"Feeling cold despite a “normal” TSH can be a reason to check iron as well.":"Marznięcie mimo „normalnego” TSH może być powodem, żeby sprawdzić też żelazo.",
"Most of these ease once both conditions are recognised and treated. You don’t have to sort it out alone.":"Większość z tego łagodnieje, gdy obie choroby są rozpoznane i leczone. Nie musisz mierzyć się z tym w pojedynkę.",
"IN NUMBERS":"W LICZBACH","in":"na",
"About 1 in 62 people with autoimmune thyroid disease also has celiac disease. That is two to three times more often than in everyone else.":"Około 1 na 62 osoby z autoimmunologiczną chorobą tarczycy ma też celiakię. To dwa–trzy razy częściej niż w reszcie populacji.",
"with autoimmune thyroid disease":"z autoimmunologiczną chorobą tarczycy","in the general population":"w ogólnej populacji","Sources: Roy et al.,":"Źródła: Roy i in.,",
"2016 (meta-analysis, biopsy-confirmed); Singh et al.,":"2016 (metaanaliza, potwierdzone biopsją); Singh i in.,","A crowd of 62 people, one of them highlighted":"Tłum 62 osób, jedna z nich wyróżniona",
/* planner */
"BEFORE YOUR VISIT":"PRZED WIZYTĄ","Plan your appointment.":"Zaplanuj wizytę.","Choose who you’re seeing. We’ll gather what’s worth mentioning from your notes.":"Wybierz, do kogo idziesz. Z twoich notatek zbierzemy to, o czym warto wspomnieć.",
"Who are you seeing?":"Do kogo idziesz?","GP / family doctor":"Lekarz rodzinny","GP":"Lekarz rodzinny","Endocrinologist":"Endokrynolog","Gastroenterologist":"Gastroenterolog","Dietitian":"Dietetyk",
"When?":"Kiedy?","Type of appointment":"Rodzaj wizyty","From your notes":"Z twoich notatek","Your questions":"Twoje pytania","Add a question":"Dodaj pytanie","Add your own question":"Dodaj własne pytanie","Add":"Dodaj",
"Save this visit":"Zapisz tę wizytę","Print with my summary":"Drukuj z podsumowaniem","Copy":"Kopiuj","Past visits (":"Poprzednie wizyty (","Add a note":"Dodaj notatkę","Edit note":"Edytuj notatkę",
"What did they say?":"Co powiedział lekarz?","Move up":"W górę","Move down":"W dół","Delete question":"Usuń pytanie","Delete this visit":"Usuń tę wizytę","All covered at a past visit.":"Wszystko omówione na poprzedniej wizycie.",
"↺ ask again":"↺ zapytaj ponownie","Appointment plan":"Plan wizyty","In Common · Appointment plan":"In Common · Plan wizyty","Tick at least one point first.":"Najpierw zaznacz przynajmniej jeden punkt.",
"Visit saved. Points you raised won’t come up again, answered questions are moved to Past visits.":"Wizyta zapisana. Poruszone punkty nie wrócą, a pytania z odpowiedziami trafiły do poprzednich wizyt.",
"No visits saved yet. Use visit mode during your next appointment.":"Nie ma jeszcze zapisanych wizyt.","Delete this visit and its notes?":"Usunąć tę wizytę razem z notatkami?",
"Go through your latest TSH and free T4":"Omów najnowsze TSH i FT4","Ask whether your levothyroxine dose needs to change":"Zapytaj, czy dawka lewotyroksyny wymaga zmiany",
"Check how to take the tablet: empty stomach, 30 to 60 minutes before food":"Upewnij się, jak brać tabletkę: na czczo, 30–60 minut przed jedzeniem",
"Mention coffee, calcium or iron taken near the tablet":"Wspomnij o kawie, wapniu lub żelazie przyjmowanych blisko tabletki","Ask whether to take the tablet before or after a blood test":"Zapytaj, czy brać tabletkę przed badaniem krwi, czy po nim",
"Mention any change in your diet, going gluten-free can change absorption":"Wspomnij o zmianach w diecie, bo przejście na bezglutenową może zmienić wchłanianie",
"Ask about bone density and nutrient tests":"Zapytaj o densytometrię i badania niedoborów","Ask about eating out and travelling":"Zapytaj o jedzenie na mieście i podróże",
"Ask about iron, calcium, vitamin D and fibre on a gluten-free diet":"Zapytaj o żelazo, wapń, witaminę D i błonnik na diecie bezglutenowej","Ask about iron, ferritin, B12, folate and vitamin D":"Zapytaj o żelazo, ferrytynę, B12, kwas foliowy i witaminę D",
"Ask about tTG-IgA and total IgA":"Zapytaj o tTG-IgA i całkowite IgA","Ask for a referral if you need a specialist":"Poproś o skierowanie, jeśli potrzebujesz specjalisty",
"Ask how to avoid cross-contact at home":"Zapytaj, jak unikać zanieczyszczenia glutenem w domu","Ask how to read labels and “may contain” warnings":"Zapytaj, jak czytać etykiety i ostrzeżenia „może zawierać”",
"Ask how to time meals around levothyroxine":"Zapytaj, jak planować posiłki wokół lewotyroksyny","Ask the lab whether to take levothyroxine before the blood test":"Zapytaj w laboratorium, czy brać lewotyroksynę przed badaniem krwi",
"Ask whether to test for celiac disease (tTG-IgA with total IgA) or the thyroid (TSH, TPO antibodies)":"Zapytaj o badania w kierunku celiakii (tTG-IgA z całkowitym IgA) lub tarczycy (TSH, przeciwciała anty-TPO)",
"Ask whether you need an endoscopy and biopsy":"Zapytaj, czy potrzebna jest endoskopia z biopsją","Bring a few labels of foods you eat often":"Przynieś kilka etykiet produktów, które często jesz",
"Bring a list of the medicines and supplements you take":"Przynieś listę leków i suplementów, które przyjmujesz","Bring your latest lab results":"Przynieś najnowsze wyniki badań",
"Describe your digestive symptoms and how long you have had them":"Opisz objawy trawienne i od kiedy je masz","Describe your main symptoms and how long you have had them":"Opisz główne objawy i od kiedy je masz",
"Keep eating gluten until you are tested":"Jedz gluten aż do badania","Keep eating gluten until you are tested, tests can miss it otherwise":"Jedz gluten aż do badania, inaczej testy mogą nie wykryć celiakii",
"Note a typical day of eating":"Zapisz typowy dzień jedzenia","Note your digestive symptoms for the last weeks":"Zapisz objawy trawienne z ostatnich tygodni","Write down your main symptoms":"Zapisz główne objawy",
/* bottom, guide, account */
"FEELS HEAVY":"CIĄŻY","Tap to let it go":"Dotknij, żeby odpuścić","Gluten is everywhere.":"Gluten jest wszędzie.","My numbers keep changing.":"Moje wyniki ciągle się zmieniają.","Nobody sees how tired I am.":"Nikt nie widzi, jak bardzo to męczy.","All three let go.":"Wszystkie trzy odpuszczone.",
"WHAT THIS SITE SAYS":"CO MÓWI TA STRONA","How you feel is evidence.":"To, jak się czujesz, jest dowodem.","Back to the story":"Wróć do opowieści","YOUR TOOLS":"TWOJE NARZĘDZIA","Made for":"Na co","everyday.":"dzień.","Everything you can use, in one place: find gluten-free food, log how you feel, keep track of your medication and lab results, and plan your next appointment.":"Wszystko, czego możesz używać, w jednym miejscu: znajdź jedzenie bez glutenu, zapisuj samopoczucie, śledź leki i wyniki badań i zaplanuj kolejną wizytę.","Check-in, medication, labs":"Check-in, leki, badania","01 / FOR CELIAC":"01 / PRZY CELIAKII","02 / FOR HASHIMOTO’S":"02 / PRZY HASHIMOTO","03 / FOR BOTH":"03 / PRZY OBU","TOOL":"NARZĘDZIE","Find gluten-free places near you":"Znajdź miejsca bez glutenu w pobliżu","Track your check-ins, medication and lab results":"Zapisuj check-iny, leki i wyniki badań","Plan your next appointment":"Zaplanuj kolejną wizytę","Tools":"Narzędzia","In numbers":"W liczbach","How often they come together":"Jak często chodzą w parze","Open the tools":"Otwórz narzędzia","THE QUESTIONS":"PYTANIA","And how easy can it be to manage both day to day, with a few simple tools to find safe food, log how you feel and keep track of medication and results?":"I jak łatwo może być radzić sobie z obiema na co dzień, mając kilka prostych narzędzi, żeby znaleźć bezpieczne jedzenie, zapisywać samopoczucie i śledzić leki i wyniki?","Learn":"Wiedza","Celiac disease":"Celiakia","HOW DO YOU FEEL INSIDE?":"JAK CZUJESZ SIĘ W ŚRODKU?","Hover over a face. Tap the one that fits today to set your mood.":"Najedź na twarz. Dotknij tej, która pasuje do dzisiaj, żeby ustawić nastrój.","Seven ways a day can feel.":"Siedem odcieni jednego dnia.","Each face is a state you might know.":"Każda twarz to stan, który możesz znać.","Tired":"Zmęczenie","Heavy and slow, even after sleep.":"Ciężko i wolno, nawet po śnie.","Calm":"Spokój","Quiet inside. Nothing is pulling at you.":"Cisza w środku. Nic cię nie szarpie.","Foggy":"Mgła","Words and thoughts are hard to catch.":"Trudno złapać słowa i myśli.","Anxious":"Niepokój","Restless and on edge, for no clear reason.":"Napięcie bez wyraźnego powodu.","Irritable":"Rozdrażnienie","Short fuse. Everything is a bit too much.":"Krótki lont. Wszystkiego jest trochę za dużo.","Down":"Smutek","Flat or sad. Go gently today.":"Płasko albo smutno. Dziś łagodniej ze sobą.","Hopeful":"Nadzieja","A bit of light. Today feels possible.":"Trochę światła. Dziś wydaje się możliwe.","Faces for different moods. Hover or tap one.":"Twarze różnych nastrojów. Najedź albo dotknij.","A small Hashimoto’s glossary.":"Mały słowniczek Hashimoto.","Tap the numbered pins to explore the words that come up in your body, in your lab results and at the pharmacy.":"Dotknij ponumerowanych pinezek, żeby poznać słowa, które pojawiają się w twoim ciele, w wynikach badań i w aptece.","IN YOUR BODY":"W TWOIM CIELE","LAB & PHARMACY":"LABORATORIUM I APTEKA","SIDE VIEW":"Z BOKU","ADAM’S":"JABŁKO","APPLE":"ADAMA","ANTIBODIES":"PRZECIWCIAŁA","LEVOTHYROXINE":"LEWOTYROKSYNA","6–8 WEEKS":"6–8 TYGODNI","BODY & THYROID":"CIAŁO I TARCZYCA","TESTS":"BADANIA","MEDICATION":"LEKI","TSH, antibodies, levothyroxine, illustrated":"TSH, przeciwciała, lewotyroksyna, z ilustracją","Thyroid":"Tarczyca","A small, butterfly-shaped gland at the front of the neck. Its hormones set the pace of the body: energy, temperature, heart rate, digestion and mood.":"Mały gruczoł w kształcie motyla z przodu szyi. Jego hormony nadają tempo całemu ciału: energii, temperaturze, pracy serca, trawieniu i nastrojowi.","Hypothyroidism":"Niedoczynność tarczycy","An underactive thyroid that makes too little hormone. It can cause tiredness, feeling cold, weight gain, dry skin, constipation, low mood and slow thinking.":"Tarczyca pracuje za słabo i wytwarza za mało hormonu. Może to dawać zmęczenie, uczucie zimna, przybieranie na wadze, suchą skórę, zaparcia, gorszy nastrój i wolniejsze myślenie.","Hashimoto’s thyroiditis":"Choroba Hashimoto","An autoimmune condition: the immune system attacks the thyroid and slowly damages it. It is the most common cause of hypothyroidism in many countries.":"Choroba autoimmunologiczna: układ odpornościowy atakuje tarczycę i powoli ją uszkadza. W wielu krajach to najczęstsza przyczyna niedoczynności tarczycy.","Goiter":"Wole","A swelling of the thyroid gland that can show as a lump at the front of the neck, just below the Adam’s apple. Some people with Hashimoto’s have one, many don’t.":"Powiększenie tarczycy, które może być widoczne jako zgrubienie z przodu szyi, tuż pod jabłkiem Adama. U części osób z Hashimoto występuje, u wielu nie.","Brain fog":"Mgła mózgowa","Trouble concentrating, finding words or remembering things. It is common with an underactive thyroid and often eases once the dose is right.":"Trudność ze skupieniem, szukaniem słów albo zapamiętywaniem. Często towarzyszy niedoczynności tarczycy i zwykle słabnie, gdy dawka jest dobrze dobrana.","Hashitoxicosis":"Hashitoksykoza","A short early phase when the damaged thyroid leaks stored hormone. For a while it can feel like an overactive thyroid: racing heart, anxiety, poor sleep.":"Krótka, wczesna faza, w której uszkodzona tarczyca uwalnia zapasy hormonu. Przez jakiś czas może to przypominać nadczynność: kołatanie serca, niepokój, słaby sen.","Pituitary gland":"Przysadka mózgowa","A pea-sized gland at the base of the brain. It sends TSH to tell the thyroid how much hormone to make.":"Gruczoł wielkości ziarnka grochu u podstawy mózgu. Wysyła TSH, żeby powiedzieć tarczycy, ile hormonu ma wytworzyć.","Thyroid-stimulating hormone, usually the first test. A high TSH means the pituitary is pushing hard because the thyroid is making too little.":"Hormon tyreotropowy, zwykle pierwsze badanie. Wysokie TSH oznacza, że przysadka mocno pogania tarczycę, bo ta wytwarza za mało hormonu.","Free T4 (FT4)":"Wolna T4 (FT4)","The main hormone the thyroid makes, measured as the part that is free in the blood and ready to use.":"Główny hormon wytwarzany przez tarczycę, mierzony jako część wolna we krwi, gotowa do użycia.","Free T3 (FT3)":"Wolna T3 (FT3)","The active form of thyroid hormone. The body makes most of it by converting T4 in the tissues.":"Aktywna postać hormonu tarczycy. Organizm wytwarza ją głównie, przekształcając T4 w tkankach.","TPO antibodies":"Przeciwciała anty-TPO","Antibodies against thyroid peroxidase, an enzyme in the thyroid. They are raised in most people with Hashimoto’s and point to an autoimmune cause.":"Przeciwciała przeciwko peroksydazie tarczycowej, enzymowi w tarczycy. U większości osób z Hashimoto są podwyższone i wskazują na przyczynę autoimmunologiczną.","Tg antibodies":"Przeciwciała anty-TG","Antibodies against thyroglobulin, a protein in the thyroid. Sometimes raised in Hashimoto’s, usually checked less often than TPO.":"Przeciwciała przeciwko tyreoglobulinie, białku w tarczycy. Czasem podwyższone w Hashimoto, zwykle badane rzadziej niż anty-TPO.","A synthetic form of T4 and the usual treatment. A daily tablet replaces the hormone the thyroid can no longer make.":"Syntetyczna postać T4 i najczęstsze leczenie. Codzienna tabletka zastępuje hormon, którego tarczyca nie wytwarza już sama.","Empty stomach":"Na czczo","Levothyroxine is absorbed best with water, 30 to 60 minutes before breakfast. Coffee, calcium, iron and soy can lower absorption, so keep them apart.":"Lewotyroksyna wchłania się najlepiej popita wodą, 30 do 60 minut przed śniadaniem. Kawa, wapń, żelazo i soja mogą osłabiać wchłanianie, więc warto je rozdzielić w czasie.","Dose adjustment":"Zmiana dawki","After a change in dose, TSH is usually checked again in about 6 to 8 weeks, because the body needs time to settle.":"Po zmianie dawki TSH zwykle bada się ponownie po około 6 do 8 tygodniach, bo organizm potrzebuje czasu, żeby się ustabilizować.","AGE 8–9":"WIEK 8–9 LAT","It started with my cholesterol, far too high for a child of eight or nine. I wasn’t growing. My skin was pale, and dry on my elbows and hands. I was always cold, and much more tired than I should have been.":"Zaczęło się od cholesterolu, o wiele za wysokiego jak na dziecko w wieku 8–9 lat. Nie rosłam. Miałam bladą skórę, suchą na łokciach i rękach. Cały czas było mi zimno i byłam zmęczona ponad normę.","MY TSH WAS AROUND 500":"MOJE TSH: OKOŁO 500","We began the tests with my thyroid, and Hashimoto’s came up first. My TSH was around 500. Luckily we found a good doctor, who wanted to check for celiac disease straight away, because the two often go together.":"Badania zaczęliśmy od tarczycy i najpierw wyszło Hashimoto. Moje TSH wynosiło około 500. Trafiliśmy do dobrego lekarza, który od razu chciał sprawdzić celiakię, bo te choroby często idą w parze.","8 DAYS IN HOSPITAL":"8 DNI W SZPITALU","I spent eight days in hospital, being tested for both. The doctors were surprised that with a TSH that high I could still walk, exercise and take anything in. By the end of my stay, they had found everything.":"Trafiłam do szpitala na 8 dni, na wszystkie badania pod kątem Hashimoto i celiakii. Lekarze dziwili się, że przy tak wysokim TSH jestem w stanie chodzić, ćwiczyć i przyswajać jakiekolwiek informacje. Po tym pobycie wszystko było już wykryte.","THE MEDICATION":"LEKI","Finding the dose":"Szukanie dawki","CHECK-UP AFTER CHECK-UP":"KONTROLA ZA KONTROLĄ","Then we tried different doses and saw doctors often. Once my levels began to settle, it was one visit every three months. Since I stopped being a child, I go every six months.":"Potem testowaliśmy różne dawki i często chodziliśmy do lekarzy. Kiedy wyniki zaczęły się normować, przychodziliśmy raz na kwartał. Odkąd przestałam być dzieckiem, chodzę raz na pół roku.","THE DIET":"DIETA","A 180-degree change":"Zmiana o 180 stopni","LEARNING TO EAT AGAIN":"JEDZENIE OD NOWA","Celiac was hard at first. The food cost more, there was a lot to give up, and I was very young to turn my whole diet around. Sometimes I cheated and didn’t tell anyone I was eating gluten. As more people learned about it, it got easier, and there was more to choose from.":"Z celiakią na początku było ciężko: droższe produkty, dużo wyrzeczeń i dieta zmieniona o 180 stopni u tak młodego dziecka. Czasami nawet oszukiwałam i nie mówiłam, że jem gluten. Z czasem, gdy temat stał się bardziej popularny, zrobiło się łatwiej i pojawiło się więcej opcji.","TODAY":"DZIŚ","I made this site from my own years of experience, to explain both conditions and to help people who struggle with the same things.":"Tę stronę zrobiłam na podstawie własnego, wieloletniego doświadczenia, żeby edukować i pomagać osobom, które borykają się z tym samym.","Finding restaurants and products was always a struggle. Since I discovered tools that search for them, everything has become simpler and more enjoyable. Finding a restaurant for the evening no longer gets in the way of plans, mine or anyone else’s.":"Szukanie restauracji i produktów zawsze było dla mnie trudne. Odkąd odkryłam narzędzia do ich wyszukiwania, wszystko stało się prostsze i przyjemniejsze. Szukanie restauracji na wieczór nie krzyżuje już planów ani mi, ani innym.","For a long time, I couldn’t answer when doctors asked how I had felt over a certain period on a particular dose. Since I started writing it down and going by my notes, I can tell much better which doses worked best for me, and when.":"Długo nie potrafiłam odpowiadać na pytania lekarzy o to, jak czułam się w danym okresie po przyjęciu konkretnej dawki. Odkąd zaczęłam to spisywać i na tym bazować, dużo lepiej potrafię stwierdzić, jakie dawki i kiedy lepiej na mnie wpływały.","THE POSITION":"STANOWISKO","WE ASKED":"PYTANIE","OUR ANSWER":"ODPOWIEDŹ","By keeping food, symptoms, medication and your own record together. Because you can’t see either of them, and":"Trzymając jedzenie, objawy, leki i twoje własne zapiski razem. Bo żadnej z nich nie widać, a","how you feel is evidence.":"to, jak się czujesz, jest dowodem.","You can’t see either of them.":"Nie widać żadnej z nich.","Both are invisible and most often affect women, whose tiredness is easily written off as stress. Writing down how you feel, day by day, is how you get taken seriously.":"Obie są niewidoczne i najczęściej dotykają kobiety, których zmęczenie łatwo zbyć stresem. Zapisywanie dzień po dniu, jak się czujesz, to sposób, żeby ktoś potraktował to poważnie.","TO SUM IT UP":"PODSUMOWUJĄC","It gets":"Będzie","lighter.":"lżej.",
"Celiac disease and Hashimoto’s often arrive together, and at the start it can feel like a lot. But both are well understood, and both can be managed. Most people feel a real difference once the gut heals and the thyroid dose is right.":"Celiakia i Hashimoto często przychodzą razem i na początku to może być dużo. Ale obie choroby są dobrze poznane i z obiema da się żyć. Większość osób czuje prawdziwą różnicę, gdy jelito się zagoi, a dawka leku na tarczycę jest dobrze dobrana.",
"The gut heals.":"Jelito się goi.","On a gluten-free diet the villi grow back, and food and medicine are absorbed again.":"Na diecie bezglutenowej kosmki odrastają, a jedzenie i leki znów się wchłaniają.",
"The thyroid can be balanced.":"Tarczycę da się wyrównać.","A daily tablet and regular blood tests keep the hormone steady.":"Codzienna tabletka i regularne badania krwi utrzymują hormon na stałym poziomie.",
"You know your body best.":"Najlepiej znasz swoje ciało.","Your notes turn “I feel off” into something a doctor can work with.":"Twoje notatki zamieniają „coś jest nie tak” w coś, z czym lekarz może pracować.",
"This story can have a happy ending.":"Ta historia może mieć szczęśliwe zakończenie.","You made it to the end. Be gentle with yourself today.":"To już koniec. Daj sobie dziś trochę luzu.",
"How was today?":"Jak minął dzień?","Rate each from 1 (low) to 5 (good). Every day can look different, and a few weeks show a pattern.":"Oceń każdą rzecz od 1 (słabo) do 5 (dobrze). Każdy dzień może być inny, a po kilku tygodniach widać wzorzec.",
"Daily check-in":"Codzienny check-in","Daily check-ins":"Codzienne check-iny","Energy, mood, sleep and notes":"Energia, nastrój, sen i notatki","Medication":"Leki","When you started or changed it":"Kiedy zaczęto lub zmieniono lek",
"Your entries from":"Twoje wpisy z","Last 7 days":"Ostatnie 7 dni","All time":"Cały czas","Your medication.":"Twoje leki.",
"Note when you start, change or stop a medication. It shows up next to your check-ins and in the summary for your doctor.":"Zapisz, kiedy zaczynasz, zmieniasz albo odstawiasz lek. Pojawi się obok twoich check-inów i w podsumowaniu dla lekarza.",
"Your thyroid in numbers.":"Twoja tarczyca w liczbach.","Built over the years.":"Budowane przez lata.","Find gluten-free places near you.":"Znajdź miejsca bez glutenu w pobliżu.","Track how you feel.":"Zapisuj, jak się czujesz.",
"A short daily check-in, your medication and your lab results, side by side.":"Krótki codzienny check-in, leki i wyniki badań obok siebie.",
"Choose both dates for the period.":"Wybierz obie daty okresu.","Note saved in this browser.":"Notatka zapisana w tej przeglądarce.","Saved in this browser.":"Zapisano w tej przeglądarce.","Your notes stay in this browser.":"Twoje notatki zostają w tej przeglądarce.",
"Today’s note":"Notatka z dzisiaj","Plan and summary copied.":"Plan i podsumowanie skopiowane.","Copying isn’t allowed here. Use Print instead.":"Kopiowanie nie jest tu możliwe. Użyj drukowania.",
"Back to the beginning":"Wróć na początek","Back to the home page":"Wróć na stronę główną","Close":"Zamknij","Hide the tip":"Ukryj podpowiedź","Show a tip":"Pokaż podpowiedź",
"Prototype: accounts and data are kept only in this browser.":"Prototyp: konta i dane są przechowywane tylko w tej przeglądarce.",
"Hi. I’m tired too. Scroll and I’ll walk you through it.":"Cześć. Ja też jestem zmęczona. Przewijaj, a cię oprowadzę.",
"This is where it started. Tap a card to open it.":"Tu wszystko się zaczęło. Dotknij karty, żeby ją otworzyć.","Celiac: gluten hurts the gut. Try the buttons above the animation.":"Celiakia: gluten szkodzi jelitu. Wypróbuj przyciski nad animacją.",
"Hungry? Search a city and find gluten-free places.":"Głód? Wyszukaj miasto i znajdź miejsca bez glutenu.","New words? Tap the numbers on the drawing.":"Nowe słowa? Dotknij numerów na rysunku.",
"Hashimoto’s: the thyroid slows down. Kind of like me.":"Hashimoto: tarczyca zwalnia. Trochę jak ja.","Track how you feel. Everything stays on your device.":"Zapisuj, jak się czujesz. Wszystko zostaje na twoim urządzeniu.",
"Here’s what the two have in common.":"Oto, co mają wspólnego.","Pick a symptom to see if it adds up or pulls apart.":"Wybierz objaw i zobacz, czy się sumuje, czy rozchodzi.",
"Seeing a doctor soon? Plan it here, and note what they say.":"Wizyta u lekarza już niedługo? Zaplanuj ją tutaj i zanotuj, co usłyszysz.","Gluten damages the gut.":"Gluten uszkadza jelito.",
"The same immune system, the same gut.":"Ten sam układ odpornościowy, to samo jelito.","Hide them":"Ukryj","Show them":"Pokaż",
"Start with Hashimoto’s":"Zacznij od Hashimoto","Start with celiac":"Zacznij od celiakii","See what they share":"Zobacz, co je łączy",
"See how the thyroid works, track how you feel, and keep medication and lab results in one place.":"Zobacz, jak działa tarczyca, zapisuj samopoczucie, a leki i wyniki badań trzymaj w jednym miejscu.",
"See what happens to the gut, find gluten-free places near you, and learn the words you will hear.":"Zobacz, co dzieje się w jelicie, znajdź miejsca bez glutenu w pobliżu i poznaj słowa, które usłyszysz.",
"Shared genes, symptoms that add up, and why the gut matters for thyroid medication.":"Wspólne geny, objawy, które się sumują, i dlaczego jelito ma znaczenie dla leków na tarczycę.",
"Create account":"Załóż konto","Create an account.":"Załóż konto.","Log in":"Zaloguj się","Log in.":"Zaloguj się.","Log out":"Wyloguj się","Delete account":"Usuń konto","Email":"E-mail","Password":"Hasło","Name":"Imię","Your name":"Twoje imię",
"YOUR ACCOUNT":"TWOJE KONTO","WELCOME BACK":"WITAJ PONOWNIE","Saved on your account":"Zapisane na twoim koncie","Open my tracker":"Otwórz mój dziennik","Questions planned":"Zaplanowane pytania","Visits saved":"Zapisane wizyty",
"Pick up where you left off.":"Wróć do swoich zapisków.","Keep your check-ins, medication, lab results and checklist in one place, and come back to them any time.":"Trzymaj check-iny, leki, wyniki badań i listę pytań w jednym miejscu i wracaj do nich, kiedy chcesz.",
"Email or password is not right.":"Nieprawidłowy e-mail lub hasło.","That email doesn’t look right.":"Ten e-mail wygląda na niepoprawny.","There’s already an account with this email. Try logging in.":"Konto z tym e-mailem już istnieje. Spróbuj się zalogować.",
"Use at least 6 characters for the password.":"Hasło musi mieć co najmniej 6 znaków.","Delete this account and everything saved on it? This can’t be undone.":"Usunąć to konto i wszystko, co jest na nim zapisane? Tego nie da się cofnąć.",
"No account yet?":"Nie masz jeszcze konta?","NEW HERE":"PIERWSZY RAZ TUTAJ","Move what I already saved in this browser to my account":"Przenieś na moje konto to, co jest już zapisane w tej przeglądarce","Already have an account?":"Masz już konto?"
};
const DOCDAT={"GP / family doctor":"lekarza rodzinnego",GP:"lekarza rodzinnego","GP / family doctor ":"lekarza rodzinnego",endocrinologist:"endokrynologa",gastroenterologist:"gastroenterologa",dietitian:"dietetyka","family doctor":"lekarza rodzinnego",gp:"lekarza rodzinnego"};
const U={};for(const k in T)U[k.toUpperCase()]=T[k].toUpperCase();
const pl=(n,one,few,many)=>n===1?one:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?few:many;
const t=s=>T[s]??U[s]??null;
const P=[[/^Mood set to (\d) of 5\.$/,m=>`Nastrój ustawiony na ${m[1]} z 5.`],
 [/^Found (\d+) mapped gluten-free places? in this area\.$/,m=>`Znaleziono ${m[1]} ${pl(+m[1],"miejsce","miejsca","miejsc")} bez glutenu w tym obszarze.`],
 [/^Finding (.+)…$/,m=>`Szukam: ${m[1]}…`],[/^Searching around (.+)…$/,m=>`Szukam w okolicy: ${m[1]}…`],
 [/^Check-in saved for (\d+) days \((.+)\)\.$/,m=>`Check-in zapisany na ${m[1]} dni (${m[2]}).`],[/^Check-in saved for (.+)\.$/,m=>`Check-in zapisany: ${m[1]}.`],[/^Save check-in for (.+)$/,m=>`Zapisz check-in z ${m[1]}`],
 [/^(\d) of 3 let go$/,m=>`Odpuszczone: ${m[1]} z 3`],
 [/^\+ (\d+) more$/,m=>`+ ${m[1]} więcej`],
 [/^For my appointment(.*)$/,m=>"Na moją wizytę"+m[1]],
 [/^For your (.+)$/,m=>"Dla "+(DOCDAT[m[1]]||DOCDAT[m[1].toLowerCase()]||m[1])],
 [/^Stress averaged ([\d.]+) out of 5 in your recent check-ins\. Mention how it affects you\.$/,m=>`Stres: średnio ${m[1]} na 5 w ostatnich wpisach. Powiedz, jak na ciebie wpływa.`],
 [/^(.+) averaged ([\d.]+) out of 5 in your recent check-ins\. Mention it\.$/,m=>`${t(m[1])||m[1]}: średnio ${m[2]} na 5 w ostatnich wpisach. Wspomnij o tym.`],
 [/^Your last (.+?) was (.+) \((.+?)\), (above|below) the lab’s range\. Ask what it means for you\.$/,m=>`Ostatni wynik ${t(m[1])||m[1]}: ${m[2]} (${m[3]}), ${m[4]==="above"?"powyżej":"poniżej"} zakresu laboratorium. Zapytaj, co to dla ciebie znaczy.`],
 [/^You noted on (.+?): “([\s\S]*)”$/,m=>`Twoja notatka z ${m[1]}: „${m[2]}”`],
 [/^You started (.+) on (.+?)\. Say how it has been since\.$/,m=>`${m[2]} zaczęto ${m[1]}. Powiedz, jak jest od tego czasu.`],
 [/^(\+ )?(\d+) other points? raised without a note$/,m=>`${m[1]||""}${m[2]} ${pl(+m[2],"inny punkt","inne punkty","innych punktów")} bez notatki`],
 [/^Last saved (.+)\. Everything you add in the tools saves here automatically\.$/,m=>`Ostatni zapis: ${m[1]}. Wszystko, co dodasz w narzędziach, zapisuje się tu automatycznie.`],
 [/^Your account \((.+)\)$/,m=>`Twoje konto (${m[1]})`],
 [/^Moment (\d+): (.+)\. Reveal the story$/,m=>`Moment ${m[1]}: ${t(m[2])||m[2]}. Odkryj historię`],
 [/^MOMENT (\d+) · YEAR (.*)$/,m=>`MOMENT ${m[1]} · ROK ${m[2]}`],
 [/^(\d+)\. (.+)$/,m=>t(m[2])?`${m[1]}. ${t(m[2])}`:null],
 [/^Delete result from (.+)$/,m=>`Usuń wynik z ${m[1]}`],
 [/^outside (.+)$/,m=>`poza zakresem ${m[1]}`],[/^within (.+)$/,m=>`w zakresie ${m[1]}`],
 [/^In Common summary (.+)$/,m=>`Podsumowanie In Common ${m[1]}`],
 [/^(\d+) days? with a check-in \(1 = low, 5 = high\)$/,m=>`Dni z check-inem: ${m[1]} (1 = nisko, 5 = wysoko)`],
 [/^(\d+) days? logged \(1 = low, 5 = high\)$/,m=>`Dni z wpisem: ${m[1]} (1 = nisko, 5 = wysoko)`],
 [/^(.+): average (.+)$/,m=>t(m[1])?`${t(m[1])}: średnio ${m[2]}`:null],
 [/^(.+): (\d+)\/5$/,m=>t(m[1])?`${t(m[1])}: ${m[2]}/5`:null],
 [/^← (.+)$/,m=>t(m[1])?"← "+t(m[1]):null],[/^(.+) →$/,m=>t(m[1])?t(m[1])+" →":null],
 [/^(\d+) (day|days)$/,m=>`${m[1]} ${pl(+m[1],"dzień","dni","dni")}`],
];
const SUBS=[[" (lab range "," (zakres "],[", outside)",", poza zakresem)"],[" – ongoing"," – trwa"],["Note: ","Notatka: "]];
function tr(s){
  if(s==null)return null;
  const n=s.replace(/\s+/g," ").trim();if(!n||!/[A-Za-z]/.test(n))return null;
  let r=t(n);
  if(r==null)for(const [re,f] of P){const m=n.match(re);if(m){const v=f(m);if(v!=null){r=v;break;}}}
  if(r==null&&n.includes(" · ")){const parts=n.split(" · ");let hit=false;const out=parts.map(p=>{const v=t(p)??trP(p);if(v!=null){hit=true;return v;}return p;});if(hit)r=out.join(" · ");}
  if(r==null&&SUBS.some(([a])=>n.includes(a))){r=n;SUBS.forEach(([a,b])=>{r=r.split(a).join(b);});}
  if(r==null&&/\d\.\d/.test(n))r=n;
  if(r==null)return null;
  r=r.replace(/(\d)\.(\d)/g,"$1,$2");
  const lead=s.match(/^\s*/)[0],trail=s.match(/\s*$/)[0];
  return lead+r+trail;
}
function trP(p){for(const [re,f] of P){const m=p.match(re);if(m){const v=f(m);if(v!=null)return v;}}return null;}
window.__t=s=>tr(s)??s;

const SKIP="script,style,textarea,[data-noi18n],.leaflet-container,.place-list,.map-results";
const ATTRS=["placeholder","aria-label","title","alt"];
function doText(node){const p=node.parentElement;if(!p||p.closest(SKIP))return;const v=tr(node.nodeValue);if(v!=null&&v!==node.nodeValue)node.nodeValue=v;}
function doAttrs(el){if(el.closest("script,style,[data-noi18n],.leaflet-container,.place-list,.map-results"))return;for(const a of ATTRS){const o=el.getAttribute(a);if(o){const v=tr(o);if(v!=null&&v!==o)el.setAttribute(a,v);}}}
function walk(root){
  if(root.nodeType===3){doText(root);return;}
  if(root.nodeType!==1)return;
  doAttrs(root);root.querySelectorAll("*").forEach(doAttrs);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))doText(n);
}
const oc=window.confirm.bind(window),oa=window.alert.bind(window);
window.confirm=m=>oc(window.__t(m));window.alert=m=>oa(window.__t(m));
if(navigator.clipboard&&navigator.clipboard.writeText){const ow=navigator.clipboard.writeText.bind(navigator.clipboard);
  navigator.clipboard.writeText=txt=>ow(String(txt).split("\n").map(line=>{const m=line.match(/^(\s*(?:[•☐☑✓✔□■*–-]|\d+\.)?\s*)(.*)$/);const v=tr(m[2]);return v!=null?m[1]+v.trim():line;}).join("\n"));}

document.addEventListener("DOMContentLoaded",()=>{
  const tt=tr(document.title);if(tt)document.title=tt;
  walk(document.body);
  new MutationObserver(list=>{for(const m of list){
    if(m.type==="childList")m.addedNodes.forEach(walk);
    else if(m.type==="characterData")doText(m.target);
    else if(m.type==="attributes")doAttrs(m.target);
  }}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
});
})();
