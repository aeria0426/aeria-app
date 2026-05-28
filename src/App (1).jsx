import { useState, useEffect, useRef } from "react";
import {
  Sun, Cloud, CloudRain, CloudSnow, Waves, Mountain, Trees,
  MapPin, Navigation, Sparkles, ChevronDown, ChevronUp,
  Search, Thermometer, Droplets, Clock, ArrowRight, Globe
} from "lucide-react";

// ═══════════════════════════════════════════════════════════════
// 🌍 SYSTÈME I18N — 12 LANGUES + SLOGANS CULTURELS SUR-MESURE
// ═══════════════════════════════════════════════════════════════
const LANGUAGES = {
  fr: {
    flag: "🇫🇷", name: "Français",
    slogan: "La vie est trop belle pour rester sous la pluie.",
    tagline: "Trouvez le beau temps près de chez vous",
    hero_title: "Il pleut chez vous ?",
    hero_sub: "Le soleil est peut-être à quelques minutes d'ici.",
    hero_desc: "Aéria analyse la météo autour de vous en temps réel et vous guide vers le beau temps le plus proche.",
    search_placeholder: "Entrez votre ville ou adresse…",
    search_btn: "Chercher",
    gps_btn: "Utiliser ma position GPS",
    radius_label: "Rayon de recherche",
    radius_unit: "km",
    radius_hint: "≈ {min} min en voiture",
    radius_labels: { 15: "À côté", 35: "Tout près", 50: "Pas loin", 75: "Une vraie sortie", 100: "L'aventure" },
    loading_steps: ["📡 Relevé météo au départ…","🌍 Sondage des alentours…","📍 Identification des spots…","✨ Calcul des meilleures options…"],
    origin_label: "Météo actuelle à votre départ",
    results_title: "Les meilleures destinations",
    score_label: "sur 100",
    more_info: "Plus d'infos & itinéraire",
    less_info: "Moins d'infos",
    maps_btn: "Obtenir l'itinéraire Google Maps",
    temp_max: "Température max",
    wind_label: "Vent",
    sun_label: "Ensoleillement",
    rain_label: "Précipitations",
    better_than: "pts vs départ",
    terrain: { coast: "Plage & baignade", hiking: "Rando & nature", food: "Terrasse & gastronomie", culture: "Ville & culture", view: "Vue & panorama", family: "Famille & loisirs", mountain: "Rando & nature", countryside: "Famille & loisirs" },
    terrain_tag: { coast: "Mer, lac, baignade", hiking: "Forêts, sentiers, parcs", food: "Restos, bars, cafés", culture: "Vieille ville, musées", view: "Points de vue, photos", family: "Parcs, plans d'eau, enfants", mountain: "Forêts, sentiers, parcs", countryside: "Parcs, plans d'eau, enfants" },
    score_words: ["Déconseillé","Passable","Très bien","Excellent"],
    partner_label: "PARTENAIRE",
    partners: [
      { text: "🏨 Hôtels & hébergements — Réservez au soleil", cta: "Voir les offres", color: "#1E3A5F" },
      { text: "🚗 Location de voiture — À partir de 29€/jour", cta: "Comparer", color: "#14532D" },
      { text: "🍽️ Restaurants près de chez vous", cta: "Découvrir", color: "#7C2D12" },
    ],
    how_title: "Comment ça marche ?",
    how_desc: "Entrez votre ville ou activez le GPS, choisissez le rayon, et découvrez où le soleil vous attend !",
    steps: [
      { e:"📍", t:"Votre point de départ.", d:"Saisissez votre ville ou activez la géolocalisation. Aéria identifie votre position en un instant." },
      { e:"🎚️", t:"Définissez votre rayon de recherche.", d:"De 10 à 80 kilomètres : déterminez la distance que vous êtes prêt à parcourir." },
      { e:"🎯", t:"Découvrez vos destinations.", d:"Les cinq meilleurs spots ensoleillés, classés par qualité du ciel et accompagnés de leur itinéraire." },
    ],
    cta_final: "Le mauvais temps n'existe pas.",
    cta_sub: "Seulement la mauvaise destination.",
    cta_signature: "Aéria · La météo en mouvement",
    cta_btn: "Trouver le soleil",
    error_msg: "Impossible de récupérer les données. Vérifiez votre connexion.",
    city_not_found: "Ville introuvable. Essayez autrement.",
  },

  en: {
    flag: "🇬🇧", name: "English",
    slogan: "Because life's too short to spend indoors when sunshine is just around the corner.",
    tagline: "Find sunny weather near you",
    hero_title: "Raining outside?",
    hero_sub: "Blue skies might be just minutes away.",
    hero_desc: "Aéria scans the weather around you in real time and navigates you straight to the nearest sunshine.",
    search_placeholder: "Enter your city or address…",
    search_btn: "Search",
    gps_btn: "Use my GPS location",
    radius_label: "Search radius",
    radius_unit: "km",
    radius_hint: "≈ {min} min drive",
    radius_labels: { 15: "Right next door", 35: "Very close", 50: "Not too far", 75: "A real outing", 100: "The adventure" },
    loading_steps: ["📡 Reading local weather…","🌍 Scanning the surroundings…","📍 Identifying sunny spots…","✨ Ranking your best options…"],
    origin_label: "Current weather at your location",
    results_title: "Today's best destinations",
    score_label: "out of 100",
    more_info: "More details & directions",
    less_info: "Less details",
    maps_btn: "Get directions on Google Maps",
    temp_max: "Max temperature",
    wind_label: "Wind",
    sun_label: "Sunshine",
    rain_label: "Rainfall",
    better_than: "pts vs origin",
    terrain: { coast: "Beach & swim", hiking: "Hiking & nature", food: "Dining & terraces", culture: "City & culture", view: "Views & panorama", family: "Family & leisure", mountain: "Hiking & nature", countryside: "Family & leisure" },
    terrain_tag: { coast: "Sea, lake, swimming", hiking: "Forests, trails, parks", food: "Restaurants, bars, cafés", culture: "Old town, museums", view: "Viewpoints, photos", family: "Parks, lakes, kids", mountain: "Forests, trails, parks", countryside: "Parks, lakes, kids" },
    score_words: ["Avoid","Acceptable","Very good","Excellent"],
    partner_label: "PARTNER",
    partners: [
      { text: "🏨 Hotels & B&Bs — Book your sunny getaway", cta: "Browse deals", color: "#1E3A5F" },
      { text: "🚗 Car rental — From £25/day", cta: "Compare", color: "#14532D" },
      { text: "🍽️ Local restaurants near your destination", cta: "Discover", color: "#7C2D12" },
    ],
    how_title: "How does it work?",
    how_desc: "Enter your city or use GPS, choose your range, and discover where the sun is waiting for you!",
    steps: [
      { e:"📍", t:"Set your starting point.", d:"Enter your city or enable geolocation. Aéria identifies your position instantly." },
      { e:"🎚️", t:"Define your search radius.", d:"From 10 to 80 kilometers: choose the distance you're willing to travel." },
      { e:"🎯", t:"Discover your destinations.", d:"The five best sunny spots, ranked by sky quality and shown with direct directions." },
    ],
    cta_final: "There is no such thing as bad weather.",
    cta_sub: "Only the wrong destination.",
    cta_signature: "Aéria · Weather in motion",
    cta_btn: "Find the sun",
    error_msg: "Unable to fetch weather data. Please check your connection.",
    city_not_found: "City not found. Please try again.",
  },

  de: {
    flag: "🇩🇪", name: "Deutsch",
    slogan: "Schlechtes Wetter gibt es nicht — nur den falschen Ort.",
    tagline: "Finden Sie gutes Wetter in Ihrer Nähe",
    hero_title: "Regnet es bei Ihnen?",
    hero_sub: "Die Sonne scheint vielleicht nur wenige Minuten entfernt.",
    hero_desc: "Aéria analysiert das Wetter um Sie herum in Echtzeit und führt Sie direkt zum nächsten Sonnenschein.",
    search_placeholder: "Stadt oder Adresse eingeben…",
    search_btn: "Suchen",
    gps_btn: "Meinen GPS-Standort verwenden",
    radius_label: "Suchradius",
    radius_unit: "km",
    radius_hint: "≈ {min} Min. Fahrt",
    radius_labels: { 15: "Gleich nebenan", 35: "Sehr nah", 50: "Nicht weit", 75: "Ein echter Ausflug", 100: "Das Abenteuer" },
    loading_steps: ["📡 Wetterdaten werden abgerufen…","🌍 Umgebung wird gescannt…","📍 Sonnige Orte werden identifiziert…","✨ Beste Optionen werden berechnet…"],
    origin_label: "Aktuelles Wetter an Ihrem Standort",
    results_title: "Die besten Ziele heute",
    score_label: "von 100",
    more_info: "Mehr Details & Route",
    less_info: "Weniger Details",
    maps_btn: "Route auf Google Maps öffnen",
    temp_max: "Höchsttemperatur",
    wind_label: "Wind",
    sun_label: "Sonnenschein",
    rain_label: "Niederschlag",
    better_than: "Pkt. besser als Abfahrt",
    terrain: { coast: "Strand & Baden", hiking: "Wandern & Natur", food: "Essen & Terrassen", culture: "Stadt & Kultur", view: "Aussicht & Panorama", family: "Familie & Freizeit", mountain: "Wandern & Natur", countryside: "Familie & Freizeit" },
    terrain_tag: { coast: "Meer, See, Schwimmen", hiking: "Wälder, Pfade, Parks", food: "Restaurants, Bars, Cafés", culture: "Altstadt, Museen", view: "Aussichtspunkte, Fotos", family: "Parks, Seen, Kinder", mountain: "Wälder, Pfade, Parks", countryside: "Parks, Seen, Kinder" },
    score_words: ["Nicht empfohlen","Akzeptabel","Sehr gut","Ausgezeichnet"],
    partner_label: "PARTNER",
    partners: [
      { text: "🏨 Hotels & Ferienwohnungen — Buchen Sie in der Sonne", cta: "Angebote ansehen", color: "#1E3A5F" },
      { text: "🚗 Mietwagen — Ab 29€/Tag", cta: "Vergleichen", color: "#14532D" },
      { text: "🍽️ Lokale Restaurants in Ihrer Nähe", cta: "Entdecken", color: "#7C2D12" },
    ],
    how_title: "Wie funktioniert das?",
    how_desc: "Geben Sie Ihre Stadt ein oder nutzen Sie GPS, wählen Sie den Radius und entdecken Sie, wo die Sonne wartet!",
    steps: [
      { e:"📍", t:"Ihr Ausgangspunkt.", d:"Geben Sie Ihre Stadt ein oder aktivieren Sie die Geolokalisierung. Aéria erkennt Ihren Standort sofort." },
      { e:"🎚️", t:"Definieren Sie Ihren Suchradius.", d:"Von 10 bis 80 Kilometer: bestimmen Sie die Entfernung, die Sie zurücklegen möchten." },
      { e:"🎯", t:"Entdecken Sie Ihre Reiseziele.", d:"Die fünf besten sonnigen Orte, geordnet nach Himmelsqualität und mit direkter Route." },
    ],
    cta_final: "Schlechtes Wetter gibt es nicht.",
    cta_sub: "Nur das falsche Ziel.",
    cta_signature: "Aéria · Das Wetter in Bewegung",
    cta_btn: "Die Sonne finden",
    error_msg: "Wetterdaten konnten nicht geladen werden. Bitte Verbindung prüfen.",
    city_not_found: "Stadt nicht gefunden. Bitte erneut versuchen.",
  },

  es: {
    flag: "🇪🇸", name: "Español",
    slogan: "El sol no desaparece. Solo cambia de dirección. Síguelo.",
    tagline: "Encuentra buen tiempo cerca de ti",
    hero_title: "¿Llueve en tu ciudad?",
    hero_sub: "El sol puede estar a solo unos minutos de distancia.",
    hero_desc: "Aéria analiza el tiempo a tu alrededor en tiempo real y te guía hacia el sol más cercano.",
    search_placeholder: "Introduce tu ciudad o dirección…",
    search_btn: "Buscar",
    gps_btn: "Usar mi ubicación GPS",
    radius_label: "Radio de búsqueda",
    radius_unit: "km",
    radius_hint: "≈ {min} min en coche",
    radius_labels: { 15: "Muy cerca", 35: "Cerca", 50: "No muy lejos", 75: "Una salida real", 100: "La aventura" },
    loading_steps: ["📡 Leyendo el tiempo local…","🌍 Escaneando los alrededores…","📍 Identificando los mejores spots…","✨ Calculando las mejores opciones…"],
    origin_label: "Tiempo actual en tu ubicación",
    results_title: "Los mejores destinos de hoy",
    score_label: "sobre 100",
    more_info: "Más detalles & ruta",
    less_info: "Menos detalles",
    maps_btn: "Cómo llegar en Google Maps",
    temp_max: "Temperatura máxima",
    wind_label: "Viento",
    sun_label: "Horas de sol",
    rain_label: "Precipitaciones",
    better_than: "pts vs origen",
    terrain: { coast: "Playa & baño", hiking: "Senderismo & naturaleza", food: "Comer & terrazas", culture: "Ciudad & cultura", view: "Vistas & panorama", family: "Familia & ocio", mountain: "Senderismo & naturaleza", countryside: "Familia & ocio" },
    terrain_tag: { coast: "Mar, lago, baño", hiking: "Bosques, senderos, parques", food: "Restaurantes, bares, cafés", culture: "Casco antiguo, museos", view: "Miradores, fotos", family: "Parques, lagos, niños", mountain: "Bosques, senderos, parques", countryside: "Parques, lagos, niños" },
    score_words: ["Desaconsejado","Aceptable","Muy bueno","Excelente"],
    partner_label: "SOCIO",
    partners: [
      { text: "🏨 Hoteles & casas rurales — Reserva bajo el sol", cta: "Ver ofertas", color: "#1E3A5F" },
      { text: "🚗 Alquiler de coches — Desde 25€/día", cta: "Comparar", color: "#14532D" },
      { text: "🍽️ Restaurantes locales cerca de tu destino", cta: "Descubrir", color: "#7C2D12" },
    ],
    how_title: "¿Cómo funciona?",
    how_desc: "Introduce tu ciudad o usa el GPS, elige el radio y descubre dónde te espera el sol.",
    steps: [
      { e:"📍", t:"Su punto de partida.", d:"Introduzca su ciudad o active la geolocalización. Aéria identifica su posición al instante." },
      { e:"🎚️", t:"Defina su radio de búsqueda.", d:"De 10 a 80 kilómetros: determine la distancia que está dispuesto a recorrer." },
      { e:"🎯", t:"Descubra sus destinos.", d:"Los cinco mejores lugares soleados, clasificados por calidad del cielo y con ruta directa." },
    ],
    cta_final: "El mal tiempo no existe.",
    cta_sub: "Solo el destino equivocado.",
    cta_signature: "Aéria · El clima en movimiento",
    cta_btn: "Encontrar el sol",
    error_msg: "No se pudieron obtener los datos. Comprueba tu conexión.",
    city_not_found: "Ciudad no encontrada. Inténtalo de nuevo.",
  },

  pt: {
    flag: "🇧🇷", name: "Português",
    slogan: "O sol nunca some. Ele só te espera um pouco mais longe.",
    tagline: "Encontre bom tempo perto de você",
    hero_title: "Está chovendo aí?",
    hero_sub: "O sol pode estar a apenas alguns minutos de você.",
    hero_desc: "Aéria analisa o tempo ao seu redor em tempo real e te leva direto para o sol mais próximo.",
    search_placeholder: "Digite sua cidade ou endereço…",
    search_btn: "Buscar",
    gps_btn: "Usar minha localização GPS",
    radius_label: "Raio de busca",
    radius_unit: "km",
    radius_hint: "≈ {min} min de carro",
    radius_labels: { 15: "Logo ali", 35: "Muito perto", 50: "Não longe", 75: "Um passeio real", 100: "A aventura" },
    loading_steps: ["📡 Lendo o tempo local…","🌍 Escaneando os arredores…","📍 Identificando os melhores spots…","✨ Calculando as melhores opções…"],
    origin_label: "Tempo atual na sua localização",
    results_title: "Os melhores destinos de hoje",
    score_label: "de 100",
    more_info: "Mais detalhes & rota",
    less_info: "Menos detalhes",
    maps_btn: "Como chegar no Google Maps",
    temp_max: "Temperatura máxima",
    wind_label: "Vento",
    sun_label: "Horas de sol",
    rain_label: "Precipitação",
    better_than: "pts vs origem",
    terrain: { coast: "Praia & banho", hiking: "Trilha & natureza", food: "Comer & terraços", culture: "Cidade & cultura", view: "Vistas & panorama", family: "Família & lazer", mountain: "Trilha & natureza", countryside: "Família & lazer" },
    terrain_tag: { coast: "Mar, lago, banho", hiking: "Florestas, trilhas, parques", food: "Restaurantes, bares, cafés", culture: "Centro histórico, museus", view: "Miradouros, fotos", family: "Parques, lagos, crianças", mountain: "Florestas, trilhas, parques", countryside: "Parques, lagos, crianças" },
    score_words: ["Evitar","Aceitável","Muito bom","Excelente"],
    partner_label: "PARCEIRO",
    partners: [
      { text: "🏨 Pousadas & hotéis — Reserve com sol garantido", cta: "Ver ofertas", color: "#1E3A5F" },
      { text: "🚗 Aluguel de carro — A partir de R$120/dia", cta: "Comparar", color: "#14532D" },
      { text: "🍽️ Restaurantes locais perto do seu destino", cta: "Descobrir", color: "#7C2D12" },
    ],
    how_title: "Como funciona?",
    how_desc: "Digite sua cidade ou use o GPS, escolha o raio e descubra onde o sol está te esperando!",
    steps: [
      { e:"📍", t:"Seu ponto de partida.", d:"Digite sua cidade ou ative a geolocalização. Aéria identifica sua posição instantaneamente." },
      { e:"🎚️", t:"Defina seu raio de busca.", d:"De 10 a 80 quilômetros: determine a distância que você está disposto a percorrer." },
      { e:"🎯", t:"Descubra seus destinos.", d:"Os cinco melhores lugares ensolarados, classificados pela qualidade do céu e com rota direta." },
    ],
    cta_final: "Mau tempo não existe.",
    cta_sub: "Apenas o destino errado.",
    cta_signature: "Aéria · O clima em movimento",
    cta_btn: "Encontrar o sol",
    error_msg: "Não foi possível obter os dados. Verifique sua conexão.",
    city_not_found: "Cidade não encontrada. Tente novamente.",
  },

  it: {
    flag: "🇮🇹", name: "Italiano",
    slogan: "La dolce vita non aspetta la pioggia. Il sole è già lì fuori.",
    tagline: "Trova il bel tempo vicino a te",
    hero_title: "Piove da te?",
    hero_sub: "Il sole potrebbe essere a pochi minuti di distanza.",
    hero_desc: "Aéria analizza il meteo intorno a te in tempo reale e ti guida verso il sole più vicino.",
    search_placeholder: "Inserisci la tua città o indirizzo…",
    search_btn: "Cerca",
    gps_btn: "Usa la mia posizione GPS",
    radius_label: "Raggio di ricerca",
    radius_unit: "km",
    radius_hint: "≈ {min} min in auto",
    radius_labels: { 15: "A due passi", 35: "Vicinissimo", 50: "Non lontano", 75: "Una vera gita", 100: "L'avventura" },
    loading_steps: ["📡 Lettura del meteo locale…","🌍 Scansione dei dintorni…","📍 Identificazione dei migliori spot…","✨ Calcolo delle migliori opzioni…"],
    origin_label: "Meteo attuale alla tua partenza",
    results_title: "Le migliori destinazioni di oggi",
    score_label: "su 100",
    more_info: "Più dettagli & percorso",
    less_info: "Meno dettagli",
    maps_btn: "Apri il percorso su Google Maps",
    temp_max: "Temperatura massima",
    wind_label: "Vento",
    sun_label: "Ore di sole",
    rain_label: "Precipitazioni",
    better_than: "pts vs partenza",
    terrain: { coast: "Spiaggia & nuoto", hiking: "Escursioni & natura", food: "Mangiare & terrazze", culture: "Città & cultura", view: "Vista & panorama", family: "Famiglia & svago", mountain: "Escursioni & natura", countryside: "Famiglia & svago" },
    terrain_tag: { coast: "Mare, lago, nuoto", hiking: "Boschi, sentieri, parchi", food: "Ristoranti, bar, caffè", culture: "Centro storico, musei", view: "Punti panoramici, foto", family: "Parchi, laghi, bambini", mountain: "Boschi, sentieri, parchi", countryside: "Parchi, laghi, bambini" },
    score_words: ["Da evitare","Accettabile","Molto buono","Eccellente"],
    partner_label: "PARTNER",
    partners: [
      { text: "🏨 Hotel & agriturismi — Prenota al sole", cta: "Vedi offerte", color: "#1E3A5F" },
      { text: "🚗 Noleggio auto — Da 29€/giorno", cta: "Confronta", color: "#14532D" },
      { text: "🍽️ Ristoranti locali vicino a te", cta: "Scopri", color: "#7C2D12" },
    ],
    how_title: "Come funziona?",
    how_desc: "Inserisci la tua città o usa il GPS, scegli il raggio e scopri dove ti aspetta il sole!",
    steps: [
      { e:"📍", t:"Il tuo punto di partenza.", d:"Inserisci la tua città o attiva la geolocalizzazione. Aéria identifica la tua posizione all'istante." },
      { e:"🎚️", t:"Definisci il tuo raggio di ricerca.", d:"Da 10 a 80 chilometri: stabilisci la distanza che sei disposto a percorrere." },
      { e:"🎯", t:"Scopri le tue destinazioni.", d:"I cinque migliori luoghi soleggiati, classificati per qualità del cielo e con itinerario diretto." },
    ],
    cta_final: "Il brutto tempo non esiste.",
    cta_sub: "Solo la destinazione sbagliata.",
    cta_signature: "Aéria · Il meteo in movimento",
    cta_btn: "Trovare il sole",
    error_msg: "Impossibile ottenere i dati. Controlla la connessione.",
    city_not_found: "Città non trovata. Riprova.",
  },

  nl: {
    flag: "🇳🇱", name: "Nederlands",
    slogan: "Regen? Prima. Maar twintig minuten rijden en het is droog.",
    tagline: "Vind mooi weer bij jou in de buurt",
    hero_title: "Regent het bij jou?",
    hero_sub: "De zon schijnt misschien al na enkele minuten rijden.",
    hero_desc: "Aéria scant het weer om je heen in realtime en navigeert je naar het dichtstbijzijnde zonnige plekje.",
    search_placeholder: "Voer je stad of adres in…",
    search_btn: "Zoeken",
    gps_btn: "Gebruik mijn GPS-locatie",
    radius_label: "Zoekradius",
    radius_unit: "km",
    radius_hint: "≈ {min} min rijden",
    radius_labels: { 15: "Vlakbij", 35: "Heel dichtbij", 50: "Niet ver", 75: "Een echte uitstap", 100: "Het avontuur" },
    loading_steps: ["📡 Lokaal weer ophalen…","🌍 Omgeving scannen…","📍 Zonnige plekken identificeren…","✨ Beste opties berekenen…"],
    origin_label: "Huidig weer op jouw locatie",
    results_title: "De beste bestemmingen van vandaag",
    score_label: "van 100",
    more_info: "Meer details & route",
    less_info: "Minder details",
    maps_btn: "Route openen in Google Maps",
    temp_max: "Maximale temperatuur",
    wind_label: "Wind",
    sun_label: "Zonneschijn",
    rain_label: "Neerslag",
    better_than: "pts vs vertrekpunt",
    terrain: { coast: "Strand & zwemmen", hiking: "Wandelen & natuur", food: "Eten & terrassen", culture: "Stad & cultuur", view: "Uitzicht & panorama", family: "Familie & vrije tijd", mountain: "Wandelen & natuur", countryside: "Familie & vrije tijd" },
    terrain_tag: { coast: "Zee, meer, zwemmen", hiking: "Bossen, paden, parken", food: "Restaurants, bars, cafés", culture: "Oude stad, musea", view: "Uitzichtpunten, foto's", family: "Parken, meren, kinderen", mountain: "Bossen, paden, parken", countryside: "Parken, meren, kinderen" },
    score_words: ["Niet aan te raden","Acceptabel","Zeer goed","Uitstekend"],
    partner_label: "PARTNER",
    partners: [
      { text: "🏨 Hotels & vakantiehuizen — Boek in de zon", cta: "Bekijk aanbiedingen", color: "#1E3A5F" },
      { text: "🚗 Auto huren — Vanaf €29/dag", cta: "Vergelijken", color: "#14532D" },
      { text: "🍽️ Lokale restaurants bij jou in de buurt", cta: "Ontdekken", color: "#7C2D12" },
    ],
    how_title: "Hoe werkt het?",
    how_desc: "Voer je stad in of gebruik GPS, kies je radius en ontdek waar de zon op je wacht!",
    steps: [
      { e:"📍", t:"Uw vertrekpunt.", d:"Voer uw stad in of activeer de geolocatie. Aéria identificeert uw locatie in een oogwenk." },
      { e:"🎚️", t:"Bepaal uw zoekradius.", d:"Van 10 tot 80 kilometer: kies de afstand die u bereid bent af te leggen." },
      { e:"🎯", t:"Ontdek uw bestemmingen.", d:"De vijf mooiste zonnige plekken, gerangschikt op luchtkwaliteit en met directe routebeschrijving." },
    ],
    cta_final: "Slecht weer bestaat niet.",
    cta_sub: "Alleen de verkeerde bestemming.",
    cta_signature: "Aéria · Het weer in beweging",
    cta_btn: "Vind de zon",
    error_msg: "Kan geen weerdata ophalen. Controleer je verbinding.",
    city_not_found: "Stad niet gevonden. Probeer opnieuw.",
  },

  ja: {
    flag: "🇯🇵", name: "日本語",
    slogan: "雨の日でも、20分先には青空がある。",
    tagline: "近くの晴れ間を見つけよう",
    hero_title: "今、雨が降っていますか？",
    hero_sub: "もしかしたら、数分先には晴れているかもしれません。",
    hero_desc: "Aériaはリアルタイムで周辺の天気を分析し、最寄りの晴れスポットへ案内します。",
    search_placeholder: "都市または住所を入力…",
    search_btn: "検索",
    gps_btn: "現在地を使用する",
    radius_label: "検索範囲",
    radius_unit: "km",
    radius_hint: "車で約{min}分",
    radius_labels: { 15: "すぐそこ", 35: "とても近い", 50: "遠くない", 75: "本格的な外出", 100: "冒険" },
    loading_steps: ["📡 現地の天気を取得中…","🌍 周辺をスキャン中…","📍 晴れスポットを特定中…","✨ 最良の選択肢を計算中…"],
    origin_label: "出発地点の現在の天気",
    results_title: "今日のおすすめ目的地",
    score_label: "点（100点満点）",
    more_info: "詳細とルートを見る",
    less_info: "閉じる",
    maps_btn: "Google Mapsでルートを開く",
    temp_max: "最高気温",
    wind_label: "風速",
    sun_label: "日照時間",
    rain_label: "降水量",
    better_than: "pt 出発地より良い",
    terrain: { coast: "ビーチ＆海水浴", hiking: "ハイキング＆自然", food: "グルメ＆テラス", culture: "街＆文化", view: "絶景＆展望", family: "ファミリー＆レジャー", mountain: "ハイキング＆自然", countryside: "ファミリー＆レジャー" },
    terrain_tag: { coast: "海、湖、海水浴", hiking: "森、トレイル、公園", food: "レストラン、バー、カフェ", culture: "旧市街、美術館", view: "展望スポット、写真", family: "公園、湖、子供", mountain: "森、トレイル、公園", countryside: "公園、湖、子供" },
    score_words: ["おすすめしません","まあまあ","とても良い","最高"],
    partner_label: "パートナー",
    partners: [
      { text: "🏨 ホテル＆旅館 — 晴れの日を予約しよう", cta: "プランを見る", color: "#1E3A5F" },
      { text: "🚗 レンタカー — 1日3,000円から", cta: "比較する", color: "#14532D" },
      { text: "🍽️ 目的地近くの地元レストラン", cta: "探す", color: "#7C2D12" },
    ],
    how_title: "使い方は？",
    how_desc: "都市を入力するかGPSを使い、範囲を選んで、太陽が待つ場所を発見しましょう！",
    steps: [
      { e:"📍", t:"出発地を設定。", d:"都市を入力するか、位置情報を有効にしてください。Aériaが瞬時にあなたの位置を特定します。" },
      { e:"🎚️", t:"検索範囲を設定。", d:"10kmから80kmまで、お出かけになる距離をお選びください。" },
      { e:"🎯", t:"目的地を発見。", d:"天気スコアでランク付けされた、晴天のおすすめスポット5選。直接ルートも表示します。" },
    ],
    cta_final: "悪い天気というものはない。",
    cta_sub: "あるのは、間違った行き先だけ。",
    cta_signature: "Aéria · 動く天気",
    cta_btn: "太陽を見つける",
    error_msg: "データを取得できません。接続を確認してください。",
    city_not_found: "都市が見つかりません。もう一度お試しください。",
  },

  ko: {
    flag: "🇰🇷", name: "한국어",
    slogan: "비 오는 날도, 20분이면 맑은 하늘 아래에 있을 수 있어요.",
    tagline: "가까운 맑은 날씨를 찾아보세요",
    hero_title: "지금 비가 오나요?",
    hero_sub: "몇 분 거리에 햇빛이 있을지도 모릅니다.",
    hero_desc: "Aéria는 실시간으로 주변 날씨를 분석하여 가장 가까운 맑은 장소로 안내합니다.",
    search_placeholder: "도시 또는 주소를 입력하세요…",
    search_btn: "검색",
    gps_btn: "현재 위치 사용",
    radius_label: "검색 반경",
    radius_unit: "km",
    radius_hint: "차로 약 {min}분",
    radius_labels: { 15: "바로 옆", 35: "아주 가까이", 50: "멀지 않음", 75: "진짜 나들이", 100: "모험" },
    loading_steps: ["📡 현지 날씨 불러오는 중…","🌍 주변 스캔 중…","📍 맑은 장소 찾는 중…","✨ 최적의 옵션 계산 중…"],
    origin_label: "현재 위치의 날씨",
    results_title: "오늘의 추천 목적지",
    score_label: "점 (100점 만점)",
    more_info: "자세히 보기 & 경로",
    less_info: "닫기",
    maps_btn: "Google Maps에서 경로 열기",
    temp_max: "최고 기온",
    wind_label: "바람",
    sun_label: "일조 시간",
    rain_label: "강수량",
    better_than: "pt 출발지보다 좋음",
    terrain: { coast: "해변 & 수영", hiking: "하이킹 & 자연", food: "맛집 & 테라스", culture: "도시 & 문화", view: "전망 & 풍경", family: "가족 & 여가", mountain: "하이킹 & 자연", countryside: "가족 & 여가" },
    terrain_tag: { coast: "바다, 호수, 수영", hiking: "숲, 산책로, 공원", food: "레스토랑, 바, 카페", culture: "구시가지, 박물관", view: "전망대, 사진", family: "공원, 호수, 아이들", mountain: "숲, 산책로, 공원", countryside: "공원, 호수, 아이들" },
    score_words: ["비추천","보통","매우 좋음","최고"],
    partner_label: "파트너",
    partners: [
      { text: "🏨 호텔 & 펜션 — 맑은 날 예약하기", cta: "상품 보기", color: "#1E3A5F" },
      { text: "🚗 렌터카 — 하루 3만원부터", cta: "비교하기", color: "#14532D" },
      { text: "🍽️ 목적지 근처 현지 맛집", cta: "찾기", color: "#7C2D12" },
    ],
    how_title: "어떻게 사용하나요?",
    how_desc: "도시를 입력하거나 GPS를 사용하고, 반경을 선택하면 태양이 기다리는 곳을 발견할 수 있어요!",
    steps: [
      { e:"📍", t:"출발지 설정.", d:"도시를 입력하거나 위치 정보를 활성화하세요. Aéria가 즉시 위치를 파악합니다." },
      { e:"🎚️", t:"검색 반경 설정.", d:"10km부터 80km까지, 이동하실 거리를 선택해 주세요." },
      { e:"🎯", t:"목적지 발견.", d:"하늘의 품질에 따라 선정된 가장 화창한 장소 다섯 곳과 직접 경로를 안내합니다." },
    ],
    cta_final: "나쁜 날씨란 없습니다.",
    cta_sub: "잘못된 목적지가 있을 뿐입니다.",
    cta_signature: "Aéria · 움직이는 날씨",
    cta_btn: "햇빛 찾기",
    error_msg: "데이터를 가져올 수 없습니다. 연결을 확인해 주세요.",
    city_not_found: "도시를 찾을 수 없습니다. 다시 시도해 주세요.",
  },

  hi: {
    flag: "🇮🇳", name: "हिन्दी",
    slogan: "बारिश रुकने का इंतज़ार क्यों? धूप तो 20 मिनट दूर है।",
    tagline: "अपने पास अच्छा मौसम खोजें",
    hero_title: "क्या आपके यहाँ बारिश हो रही है?",
    hero_sub: "शायद कुछ मिनट की दूरी पर धूप खिली हो।",
    hero_desc: "Aéria आपके आस-पास का मौसम रियल-टाइम में स्कैन करता है और सबसे नज़दीकी धूप वाली जगह तक पहुँचाता है।",
    search_placeholder: "अपना शहर या पता दर्ज करें…",
    search_btn: "खोजें",
    gps_btn: "मेरी GPS लोकेशन उपयोग करें",
    radius_label: "खोज दायरा",
    radius_unit: "किमी",
    radius_hint: "≈ {min} मिनट की ड्राइव",
    radius_labels: { 15: "बहुत पास", 35: "पास", 50: "ज़्यादा दूर नहीं", 75: "एक असली सैर", 100: "रोमांच" },
    loading_steps: ["📡 स्थानीय मौसम डेटा लोड हो रहा है…","🌍 आसपास स्कैन हो रहा है…","📍 धूप वाली जगहें खोजी जा रही हैं…","✨ सबसे अच्छे विकल्प तैयार हो रहे हैं…"],
    origin_label: "आपकी वर्तमान लोकेशन का मौसम",
    results_title: "आज के सबसे अच्छे गंतव्य",
    score_label: "में से 100",
    more_info: "अधिक जानकारी & रास्ता",
    less_info: "कम जानकारी",
    maps_btn: "Google Maps पर रास्ता देखें",
    temp_max: "अधिकतम तापमान",
    wind_label: "हवा",
    sun_label: "धूप के घंटे",
    rain_label: "बारिश",
    better_than: "pts शुरुआत से बेहतर",
    terrain: { coast: "बीच & तैराकी", hiking: "ट्रेकिंग & प्रकृति", food: "खाना & टेरेस", culture: "शहर & संस्कृति", view: "नज़ारे & परिदृश्य", family: "परिवार & मनोरंजन", mountain: "ट्रेकिंग & प्रकृति", countryside: "परिवार & मनोरंजन" },
    terrain_tag: { coast: "समुद्र, झील, तैराकी", hiking: "जंगल, रास्ते, पार्क", food: "रेस्तरां, बार, कैफे", culture: "पुराना शहर, संग्रहालय", view: "नज़ारे, फ़ोटो", family: "पार्क, झीलें, बच्चे", mountain: "जंगल, रास्ते, पार्क", countryside: "पार्क, झीलें, बच्चे" },
    score_words: ["उचित नहीं","ठीक है","बहुत अच्छा","उत्कृष्ट"],
    partner_label: "पार्टनर",
    partners: [
      { text: "🏨 होटल & रिसॉर्ट — धूप में बुकिंग करें", cta: "ऑफर देखें", color: "#1E3A5F" },
      { text: "🚗 कार किराए पर — ₹1500/दिन से", cta: "तुलना करें", color: "#14532D" },
      { text: "🍽️ आपके गंतव्य के पास स्थानीय रेस्तरां", cta: "खोजें", color: "#7C2D12" },
    ],
    how_title: "यह कैसे काम करता है?",
    how_desc: "अपना शहर दर्ज करें या GPS का उपयोग करें, दायरा चुनें और जानें कि धूप कहाँ आपका इंतज़ार कर रही है!",
    steps: [
      { e:"📍", t:"अपना प्रस्थान बिंदु निर्धारित करें।", d:"अपना शहर दर्ज करें या स्थान सेवा सक्षम करें। Aéria तुरंत आपकी स्थिति की पहचान कर लेता है।" },
      { e:"🎚️", t:"अपनी खोज सीमा निर्धारित करें।", d:"10 से 80 किलोमीटर तक: वह दूरी चुनें जिसे आप तय करने को तैयार हैं।" },
      { e:"🎯", t:"अपने गंतव्य खोजें।", d:"आसमान की गुणवत्ता के अनुसार वर्गीकृत पाँच सर्वश्रेष्ठ धूप वाले स्थान, सीधे मार्ग के साथ।" },
    ],
    cta_final: "ख़राब मौसम जैसा कुछ नहीं होता।",
    cta_sub: "केवल ग़लत मंज़िल होती है।",
    cta_signature: "Aéria · चलता-फिरता मौसम",
    cta_btn: "धूप खोजें",
    error_msg: "डेटा नहीं मिल सका। अपना कनेक्शन जाँचें।",
    city_not_found: "शहर नहीं मिला। फिर से प्रयास करें।",
  },

  ar: {
    flag: "🇸🇦", name: "العربية",
    slogan: "المطر لا يمنع المغامرة. الشمس تنتظرك على بُعد عشرين دقيقة.",
    tagline: "اعثر على طقس جميل بالقرب منك",
    hero_title: "هل تمطر عندك الآن؟",
    hero_sub: "ربما الشمس تنتظرك على بُعد بضع دقائق فقط.",
    hero_desc: "يحلل Aéria الطقس حولك في الوقت الفعلي ويرشدك إلى أقرب منطقة مشمسة.",
    search_placeholder: "أدخل مدينتك أو عنوانك…",
    search_btn: "بحث",
    gps_btn: "استخدام موقعي GPS",
    radius_label: "نطاق البحث",
    radius_unit: "كم",
    radius_hint: "≈ {min} دقيقة بالسيارة",
    radius_labels: { 15: "قريب جداً", 35: "قريب", 50: "ليس بعيداً", 75: "رحلة حقيقية", 100: "المغامرة" },
    loading_steps: ["📡 جارٍ تحميل بيانات الطقس المحلي…","🌍 جارٍ مسح المنطقة المحيطة…","📍 جارٍ تحديد المناطق المشمسة…","✨ جارٍ حساب أفضل الخيارات…"],
    origin_label: "الطقس الحالي في موقعك",
    results_title: "أفضل الوجهات اليوم",
    score_label: "من 100",
    more_info: "مزيد من التفاصيل والاتجاهات",
    less_info: "إخفاء التفاصيل",
    maps_btn: "فتح الاتجاهات في خرائط Google",
    temp_max: "درجة الحرارة القصوى",
    wind_label: "الرياح",
    sun_label: "ساعات الشمس",
    rain_label: "هطول الأمطار",
    better_than: "نقطة أفضل من نقطة الانطلاق",
    terrain: { coast: "شاطئ & سباحة", hiking: "مشي & طبيعة", food: "مطاعم & تراسات", culture: "مدينة & ثقافة", view: "إطلالة & مناظر", family: "عائلة & ترفيه", mountain: "مشي & طبيعة", countryside: "عائلة & ترفيه" },
    terrain_tag: { coast: "بحر، بحيرة، سباحة", hiking: "غابات، مسارات، حدائق", food: "مطاعم، حانات، مقاهي", culture: "مدينة قديمة، متاحف", view: "نقاط مشاهدة، صور", family: "حدائق، بحيرات، أطفال", mountain: "غابات، مسارات، حدائق", countryside: "حدائق، بحيرات، أطفال" },
    score_words: ["غير موصى به","مقبول","جيد جداً","ممتاز"],
    partner_label: "شريك",
    partners: [
      { text: "🏨 فنادق & منتجعات — احجز في الشمس", cta: "عرض العروض", color: "#1E3A5F" },
      { text: "🚗 تأجير سيارات — من 100 ريال/يوم", cta: "مقارنة", color: "#14532D" },
      { text: "🍽️ مطاعم محلية بالقرب من وجهتك", cta: "اكتشف", color: "#7C2D12" },
    ],
    how_title: "كيف يعمل؟",
    how_desc: "أدخل مدينتك أو استخدم GPS، اختر النطاق، واكتشف أين تنتظرك الشمس!",
    steps: [
      { e:"📍", t:"حدّد نقطة انطلاقك.", d:"أدخل مدينتك أو فعّل خدمة الموقع. يحدّد Aéria موقعك في لحظة." },
      { e:"🎚️", t:"حدّد نطاق البحث.", d:"من 10 إلى 80 كيلومتراً: اختر المسافة التي ترغب في قطعها." },
      { e:"🎯", t:"اكتشف وجهاتك.", d:"أفضل خمسة أماكن مشمسة، مصنّفة حسب جودة السماء ومرفقة بالطريق المباشر." },
    ],
    cta_final: "لا يوجد طقس سيّئ.",
    cta_sub: "هناك فقط الوجهة الخاطئة.",
    cta_signature: "Aéria · الطقس في حركة",
    cta_btn: "ابحث عن الشمس",
    error_msg: "تعذّر الحصول على البيانات. يرجى التحقق من الاتصال.",
    city_not_found: "المدينة غير موجودة. حاول مرة أخرى.",
  },

  id: {
    flag: "🇮🇩", name: "Bahasa Indonesia",
    slogan: "Hujan bukan halangan. Matahari menunggu 20 menit dari sini.",
    tagline: "Temukan cuaca cerah di dekatmu",
    hero_title: "Sedang hujan di tempatmu?",
    hero_sub: "Mungkin ada sinar matahari hanya beberapa menit dari sini.",
    hero_desc: "Aéria memindai cuaca di sekitarmu secara real-time dan memandu kamu ke tempat cerah terdekat.",
    search_placeholder: "Masukkan kota atau alamatmu…",
    search_btn: "Cari",
    gps_btn: "Gunakan lokasi GPS saya",
    radius_label: "Radius pencarian",
    radius_unit: "km",
    radius_hint: "≈ {min} menit berkendara",
    radius_labels: { 15: "Sangat dekat", 35: "Dekat", 50: "Tidak jauh", 75: "Perjalanan nyata", 100: "Petualangan" },
    loading_steps: ["📡 Mengambil data cuaca lokal…","🌍 Memindai area sekitar…","📍 Mengidentifikasi spot cerah…","✨ Menghitung opsi terbaik…"],
    origin_label: "Cuaca saat ini di lokasimu",
    results_title: "Destinasi terbaik hari ini",
    score_label: "dari 100",
    more_info: "Detail & petunjuk arah",
    less_info: "Sembunyikan detail",
    maps_btn: "Buka petunjuk arah di Google Maps",
    temp_max: "Suhu maksimum",
    wind_label: "Angin",
    sun_label: "Jam cerah",
    rain_label: "Curah hujan",
    better_than: "pts lebih baik dari asal",
    terrain: { coast: "Pantai & berenang", hiking: "Hiking & alam", food: "Kuliner & teras", culture: "Kota & budaya", view: "Pemandangan & panorama", family: "Keluarga & rekreasi", mountain: "Hiking & alam", countryside: "Keluarga & rekreasi" },
    terrain_tag: { coast: "Laut, danau, berenang", hiking: "Hutan, jalur, taman", food: "Restoran, bar, kafé", culture: "Kota tua, museum", view: "Titik pandang, foto", family: "Taman, danau, anak-anak", mountain: "Hutan, jalur, taman", countryside: "Taman, danau, anak-anak" },
    score_words: ["Tidak disarankan","Cukup baik","Sangat baik","Luar biasa"],
    partner_label: "MITRA",
    partners: [
      { text: "🏨 Hotel & villa — Pesan di bawah sinar matahari", cta: "Lihat penawaran", color: "#1E3A5F" },
      { text: "🚗 Sewa mobil — Mulai Rp 200.000/hari", cta: "Bandingkan", color: "#14532D" },
      { text: "🍽️ Restoran lokal dekat tujuanmu", cta: "Temukan", color: "#7C2D12" },
    ],
    how_title: "Bagaimana cara kerjanya?",
    how_desc: "Masukkan kotamu atau gunakan GPS, pilih radius, dan temukan di mana matahari menunggumu!",
    steps: [
      { e:"📍", t:"Tentukan titik keberangkatan Anda.", d:"Masukkan kota Anda atau aktifkan geolokasi. Aéria mengidentifikasi lokasi Anda dalam sekejap." },
      { e:"🎚️", t:"Tentukan radius pencarian Anda.", d:"Dari 10 hingga 80 kilometer: tentukan jarak yang siap Anda tempuh." },
      { e:"🎯", t:"Temukan destinasi Anda.", d:"Lima tempat tercerah, diurutkan berdasarkan kualitas langit dan disertai rute langsung." },
    ],
    cta_final: "Tidak ada cuaca buruk.",
    cta_sub: "Yang ada hanyalah tujuan yang salah.",
    cta_signature: "Aéria · Cuaca dalam gerak",
    cta_btn: "Temukan matahari",
    error_msg: "Tidak dapat mengambil data. Periksa koneksimu.",
    city_not_found: "Kota tidak ditemukan. Coba lagi.",
  },
};

// ═══════════════════════════════════════════════════════════════
// 🔍 DÉTECTION AUTOMATIQUE DE LANGUE
// ═══════════════════════════════════════════════════════════════
const detectLang = () => {
  const supported = Object.keys(LANGUAGES);
  const urlParam = new URLSearchParams(window.location.search).get("lang");
  if (urlParam && supported.includes(urlParam)) return urlParam;
  const stored = localStorage.getItem("aeria_lang");
  if (stored && supported.includes(stored)) return stored;
  const nav = (navigator.language || navigator.userLanguage || "fr").split("-")[0].toLowerCase();
  if (supported.includes(nav)) return nav;
  return "fr";
};

// ═══════════════════════════════════════════════════════════════
// 🌤️ WEATHER CODE HELPERS (multilingual)
// ═══════════════════════════════════════════════════════════════
const weatherInfo = (code, L) => {
  const labels = {
    fr: ["Ciel dégagé","Peu nuageux","Couvert","Brouillard","Bruine","Pluie","Neige","Averses","Orage","Variable"],
    en: ["Clear sky","Partly cloudy","Overcast","Foggy","Drizzle","Rain","Snow","Showers","Thunderstorm","Variable"],
    de: ["Klarer Himmel","Leicht bewölkt","Bedeckt","Nebel","Nieselregen","Regen","Schnee","Schauer","Gewitter","Wechselhaft"],
    es: ["Cielo despejado","Poco nuboso","Nublado","Niebla","Llovizna","Lluvia","Nieve","Chubascos","Tormenta","Variable"],
    pt: ["Céu limpo","Pouco nublado","Nublado","Neblina","Garoa","Chuva","Neve","Aguaceiros","Tempestade","Variável"],
    it: ["Cielo sereno","Poco nuvoloso","Coperto","Nebbia","Pioggerella","Pioggia","Neve","Rovesci","Temporale","Variabile"],
    nl: ["Heldere lucht","Licht bewolkt","Bewolkt","Mist","Motregen","Regen","Sneeuw","Buien","Onweer","Wisselvallig"],
    ja: ["快晴","晴れ時々曇り","曇り","霧","霧雨","雨","雪","にわか雨","雷雨","変わりやすい"],
    ko: ["맑음","구름 조금","흐림","안개","이슬비","비","눈","소나기","뇌우","변덕스러움"],
    hi: ["साफ आसमान","थोड़े बादल","बादल छाए","कोहरा","बूंदाबांदी","बारिश","बर्फ","बौछारें","आंधी-तूफान","परिवर्तनशील"],
    ar: ["سماء صافية","غائم جزئياً","غائم","ضبابي","رذاذ","مطر","ثلج","زخات","عاصفة رعدية","متغير"],
    id: ["Langit cerah","Sedikit berawan","Mendung","Berkabut","Gerimis","Hujan","Salju","Hujan lebat","Badai petir","Berubah-ubah"],
  };
  const lang = L && labels[L] ? L : "fr";
  const l = labels[lang];
  if (code===0) return {label:l[0],emoji:"☀️",Icon:Sun,score:100};
  if (code<=2)  return {label:l[1],emoji:"🌤️",Icon:Sun,score:82};
  if (code===3) return {label:l[2],emoji:"☁️",Icon:Cloud,score:45};
  if (code>=45&&code<=48) return {label:l[3],emoji:"🌫️",Icon:Cloud,score:30};
  if (code>=51&&code<=57) return {label:l[4],emoji:"🌦️",Icon:CloudRain,score:25};
  if (code>=61&&code<=67) return {label:l[5],emoji:"🌧️",Icon:CloudRain,score:10};
  if (code>=71&&code<=77) return {label:l[6],emoji:"❄️",Icon:CloudSnow,score:20};
  if (code>=80&&code<=82) return {label:l[7],emoji:"🌨️",Icon:CloudRain,score:15};
  if (code>=95) return {label:l[8],emoji:"⛈️",Icon:CloudRain,score:5};
  return {label:l[9],emoji:"🌥️",Icon:Cloud,score:40};
};

// ═══════════════════════════════════════════════════════════════
// GEO + WEATHER HELPERS
// ═══════════════════════════════════════════════════════════════
// 🎯 FIX EXPERT n°1 : Scan en 4 anneaux concentriques au lieu d'un seul cercle
// Ratios : 100%, 75%, 60%, 45% du rayon demandé → 64 points au total (au lieu de 24)
// Cela multiplie par 2,7 la couverture géographique et permet de toucher
// des villes habitées même quand la majorité des points périphériques tombent en mer
const ringPoints=(lat,lon,radiusKm,pointsPerRing=16)=>{
  const pts=[],R=6371;
  const dirs=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"];
  const ringRatios=[1.0, 0.75, 0.60, 0.45];
  for(const ratio of ringRatios){
    const r=radiusKm*ratio;
    for(let i=0;i<pointsPerRing;i++){
      const bearing=(i*360)/pointsPerRing,br=(bearing*Math.PI)/180;
      const latR=(lat*Math.PI)/180,lonR=(lon*Math.PI)/180,dr=r/R;
      const lat2=Math.asin(Math.sin(latR)*Math.cos(dr)+Math.cos(latR)*Math.sin(dr)*Math.cos(br));
      const lon2=lonR+Math.atan2(Math.sin(br)*Math.sin(dr)*Math.cos(latR),Math.cos(dr)-Math.sin(latR)*Math.sin(lat2));
      pts.push({lat:(lat2*180)/Math.PI,lon:(lon2*180)/Math.PI,bearing,direction:dirs[i],ringRatio:ratio});
    }
  }
  return pts;
};
const distKm=(a,b,c,d)=>{const R=6371,dL=((c-a)*Math.PI)/180,dG=((d-b)*Math.PI)/180,x=Math.sin(dL/2)**2+Math.cos((a*Math.PI)/180)*Math.cos((c*Math.PI)/180)*Math.sin(dG/2)**2;return R*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));};

// ═══════════════════════════════════════════════════════════════
// 🌍 REVERSE GEOCODE V6 — Trouve la ville la plus proche, partout
// V6 FIX TOP 5% : Retour à V4 stable + BigDataCloud avec timeout strict
//   1️⃣ Photon (komoot) — priorité, tri par proximité (3s timeout)
//   2️⃣ Nominatim (OSM) — fallback (2s timeout)
//   3️⃣ BigDataCloud — couverture mer (1.5s timeout)
// V6 OPTIMISATION GUADELOUPE : si point en mer hors île → bypass direct vers BigDataCloud
// LEÇON V5 : sans timeout, BigDataCloud peut bloquer indéfiniment
// ═══════════════════════════════════════════════════════════════

// V6 FIX TOP 5% — Détection contexte Guadeloupe
// Guadeloupe Butterfly : Basse-Terre + Grande-Terre dans ce rectangle
// Au-delà de cette zone, on est statistiquement en mer (Antigua au N, Dominique au S, Marie-Galante au SE)
const isPointInGuadeloupe = (lat, lon) => {
  return lat >= 15.85 && lat <= 16.55 && lon >= -61.85 && lon <= -61.00;
};

const reverseGeocode = async (lat, lon, lang = "fr") => {
  // CACHE pour ne pas re-questionner les mêmes coordonnées
  const cacheKey = `aeria_geo_v4_${lat.toFixed(2)}_${lon.toFixed(2)}_${lang}`;
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return cached === "__NULL__" ? null : cached;
  } catch {}

  // V6 FIX TOP 5% : helper fetch avec timeout strict
  // Empêche un fetch lent de bloquer toute la cascade
  const fetchWithTimeout = async (url, timeoutMs) => {
    const controller = new AbortController();
    const tid = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const r = await fetch(url, { signal: controller.signal });
      clearTimeout(tid);
      return r;
    } catch (e) {
      clearTimeout(tid);
      throw e;
    }
  };

  // V6 OPTIMISATION GUADELOUPE TOP 5%
  // Si le point candidat est en MER (hors rectangle Guadeloupe), Photon et Nominatim
  // vont échouer car ils n'ont pas de noms pour les zones maritimes.
  // → On les saute et on appelle DIRECTEMENT BigDataCloud qui trouve l'île la plus proche
  // → Gain : 5 secondes par point en mer (3s Photon + 2s Nominatim économisés)
  const isOutOfLandGuadeloupe = !isPointInGuadeloupe(lat, lon) &&
    lat >= 14.5 && lat <= 17.5 && lon >= -63.0 && lon <= -60.0;

  if (isOutOfLandGuadeloupe) {
    try {
      const bdcLang = lang || "fr";
      const r = await fetchWithTimeout(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=${bdcLang}`, 1500);
      const d = await r.json();
      if (d) {
        const city = d.city || d.locality || d.principalSubdivision || "";
        const region = d.principalSubdivision || d.countryName || "";
        if (city && city.length > 1 && city !== "undefined") {
          const result = city + (region && region !== city ? ", " + region : "");
          try { localStorage.setItem(cacheKey, result); } catch {}
          return result;
        }
      }
    } catch (e) {
      console.warn("[Aeria V6] BigDataCloud direct (Guadeloupe mer) failed:", e);
    }
    // Si BigDataCloud échoue, on continue quand même la cascade normale au cas où
  }


  // 🎯 V3 FIX TOP 5% : BLACKLIST au lieu de whitelist
  // Cause racine identifiée : la whitelist V2 rejetait des lieux 100% valides
  // (péninsules, quartiers, archipels, lieux-dits) → 1 seul résultat aux gros rayons
  // Solution worldwide : on accepte TOUT lieu avec un vrai nom, sauf ce qui est explicitement trop générique
  const extractCityName = (props) => {
    const p = props || {};
    const osmKey = p.osm_key || "";
    const osmValue = p.osm_value || "";
    const name = p.name || "";

    // Sans nom propre → on ne peut rien afficher
    if (!name || name.length < 2) return null;

    // BLACKLIST : éléments trop génériques pour être une destination
    // - country/continent : "France" tout seul, pas utile pour une sortie
    // - state/region : "Caraïbes", "Île-de-France" trop large
    // - boundary : limites administratives sans valeur
    const tooGenericValues = ["country", "continent", "state", "region", "county"];
    if (tooGenericValues.includes(osmValue)) return null;
    if (osmKey === "boundary") return null;

    // Tout le reste avec un nom propre est accepté :
    // - place: city, town, village, hamlet, suburb, neighbourhood, district, island, islet, archipelago, locality, isolated_dwelling, farm
    // - natural: peak, cape, peninsula, bay, beach (souvent des destinations touristiques nommées)
    // - tourism: attraction, viewpoint (lieux nommés à visiter)
    // - leisure: park, nature_reserve, beach_resort
    // - amenity: marketplace (centres-villes vivants)
    // Cela couvre les besoins worldwide : Tokyo (district), Cap-Vert (islet), Guadeloupe (péninsule), etc.

    const region = p.state || p.country || "";
    return name + (region ? ", " + region : "");
  };

  // 1️⃣ PHOTON — recherche en cercle croissant (timeout 3s)
  // Photon retourne automatiquement les features triés par proximité
  // On itère sur les rayons pour augmenter les chances de trouver une vraie ville
  const photonLang = ["fr","en","de","it"].includes(lang) ? lang : "en";

  try {
    // Photon /reverse avec radius (en km) — paramètre distance_sort=true pour tri par proximité
    const url = `https://photon.komoot.io/reverse?lat=${lat}&lon=${lon}&lang=${photonLang}&limit=20&distance_sort=true`;
    const r = await fetchWithTimeout(url, 3000);
    const d = await r.json();

    if (d && Array.isArray(d.features) && d.features.length > 0) {
      // V3 : un seul Pass suffit, le filtre extractCityName étant déjà permissif
      // On itère sur les features (déjà triés par proximité par Photon) et on prend le 1er valide
      for (const f of d.features) {
        const result = extractCityName(f.properties);
        if (result) {
          try { localStorage.setItem(cacheKey, result); } catch {}
          return result;
        }
      }
    }
  } catch (e) {
    console.warn("[Aeria V6] Photon failed:", e);
  }

  // 2️⃣ FALLBACK Nominatim (timeout 2s pour éviter blocage)
  try {
    const r = await fetchWithTimeout(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=${lang}&zoom=10`, 2000);
    const d = await r.json();
    if (d && d.address) {
      const a = d.address;
      const city = a.city || a.town || a.village || a.municipality || a.hamlet || a.suburb || a.county || "";
      const region = a.state || a.region || a.country || "";
      if (city) {
        const result = city + (region ? ", " + region : "");
        try { localStorage.setItem(cacheKey, result); } catch {}
        return result;
      }
    }
  } catch (e) {
    console.warn("[Aeria V6] Nominatim failed:", e);
  }

  // 3️⃣ V6 FIX TOP 5% — FALLBACK BigDataCloud (timeout STRICT 1.5s)
  // Couverture worldwide y compris en mer (îles caribéennes, océans)
  // LEÇON V5 : sans timeout, BigDataCloud bloquait la cascade indéfiniment
  // Avec timeout 1.5s : on tente, et si ça traîne, on abandonne proprement
  try {
    const bdcLang = lang || "fr";
    const r = await fetchWithTimeout(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=${bdcLang}`, 1500);
    const d = await r.json();
    if (d) {
      const city = d.city || d.locality || d.principalSubdivision || "";
      const region = d.principalSubdivision || d.countryName || "";
      if (city && city.length > 1 && city !== "undefined") {
        const result = city + (region && region !== city ? ", " + region : "");
        try { localStorage.setItem(cacheKey, result); } catch {}
        return result;
      }
    }
  } catch (e) {
    console.warn("[Aeria V6] BigDataCloud failed/timeout:", e);
  }

  // 4️⃣ Échec total : cache le null pour éviter retry
  try { localStorage.setItem(cacheKey, "__NULL__"); } catch {}
  return null;
};

const forwardGeocode=async(q,lang="fr")=>{const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=${lang}`);const d=await r.json();return d.results||[];};
const fetchWeatherBatch=async(points)=>{const lats=points.map(p=>p.lat.toFixed(4)).join(","),lons=points.map(p=>p.lon.toFixed(4)).join(",");const url=`https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,sunshine_duration&timezone=auto&forecast_days=1`;const r=await fetch(url);const d=await r.json();return Array.isArray(d)?d:[d];};
const fetchElevation=async(lat,lon)=>{try{const r=await fetch(`https://api.open-meteo.com/v1/elevation?latitude=${lat}&longitude=${lon}`);const d=await r.json();return d.elevation?.[0]??0;}catch{return 0;}};
const inferTerrain=(elev,L)=>{const t=LANGUAGES[L]||LANGUAGES.fr;if(elev>800)return{kind:t.terrain.mountain,tag:t.terrain_tag.mountain,Icon:Mountain,bg:"#E0F2FE",accent:"#0284C7"};if(elev<40)return{kind:t.terrain.coast,tag:t.terrain_tag.coast,Icon:Waves,bg:"#ECFDF5",accent:"#059669"};return{kind:t.terrain.countryside,tag:t.terrain_tag.countryside,Icon:Trees,bg:"#FEF9C3",accent:"#CA8A04"};};
const scoreLabel=(s,L)=>{const t=LANGUAGES[L]||LANGUAGES.fr;const w=t.score_words;if(s>=85)return{text:w[3],color:"#16A34A"};if(s>=65)return{text:w[2],color:"#65A30D"};if(s>=45)return{text:w[1],color:"#D97706"};return{text:w[0],color:"#DC2626"};};

// ═══════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════
const AdBanner=({partner,label})=>(
  <div style={{background:partner.color,borderRadius:12,padding:"14px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginTop:8,marginBottom:8}}>
    <div style={{display:"flex",flexDirection:"column",gap:3}}>
      <span style={{fontSize:9,letterSpacing:"0.15em",color:"rgba(255,255,255,0.55)",fontFamily:"'DM Sans',sans-serif",textTransform:"uppercase"}}>{label}</span>
      <span style={{color:"#fff",fontSize:14,fontFamily:"'DM Sans',sans-serif"}}>{partner.text}</span>
    </div>
    <button style={{background:"rgba(255,255,255,0.18)",border:"1px solid rgba(255,255,255,0.35)",color:"#fff",borderRadius:8,padding:"8px 14px",fontSize:12,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",whiteSpace:"nowrap"}}>{partner.cta} →</button>
  </div>
);

const ScoreRing=({score,lang})=>{
  const r=26,circ=2*Math.PI*r;
  const {color}=scoreLabel(score,lang);
  return(<svg width={70} height={70} viewBox="0 0 70 70"><circle cx={35} cy={35} r={r} fill="none" stroke="#E5E7EB" strokeWidth={5}/><circle cx={35} cy={35} r={r} fill="none" stroke={color} strokeWidth={5} strokeDasharray={circ} strokeDashoffset={circ*(1-score/100)} strokeLinecap="round" transform="rotate(-90 35 35)" style={{transition:"stroke-dashoffset 1s ease"}}/><text x={35} y={39} textAnchor="middle" fontSize={14} fontWeight={700} fill={color} fontFamily="'DM Sans',sans-serif">{Math.round(score)}</text></svg>);
};

const LangPicker=({current,onChange})=>{
  const [open,setOpen]=useState(false);
  return(
    <div style={{position:"relative"}}>
      <button onClick={()=>setOpen(!open)} style={{background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.3)",color:"#fff",borderRadius:10,padding:"8px 12px",fontSize:13,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
        <Globe size={14}/> {LANGUAGES[current].flag} {LANGUAGES[current].name} ▾
      </button>
      {open&&(
        <div style={{position:"absolute",top:"100%",right:0,background:"#fff",borderRadius:12,boxShadow:"0 8px 30px rgba(0,0,0,0.15)",zIndex:100,minWidth:180,overflow:"hidden",marginTop:4}}>
          {Object.entries(LANGUAGES).map(([code,l])=>(
            <div key={code} onClick={()=>{onChange(code);setOpen(false);}} style={{padding:"10px 16px",cursor:"pointer",fontSize:14,fontFamily:"'DM Sans',sans-serif",color:"#1E293B",display:"flex",alignItems:"center",gap:8,background:code===current?"#F5F3FF":"#fff",borderBottom:"1px solid #F1F5F9"}}>
              <span style={{fontSize:18}}>{l.flag}</span> {l.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [lang,setLang]=useState(detectLang);
  const L=LANGUAGES[lang];
  const isRTL=lang==="ar";

  const [query,setQuery]=useState("");
  const [suggestions,setSuggestions]=useState([]);
  const [radius,setRadius]=useState(35);
  const [loading,setLoading]=useState(false);
  const [step,setStep]=useState("");
  const [results,setResults]=useState([]);
  const [originWx,setOriginWx]=useState(null);
  const [error,setError]=useState("");
  const [expanded,setExpanded]=useState(null);
  const [lastPos,setLastPos]=useState(null);
  const debounce=useRef(null);

  useEffect(()=>{localStorage.setItem("aeria_lang",lang);setResults([]);setOriginWx(null);setError("");},[lang]);

  useEffect(()=>{
    if(lastPos){
      console.log("[Aeria] Radius changed, auto-relaunching search at:",radius,"km");
      runSearch(lastPos.lat,lastPos.lon,lastPos.name);
    }
  },[radius]);

  useEffect(()=>{
    clearTimeout(debounce.current);
    if(query.length<2){setSuggestions([]);return;}
    debounce.current=setTimeout(async()=>{const res=await forwardGeocode(query,lang);setSuggestions(res.slice(0,5));},350);
  },[query,lang]);

  const runSearch=async(lat,lon,name)=>{
    setLastPos({lat,lon,name});
    setLoading(true);setError("");setResults([]);setExpanded(null);setSuggestions([]);
    let si=0;setStep(L.loading_steps[0]);
    const iv=setInterval(()=>{si=(si+1)%L.loading_steps.length;setStep(L.loading_steps[si]);},1800);
    try{
      // 🎯 V4 ARCHITECTURE PROGRESSIVE TOP 5%
      // Problème V3 : 25 appels Photon en parallèle → bottleneck → 30-50s d'attente
      // Solution V4 : affichage PROGRESSIF en 3 phases (comme Google Maps)
      // L'utilisateur voit du contenu en 3-5s au lieu d'attendre 30-50s pour TOUT
      
      // ═══ PHASE 1 : Météo origine + scoring (1-2s) ═══
      const candidates=ringPoints(lat,lon,radius,16);
      const all=[{lat,lon,direction:"—"},...candidates];
      const weather=await fetchWeatherBatch(all);
      const enriched=weather.map((w,i)=>{
        const pt=all[i];const cur=w.current;const daily=w.daily;
        const wx=weatherInfo(cur.weather_code,lang);
        const sunH=(daily.sunshine_duration?.[0]??0)/3600;
        const precip=daily.precipitation_sum?.[0]??0;
        let score=wx.score+Math.min(sunH*5,40)-Math.min(precip*8,50);
        score=Math.max(0,Math.min(100,score));
        return{...pt,temp:cur.temperature_2m,tempMax:daily.temperature_2m_max?.[0],tempMin:daily.temperature_2m_min?.[0],wind:cur.wind_speed_10m,precip,sunH,wx,score,dist:i===0?0:distKm(lat,lon,pt.lat,pt.lon)};
      });
      const home=enriched[0];setOriginWx({...home,name});

      // Diversification géographique (héritée de V3 — c'est bon, on garde)
      const sortedByScore = enriched.slice(1).sort((a,b)=>b.score-a.score);
      const bestPerDirection = new Map();
      for (const p of sortedByScore) {
        if (!bestPerDirection.has(p.direction)) {
          bestPerDirection.set(p.direction, p);
        }
      }
      const diversified = Array.from(bestPerDirection.values());

      // 🎯 V4 KEY : on SÉPARE en 2 vagues au lieu de 1 grosse
      // Vague 1 = 8 candidats (les 8 meilleurs diversifiés) → affichage rapide
      // Vague 2 = 12 candidats restants → complément en arrière-plan
      const WAVE_1_SIZE = 8;
      const WAVE_2_SIZE = 12;
      
      const wave1Candidates = diversified.slice(0, WAVE_1_SIZE);
      // Compléter vague 2 avec les meilleurs scores restants
      const alreadyPickedW1 = new Set(wave1Candidates.map(p => `${p.lat},${p.lon}`));
      const wave2Candidates = [];
      // D'abord le reste des diversifiés
      for (const p of diversified.slice(WAVE_1_SIZE)) {
        wave2Candidates.push(p);
        alreadyPickedW1.add(`${p.lat},${p.lon}`);
      }
      // Puis compléter avec les meilleurs scores restants
      for (const p of sortedByScore) {
        if (wave2Candidates.length >= WAVE_2_SIZE) break;
        if (!alreadyPickedW1.has(`${p.lat},${p.lon}`)) {
          wave2Candidates.push(p);
          alreadyPickedW1.add(`${p.lat},${p.lon}`);
        }
      }

      // Helper : enrichir un candidat avec son nom (Photon) et son terrain (élévation)
      const enrichOne = async (p) => {
        const [placeName, elev] = await Promise.all([
          reverseGeocode(p.lat, p.lon, lang),
          fetchElevation(p.lat, p.lon)
        ]);
        const terrain = inferTerrain(elev, lang);
        return { ...p, placeName: placeName || null, terrain, hasRealName: !!placeName };
      };

      // Helper : déduplication + tri + top 10
      const computeFinalList = (allResults) => {
        const accepted = allResults.filter(r => r.hasRealName);
        const seen = new Map();
        for (const r of accepted) {
          const coordKey = `${r.lat.toFixed(2)}_${r.lon.toFixed(2)}`;
          const nameKey = (r.placeName || "").toLowerCase().trim();
          const dedupKey = `${nameKey}|${coordKey}`;
          const existing = seen.get(dedupKey);
          if (!existing || r.score > existing.score) {
            seen.set(dedupKey, r);
          }
        }
        return Array.from(seen.values())
          .sort((a, b) => b.score - a.score)
          .slice(0, 10);
      };

      // ═══ PHASE 2 : VAGUE 1 — 8 candidats prioritaires (3-5s) ═══
      // C'est CETTE phase qui détermine la perception de vitesse par l'utilisateur
      const wave1Enriched = await Promise.all(wave1Candidates.map(enrichOne));
      const wave1Final = computeFinalList(wave1Enriched);
      
      // 🚀 AFFICHAGE PROGRESSIF : on montre les résultats de la vague 1 IMMÉDIATEMENT
      // L'utilisateur voit déjà du contenu, le loading visuel s'arrête ici
      clearInterval(iv);
      setResults(wave1Final);
      setLoading(false);
      
      console.log(`[Aeria V4] Vague 1 affichée en ~3-5s : ${wave1Final.length} destinations (${wave1Enriched.filter(r=>r.hasRealName).length}/${wave1Candidates.length} avec nom)`);

      // ═══ PHASE 3 : VAGUE 2 — 12 candidats supplémentaires en ARRIÈRE-PLAN ═══
      // L'utilisateur peut déjà interagir avec les résultats vague 1 pendant ce temps
      // Si la vague 1 a déjà trouvé 10 destinations excellentes, on peut même skip
      if (wave1Final.length < 10 && wave2Candidates.length > 0) {
        const wave2Enriched = await Promise.all(wave2Candidates.map(enrichOne));
        
        // Fusionner les deux vagues et recalculer le top 10
        const allEnriched = [...wave1Enriched, ...wave2Enriched];
        const finalCombined = computeFinalList(allEnriched);
        
        // 🚀 MISE À JOUR PROGRESSIVE : on enrichit la liste sans la bloquer
        // Si la vague 2 a apporté des destinations plus pertinentes, elles apparaissent
        setResults(finalCombined);
        
        console.log(`[Aeria V4] Vague 2 fusionnée : ${finalCombined.length} destinations finales (${allEnriched.filter(r=>r.hasRealName).length}/${allEnriched.length} avec nom)`);
      }
    }catch(e){
      console.error("[Aeria] Search error:",e);
      clearInterval(iv);setError(L.error_msg);setLoading(false);
    }
  };

  const useLocation=()=>{
    if(!navigator.geolocation){setError(L.error_msg);return;}
    setLoading(true);setStep(L.loading_steps[0]);
    navigator.geolocation.getCurrentPosition(async pos=>{
      const{latitude:lat,longitude:lon}=pos.coords;
      const name=await reverseGeocode(lat,lon,lang)||"📍";
      runSearch(lat,lon,name);
    },()=>{setLoading(false);setError(L.error_msg);});
  };

  const pickSuggestion=(s)=>{
    const name=s.name+(s.admin1?", "+s.admin1:"")+(s.country?", "+s.country:"");
    setQuery(name);setSuggestions([]);
    runSearch(s.latitude,s.longitude,name);
  };

  const radiusOptions=[15,35,50,75,100];
  const betterBy=(r)=>r.score-(originWx?.score??0);

  const S={
    app:{fontFamily:"'DM Sans',sans-serif",background:"#F0F4F8",minHeight:"100vh",direction:isRTL?"rtl":"ltr"},
    header:{background:"linear-gradient(135deg,#1a1a2e 0%,#16213e 40%,#0f3460 70%,#533483 100%)",padding:"28px 20px 36px",textAlign:"center"},
    logo:{fontSize:42,fontWeight:800,color:"#fff",letterSpacing:"-1px",marginBottom:4},
    tagline:{fontSize:18,color:"rgba(255,255,255,0.92)",fontWeight:500,marginBottom:0,letterSpacing:"0.2px"},
    main:{maxWidth:640,margin:"0 auto",padding:"0 16px 40px"},
    card:{background:"#fff",borderRadius:20,padding:24,marginBottom:16,boxShadow:"0 2px 16px rgba(0,0,0,0.07)"},
    inputWrap:{position:"relative",marginBottom:12},
    input:{width:"100%",padding:"16px 48px 16px 16px",fontSize:17,border:"2px solid #E5E7EB",borderRadius:14,outline:"none",boxSizing:"border-box",background:"#F9FAFB",transition:"border-color .2s"},
    locBtn:{width:"100%",padding:"15px",background:"#533483",color:"#fff",border:"none",borderRadius:14,fontSize:16,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"background .2s"},
    radioBtns:{display:"flex",gap:8,flexWrap:"wrap",marginTop:16},
    radioBtnBase:{flex:1,minWidth:54,padding:"12px 8px",border:"2px solid #E5E7EB",borderRadius:12,fontSize:14,fontWeight:600,cursor:"pointer",textAlign:"center",background:"#F9FAFB",transition:"all .2s"},
    suggestions:{position:"absolute",top:"100%",left:0,right:0,background:"#fff",borderRadius:12,boxShadow:"0 8px 30px rgba(0,0,0,0.12)",zIndex:50,overflow:"hidden",border:"1px solid #E5E7EB"},
    suggItem:{padding:"14px 16px",cursor:"pointer",fontSize:15,borderBottom:"1px solid #F3F4F6",display:"flex",alignItems:"center",gap:10},
    originCard:{background:"linear-gradient(135deg,#1a1a2e,#533483)",borderRadius:20,padding:20,marginBottom:16,color:"#fff"},
    resultCard:{background:"#fff",borderRadius:20,padding:20,marginBottom:12,boxShadow:"0 2px 16px rgba(0,0,0,0.07)",cursor:"pointer",transition:"transform .15s, box-shadow .15s"},
    badge:{display:"inline-flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:999,fontSize:12,fontWeight:600},
    pill:{display:"inline-flex",alignItems:"center",gap:4,padding:"4px 10px",borderRadius:999,fontSize:13,background:"#F1F5F9",color:"#475569"},
    mapsBtn:{display:"flex",alignItems:"center",justifyContent:"center",gap:8,background:"#533483",color:"#fff",border:"none",borderRadius:12,padding:"14px",fontSize:15,fontWeight:600,cursor:"pointer",width:"100%",textDecoration:"none",marginTop:12},
    sectionTitle:{fontSize:13,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",color:"#64748B",marginBottom:12},
    detailGrid:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:12},
    detailItem:{background:"#F8FAFC",borderRadius:10,padding:"10px 12px"},
    detailLabel:{fontSize:11,color:"#94A3B8",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:2},
    detailVal:{fontSize:16,fontWeight:700,color:"#1E293B"},
  };

  return(
    <div style={S.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        *{margin:0;padding:0;box-sizing:border-box;}
        input:focus{border-color:#533483!important;background:#fff!important;}
        .loc-btn:hover{background:#6d45a8!important;}
        .res-card:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(0,0,0,0.12)!important;}
        @keyframes spin{to{transform:rotate(360deg);}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
        .fade-up{animation:fadeUp 0.5s ease both;}
        ::-webkit-scrollbar{display:none;}
      `}</style>

      {/* HEADER */}
      <div style={S.header}>
        <div style={{display:"flex",justifyContent:"flex-end",marginBottom:16,paddingRight:4}}>
          <LangPicker current={lang} onChange={setLang}/>
        </div>

        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,marginBottom:6}}>
          <svg width="240" height="240" viewBox="0 0 500 500" fill="none" style={{filter:"drop-shadow(0 0 40px rgba(196,181,253,0.15))"}}>
            <defs>
              <linearGradient id="bvLight" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#ffffff"/><stop offset="100%" stopColor="#c4b5fd"/></linearGradient>
              <linearGradient id="bvDark" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#8b7fb8" stopOpacity="0.95"/><stop offset="100%" stopColor="#3d2563" stopOpacity="0.9"/></linearGradient>
              <linearGradient id="bhLight" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#ffffff"/><stop offset="100%" stopColor="#c4b5fd"/></linearGradient>
              <linearGradient id="bhDark" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#8b7fb8" stopOpacity="0.95"/><stop offset="100%" stopColor="#3d2563" stopOpacity="0.9"/></linearGradient>
              <radialGradient id="cHub" cx="35%" cy="30%" r="70%"><stop offset="0%" stopColor="#ffffff"/><stop offset="25%" stopColor="#e0d4ff"/><stop offset="65%" stopColor="#7c3aed"/><stop offset="100%" stopColor="#1a1a2e"/></radialGradient>
            </defs>
            <circle cx="250" cy="250" r="245" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="1"/>
            <circle cx="250" cy="250" r="238" fill="none" stroke="#ffffff" strokeWidth="0.6" opacity="0.55"/>
            {Array.from({length:36},(_,i)=>i*10+5).map(deg=>(
              <line key={`f${deg}`} x1="250" y1="7" x2="250" y2="14" stroke="#ffffff" strokeWidth="0.4" opacity="0.55" transform={`rotate(${deg} 250 250)`}/>
            ))}
            {[10,20,40,50,70,80,100,110,130,140,160,170,190,200,220,230,250,260,280,290,310,320,340,350].map(deg=>(
              <line key={`m${deg}`} x1="250" y1="7" x2="250" y2="18" stroke="#ffffff" strokeWidth="0.8" opacity="0.85" transform={`rotate(${deg} 250 250)`}/>
            ))}
            {[0,30,60,90,120,150,180,210,240,270,300,330].map(deg=>(
              <line key={`l${deg}`} x1="250" y1="7" x2="250" y2="24" stroke="#ffffff" strokeWidth="1.4" opacity="1" transform={`rotate(${deg} 250 250)`}/>
            ))}
            <g fontFamily="'DM Sans',sans-serif" fontSize="13" fontWeight="600" fill="#ffffff" opacity="0.9" textAnchor="middle" dominantBaseline="middle">
              <text x="250" y="39">0</text>
              <text x="362" y="69" transform="rotate(30 362 69)">30</text>
              <text x="431" y="138" transform="rotate(60 431 138)">60</text>
              <text x="461" y="250" transform="rotate(90 461 250)">90</text>
              <text x="431" y="362" transform="rotate(120 431 362)">120</text>
              <text x="362" y="431" transform="rotate(150 362 431)">150</text>
              <text x="250" y="461" transform="rotate(180 250 461)">180</text>
              <text x="138" y="431" transform="rotate(210 138 431)">210</text>
              <text x="69" y="362" transform="rotate(240 69 362)">240</text>
              <text x="39" y="250" transform="rotate(270 39 250)">270</text>
              <text x="69" y="138" transform="rotate(300 69 138)">300</text>
              <text x="138" y="69" transform="rotate(330 138 69)">330</text>
            </g>
            <circle cx="250" cy="250" r="215" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.7"/>
            <g fill="#ffffff" opacity="0.55">
              <polygon points="377,118 382,123 377,128 372,123"/>
              <polygon points="377,372 382,377 377,382 372,377"/>
              <polygon points="123,372 128,377 123,382 118,377"/>
              <polygon points="123,118 128,123 123,128 118,123"/>
            </g>
            <g fontFamily="'DM Sans',sans-serif" fontWeight="800" fill="#ffffff" textAnchor="middle" dominantBaseline="middle">
              <text x="250" y="70" fontSize="46">N</text>
              <text x="430" y="250" fontSize="40">E</text>
              <text x="250" y="430" fontSize="40">S</text>
              <text x="70" y="250" fontSize="40">W</text>
            </g>
            <circle cx="250" cy="250" r="145" fill="none" stroke="#ffffff" strokeWidth="0.6" opacity="0.45"/>
            <polygon points="321,179 250,250 244,244" fill="#d8d0f0" opacity="0.85"/>
            <polygon points="321,179 250,250 256,256" fill="#5d4a8a" opacity="0.75"/>
            <polygon points="321,321 250,250 256,244" fill="#d8d0f0" opacity="0.85"/>
            <polygon points="321,321 250,250 244,256" fill="#5d4a8a" opacity="0.75"/>
            <polygon points="179,321 250,250 256,256" fill="#d8d0f0" opacity="0.85"/>
            <polygon points="179,321 250,250 244,244" fill="#5d4a8a" opacity="0.75"/>
            <polygon points="179,179 250,250 244,256" fill="#d8d0f0" opacity="0.85"/>
            <polygon points="179,179 250,250 256,244" fill="#5d4a8a" opacity="0.75"/>
            <polygon points="250,105 250,250 238,238" fill="url(#bvLight)"/>
            <polygon points="250,105 250,250 262,238" fill="url(#bvDark)"/>
            <polygon points="250,395 250,250 262,262" fill="url(#bvLight)"/>
            <polygon points="250,395 250,250 238,262" fill="url(#bvDark)"/>
            <polygon points="395,250 250,250 262,238" fill="url(#bhLight)"/>
            <polygon points="395,250 250,250 262,262" fill="url(#bhDark)"/>
            <polygon points="105,250 250,250 238,262" fill="url(#bhLight)"/>
            <polygon points="105,250 250,250 238,238" fill="url(#bhDark)"/>
            <g transform="translate(250, 95)" opacity="0.95">
              <path d="M 0,-14 L 4,-4 L 0,2 L -4,-4 Z" fill="#ffffff"/>
              <path d="M -2,-2 Q -10,-8 -8,-14 Q -4,-8 -2,-2 Z" fill="#ffffff" opacity="0.85"/>
              <path d="M 2,-2 Q 10,-8 8,-14 Q 4,-8 2,-2 Z" fill="#ffffff" opacity="0.85"/>
              <ellipse cx="0" cy="2" rx="6" ry="1.2" fill="#ffffff"/>
            </g>
            <circle cx="250" cy="250" r="18" fill="url(#cHub)"/>
            <circle cx="250" cy="250" r="18" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.9"/>
            <circle cx="250" cy="250" r="6" fill="#1a1a2e"/>
            <ellipse cx="245" cy="245" rx="3" ry="2" fill="#ffffff" opacity="0.6" transform="rotate(-30 245 245)"/>
          </svg>
          <div style={S.logo}>Aéria</div>
        </div>

        <div style={{fontSize:22,color:"rgba(255,255,255,0.92)",fontStyle:"italic",fontWeight:300,maxWidth:520,margin:"0 auto 14px",lineHeight:1.45,padding:"0 16px",letterSpacing:"0.2px"}}>
          "{L.slogan}"
        </div>
        <div style={S.tagline}>{L.tagline}</div>

        <svg viewBox="0 0 1440 40" style={{display:"block",marginTop:24,width:"100%"}}>
          <path d="M0,40 C360,0 1080,0 1440,40 L1440,40 L0,40Z" fill="#F0F4F8"/>
        </svg>
      </div>

      <div style={S.main}>

        {/* SEARCH CARD */}
        <div style={{...S.card,marginTop:-4}} className="fade-up">
          <div style={S.sectionTitle}>📍 {L.radius_label === "Rayon de recherche" ? "Votre point de départ" : L.search_btn}</div>
          <div style={S.inputWrap}>
            <input style={S.input} type="text" placeholder={L.search_placeholder} value={query}
              onChange={e=>setQuery(e.target.value)}
              onKeyDown={e=>{if(e.key==="Enter"&&suggestions.length>0)pickSuggestion(suggestions[0]);}}/>
            <Search style={{position:"absolute",right:16,top:"50%",transform:"translateY(-50%)",color:"#9CA3AF",pointerEvents:"none"}} size={20}/>
            {suggestions.length>0&&(
              <div style={S.suggestions}>
                {suggestions.map((s,i)=>(
                  <div key={i} style={S.suggItem} onClick={()=>pickSuggestion(s)}
                    onMouseEnter={e=>e.currentTarget.style.background="#F8FAFC"}
                    onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
                    <MapPin size={16} color="#94A3B8"/>
                    <div>
                      <div style={{fontWeight:600,fontSize:15}}>{s.name}</div>
                      <div style={{fontSize:12,color:"#9CA3AF"}}>{[s.admin1,s.country].filter(Boolean).join(", ")}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button style={S.locBtn} className="loc-btn" onClick={()=>{console.log("[Aeria] GPS button clicked");useLocation();}}>
            <Navigation size={18}/> {L.gps_btn}
          </button>
          <div style={{marginTop:20}}>
            <div style={S.sectionTitle}>🚗 {L.radius_label}</div>
            <div style={S.radioBtns}>
              {radiusOptions.map(r=>(
                <button key={r} style={{...S.radioBtnBase,background:radius===r?"#533483":"#F9FAFB",color:radius===r?"#fff":"#374151",borderColor:radius===r?"#533483":"#E5E7EB",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,padding:"10px 6px",minHeight:54}} onClick={()=>{console.log("[Aeria] Radius clicked:",r);setRadius(r);}}>
                  <span style={{fontSize:14,fontWeight:700,lineHeight:1}}>{r} {L.radius_unit}</span>
                  <span style={{fontSize:10,fontWeight:500,opacity:radius===r?0.85:0.6,letterSpacing:"0.2px",lineHeight:1.1,textAlign:"center"}}>{L.radius_labels?.[r]||""}</span>
                </button>
              ))}
            </div>
            <div style={{fontSize:13,color:"#9CA3AF",marginTop:8,textAlign:"center"}}>
              {L.radius_hint.replace("{min}",Math.round(radius*1.4))}
            </div>
          </div>
        </div>

        <AdBanner partner={L.partners[0]} label={L.partner_label}/>

        {loading&&(
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"40px 0"}} className="fade-up">
            <div style={{width:56,height:56,border:"4px solid #E5E7EB",borderTop:"4px solid #533483",borderRadius:"50%",animation:"spin 0.9s linear infinite"}}/>
            <div style={{fontSize:16,fontWeight:600,color:"#374151",marginTop:16}}>{step}</div>
          </div>
        )}

        {error&&!loading&&(<div style={{background:"#FEE2E2",border:"1px solid #FCA5A5",borderRadius:14,padding:16,color:"#991B1B",fontSize:15,marginBottom:16}} className="fade-up">⚠️ {error}</div>)}

        {originWx&&!loading&&(
          <div style={S.originCard} className="fade-up">
            <div style={{fontSize:12,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.6)",marginBottom:4}}>{L.origin_label}</div>
            <div style={{fontSize:20,fontWeight:700,marginBottom:12,display:"flex",alignItems:"center",gap:8}}>
              <MapPin size={18}/> {originWx.name}
            </div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div>
                <div style={{fontSize:42,fontWeight:800,lineHeight:1}}>{Math.round(originWx.temp)}°</div>
                <div style={{fontSize:15,color:"rgba(255,255,255,0.8)",marginTop:4}}>{originWx.wx.emoji} {originWx.wx.label}</div>
                <div style={{fontSize:13,color:"rgba(255,255,255,0.6)",marginTop:6}}>{L.wind_label} {Math.round(originWx.wind)} km/h · {L.rain_label} {originWx.precip.toFixed(1)} mm</div>
              </div>
              <div style={{textAlign:"center"}}>
                <ScoreRing score={originWx.score} lang={lang}/>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.6)",marginTop:4}}>{L.score_label}</div>
              </div>
            </div>
          </div>
        )}

        {results.length>0&&!loading&&(
          <>
            <div style={{fontSize:20,fontWeight:800,color:"#1E293B",marginBottom:14,marginTop:4}}>🎯 {L.results_title}</div>
            {results.map((r,i)=>{
              const sl2=scoreLabel(r.score,lang);
              const Ter=r.terrain.Icon;
              const better=betterBy(r);
              const open=expanded===i;
              return(
                <div key={i}>
                  <div className="res-card fade-up" style={{...S.resultCard,animationDelay:`${i*80}ms`}} onClick={()=>setExpanded(open?null:i)}>
                    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12}}>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6,flexWrap:"wrap"}}>
                          <span style={{...S.badge,background:r.terrain.bg,color:r.terrain.accent}}>
                            <Ter size={13}/> {r.terrain.kind}
                          </span>
                          {better>8&&(<span style={{...S.badge,background:"#F0FDF4",color:"#16A34A"}}><Sparkles size={13}/> +{Math.round(better)} {L.better_than}</span>)}
                        </div>
                        <div style={{fontSize:18,fontWeight:800,color:"#1E293B",marginBottom:3,lineHeight:1.2}}>{r.placeName}</div>
                        <div style={{fontSize:13,color:"#64748B",marginBottom:8,display:"flex",alignItems:"center",gap:4}}>
                          <Clock size={13}/> {r.dist.toFixed(0)} km · {r.direction}
                        </div>
                        <div style={{fontSize:15,fontWeight:600,color:r.terrain.accent}}>{r.terrain.tag}</div>
                      </div>
                      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,minWidth:70}}>
                        <ScoreRing score={r.score} lang={lang}/>
                        <div style={{fontSize:11,fontWeight:700,color:sl2.color,textAlign:"center"}}>{sl2.text}</div>
                      </div>
                    </div>
                    <div style={{display:"flex",gap:8,marginTop:14,flexWrap:"wrap"}}>
                      <span style={S.pill}>{r.wx.emoji} {r.wx.label}</span>
                      <span style={S.pill}><Thermometer size={13}/> {Math.round(r.tempMin)}°–{Math.round(r.tempMax)}°</span>
                      <span style={S.pill}><Droplets size={13}/> {r.precip.toFixed(1)} mm</span>
                      <span style={S.pill}>☀️ {r.sunH.toFixed(1)}h</span>
                    </div>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"center",marginTop:14,color:"#94A3B8",fontSize:13,gap:4}}>
                      {open?<><ChevronUp size={16}/> {L.less_info}</>:<><ChevronDown size={16}/> {L.more_info}</>}
                    </div>
                    {open&&(
                      <div onClick={e=>e.stopPropagation()}>
                        <div style={{height:1,background:"#F1F5F9",margin:"14px 0"}}/>
                        <div style={S.detailGrid}>
                          <div style={S.detailItem}><div style={S.detailLabel}>{L.temp_max}</div><div style={S.detailVal}>{Math.round(r.tempMax)}°C</div></div>
                          <div style={S.detailItem}><div style={S.detailLabel}>{L.wind_label}</div><div style={S.detailVal}>{Math.round(r.wind)} km/h</div></div>
                          <div style={S.detailItem}><div style={S.detailLabel}>{L.sun_label}</div><div style={S.detailVal}>{r.sunH.toFixed(1)}h</div></div>
                          <div style={S.detailItem}><div style={S.detailLabel}>{L.rain_label}</div><div style={S.detailVal}>{r.precip.toFixed(1)} mm</div></div>
                        </div>
                        <a href={`https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lon}`} target="_blank" rel="noopener noreferrer" style={S.mapsBtn}>
                          <MapPin size={18}/> {L.maps_btn} <ArrowRight size={16}/>
                        </a>
                      </div>
                    )}
                  </div>
                  {i===1&&<AdBanner partner={L.partners[1]} label={L.partner_label}/>}
                  {i===3&&<AdBanner partner={L.partners[2]} label={L.partner_label}/>}
                </div>
              );
            })}
          </>
        )}

        {!originWx&&!loading&&!error&&(
          <div className="fade-up">
            <div style={{background:"radial-gradient(ellipse at top, #1e2749 0%, #0a0e27 50%, #05071a 100%)",borderRadius:24,padding:"40px 24px 32px",textAlign:"center",marginBottom:16,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-65%)",width:340,height:340,background:"radial-gradient(circle, rgba(200,220,255,0.08) 0%, transparent 70%)",borderRadius:"50%",pointerEvents:"none"}}/>

              <div style={{display:"flex",justifyContent:"center",alignItems:"center",marginBottom:24,position:"relative"}}>
                <svg viewBox="0 0 500 500" width="240" height="240" xmlns="http://www.w3.org/2000/svg" style={{filter:"drop-shadow(0 0 30px rgba(200, 220, 255, 0.15))"}}>
                  <defs>
                    <linearGradient id="bv-l" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#ffffff"/><stop offset="100%" stopColor="#b8c2dc"/></linearGradient>
                    <linearGradient id="bv-d" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#8590b0"/><stop offset="100%" stopColor="#3d4668"/></linearGradient>
                    <linearGradient id="bh-l" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#ffffff"/><stop offset="100%" stopColor="#b8c2dc"/></linearGradient>
                    <linearGradient id="bh-d" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#8590b0"/><stop offset="100%" stopColor="#3d4668"/></linearGradient>
                    <radialGradient id="hub" cx="35%" cy="30%" r="70%"><stop offset="0%" stopColor="#ffffff"/><stop offset="25%" stopColor="#e8ecf5"/><stop offset="65%" stopColor="#7a86a8"/><stop offset="100%" stopColor="#2d3354"/></radialGradient>
                  </defs>
                  <circle cx="250" cy="250" r="245" fill="none" stroke="#ffffff" strokeWidth="1.4"/>
                  <circle cx="250" cy="250" r="238" fill="none" stroke="#ffffff" strokeWidth="0.6" opacity="0.55"/>
                  <g stroke="#ffffff" strokeWidth="0.4" opacity="0.55">
                    {[5,15,25,35,45,55,65,75,85,95,105,115,125,135,145,155,165,175,185,195,205,215,225,235,245,255,265,275,285,295,305,315,325,335,345,355].map(d=>(
                      <line key={d} x1="250" y1="7" x2="250" y2="14" transform={`rotate(${d} 250 250)`}/>
                    ))}
                  </g>
                  <g stroke="#ffffff" strokeWidth="0.8" opacity="0.85">
                    {[10,20,40,50,70,80,100,110,130,140,160,170,190,200,220,230,250,260,280,290,310,320,340,350].map(d=>(
                      <line key={d} x1="250" y1="7" x2="250" y2="18" transform={`rotate(${d} 250 250)`}/>
                    ))}
                  </g>
                  <g stroke="#ffffff" strokeWidth="1.4">
                    {[0,30,60,90,120,150,180,210,240,270,300,330].map(d=>(
                      <line key={d} x1="250" y1="7" x2="250" y2="24" transform={`rotate(${d} 250 250)`}/>
                    ))}
                  </g>
                  <g fontFamily="serif" fontSize="11" fontWeight="500" fill="#ffffff" opacity="0.9" textAnchor="middle" dominantBaseline="middle">
                    <text x="250" y="39">0</text>
                    <text x="362" y="69" transform="rotate(30 362 69)">30</text>
                    <text x="431" y="138" transform="rotate(60 431 138)">60</text>
                    <text x="461" y="250" transform="rotate(90 461 250)">90</text>
                    <text x="431" y="362" transform="rotate(120 431 362)">120</text>
                    <text x="362" y="431" transform="rotate(150 362 431)">150</text>
                    <text x="250" y="461" transform="rotate(180 250 461)">180</text>
                    <text x="138" y="431" transform="rotate(210 138 431)">210</text>
                    <text x="69" y="362" transform="rotate(240 69 362)">240</text>
                    <text x="39" y="250" transform="rotate(270 39 250)">270</text>
                    <text x="69" y="138" transform="rotate(300 69 138)">300</text>
                    <text x="138" y="69" transform="rotate(330 138 69)">330</text>
                  </g>
                  <circle cx="250" cy="250" r="215" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.7"/>
                  <g fill="#ffffff" opacity="0.55">
                    <polygon points="377,118 382,123 377,128 372,123"/>
                    <polygon points="377,372 382,377 377,382 372,377"/>
                    <polygon points="123,372 128,377 123,382 118,377"/>
                    <polygon points="123,118 128,123 123,128 118,123"/>
                  </g>
                  <g fontFamily="serif" fontWeight="700" fill="#ffffff" textAnchor="middle" dominantBaseline="middle">
                    <text x="250" y="70" fontSize="44">N</text>
                    <text x="430" y="250" fontSize="38">E</text>
                    <text x="250" y="430" fontSize="38">S</text>
                    <text x="70" y="250" fontSize="38">W</text>
                  </g>
                  <circle cx="250" cy="250" r="145" fill="none" stroke="#ffffff" strokeWidth="0.6" opacity="0.45"/>
                  <polygon points="321,179 250,250 244,244" fill="#d8dee8" opacity="0.85"/>
                  <polygon points="321,179 250,250 256,256" fill="#6b7594" opacity="0.75"/>
                  <polygon points="321,321 250,250 256,244" fill="#d8dee8" opacity="0.85"/>
                  <polygon points="321,321 250,250 244,256" fill="#6b7594" opacity="0.75"/>
                  <polygon points="179,321 250,250 256,256" fill="#d8dee8" opacity="0.85"/>
                  <polygon points="179,321 250,250 244,244" fill="#6b7594" opacity="0.75"/>
                  <polygon points="179,179 250,250 244,256" fill="#d8dee8" opacity="0.85"/>
                  <polygon points="179,179 250,250 256,244" fill="#6b7594" opacity="0.75"/>
                  <polygon points="250,105 250,250 238,238" fill="url(#bv-l)"/>
                  <polygon points="250,105 250,250 262,238" fill="url(#bv-d)"/>
                  <polygon points="250,395 250,250 262,262" fill="url(#bv-l)"/>
                  <polygon points="250,395 250,250 238,262" fill="url(#bv-d)"/>
                  <polygon points="395,250 250,250 262,238" fill="url(#bh-l)"/>
                  <polygon points="395,250 250,250 262,262" fill="url(#bh-d)"/>
                  <polygon points="105,250 250,250 238,262" fill="url(#bh-l)"/>
                  <polygon points="105,250 250,250 238,238" fill="url(#bh-d)"/>
                  <g transform="translate(250, 95)" opacity="0.95">
                    <path d="M 0,-14 L 4,-4 L 0,2 L -4,-4 Z" fill="#ffffff"/>
                    <path d="M -2,-2 Q -10,-8 -8,-14 Q -4,-8 -2,-2 Z" fill="#ffffff" opacity="0.85"/>
                    <path d="M 2,-2 Q 10,-8 8,-14 Q 4,-8 2,-2 Z" fill="#ffffff" opacity="0.85"/>
                    <ellipse cx="0" cy="2" rx="6" ry="1.2" fill="#ffffff"/>
                  </g>
                  <circle cx="250" cy="250" r="18" fill="url(#hub)"/>
                  <circle cx="250" cy="250" r="18" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.9"/>
                  <circle cx="250" cy="250" r="6" fill="#0a0e27"/>
                </svg>
              </div>

              <div style={{fontSize:18,fontWeight:300,fontStyle:"italic",color:"#fff",lineHeight:1.4,marginBottom:20,maxWidth:320,margin:"0 auto 20px",letterSpacing:"0.3px"}}>
                {L.slogan}
              </div>

              <div style={{fontSize:24,fontWeight:800,color:"#fff",lineHeight:1.3,marginBottom:12}}>
                {L.hero_title}<br/>
                <span style={{color:"#c4b5fd"}}>{L.hero_sub}</span>
              </div>

              <div style={{fontSize:14,color:"rgba(255,255,255,0.75)",lineHeight:1.7,maxWidth:300,margin:"0 auto"}}>{L.hero_desc}</div>
            </div>

            <div style={{...S.card,padding:"40px 32px",marginBottom:16}}>
              <div style={{fontSize:26,fontWeight:700,color:"#1E293B",marginBottom:32,textAlign:"center",letterSpacing:"-0.3px"}}>{L.how_title}</div>
              {L.steps.map((s,i)=>(
                <div key={i} style={{display:"flex",gap:20,alignItems:"flex-start",marginBottom:i===L.steps.length-1?0:32}}>
                  <div style={{width:64,height:64,borderRadius:18,background:["#EDE9FE","#E0F2FE","#ECFDF5"][i],display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    {i===0&&(
                      <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
                        <circle cx="32" cy="32" r="20" stroke="#7c3aed" strokeWidth="2" fill="none" opacity="0.25"/>
                        <circle cx="32" cy="32" r="14" stroke="#7c3aed" strokeWidth="2" fill="none" opacity="0.5" strokeDasharray="2 2"/>
                        <circle cx="32" cy="32" r="8" fill="#ddd6fe" stroke="#5b21b6" strokeWidth="2"/>
                        <path d="M32 28 L33.5 31 L36.5 31 L34 33 L35 36 L32 34 L29 36 L30 33 L27.5 31 L30.5 31 Z" fill="#fcd34d" stroke="#f59e0b" strokeWidth="0.6"/>
                      </svg>
                    )}
                    {i===1&&(
                      <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
                        <circle cx="32" cy="32" r="22" fill="none" stroke="#0c4a6e" strokeWidth="2" strokeDasharray="3 3"/>
                        <circle cx="32" cy="32" r="14" fill="none" stroke="#0c4a6e" strokeWidth="2" opacity="0.6"/>
                        <circle cx="32" cy="32" r="6" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2"/>
                        <circle cx="32" cy="32" r="2" fill="#0c4a6e"/>
                        <circle cx="50" cy="14" r="4" fill="#fcd34d"/>
                        <circle cx="50" cy="14" r="4" fill="none" stroke="#f59e0b" strokeWidth="1"/>
                        <line x1="50" y1="6" x2="50" y2="9" stroke="#fcd34d" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="50" y1="19" x2="50" y2="22" stroke="#fcd34d" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="42" y1="14" x2="45" y2="14" stroke="#fcd34d" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="55" y1="14" x2="58" y2="14" stroke="#fcd34d" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    )}
                    {i===2&&(
                      <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
                        <path d="M10 20 L24 16 L40 20 L54 16 L54 48 L40 52 L24 48 L10 52 Z" fill="#dcfce7" stroke="#166534" strokeWidth="2" strokeLinejoin="round"/>
                        <line x1="24" y1="16" x2="24" y2="48" stroke="#166534" strokeWidth="1.5" opacity="0.5"/>
                        <line x1="40" y1="20" x2="40" y2="52" stroke="#166534" strokeWidth="1.5" opacity="0.5"/>
                        <path d="M16 42 Q24 30, 32 36 Q42 42, 48 28" stroke="#166534" strokeWidth="2" strokeLinecap="round" fill="none" strokeDasharray="2 2"/>
                        <circle cx="16" cy="42" r="2.5" fill="#166534"/>
                        <circle cx="48" cy="28" r="5" fill="#fcd34d" stroke="#f59e0b" strokeWidth="1.2"/>
                        <line x1="48" y1="20" x2="48" y2="22" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="48" y1="34" x2="48" y2="36" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="40" y1="28" x2="42" y2="28" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="54" y1="28" x2="56" y2="28" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="42" y1="22" x2="43.5" y2="23.5" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="52.5" y1="32.5" x2="54" y2="34" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    )}
                  </div>
                  <div style={{flex:1,paddingTop:4}}>
                    <div style={{fontSize:18,fontWeight:700,color:"#533483",marginBottom:6,letterSpacing:"-0.2px"}}>{s.t}</div>
                    <div style={{fontSize:16,color:"#475569",lineHeight:1.65}}>{s.d}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{...S.card,padding:"32px 24px",marginBottom:16}}>
              <div style={{fontSize:14,fontWeight:800,color:"#94a3b8",marginBottom:24,textAlign:"center",letterSpacing:"3px",textTransform:"uppercase"}}>{L.results_title || "Destinations"}</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[
                  {svg:"coast",lieu:L.terrain.coast,desc:L.terrain_tag.coast,bg:"#ECFDF5"},
                  {svg:"hiking",lieu:L.terrain.hiking,desc:L.terrain_tag.hiking,bg:"#FEF9C3"},
                  {svg:"food",lieu:L.terrain.food,desc:L.terrain_tag.food,bg:"#FFE4E6"},
                  {svg:"culture",lieu:L.terrain.culture,desc:L.terrain_tag.culture,bg:"#E0E7FF"},
                  {svg:"view",lieu:L.terrain.view,desc:L.terrain_tag.view,bg:"#E0F2FE"},
                  {svg:"family",lieu:L.terrain.family,desc:L.terrain_tag.family,bg:"#F3E8FF"},
                ].map(d=>(
                  <div key={d.lieu} style={{display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",gap:14,background:d.bg,borderRadius:18,padding:"24px 12px",minHeight:180}}>
                    <div style={{width:"min(72px, 22vw)",height:"min(72px, 22vw)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                      {d.svg==="coast"&&(
                        <svg viewBox="0 0 64 64" fill="none" width="100%" height="100%">
                          <path d="M6 48 Q16 44, 26 48 T46 48 T58 48" stroke="#059669" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4"/>
                          <path d="M6 53 Q16 49, 26 53 T46 53 T58 53" stroke="#059669" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7"/>
                          <line x1="32" y1="22" x2="32" y2="48" stroke="#0f3460" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M14 22 Q32 6, 50 22" fill="#fef3c7" stroke="#0f3460" strokeWidth="2" strokeLinejoin="round"/>
                          <path d="M22 22 L24 12" stroke="#0f3460" strokeWidth="1.4" opacity="0.6"/>
                          <path d="M32 22 L32 8" stroke="#0f3460" strokeWidth="1.4" opacity="0.6"/>
                          <path d="M42 22 L40 12" stroke="#0f3460" strokeWidth="1.4" opacity="0.6"/>
                          <circle cx="48" cy="14" r="3.5" fill="#fcd34d"/>
                          <circle cx="48" cy="14" r="3.5" fill="none" stroke="#f59e0b" strokeWidth="1"/>
                        </svg>
                      )}
                      {d.svg==="hiking"&&(
                        <svg viewBox="0 0 64 64" fill="none" width="100%" height="100%">
                          <path d="M4 50 L20 22 L36 50 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="2" strokeLinejoin="round"/>
                          <path d="M22 50 L36 30 L48 42 L60 50 Z" fill="#fde68a" stroke="#92400e" strokeWidth="2" strokeLinejoin="round"/>
                          <path d="M14 32 L20 22 L26 32 L22 30 L20 32 L18 30 Z" fill="#fff" stroke="#92400e" strokeWidth="1.4" strokeLinejoin="round"/>
                          <path d="M32 50 Q36 44, 30 38 Q26 32, 32 28" stroke="#92400e" strokeWidth="1.7" strokeLinecap="round" strokeDasharray="2 2" fill="none"/>
                          <circle cx="48" cy="14" r="3.5" fill="#fcd34d"/>
                          <circle cx="48" cy="14" r="3.5" fill="none" stroke="#f59e0b" strokeWidth="1"/>
                        </svg>
                      )}
                      {d.svg==="food"&&(
                        <svg viewBox="0 0 64 64" fill="none" width="100%" height="100%">
                          <path d="M14 24 Q14 32, 19 36 L19 44" stroke="#9f1239" strokeWidth="2" strokeLinecap="round" fill="none"/>
                          <path d="M24 24 Q24 32, 19 36" stroke="#9f1239" strokeWidth="2" strokeLinecap="round" fill="none"/>
                          <path d="M15 26 Q19 30, 23 26 Q22 32, 19 35 Q16 32, 15 26 Z" fill="#fecdd3" opacity="0.8"/>
                          <line x1="14" y1="46" x2="24" y2="46" stroke="#9f1239" strokeWidth="2" strokeLinecap="round"/>
                          <ellipse cx="44" cy="34" rx="14" ry="3" fill="#fecdd3" stroke="#9f1239" strokeWidth="2"/>
                          <ellipse cx="44" cy="32" rx="11" ry="2" fill="#fff" stroke="#9f1239" strokeWidth="1.4"/>
                          <line x1="38" y1="20" x2="38" y2="32" stroke="#9f1239" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M36 20 L36 24 M38 20 L38 24 M40 20 L40 24" stroke="#9f1239" strokeWidth="1.4" strokeLinecap="round"/>
                          <line x1="50" y1="20" x2="50" y2="32" stroke="#9f1239" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M48 20 Q50 18, 52 20 L52 26 L48 26 Z" fill="#fecdd3" stroke="#9f1239" strokeWidth="1.4"/>
                          <circle cx="50" cy="50" r="3.5" fill="#fcd34d"/>
                          <circle cx="50" cy="50" r="3.5" fill="none" stroke="#f59e0b" strokeWidth="1"/>
                        </svg>
                      )}
                      {d.svg==="culture"&&(
                        <svg viewBox="0 0 64 64" fill="none" width="100%" height="100%">
                          <path d="M10 22 L32 8 L54 22 Z" fill="#c7d2fe" stroke="#1e1b4b" strokeWidth="2" strokeLinejoin="round"/>
                          <line x1="8" y1="24" x2="56" y2="24" stroke="#1e1b4b" strokeWidth="2.8" strokeLinecap="round"/>
                          <line x1="14" y1="26" x2="14" y2="48" stroke="#1e1b4b" strokeWidth="2.2" strokeLinecap="round"/>
                          <line x1="23" y1="26" x2="23" y2="48" stroke="#1e1b4b" strokeWidth="2.2" strokeLinecap="round"/>
                          <line x1="32" y1="26" x2="32" y2="48" stroke="#1e1b4b" strokeWidth="2.2" strokeLinecap="round"/>
                          <line x1="41" y1="26" x2="41" y2="48" stroke="#1e1b4b" strokeWidth="2.2" strokeLinecap="round"/>
                          <line x1="50" y1="26" x2="50" y2="48" stroke="#1e1b4b" strokeWidth="2.2" strokeLinecap="round"/>
                          <line x1="8" y1="50" x2="56" y2="50" stroke="#1e1b4b" strokeWidth="2.8" strokeLinecap="round"/>
                          <line x1="6" y1="54" x2="58" y2="54" stroke="#1e1b4b" strokeWidth="1.7" strokeLinecap="round" opacity="0.6"/>
                          <circle cx="32" cy="14" r="3.5" fill="#fcd34d"/>
                          <circle cx="32" cy="14" r="3.5" fill="none" stroke="#f59e0b" strokeWidth="1"/>
                        </svg>
                      )}
                      {d.svg==="view"&&(
                        <svg viewBox="0 0 64 64" fill="none" width="100%" height="100%">
                          <rect x="8" y="20" width="48" height="32" rx="4" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2"/>
                          <rect x="20" y="14" width="14" height="6" rx="1" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="2"/>
                          <circle cx="32" cy="36" r="11" fill="#fff" stroke="#0c4a6e" strokeWidth="2"/>
                          <circle cx="32" cy="36" r="7" fill="#bae6fd" stroke="#0c4a6e" strokeWidth="1.7"/>
                          <circle cx="32" cy="36" r="3.5" fill="#0c4a6e"/>
                          <ellipse cx="29" cy="33" rx="2" ry="1.5" fill="#fff" opacity="0.7"/>
                          <circle cx="48" cy="26" r="1.5" fill="#0c4a6e"/>
                          <circle cx="14" cy="26" r="3.5" fill="#fcd34d"/>
                          <circle cx="14" cy="26" r="3.5" fill="none" stroke="#f59e0b" strokeWidth="1"/>
                          <line x1="14" y1="20" x2="14" y2="22" stroke="#fcd34d" strokeWidth="1.4" strokeLinecap="round"/>
                          <line x1="14" y1="30" x2="14" y2="32" stroke="#fcd34d" strokeWidth="1.4" strokeLinecap="round"/>
                          <line x1="8" y1="26" x2="10" y2="26" stroke="#fcd34d" strokeWidth="1.4" strokeLinecap="round"/>
                        </svg>
                      )}
                      {d.svg==="family"&&(
                        <svg viewBox="0 0 64 64" fill="none" width="100%" height="100%">
                          <circle cx="22" cy="20" r="5" fill="#e9d5ff" stroke="#581c87" strokeWidth="2"/>
                          <path d="M14 48 Q14 32, 22 32 Q30 32, 30 48" fill="#e9d5ff" stroke="#581c87" strokeWidth="2" strokeLinejoin="round"/>
                          <circle cx="44" cy="22" r="4.5" fill="#e9d5ff" stroke="#581c87" strokeWidth="2"/>
                          <path d="M37 48 Q37 33, 44 33 Q51 33, 51 48" fill="#e9d5ff" stroke="#581c87" strokeWidth="2" strokeLinejoin="round"/>
                          <circle cx="33" cy="38" r="3.5" fill="#fcd34d" stroke="#581c87" strokeWidth="1.7"/>
                          <path d="M28 52 Q28 42, 33 42 Q38 42, 38 52" fill="#fcd34d" stroke="#581c87" strokeWidth="1.7" strokeLinejoin="round"/>
                          <path d="M32 8 C32 6, 30 4, 28 6 C26 4, 24 6, 24 8 C24 10, 28 13, 28 13 C28 13, 32 10, 32 8 Z" fill="#fcd34d" stroke="#f59e0b" strokeWidth="1"/>
                        </svg>
                      )}
                    </div>
                    <div style={{fontSize:"clamp(15px, 4vw, 18px)",fontWeight:800,color:"#0f172a",lineHeight:1.25,letterSpacing:"-0.2px"}}>{d.lieu}</div>
                    <div style={{fontSize:"clamp(12px, 3.2vw, 14px)",color:"#475569",lineHeight:1.5,fontWeight:500}}>{d.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{background:"linear-gradient(135deg,#1a1a2e 0%,#16213e 35%,#0f3460 65%,#533483 100%)",borderRadius:24,padding:"56px 32px",textAlign:"center",marginBottom:16,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:"-30%",left:"50%",transform:"translateX(-50%)",width:"120%",height:"100%",background:"radial-gradient(ellipse at center, rgba(196,181,253,0.15) 0%, transparent 60%)",pointerEvents:"none"}}/>
              <div style={{position:"relative",zIndex:1}}>
                <div style={{fontFamily:"'Cormorant Garamond', Georgia, serif",fontSize:32,fontWeight:400,fontStyle:"italic",color:"#fff",lineHeight:1.25,marginBottom:6,letterSpacing:"-0.5px"}}>{L.cta_final}</div>
                <div style={{fontFamily:"'Cormorant Garamond', Georgia, serif",fontSize:24,fontWeight:300,fontStyle:"italic",color:"rgba(255,255,255,0.78)",lineHeight:1.3,marginBottom:32,letterSpacing:"-0.3px"}}>{L.cta_sub}</div>
                <div style={{width:48,height:1,background:"rgba(255,255,255,0.3)",margin:"0 auto 24px"}}/>
                <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{background:"#fff",color:"#1a1a2e",border:"none",padding:"14px 32px",borderRadius:999,fontSize:15,fontWeight:600,letterSpacing:"0.3px",cursor:"pointer",fontFamily:"inherit",marginBottom:28,transition:"all 0.2s",boxShadow:"0 4px 16px rgba(0,0,0,0.15)"}}>{L.cta_btn} →</button>
                <div style={{fontSize:11,fontWeight:500,letterSpacing:"3px",textTransform:"uppercase",color:"rgba(255,255,255,0.55)"}}>{L.cta_signature}</div>
              </div>
            </div>
          </div>
        )}

        <div style={{textAlign:"center",fontSize:12,color:"#94A3B8",marginTop:8,lineHeight:1.8}}>
          <div style={{fontWeight:700,color:"#533483",fontSize:14,marginBottom:4}}>Aéria</div>
          <div>Open-Meteo · CC BY 4.0</div>
          <div style={{marginTop:4}}>🌍 {Object.keys(LANGUAGES).length} languages · {Object.keys(LANGUAGES).map(l=>LANGUAGES[l].flag).join(" ")}</div>
        </div>
      </div>
    </div>
  );
}
