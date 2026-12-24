// Pořadí = číslo dárku (první má QR kód č. 1, druhý č. 2, ...).
// spravne = číslo správné možnosti (1 až 4)
const DARKY = [
  // Dárek č. 1
  {
    otazka: "Jak se jmenovala chalupa, ve které jsme byli ubytovaní ve Sněžném?",
    moznosti: ["U Lišky Bystroušky", "U Myšáka", "U Lišáka", "U Medvěda"],
    spravne: 3,
    komu: "Miky",
  },
  // Dárek č. 2
  {
    otazka: "Jak se jmenuje hospoda, ve které mají nejlepší řízky?",
    moznosti: ["Restaurace U Bětky", "Restaurace Slavoňov", "Hospoda U Nováků", "Hospoda U Jitky"],
    spravne: 1,
    komu: "Bety",
  },
  // Dárek č. 3
  {
    otazka: "Jak se jmenuje hrad, který jsme navštívili s domškoláky tento podzim?",
    moznosti: ["Špilberk", "Veveří", "Karlík", "Karlštejn"],
    spravne: 4,
    komu: "Bety",
  },
  // Dárek č. 4
  {
    otazka: "Jaké divadelní představení jsme viděli jako poslední?",
    moznosti: ["Mladý Frankenstein", "Postřižiny", "Kurýr má zpoždění", "Hotel Modrá hvězda"],
    spravne: 2,
    komu: "Rodina",
  },
  // Dárek č. 5
  {
    otazka: "Co měl rád Albert ze hry Kurýr má zpoždění?",
    moznosti: ["Kuny", "Loutky", "Černou kávu", "Písničky z divadla Semafor"],
    spravne: 4,
    komu: "Petr",
  },
  // Dárek č. 6
  {
    otazka: "Jak se jmenuje čaj, který si objednávají Bety a Bibi v čajovně?",
    moznosti: ["Pouštní oáza", "Saharské osvěžení", "Ovocná slast", "Tropický ostrov"],
    spravne: 1,
    komu: "Miky",
  },
  // Dárek č. 7
  {
    otazka: "Jak se jmenuje poslední díl Dogmana?",
    moznosti: ["Červený hafan", "Fialový pes", "Šarlatový rafan", "Purpurový čumák"],
    spravne: 3,
    komu: "Miky",
  },
  // Dárek č. 8
  {
    otazka: "Jaký předmět jsme ztratili na výletě na Valdštejn?",
    moznosti: ["Lahev", "Botu", "Oběd", "Kalhoty"],
    spravne: 2,
    komu: "Bety",
  },
  // Dárek č. 9
  {
    otazka: "Za jakým zvířetem jsme jeli do zoo v Plzni?",
    moznosti: ["Bercoun", "Pásovec", "Panda", "Tygr"],
    spravne: 1,
    komu: "Bety",
  },
  // Dárek č. 10
  {
    otazka: "Kde najdeme značku „Pozor, Chotci“?",
    moznosti: ["Centrum Kutné Hory", "Nové Dvory", "Zoo Jihlava", "Zámek Kačina"],
    spravne: 4,
    komu: "Miky",
  },
  // Dárek č. 11
  {
    otazka: "Který sport se učil Miky u Báry?",
    moznosti: ["Vybíjenou", "Baseball", "Rugby", "Basketbal"],
    spravne: 2,
    komu: "Rodina",
  },
  // Dárek č. 12
  {
    otazka: "Kde se koná tradiční vojenský závod v srpnu?",
    moznosti: ["Hradec Králové", "Týnec nad Labem", "Zebín", "Čáslav"],
    spravne: 3,
    komu: "Bety",
  },
  // Dárek č. 13
  {
    otazka: "Co jsme sledovali v srpnu s tetou a strejdou?",
    moznosti: ["Rovnodennost", "Kometu", "Zatmění Měsíce", "Částečné zatmění Slunce"],
    spravne: 4,
    komu: "Miky",
  },
  // Dárek č. 14
  {
    otazka: "Co si nesmí nikdo zapomenout koupit v Hukvaldech?",
    moznosti: ["Štrúdl", "Frgály", "Langoše", "Řízky"],
    spravne: 2,
    komu: "Miky",
  },
  // Dárek č. 15
  {
    otazka: "Kolik let je dohromady Samčovi a Amélce?",
    moznosti: ["22", "18", "20", "100"],
    spravne: 3,
    komu: "Bety",
  },
  // Dárek č. 16
  {
    otazka: "Kolik nohou má dohromady celá rodina Hradeckých (bez zvířat)?",
    moznosti: ["12", "24", "13", "48"],
    spravne: 1,
    komu: "Bety a Miky",
  },
  // Dárek č. 17
  {
    otazka: "Co znamená zkratka P&P?",
    moznosti: ["Panda a pes", "Plameňák a ptakopysk", "Pravítko a papír", "Písmo a pravda"],
    spravne: 4,
    komu: "Bety",
  },
  // Dárek č. 18
  {
    otazka: "Jak se jmenuje křestním jménem pan Nepejchal?",
    moznosti: ["Ron", "Jakub", "Samvěd", "Albert"],
    spravne: 2,
    komu: "Petr",
  },
  // Dárek č. 19
  {
    otazka: "Jaké je rodné jméno Molly?",
    moznosti: ["Daenorra ze Západních Úval", "Dáreček ze Sulovic", "Daenorra Loose Rapa Noi", "Vaiana z Motunui"],
    spravne: 3,
    komu: "Bety",
  },
  // Dárek č. 20
  {
    otazka: "Jaké zvíře leze návštěvníkům nad hlavami v Zoo Jihlava?",
    moznosti: ["Lenochod", "Ovce", "Opice", "Varan"],
    spravne: 1,
    komu: "Miky",
  },
  // Dárek č. 21
  {
    otazka: "Kterou z těchto památek jsme nenavštívili?",
    moznosti: ["Středověký důl", "Větřkovická přehrada", "Lom Velká Amerika", "Zoo Dvůr Králové"],
    spravne: 4,
    komu: "Miky",
  },
  // Dárek č. 22
  {
    otazka: "Jaké zvíře jsme si chtěli odvézt jako suvenýr z dovolené v Beskydech?",
    moznosti: ["Dřevěný medvěd", "Velký nafukovací čáp", "Gumová kačenka", "Vycpaný bobr"],
    spravne: 2,
    komu: "Rodina",
  },
  // Dárek č. 23
  {
    otazka: "Jak se jmenuje vojenská pevnost, kterou jste navštívili s babičkou a dědou?",
    moznosti: ["Pevnost Boyard", "Helmův žleb", "Stachelberg", "Strašakbert"],
    spravne: 3,
    komu: "Rodina",
  },
];
