/*
 * FOTOREPORTAŻE KOŁA NAUKOWEGO HYDROTECH
 * --------------------------------------
 * Każdy reportaż to jeden blok { ... } na liście poniżej.
 *
 * Jak dodać nowy reportaż:
 *  1. Skopiuj cały blok jednego reportażu (od { do },) i wklej na początku listy.
 *  2. Zmień "id" na unikalną nazwę bez polskich znaków i spacji, np. "zapora-klimkowka".
 *  3. Utwórz folder zdjecia/<id>/ i wrzuć do niego zdjęcia (np. 01.jpg, 02.jpg ...).
 *     (opcjonalnie) Mniejsze kopie (ok. 800 px) wrzuć do zdjecia/<id>/min/ pod tymi samymi nazwami
 *     i dodaj miniatury: true – galeria będzie się ładować dużo szybciej.
 *  4. W "zdjecia" wpisz nazwy plików i podpisy. Pierwsze zdjęcie (lub to wskazane w "okladka") jest okładką.
 *  5. Usuń linijkę demo: true (jeśli ją skopiowałeś).
 *
 * "typy" – dowolne z: zapora, zbiornik, jaz, sluza, elektrownia, wal (patrz data/config.js)
 * "wspolrzedne" – [szerokość, długość] geograficzna, np. skopiowane z Google Maps / OpenStreetMap
 * "data" – data wyjazdu w formacie RRRR-MM-DD
 *
 * "zrodla" – (opcjonalnie) lista źródeł danych technicznych: { nazwa: "...", url: "..." }
 *
 * UWAGA: dane techniczne Stopnia Wodnego Kościuszko pochodzą z Wikipedii – warto je potwierdzić
 * u zarządcy obiektu (Wody Polskie). Ostatni akapit relacji to szkic do poprawienia przez uczestników.
 */
window.HYDROTECH_REPORTAZE = [
  {
    id: "stopien-kosciuszko",
    tytul: "Stopień Wodny Kościuszko",
    podtytul: "Jaz, śluza i elektrownia na Wiśle pod mostem autostrady A4",
    typy: ["jaz", "sluza", "elektrownia"],
    rzeka: "Wisła",
    miejscowosc: "Kryspinów (gm. Liszki)",
    wojewodztwo: "małopolskie",
    wspolrzedne: [50.0308, 19.8192],
    data: "2026-11-28",
    autorzy: ["Zespół HYDROTECH"],
    lead:
      "Stopień wodny na Wiśle tuż przy zachodniej granicy Krakowa – z jazem, śluzą komorową, przepławką dla ryb i małą elektrownią wodną.",
    tresc: [
      "Stopień Wodny Kościuszko oddano do użytku w 1990 roku. Leży w gminie Liszki, przy zachodniej granicy Krakowa, i jest jednym z elementów kaskady Górnej Wisły – powyżej znajduje się stopień Łączany, a poniżej stopień Dąbie.",
      "W skład stopnia wchodzą: trójprzęsłowy jaz o przęsłach szerokości 32 m, śluza komorowa o długości 190 m i szerokości 12 m, zapora ziemna, sterownia, przepławka dla ryb oraz mała elektrownia wodna o mocy ok. 3 MW. Nad stopniem przebiega most zachodniej obwodnicy Krakowa w ciągu autostrady A4.",
      "Tuż poniżej stopnia znajduje się krakowski tor kajakarstwa górskiego, a przez śluzę prowadzi trasa tramwaju wodnego z centrum Krakowa do Tyńca.",
      "Pojechaliśmy tam 28 listopada 2026 r., zaraz po pierwszym śniegu. Zaczęliśmy przy sterowni i torze kajakarstwa górskiego Kolna, na którym mimo zimy trenowali kajakarze. Potem przeszliśmy wałem nad Wisłą do wylotów elektrowni wodnej i na teren śluzy, gdzie z bliska oglądaliśmy klapy zwrotne na wylotach, hydrauliczne mechanizmy napędowe zamknięć, kraty i zapas belek zamknięć remontowych. Z kładki przy moście autostrady A4 zobaczyliśmy z góry wrota wsporne śluzy, filary jazu i kanał podejściowy, a na koniec wróciliśmy koroną wału i zrobiliśmy wspólne zdjęcie na schodach."
    ],
    parametry: {
      "Rzeka": "Wisła",
      "Oddanie do użytku": "1990",
      "Jaz": "3 przęsła × 32 m",
      "Śluza (dł. × szer.)": "190 × 12 m",
      "Spad": "4,4 m",
      "Elektrownia wodna": "ok. 3 MW",
      "Pozostałe elementy": "zapora ziemna, przepławka, sterownia"
    },
    zrodla: [
      { nazwa: "Wikipedia – Stopień Wodny Kościuszko", url: "https://pl.wikipedia.org/wiki/Stopie%C5%84_Wodny_Ko%C5%9Bciuszko" }
    ],
    okladka: 0,
    miniatury: true,
    zdjecia: [
      { plik: "IMG_4129.jpg", opis: "Sterownia śluzy i kratownicowe kładki – w tle most autostrady A4" },
      { plik: "IMG_4131.jpg", opis: "Budynek sterowni z bliska" },
      { plik: "IMG_4132.jpg", opis: "Zabudowania stopnia i stalowe kładki kratownicowe" },
      { plik: "IMG_4133.jpg", opis: "Budynek technologiczny stopnia z kratownicowymi kładkami" },
      { plik: "IMG_4136.jpg", opis: "Wyloty zamknięte klapami zwrotnymi" },
      { plik: "IMG_4137.jpg", opis: "Klapy zwrotne na wylotach – ujęcie z bliska" },
      { plik: "IMG_4138.jpg", opis: "Tor kajakarstwa górskiego poniżej stopnia" },
      { plik: "IMG_4140.jpg", opis: "Tor kajakarstwa górskiego – widok wzdłuż kanału" },
      { plik: "IMG_4142.jpg", opis: "Bramki slalomowe na torze kajakowym" },
      { plik: "IMG_4144.jpg", opis: "Tor kajakarstwa górskiego z trybunami" },
      { plik: "IMG_4145.jpg", opis: "Barka i maszyny przy nabrzeżu na Wiśle" },
      { plik: "IMG_4147.jpg", opis: "Barki zacumowane przy brzegu Wisły" },
      { plik: "IMG_4148.jpg", opis: "Barki i urządzenia przeładunkowe na brzegu Wisły" },
      { plik: "IMG_4149.jpg", opis: "Barki przy brzegu Wisły – zimowy widok na dolinę" },
      { plik: "IMG_4151.jpg", opis: "Słupek z napisem „Tor kajakowy”" },
      { plik: "IMG_4153.jpg", opis: "Słupek z napisem „Tor kajakowy” nad Wisłą" },
      { plik: "IMG_4154.jpg", opis: "Zejście do wody z polerem cumowniczym" },
      { plik: "IMG_4157.jpg", opis: "Tor kajakarstwa górskiego i trybuny pod śniegiem" },
      { plik: "IMG_4159.jpg", opis: "Spacer wałem wzdłuż toru kajakowego – w tle most autostrady A4" },
      { plik: "IMG_4160.jpg", opis: "Uczestnicy wyjazdu na wale przeciwpowodziowym między torem a Wisłą" },
      { plik: "IMG_4161.jpg", opis: "Przestrzenny napis „Kraków” na wale nad Wisłą" },
      { plik: "IMG_4162.jpg", opis: "Napis „Małopolska” przy torze kajakowym" },
      { plik: "IMG_4168.jpg", opis: "Trening na torze kajakarstwa górskiego – spieniona woda za przeszkodami" },
      { plik: "IMG_4170.jpg", opis: "Kanadyjkarz między bramkami pod mostkiem toru" },
      { plik: "IMG_4176.jpg", opis: "Slalom w spienionym nurcie toru kajakowego" },
      { plik: "IMG_4178.jpg", opis: "Hangar i pomosty startowe toru kajakowego" },
      { plik: "IMG_4195.jpg", opis: "Kajaki slalomowe pod śniegiem na stojaku" },
      { plik: "IMG_4215.jpg", opis: "Wyloty elektrowni wodnej – w tle most autostrady A4" },
      { plik: "IMG_4223.jpg", opis: "Hermetyczne drzwi i schody w ścianie śluzy" },
      { plik: "IMG_4226.jpg", opis: "Kładka nad wylotami z klapami zwrotnymi – widok z góry" },
      { plik: "IMG_4230.jpg", opis: "Korona śluzy i składowisko belek zamknięć – w tle most autostrady A4" },
      { plik: "IMG_4232.jpg", opis: "Drewniane belki zamknięć remontowych składowane pod wiatą" },
      { plik: "IMG_4236.jpg", opis: "Tablica „Dbaj o środowisko naturalne – nie zanieczyszczaj rzeki Wisły”" },
      { plik: "IMG_4239.jpg", opis: "Hydrauliczne mechanizmy napędowe nad betonowymi komorami" },
      { plik: "IMG_4243.jpg", opis: "Kontener na zanieczyszczenia przy betonowym przelocie" },
      { plik: "IMG_4245.jpg", opis: "Wąski przelot między betonowymi komorami" },
      { plik: "IMG_4248.jpg", opis: "Kładka i hydrauliczne mechanizmy napędowe zamknięć" },
      { plik: "IMG_4253.jpg", opis: "Krata osłonowa przy wlocie – widok z kładki w dół" },
      { plik: "IMG_4257.jpg", opis: "Kanał przy śluzie pod mostem autostrady A4" },
      { plik: "IMG_4266.jpg", opis: "Most autostrady A4 nad kanałem – tablice „Zakaz kąpieli”" },
      { plik: "IMG_4267.jpg", opis: "Most autostrady A4 nad stopniem wodnym – szeroki widok" },
      { plik: "IMG_4276.jpg", opis: "Most A4 i budowle stopnia widziane z wału" },
      { plik: "IMG_4279.jpg", opis: "Uczestnicy wyjazdu w drodze na kładkę przy moście A4" },
      { plik: "IMG_4290.jpg", opis: "Widok z kładki przy moście A4 na budowle stopnia" },
      { plik: "IMG_4295.jpg", opis: "Obserwacja stopnia z kładki przy moście A4" },
      { plik: "IMG_4299.jpg", opis: "Budowla z zamknięciami i mechanizmami napędowymi – widok z mostu" },
      { plik: "IMG_4303.jpg", opis: "Dalby cumownicze i ścianka prowadząca w kanale podejściowym" },
      { plik: "IMG_4306.jpg", opis: "Pomost z kratami na murze rozdzielającym – widok z kładki" },
      { plik: "IMG_4310.jpg", opis: "Kraty pomostu z bliska" },
      { plik: "IMG_4323.jpg", opis: "Wisła i ściana prowadząca śluzy – w tle tor kajakowy" },
      { plik: "IMG_4335.jpg", opis: "Filar jazu i przelew nad zamknięciem – widok z kładki" },
      { plik: "IMG_4343.jpg", opis: "Sterownia śluzy pod mostem autostrady A4" },
      { plik: "IMG_4353.jpg", opis: "Tablica „Śluza Kościuszko” na budynku sterowni" },
      { plik: "IMG_4362.jpg", opis: "Kanał podejściowy śluzy – w oddali klasztor kamedułów na Bielanach" },
      { plik: "IMG_4365.jpg", opis: "Wrota wsporne śluzy pod mostem autostrady A4" },
      { plik: "IMG_4367.jpg", opis: "Stalowe wrota wsporne śluzy z bliska" },
      { plik: "IMG_4370.jpg", opis: "Sygnalizacja świetlna i żurawik przy głowie śluzy" },
      { plik: "IMG_4373.jpg", opis: "Głowa śluzy z wrotami i placem obsługi" },
      { plik: "IMG_4407.jpg", opis: "Hala toru kajakowego – w tle klasztor kamedułów na Bielanach" },
      { plik: "IMG_4420.jpg", opis: "Budowla z mechanizmami napędowymi – widok z wału" },
      { plik: "IMG_4425.jpg", opis: "Zaśnieżone pola w dolinie Wisły" },
      { plik: "IMG_4434.jpg", opis: "Korona wału przeciwpowodziowego – po lewej hala toru kajakowego" },
      { plik: "IMG_4446.jpg", opis: "Tor kajakowy nad Wisłą – widok z wału" },
      { plik: "IMG_4484.jpg", opis: "Tor kajakowy i kładka nad kanałem – widok z wału" },
      { plik: "IMG_4491.jpg", opis: "Uczestnicy wyjazdu na schodach wału przy stopniu" },
      { plik: "IMG_4495.jpg", opis: "Ekipa wyjazdu – zdjęcie z bliska" },
      { plik: "IMG_4498.jpg", opis: "Ekipa wyjazdu w drugim składzie" }
    ]
  }
];
