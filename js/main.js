
const API_URL = "https://casalivr.uber.space/goldendeserttours-api";
const CONTACT_URL = `${API_URL}/api/kontakt`;

const translations = {
  de: {
    topline: "Dein Abenteuer beginnt in Marokko",
    navHome: "Start", navTours: "Erlebnisse", navAbout: "Über uns",
    navFindAdventure: "Finde dein Abenteuer", navHamada: "The Hamada Tour", navSaharaTrekking: "Sahara-Trekking",
    navGallery: "Galerie", navActivities: "Aktivitäten", navActHorse: "Reiten", navActCamel: "Kamelreiten", navActQuad: "Quadfahren", navActBuggy: "Buggyfahren", navActJeep: "Jeep 4×4", navActKtm: "KTM-Motorräder", navPrices: "Transport", navContact: "Kontakt", navCta: "Reiseanfrage senden",
    heroEyebrow: "AUTHENTISCHE ERLEBNISSE IN MAROKKO",
    heroTitle: "Wo die Wüste<br><em>deine Geschichte</em><br>schreibt.",
    heroCopy: "Erlebe die Magie der Sahara – auf vier Rädern, auf dem Rücken eines Kamels oder unter einem unvergesslichen Sternenhimmel.",
    heroButton: "Erlebnisse entdecken", heroMore: "Mehr über uns ↓",
    introLabel: "DAS ABENTEUER RUFT",
    introTitle: "Mehr als eine Reise.<br><em>Ein Gefühl, das bleibt.</em>",
    introCopy: "Von goldenen Dünen bis zu stillen Nächten im Wüstencamp: Entdecke Marokko mit Erlebnissen, die in Erinnerung bleiben.",
    experiencesLabel: "UNSERE ERLEBNISSE",
    experiencesTitle: "Finde dein <em>Abenteuer.</em>",
    experiencesSub: "Kleine und große Momente, die Marokko unvergesslich machen.",
    pricesLabel: "TRANSPORT & PREISE", pricesTitle: "Sicher unterwegs.<br><em>Fair kalkuliert.</em>", pricesSub: "Klare Orientierung für deine Reise in die Sahara. Alle Angebote können individuell angefragt werden.", priceUnitVehicle: "PRO FAHRZEUG", priceUnitPerson: "PRO PERSON", price4x4ShortTitle: "Schnelle Entdeckungstour", price4x4ShortCopy: "Eine intensive einstündige Tour mitten durch die Sanddünen – wahlweise zum Sonnenaufgang oder zum Sonnenuntergang.", price4x4CultureTitle: "Kultur- und Naturerlebnis", price4x4CultureCopy: "Eine 3- bis 4-stündige Tour: Besuch einer Oase und eines traditionellen Brunnens, Begegnung mit einer Nomadenfamilie, Einblick in ihren Alltag und ihre Tiere sowie traditioneller Tee und ein kleiner Snack. Zum Abschluss genießen Sie den Sonnenuntergang auf einer hohen Düne.", priceOnRequest: "Preis auf Anfrage", priceUpTo4: "bis zu 4 Gäste", priceCamelTitle: "Kamelritt bei Sonnenuntergang", priceCamelCopy: "Ein besonderer Weg durch die goldenen Dünen der Sahara.", pricePerPerson: "pro Person", priceStandardTitle: "Standard Wüstencamp", priceStandardCopy: "Eine Nacht mitten in der Wüste – unter einem weiten Sternenhimmel.", pricePerNight: "pro Person / Nacht", priceLuxuryTitle: "Luxury Wüstencamp", priceLuxuryCopy: "Eine besondere Wüstennacht mit einem Hauch mehr Komfort.", pricePopular: "BESONDERES ERLEBNIS", priceTransferTitle: "Private Car Transfer", priceTransferCopy: "Privater Transfer zwischen Errachidia und Merzouga für bis zu 4 Personen inklusive Gepäck. Abholung am Flughafen, am Hotel oder an einem vereinbarten Treffpunkt. Abholzeit und Ziel stimmen wir vorab mit dir ab.", priceTaxiTitle: "Taxi-Transfer", priceTaxiCopy: "Direkte Taxifahrt zwischen Errachidia und Merzouga. Abholzeit und Treffpunkt stimmen wir bei deiner Anfrage mit dir ab.", priceOneWay: "einfache Fahrt", priceAsk: "Jetzt anfragen <span>↗</span>", priceOptionOne: "OPTION 01", priceOptionTwo: "OPTION 02", priceCustomTitle: "Eine andere Route oder eine größere Gruppe?", priceCustomCopy: "Kontaktiere uns für ein individuelles Angebot.", priceCustomButton: "Individuelle Anfrage",
    tour1Title: "Sahara 4×4 Touren",
    tour1Copy: "Entdecke die Weite der Wüste und ihre faszinierenden Landschaften im Geländewagen.",
    tour2Title: "Kamelritte",
    tour2Copy: "Erlebe die Wüste auf traditionelle und entschleunigte Weise.",
    tour3Title: "Übernachtung im Wüstencamp",
    tour3Copy: "Genieße den Sonnenuntergang und einen beeindruckenden Sternenhimmel.",
    tour4Title: "Jeep- & Taxi-Transfers",
    tour4Copy: "Privater Jeep- oder Taxi-Transfer zwischen Errachidia und Merzouga.",
    expImageCaption: "PRIVATE 4×4-EXPEDITION · SÜDMAROKKO",
    expEyebrow: "EXKLUSIVE PRIVATREISE",
    expDuration: "6 TAGE · 5 NÄCHTE",
    expTitle: "The Hamada Tour — <em>6 Tage / 5 Nächte</em>",
    expSubtitle: "Private 4×4-Expedition",
    expIntro: "Sechs Tage echtes Offroad-Abenteuer durch den Süden Marokkos: von den Höhen des Hohen Atlas über weite, steinige Hamada-Hochebenen bis zu unberührten Wüstendünen – ohne auf Komfort zu verzichten. Die private Rundreise beginnt und endet in Marrakesch und führt weit abseits der üblichen Touristenrouten.",
    expLogisticsTitle: "Unterstützung durch ein Begleitfahrzeug",
    expLogisticsCopy: "Ihr eigener 4×4-Geländewagen bleibt geräumig und komfortabel. Ein separates Begleitfahrzeug transportiert während der gesamten Reise das Gepäck, die Campingausrüstung und eine mobile Küche.",
    expComfortTitle: "Wüstenerlebnis und ausgewählter Komfort",
    expComfortCopy: "Zwei Nächte verbringen Sie fernab der Zivilisation in privaten, mobilen Expeditionscamps mitten in der Wüste. Hinzu kommen drei sorgfältig ausgewählte Unterkünfte: eine authentische Wüstenlodge in Foum Zguid, ein luxuriöses Bivouac (Bivouac Luxe) mit Kamelritt zum Sonnenuntergang in Merzouga sowie ein charaktervolles Riad oder Gästehaus in Boumalne Dades.",
    expHeritageTitle: "Kultur, Ursprünglichkeit und Exklusivität",
    expHeritageCopy: "Von Oasentälern und eindrucksvollen Schluchten bis in abgelegene Gebiete nomadischer Gemeinschaften verbindet diese Reise ursprüngliche Landschaften mit dem Kunsthandwerk und der Gastfreundschaft Südmarokkos. Den detaillierten<br>Tagesablauf und die privaten Routenkoordinaten erhalten Sie exklusiv auf Anfrage.",
    expCta: "Diese private Expedition anfragen <b>↗</b>",
    hamadaTitle: "THE HAMADA TOUR",
    hamadaSubtitle: "6 Tage / 5 Nächte – Private 4×4-Wüstenexpedition",
    hamadaLead: "Entdecke die wilde Schönheit Südmarokkos auf einer exklusiven sechstägigen 4×4-Expedition. Erkunde das Hohe Atlasgebirge, weite steinige Hamada-Hochebenen, abgelegene Oasen und goldene Dünen – mit authentischen Wüstenerlebnissen und privaten mobilen Camps.",
    hamadaStart: "Ausgangspunkt und Rückkehr nach Wunsch: Marrakesch, Agadir, Ouarzazate oder andere Orte auf Anfrage.",
    hamadaHighlightsTitle: "Höhepunkte der Tour",
    hamadaHighlights: "<li>Überquerung des spektakulären Hohen Atlas.</li><li>Erkundung abgelegener Wüstenplateaus und versteckter Täler.</li><li>Private mobile Camps unter dem Sternenhimmel.</li><li>Nomadische Landschaften und authentisches Wüstenleben entdecken.</li><li>Kamelritt bei Sonnenuntergang in Merzouga.</li><li>Besuch der beeindruckenden Todra-Schlucht und des Dades-Tals.</li>",
    hamadaItineraryTitle: "Reiseverlauf im Überblick",
    hamadaItinerary: "<li><strong>Tag 1:</strong> Startort – Hoher Atlas – Foum Zguid.</li><li><strong>Tag 2:</strong> Hamada-Offroad-Durchquerung – privates Wüstencamp.</li><li><strong>Tag 3:</strong> Tiefe Wüstenerkundung – Gebiete der Nomaden.</li><li><strong>Tag 4:</strong> Hamada – Merzouga – Kamelritt bei Sonnenuntergang.</li><li><strong>Tag 5:</strong> Merzouga – Todra-Schlucht – Dades-Tal.</li><li><strong>Tag 6:</strong> Dades – Ouarzazate – Zielort.</li>",
    hamadaIncludedTitle: "Im Preis enthalten",
    hamadaIncluded: "<li>Privater 4×4 mit professionellem Fahrer und Reiseleiter.</li><li>Eigenes 4×4-Begleitfahrzeug.</li><li>Erfahrenes Expeditionsteam und privater Koch.</li><li>5 Übernachtungen in ausgewählten Unterkünften.</li><li>Private mobile Wüstencamps.</li><li>Mahlzeiten während der Campingtage.</li><li>Kamelritt bei Sonnenuntergang in Merzouga.</li><li>Trinkwasser und Transfers von und zu deiner Unterkunft.</li>",
    hamadaExcludedTitle: "Nicht enthalten",
    hamadaExcluded: "<li>Internationale Flüge und Reiseversicherung.</li><li>Ausgewählte Mittagessen und Getränke.</li><li>Persönliche Ausgaben und Trinkgelder.</li><li>Optionale Eintrittsgebühren für Sehenswürdigkeiten.</li>",
    hamadaDurationLabel: "Dauer",
    hamadaDepartureLabel: "Abfahrt & Rückkehr",
    hamadaTourTypeLabel: "Reiseart",
    hamadaPriceLabel: "Preis",
    hamadaDeparture: "Marrakesch, Agadir, Ouarzazate oder andere Orte auf Anfrage.",
    hamadaTourType: "Private 4×4-Expedition",
    hamadaPrice: "Auf Anfrage – abhängig von Gruppengröße und Unterkunftskategorie.",
    hamadaClosing: "Geh über das Gewöhnliche hinaus. Entdecke die echte Sahara mit MOROCCO AL HAMADA TOURS.",
    hamadaCta: "Diese private Expedition anfragen <b>↗</b>",

    quote: "Manche Orte besucht man. Andere trägt man für immer im Herzen.",
    aboutLabel: "ÜBER MOROCCO AL HAMADA TOUR",
    aboutTitle: "Marokko erleben.<br><em>Mit offenen Augen.</em>",
    aboutCopy: "Morocco Al Hamada Tour möchte dir die besondere Schönheit Marokkos näherbringen.",
    aboutCopy2: "Du hast Fragen oder schon eine konkrete Vorstellung? Schreib uns.",
    aboutButton: "Lerne uns kennen",
    principlesEyebrow: "WORAN WIR GLAUBEN",
    principlesTitle: "Was jede Reise für uns <em>besonders macht.</em>",
    principlesIntro: "Vier Gedanken, die unsere Art zu reisen und Gäste willkommen zu heißen, prägen.",
    principleLocalTitle: "Aus der Region",
    principleLocalCopy: "Wir arbeiten mit Menschen aus Merzouga und der Umgebung, die ihre Heimat kennen und ihre Geschichten gerne mit dir teilen.",
    principleNatureTitle: "Mit Respekt für die Natur",
    principleNatureCopy: "Die Dünen sind ein kostbarer Lebensraum. Wir gehen achtsam mit der Wüste um und möchten sie auch für kommende Generationen bewahren.",
    principleSmallTitle: "Zeit statt Eile",
    principleSmallCopy: "Wir halten unsere Gruppen bewusst überschaubar. So bleibt Raum für persönliche Betreuung, spontane Pausen und die Ruhe der Sahara.",
    principleCultureTitle: "Begegnungen, die bleiben",
    principleCultureCopy: "Wir möchten dir die Kultur der Region auf natürliche Weise näherbringen – durch echte Gespräche, lokale Traditionen und gemeinsame Momente.",
    galleryLabel: "MOMENTE IN MAROKKO",
    galleryTitle: "Die Schönheit <em>entdecken.</em>",
    gallerySub: "Ein kleiner Vorgeschmack auf das, was dich erwartet.",
    galleryMore: "Mehr anzeigen", galleryAll: "Alle anzeigen", galleryLess: "Weniger anzeigen",
    contactLabel: "DEIN NÄCHSTES ABENTEUER",
    contactTitle: "Bereit für<br><em>Marokko?</em>",
    contactCopy: "Erzähl uns von deinen Plänen. Sende uns eine Anfrage und lass uns gemeinsam deine Reiseidee besprechen.",
    formName: "Dein Name", formEmail: "Deine E-Mail",
    formInterest: "Wofür interessierst du dich?",
    formChoose: "Bitte auswählen",
    formOptionSahara: "Sahara 4×4 Tour",
    formOptionCamel: "Kamelritt",
    formOptionCamp: "Wüstencamp",
    formOptionAirport: "Jeep- oder Taxi-Transfer",
    formOther: "Sonstiges",
    formDate: "Reisedatum (optional)", formMessage: "Deine Nachricht",
    formSend: "Anfrage senden",
    formHint: "Deine Anfrage wird direkt an Morocco Al Hamada Tour übermittelt.",
    formSuccess: "Vielen Dank! Deine Anfrage wurde erfolgreich übermittelt.",
    formSavedNoEmail: "Deine Anfrage wurde gespeichert, aber die Benachrichtigungs-E-Mail konnte nicht versendet werden. Bitte kontaktiere uns zusätzlich per WhatsApp.",
    formError: "Die Anfrage konnte nicht gespeichert werden. Bitte versuche es erneut oder kontaktiere uns per WhatsApp.",
    footerLine: "Unvergessliche Erlebnisse. Echte Erinnerungen.",
    imprint: "Impressum", privacy: "Datenschutz",
    formPlaceholder: "Deine Nachricht ...",
    namePlaceholder: "Name", emailPlaceholder: "name@example.com",
        trekPhotoDays: "6 NÄCHTE",
        trekPhotoTitle: "SAHARA TREKKING",
        trekEyebrow: "DAS BESONDERE SAHARA-ABENTEUER",
        trekTitle: "Sahara-Trekking & Camping-Abenteuer",
        trekIntro: "Ein authentisches Erlebnis aus der Stille goldener Dünen, alter Bergbaugeschichte und nomadischer Gastfreundschaft – weit abseits der üblichen Touristenpfade.",
        trekDurationLabel: "DAUER",
        trekDuration: "7 Tage / 6 Nächte – davon 5 Tage Trekking und Wüstenabenteuer",
        trekWalkingLabel: "GEHZEIT",
        trekWalking: "Ca. 5 Stunden täglich, verteilt auf Morgen und späten Nachmittag mit Mittagspause",
        trekStayLabel: "UNTERKUNFT",
        trekStay: "Mobile Biwak-Camps mitten in der Natur und 1 Nacht in einer komfortablen Unterkunft in Merzouga",
        trekTransportLabel: "TRANSPORT",
        trekTransport: "Komfortables 4x4-Fahrzeug sowie Kamele für den Gepäcktransport während der Wanderung",
        trekWhyTitle: "Warum dieses Trekking wählen?",
        trekWhy1: "Ein authentisches Erlebnis abseits der Massen in der echten Sahara.",
        trekWhy2: "Erfahrenes lokales Team aus Wüstenführer, Koch und Kamelführer.",
        trekWhy3: "Angenehmer Wander-Rhythmus mit Rücksicht auf die Mittagshitze.",
        trekCtaText: "Bereit für das Abenteuer? Kontaktiere uns per WhatsApp oder über die Reiseanfrage für den vollständigen Reiseverlauf und ein individuelles Angebot – für Alleinreisende, Paare und kleine Gruppen.",
        trekWhatsApp: "Jetzt per WhatsApp anfragen",
        trekContact: "Oder Reiseanfrage senden",
    trekPhotoDays: "7 TAGE · 6 NÄCHTE", trekEyebrow: "SAHARA-TREKKING-EXPEDITION", trekTitle: "SAHARA-TREKKING <em>EXPEDITION</em>", trekSubtitle: "7 Tage / 6 Nächte – Authentisches Wüsten-Trekking-Erlebnis", trekIntro: "Entdecke die friedliche und ursprüngliche Seite der marokkanischen Sahara auf einer siebentägigen Trekkingreise. Wandere durch beeindruckende goldene Dünen, abgelegene Wüstenlandschaften und unberührte Natur und erlebe traditionelle nomadische Gastfreundschaft sowie unvergessliche Nächte unter dem Sternenhimmel.", trekDurationLabel: "DAUER", trekDuration: "7 Tage / 6 Nächte", trekDifficultyLabel: "SCHWIERIGKEIT", trekDifficulty: "Mittel – geeignet für Wander- und Naturliebhaber.", trekDepartureLabel: "ABFAHRT & RÜCKKEHR", trekDeparture: "Marrakech, Agadir, Ouarzazate oder andere Orte auf Anfrage.", trekTypeLabel: "REISEART", trekType: "Private Sahara-Trekking-Expedition.", trekPriceLabel: "PREIS", trekPrice: "Auf Anfrage – abhängig von Gruppengröße und Reisegestaltung.", trekHighlightsTitle: "Höhepunkte der Reise", trekHighlights: "<li>Erkunde die Sahara auf täglich geführten Trekkingrouten.</li><li>Entdecke spektakuläre Dünen und abgelegene Wüstenlandschaften.</li><li>Erlebe authentisches mobiles Wüstencamping.</li><li>Genieße traditionelle marokkanische Mahlzeiten, zubereitet von einem lokalen Koch.</li><li>Lerne die lokale Nomadenkultur und Wüstentraditionen kennen.</li><li>Erhole dich in ausgewählten Unterkünften vor Ort.</li><li>Erlebe eine umfassend unterstützte Trekkingtour mit einem professionellen lokalen Team.</li>", trekItineraryTitle: "Überblick über den Reiseverlauf", trekItinerary: "Eine sorgfältig geplante siebentägige Reise mit täglichen Wanderungen, Wüstenerkundungen, mobilen Camps und komfortablen Unterkünften vor Ort. Die genaue Route und die Übernachtungsorte werden nach der Buchungsbestätigung mitgeteilt.", trekIncludedTitle: "Im Preis enthalten", trekIncluded: "<li>Lokaler Trekkingführer und Support-Team.</li><li>Transport innerhalb des Landes.</li><li>6 Übernachtungen in Unterkünften und Wüstencamps.</li><li>Mahlzeiten während der Trekkingtage.</li><li>Grundlegende Campingausrüstung.</li><li>Koch und Unterstützung beim Camp.</li><li>Trinkwasser während der Expedition.</li>", trekExcludedTitle: "Nicht im Preis enthalten", trekExcluded: "<li>Internationale Flüge und Reiseversicherung.</li><li>Persönliche Trekkingausrüstung.</li><li>Persönliche Ausgaben und Trinkgelder.</li><li>Zusätzliche Getränke und optionale Aktivitäten.</li>", trekClosing: "Gehe über das Gewöhnliche hinaus. Erlebe die Sahara zu Fuß mit MOROCCO AL HAMADA TOURS.", trekWhatsApp: "Per WhatsApp anfragen", trekContact: "Reiseanfrage senden"
  },

  en: {
    topline: "Your adventure begins in Morocco",
    navHome: "Home", navTours: "Experiences", navAbout: "About us",
    navFindAdventure: "Find Your Adventure", navHamada: "The Hamada Tour", navSaharaTrekking: "Sahara Trekking",
    navGallery: "Gallery", navActivities: "Activities", navActHorse: "Horse riding", navActCamel: "Camel rides", navActQuad: "Quad biking", navActBuggy: "Buggy driving", navActJeep: "Jeep 4×4", navActKtm: "KTM motorcycles", navPrices: "Transportation", navContact: "Contact", navCta: "Plan your trip",
    heroEyebrow: "AUTHENTIC EXPERIENCES IN MOROCCO",
    heroTitle: "Where the desert<br><em>writes your story.</em>",
    heroCopy: "Experience the magic of the Sahara – by 4x4, on camelback or beneath an unforgettable starry sky.",
    heroButton: "Explore experiences", heroMore: "Discover our story ↓",
    introLabel: "THE ADVENTURE CALLS",
    introTitle: "More than a journey.<br><em>A feeling that stays.</em>",
    introCopy: "From golden dunes to quiet nights in a desert camp: discover Morocco through unforgettable experiences.",
    experiencesLabel: "OUR EXPERIENCES",
    experiencesTitle: "Find your <em>adventure.</em>",
    experiencesSub: "Moments big and small that make Morocco unforgettable.",
    pricesLabel: "TRANSPORT & PRICES", pricesTitle: "Travel safely.<br><em>Fair prices.</em>", pricesSub: "A clear guide for your Sahara trip. Every experience can be requested individually.", priceUnitVehicle: "PER VEHICLE", priceUnitPerson: "PER PERSON", price4x4ShortTitle: "Quick Discovery Tour", price4x4ShortCopy: "An intensive one-hour drive through the sand dunes – choose sunrise or sunset.", price4x4CultureTitle: "Culture & Nature Experience", price4x4CultureCopy: "A 3–4-hour tour: visit an oasis and a traditional well, meet a nomad family, discover their way of life and animals, and enjoy traditional tea and a small snack. Finish by watching the sunset from a high dune.", priceOnRequest: "Price on request", priceUpTo4: "up to 4 guests", priceCamelTitle: "Sunset Camel Ride", priceCamelCopy: "A special journey through the golden dunes of the Sahara.", pricePerPerson: "per person", priceStandardTitle: "Standard Desert Camp", priceStandardCopy: "A night in the heart of the desert beneath a vast starry sky.", pricePerNight: "per person / night", priceLuxuryTitle: "Luxury Desert Camp", priceLuxuryCopy: "A special night in the desert with an extra touch of comfort.", pricePopular: "SPECIAL EXPERIENCE", priceTransferTitle: "Private Car Transfer", priceTransferCopy: "Private transfer between Errachidia and Merzouga for up to 4 passengers with luggage. Pickup at the airport, your hotel or an agreed meeting point. We arrange the pickup time and destination with you in advance.", priceTaxiTitle: "Taxi Transfer", priceTaxiCopy: "Direct taxi transfer between Errachidia and Merzouga. We’ll arrange the pickup time and meeting point when you enquire.", priceOneWay: "one way", priceAsk: "Enquire now <span>↗</span>", priceOptionOne: "OPTION 01", priceOptionTwo: "OPTION 02", priceCustomTitle: "A different route or a larger group?", priceCustomCopy: "Contact us for a tailored quote.", priceCustomButton: "Request a quote",
    tour1Title: "Sahara 4×4 Tours",
    tour1Copy: "Explore the vast desert and its fascinating landscapes by 4x4.",
    tour2Title: "Camel Rides",
    tour2Copy: "Experience the desert in a traditional and relaxed way.",
    tour3Title: "Desert Camp Overnight Stay",
    tour3Copy: "Enjoy the sunset and an impressive star-filled sky.",
    tour4Title: "Jeep & Taxi Transfers",
    tour4Copy: "Private Jeep or taxi transfer between Errachidia and Merzouga.",
    expImageCaption: "PRIVATE 4×4 EXPEDITION · SOUTHERN MOROCCO",
    expEyebrow: "EXCLUSIVE PRIVATE JOURNEY",
    expDuration: "6 DAYS · 5 NIGHTS",
    expTitle: "The Hamada Tour — <em>6 Days / 5 Nights</em>",
    expSubtitle: "Private 4×4 expedition",
    expIntro: "Six days of true off-road adventure across southern Morocco, linking the High Atlas, vast rocky hamadas and untouched desert dunes without compromising on comfort. This private loop starts and ends in Marrakech and travels far beyond the usual tourist routes.",
    expLogisticsTitle: "Dedicated support vehicle",
    expLogisticsCopy: "Your own 4x4 remains spacious and comfortable while a separate support vehicle carries luggage, camping equipment and a mobile kitchen throughout the journey.",
    expComfortTitle: "Immersive desert experience with comfort",
    expComfortCopy: "Spend two nights off-grid in private mobile expedition camps deep in the desert, complemented by three carefully selected stays: an authentic desert lodge in Foum Zguid, a luxury bivouac (Bivouac Luxe) with a sunset camel trek in Merzouga, and a characterful riad or guesthouse in Boumalne Dades.",
    expHeritageTitle: "Heritage, authenticity & exclusivity",
    expHeritageCopy: "From oasis valleys and dramatic canyons to remote nomadic territories, this journey combines raw landscapes with the craftsmanship and hospitality of southern Morocco. The detailed<br>day-by-day itinerary and private trail coordinates are shared exclusively upon enquiry.",
    expCta: "Enquire about this private expedition <b>↗</b>",
    hamadaTitle: "THE HAMADA TOUR",
    hamadaSubtitle: "6 Days / 5 Nights – Private 4×4 Desert Expedition",
    hamadaLead: "Discover the wild beauty of southern Morocco on an exclusive 6-day 4×4 expedition. Explore the High Atlas Mountains, vast rocky hamadas, remote oases, and golden dunes while enjoying authentic desert experiences and private mobile camps.",
    hamadaStart: "Starting and ending at your preferred location: Marrakech, Agadir, Ouarzazate or other locations upon request.",
    hamadaHighlightsTitle: "Tour Highlights",
    hamadaHighlights: "<li>Cross the spectacular High Atlas Mountains.</li><li>Explore remote desert plateaus and hidden valleys.</li><li>Experience private mobile camps under the stars.</li><li>Discover nomadic landscapes and authentic desert life.</li><li>Enjoy a sunset camel trek in Merzouga.</li><li>Visit the stunning Todra Gorges and Dades Valley.</li>",
    hamadaItineraryTitle: "Itinerary Overview",
    hamadaItinerary: "<li><strong>Day 1:</strong> Starting Location – High Atlas – Foum Zguid.</li><li><strong>Day 2:</strong> Off-road Hamada Crossing – Private Desert Camp.</li><li><strong>Day 3:</strong> Deep Desert Exploration – Nomadic Territories.</li><li><strong>Day 4:</strong> Hamada – Merzouga – Sunset Camel Trek.</li><li><strong>Day 5:</strong> Merzouga – Todra Gorges – Dades Valley.</li><li><strong>Day 6:</strong> Dades – Ouarzazate – Final Destination.</li>",
    hamadaIncludedTitle: "What's Included",
    hamadaIncluded: "<li>Private 4×4 with professional driver-guide.</li><li>Dedicated support 4×4 vehicle.</li><li>Experienced expedition crew and private cook.</li><li>5 nights of selected accommodation.</li><li>Private mobile desert camps.</li><li>Meals during camping days.</li><li>Sunset camel trek in Merzouga.</li><li>Drinking water and transfers from/to your accommodation.</li>",
    hamadaExcludedTitle: "Not Included",
    hamadaExcluded: "<li>International flights and travel insurance.</li><li>Selected lunches and drinks.</li><li>Personal expenses and tips.</li><li>Optional monument entrance fees.</li>",
    hamadaDurationLabel: "Duration",
    hamadaDepartureLabel: "Departure & Return",
    hamadaTourTypeLabel: "Tour Type",
    hamadaPriceLabel: "Price",
    hamadaDeparture: "Marrakech, Agadir, Ouarzazate or other locations upon request.",
    hamadaTourType: "Private 4×4 Expedition",
    hamadaPrice: "On Request – Based on group size and accommodation level.",
    hamadaClosing: "Go beyond the ordinary. Discover the real Sahara with MOROCCO AL HAMADA TOURS.",
    hamadaCta: "Enquire about this private expedition <b>↗</b>",

    quote: "Some places you visit. Others stay in your heart forever.",
    aboutLabel: "ABOUT MOROCCO AL HAMADA TOUR",
    aboutTitle: "Experience Morocco.<br><em>With open eyes.</em>",
    aboutCopy: "Morocco Al Hamada Tour wants to introduce you to the special beauty of Morocco.",
    aboutCopy2: "Do you have questions or already have something specific in mind? Write to us.",
    aboutButton: "Get to know us",
    principlesEyebrow: "WHAT WE BELIEVE IN",
    principlesTitle: "What makes every journey <em>special to us.</em>",
    principlesIntro: "Four ideas shape the way we travel and welcome our guests.",
    principleLocalTitle: "Rooted in the region",
    principleLocalCopy: "We work with people from Merzouga and nearby communities who know this land and are happy to share its stories.",
    principleNatureTitle: "Respect for nature",
    principleNatureCopy: "The dunes are a precious environment. We explore the desert thoughtfully and want to help preserve it for generations to come.",
    principleSmallTitle: "Time, not crowds",
    principleSmallCopy: "We keep our groups small, leaving room for personal attention, unhurried stops and the quiet of the Sahara.",
    principleCultureTitle: "Meaningful encounters",
    principleCultureCopy: "We share the region’s culture naturally through genuine conversations, local traditions and moments experienced together.",
    galleryLabel: "MOMENTS IN MOROCCO",
    galleryTitle: "Discover the <em>beauty.</em>",
    gallerySub: "A little preview of what awaits you.",
    galleryMore: "Show more", galleryAll: "Show all", galleryLess: "Show less",
    contactLabel: "YOUR NEXT ADVENTURE",
    contactTitle: "Ready for<br><em>Morocco?</em>",
    contactCopy: "Tell us about your plans. Send us an enquiry and let's discuss your travel idea together.",
    formName: "Your name", formEmail: "Your email",
    formInterest: "What are you interested in?",
    formChoose: "Please select",
    formOptionSahara: "Sahara 4×4 Tour",
    formOptionCamel: "Camel Ride",
    formOptionCamp: "Desert Camp",
    formOptionAirport: "Jeep or Taxi Transfer",
    formOther: "Other",
    formDate: "Travel date (optional)", formMessage: "Your message",
    formSend: "Send enquiry",
    formHint: "Your enquiry will be sent directly to Morocco Al Hamada Tour.",
    formSuccess: "Thank you! Your enquiry has been sent successfully.",
    formSavedNoEmail: "Your enquiry was saved, but the notification email could not be sent. Please also contact us via WhatsApp.",
    formError: "Your enquiry could not be saved. Please try again or contact us via WhatsApp.",
    footerLine: "Unforgettable experiences. Real memories.",
    imprint: "Legal notice", privacy: "Privacy policy",
    formPlaceholder: "Your message ...",
    namePlaceholder: "Name", emailPlaceholder: "name@example.com",
        trekPhotoDays: "6 NIGHTS",
        trekPhotoTitle: "SAHARA TREKKING",
        trekEyebrow: "A SPECIAL SAHARA ADVENTURE",
        trekTitle: "Sahara Trekking & Camping Adventure",
        trekIntro: "An authentic experience of golden dunes, historic mining heritage and nomadic hospitality – far away from the usual tourist trails.",
        trekDurationLabel: "DURATION",
        trekDuration: "7 days / 6 nights, including 5 days of trekking and desert adventure",
        trekWalkingLabel: "WALKING TIME",
        trekWalking: "Around 5 hours a day, split between the morning and late afternoon with a midday break",
        trekStayLabel: "ACCOMMODATION",
        trekStay: "Mobile bivouac camps in nature and 1 night in comfortable accommodation in Merzouga",
        trekTransportLabel: "TRANSPORT",
        trekTransport: "Comfortable 4x4 vehicle and camels to carry luggage during the trek",
        trekWhyTitle: "Why choose this trek?",
        trekWhy1: "An authentic experience away from the crowds in the real Sahara.",
        trekWhy2: "An experienced local team: desert guide, cook and camel guide.",
        trekWhy3: "A comfortable walking rhythm that takes the midday heat into account.",
        trekCtaText: "Ready for the adventure? Contact us on WhatsApp or send a travel enquiry for the full itinerary and a tailor-made offer – for solo travellers, couples and small groups.",
        trekWhatsApp: "Enquire on WhatsApp",
        trekContact: "Or send a travel enquiry",
    trekPhotoDays: "7 DAYS · 6 NIGHTS", trekEyebrow: "SAHARA TREKKING EXPEDITION", trekTitle: "SAHARA TREKKING <em>EXPEDITION</em>", trekSubtitle: "7 Days / 6 Nights – Authentic Desert Trekking Experience", trekIntro: "Discover the peaceful and authentic side of the Moroccan Sahara on a 7-day trekking adventure. Walk through stunning golden dunes, remote desert landscapes and untouched natural surroundings, while experiencing traditional nomadic hospitality and unforgettable nights under the stars.", trekDurationLabel: "DURATION", trekDuration: "7 Days / 6 Nights", trekDifficultyLabel: "DIFFICULTY", trekDifficulty: "Moderate – Suitable for hiking and nature lovers.", trekDepartureLabel: "DEPARTURE & RETURN", trekDeparture: "Marrakech, Agadir, Ouarzazate or other locations upon request.", trekTypeLabel: "TOUR TYPE", trekType: "Private Sahara Trekking Expedition.", trekPriceLabel: "PRICE", trekPrice: "On Request – Rates vary according to group size and travel arrangements.", trekHighlightsTitle: "Tour Highlights", trekHighlights: "<li>Explore the Sahara on guided daily trekking routes.</li><li>Discover spectacular dunes and remote desert landscapes.</li><li>Experience authentic mobile desert camping.</li><li>Enjoy traditional Moroccan meals prepared by a local cook.</li><li>Discover local nomadic culture and desert traditions.</li><li>Relax in selected local accommodations.</li><li>Enjoy a fully supported trekking experience with a professional local team.</li>", trekItineraryTitle: "Itinerary Overview", trekItinerary: "A carefully designed 7-day journey combining daily walks, desert exploration, mobile camping and comfortable local stays. The exact route and overnight locations are shared upon booking confirmation.", trekIncludedTitle: "What's Included", trekIncluded: "<li>Local trekking guide and support team.</li><li>Internal transportation.</li><li>6 nights of accommodation and desert camping.</li><li>Meals during trekking days.</li><li>Basic camping equipment.</li><li>Cook and camp assistance.</li><li>Drinking water during the expedition.</li>", trekExcludedTitle: "Not Included", trekExcluded: "<li>International flights and travel insurance.</li><li>Personal trekking equipment.</li><li>Personal expenses and tips.</li><li>Additional drinks and optional activities.</li>", trekClosing: "Walk beyond the ordinary. Experience the Sahara on foot with MOROCCO AL HAMADA TOURS.", trekWhatsApp: "Enquire on WhatsApp", trekContact: "Send a travel enquiry"
  },

  fr: {
    topline: "Votre aventure commence au Maroc",
    navHome: "Accueil", navTours: "Expériences", navAbout: "À propos",
    navFindAdventure: "Trouvez votre aventure", navHamada: "The Hamada Tour", navSaharaTrekking: "Trekking au Sahara",
    navGallery: "Galerie", navActivities: "Activités", navActHorse: "Équitation", navActCamel: "Balades à dos de chameau", navActQuad: "Quad", navActBuggy: "Buggy", navActJeep: "Jeep 4×4", navActKtm: "Motos KTM", navPrices: "Transport", navContact: "Contact", navCta: "Demande de voyage",
    heroEyebrow: "EXPÉRIENCES AUTHENTIQUES AU MAROC",
    heroTitle: "Là où le désert<br><em>écrit votre histoire.</em>",
    heroCopy: "Découvrez la magie du Sahara en 4x4, à dos de chameau ou sous un ciel étoilé.",
    heroButton: "Découvrir les expériences", heroMore: "En savoir plus ↓",
    introLabel: "L'AVENTURE VOUS APPELLE",
    introTitle: "Plus qu'un voyage.<br><em>Une émotion qui reste.</em>",
    introCopy: "Des dunes dorées aux nuits paisibles dans un campement : découvrez le Maroc.",
    experiencesLabel: "NOS EXPÉRIENCES",
    experiencesTitle: "Trouvez votre <em>aventure.</em>",
    experiencesSub: "Des moments uniques qui rendent le Maroc inoubliable.",
    pricesLabel: "TRANSPORT & TARIFS", pricesTitle: "Voyagez en toute sécurité.<br><em>Des prix justes.</em>", pricesSub: "Un aperçu clair pour votre voyage dans le Sahara. Chaque expérience peut être demandée individuellement.", priceUnitVehicle: "PAR VÉHICULE", priceUnitPerson: "PAR PERSONNE", price4x4ShortTitle: "Découverte express", price4x4ShortCopy: "Une excursion intense d’une heure au cœur des dunes – au choix au lever ou au coucher du soleil.", price4x4CultureTitle: "Expérience culturelle et naturelle", price4x4CultureCopy: "Une excursion de 3 à 4 heures : visite d’une oasis et d’un puits traditionnel, rencontre avec une famille nomade, découverte de son mode de vie et de ses animaux, avec thé traditionnel et petite collation. Pour finir, admirez le coucher du soleil depuis une haute dune.", priceOnRequest: "Prix sur demande", priceUpTo4: "jusqu'à 4 voyageurs", priceCamelTitle: "Balade à dos de chameau au coucher du soleil", priceCamelCopy: "Un moment unique à travers les dunes dorées du Sahara.", pricePerPerson: "par personne", priceStandardTitle: "Campement standard", priceStandardCopy: "Une nuit au cœur du désert sous un magnifique ciel étoilé.", pricePerNight: "par personne / nuit", priceLuxuryTitle: "Campement de luxe", priceLuxuryCopy: "Une nuit spéciale dans le désert avec un confort supplémentaire.", pricePopular: "EXPÉRIENCE SPÉCIALE", priceTransferTitle: "Transfert en voiture privée", priceTransferCopy: "Transfert privé entre Errachidia et Merzouga pour jusqu’à 4 personnes, bagages compris. Prise en charge à l’aéroport, à votre hôtel ou à un point de rendez-vous convenu. L’heure et la destination sont définies à l’avance avec vous.", priceTaxiTitle: "Transfert en taxi", priceTaxiCopy: "Transfert direct en taxi entre Errachidia et Merzouga. Nous convenons de l’heure et du lieu de prise en charge lors de votre demande.", priceOneWay: "aller simple", priceAsk: "Demander maintenant <span>↗</span>", priceOptionOne: "OPTION 01", priceOptionTwo: "OPTION 02", priceCustomTitle: "Un autre itinéraire ou un groupe plus nombreux ?", priceCustomCopy: "Contactez-nous pour un devis personnalisé.", priceCustomButton: "Demander un devis",
    tour1Title: "Excursions Sahara en 4×4",
    tour1Copy: "Explorez le désert et ses paysages fascinants en 4x4.",
    tour2Title: "Balades à dos de chameau",
    tour2Copy: "Découvrez le désert de manière traditionnelle et paisible.",
    tour3Title: "Nuit dans un campement du désert",
    tour3Copy: "Profitez du coucher du soleil et d'un magnifique ciel étoilé.",
    tour4Title: "Transferts en jeep et taxi",
    tour4Copy: "Transfert privé en jeep ou en taxi entre Errachidia et Merzouga.",
    expImageCaption: "EXPÉDITION PRIVÉE EN 4×4 · SUD DU MAROC",
    expEyebrow: "VOYAGE PRIVÉ EXCLUSIF",
    expDuration: "6 JOURS · 5 NUITS",
    expTitle: "The Hamada Tour — <em>6 jours / 5 nuits</em>",
    expSubtitle: "Expédition privée en 4×4",
    expIntro: "Six jours de véritable aventure tout-terrain dans le sud du Maroc, reliant le Haut Atlas, les vastes plateaux rocailleux de la hamada et des dunes préservées, sans renoncer au confort. Ce circuit privé en boucle commence et se termine à Marrakech et s’éloigne largement des itinéraires touristiques classiques.",
    expLogisticsTitle: "Un véhicule d’assistance dédié",
    expLogisticsCopy: "Votre 4×4 principal reste spacieux et confortable. Un second véhicule d’assistance transporte les bagages, le matériel de bivouac et une cuisine mobile tout au long du parcours.",
    expComfortTitle: "Immersion dans le désert et confort",
    expComfortCopy: "Deux nuits se déroulent loin de toute infrastructure, dans des camps d’expédition mobiles et privés au cœur du désert. Elles sont complétées par trois hébergements soigneusement choisis : un lodge authentique à Foum Zguid, un bivouac de luxe (Bivouac Luxe) avec une balade à dos de chameau au coucher du soleil à Merzouga, ainsi qu’un riad ou une maison d’hôtes de caractère à Boumalne Dades.",
    expHeritageTitle: "Patrimoine, authenticité et exclusivité",
    expHeritageCopy: "Des vallées oasiennes aux canyons spectaculaires, jusqu’aux territoires nomades isolés, ce voyage associe paysages sauvages, artisanat et hospitalité du sud marocain. L’itinéraire détaillé<br>jour par jour et les coordonnées des pistes privées sont communiqués exclusivement sur demande.",
    expCta: "Demander cette expédition privée <b>↗</b>",
    hamadaTitle: "THE HAMADA TOUR",
    hamadaSubtitle: "6 jours / 5 nuits – Expédition privée dans le désert en 4×4",
    hamadaLead: "Découvrez la beauté sauvage du sud du Maroc lors d’une expédition exclusive de 6 jours en 4×4. Explorez le Haut Atlas, les vastes plateaux rocailleux de la hamada, les oasis isolées et les dunes dorées, tout en profitant d’expériences authentiques dans le désert et de bivouacs mobiles privés.",
    hamadaStart: "Départ et retour au lieu de votre choix : Marrakech, Agadir, Ouarzazate ou tout autre lieu sur demande.",
    hamadaHighlightsTitle: "Les points forts du circuit",
    hamadaHighlights: "<li>Traversée du spectaculaire Haut Atlas.</li><li>Exploration de plateaux désertiques isolés et de vallées cachées.</li><li>Bivouacs mobiles privés sous les étoiles.</li><li>Découverte des paysages nomades et de la vie authentique du désert.</li><li>Randonnée à dos de chameau au coucher du soleil à Merzouga.</li><li>Visite des magnifiques gorges du Todra et de la vallée du Dadès.</li>",
    hamadaItineraryTitle: "Aperçu de l’itinéraire",
    hamadaItinerary: "<li><strong>Jour 1 :</strong> Lieu de départ – Haut Atlas – Foum Zguid.</li><li><strong>Jour 2 :</strong> Traversée hors piste de la hamada – bivouac privé.</li><li><strong>Jour 3 :</strong> Exploration du désert profond – territoires nomades.</li><li><strong>Jour 4 :</strong> Hamada – Merzouga – balade à dos de chameau au coucher du soleil.</li><li><strong>Jour 5 :</strong> Merzouga – gorges du Todra – vallée du Dadès.</li><li><strong>Jour 6 :</strong> Dadès – Ouarzazate – destination finale.</li>",
    hamadaIncludedTitle: "Inclus",
    hamadaIncluded: "<li>4×4 privé avec chauffeur-guide professionnel.</li><li>Véhicule 4×4 d’assistance dédié.</li><li>Équipe d’expédition expérimentée et cuisinier privé.</li><li>5 nuits dans des hébergements sélectionnés.</li><li>Bivouacs mobiles privés dans le désert.</li><li>Repas pendant les journées de camping.</li><li>Balade à dos de chameau au coucher du soleil à Merzouga.</li><li>Eau potable et transferts depuis/vers votre hébergement.</li>",
    hamadaExcludedTitle: "Non inclus",
    hamadaExcluded: "<li>Vols internationaux et assurance voyage.</li><li>Certains déjeuners et boissons.</li><li>Dépenses personnelles et pourboires.</li><li>Frais d’entrée facultatifs aux monuments.</li>",
    hamadaDurationLabel: "Durée",
    hamadaDepartureLabel: "Départ et retour",
    hamadaTourTypeLabel: "Type de circuit",
    hamadaPriceLabel: "Prix",
    hamadaDeparture: "Marrakech, Agadir, Ouarzazate ou autres lieux sur demande.",
    hamadaTourType: "Expédition privée en 4×4",
    hamadaPrice: "Sur demande – selon la taille du groupe et le niveau d’hébergement.",
    hamadaClosing: "Sortez des sentiers battus. Découvrez le véritable Sahara avec MOROCCO AL HAMADA TOURS.",
    hamadaCta: "Demander cette expédition privée <b>↗</b>",

    quote: "Certains lieux se visitent. D'autres restent à jamais dans le cœur.",
    aboutLabel: "À PROPOS DE MOROCCO AL HAMADA TOUR",
    aboutTitle: "Vivre le Maroc.<br><em>Les yeux grands ouverts.</em>",
    aboutCopy: "Morocco Al Hamada Tour souhaite vous faire découvrir la beauté du Maroc.",
    aboutCopy2: "Une question ou une idée précise ? Écrivez-nous.",
    aboutButton: "Faites notre connaissance",
    principlesEyebrow: "NOS CONVICTIONS",
    principlesTitle: "Ce qui rend chaque voyage <em>unique à nos yeux.</em>",
    principlesIntro: "Quatre principes guident notre façon de voyager et d’accueillir nos visiteurs.",
    principleLocalTitle: "Ancrés dans la région",
    principleLocalCopy: "Nous travaillons avec des habitants de Merzouga et des environs, qui connaissent leur terre et aiment en partager les histoires.",
    principleNatureTitle: "Respecter la nature",
    principleNatureCopy: "Les dunes sont un environnement précieux. Nous découvrons le désert avec attention et souhaitons le préserver pour les générations futures.",
    principleSmallTitle: "Du temps, pas la foule",
    principleSmallCopy: "Nous privilégions les petits groupes pour offrir une attention personnelle, des pauses sans précipitation et le calme du Sahara.",
    principleCultureTitle: "De vraies rencontres",
    principleCultureCopy: "Nous faisons découvrir la culture locale avec simplicité, à travers des échanges sincères, des traditions et des moments partagés.",
    galleryLabel: "MOMENTS AU MAROC",
    galleryTitle: "Découvrez la <em>beauté.</em>",
    gallerySub: "Un petit aperçu de ce qui vous attend.",
    galleryMore: "Afficher plus", galleryAll: "Tout afficher", galleryLess: "Afficher moins",
    contactLabel: "VOTRE PROCHAINE AVENTURE",
    contactTitle: "Prêt pour<br><em>le Maroc ?</em>",
    contactCopy: "Parlez-nous de vos projets. Envoyez-nous une demande.",
    formName: "Votre nom", formEmail: "Votre e-mail",
    formInterest: "Qu'est-ce qui vous intéresse ?",
    formChoose: "Veuillez choisir",
    formOptionSahara: "Excursion Sahara en 4×4",
    formOptionCamel: "Balade à dos de chameau",
    formOptionCamp: "Campement dans le désert",
    formOptionAirport: "Transfert en jeep ou en taxi",
    formOther: "Autre",
    formDate: "Date du voyage (facultatif)", formMessage: "Votre message",
    formSend: "Envoyer la demande",
    formHint: "Votre demande sera envoyée directement à Morocco Al Hamada Tour.",
    formSuccess: "Merci ! Votre demande a bien été envoyée.",
    formSavedNoEmail: "Votre demande a été enregistrée, mais l’e-mail de notification n’a pas pu être envoyé. Contactez-nous également via WhatsApp.",
    formError: "Votre demande n’a pas pu être enregistrée. Veuillez réessayer ou nous contacter via WhatsApp.",
    footerLine: "Des expériences inoubliables. De vrais souvenirs.",
    imprint: "Mentions légales", privacy: "Confidentialité",
    formPlaceholder: "Votre message ...",
    namePlaceholder: "Nom", emailPlaceholder: "nom@exemple.com",
        trekPhotoDays: "6 NUITS",
        trekPhotoTitle: "TREKKING DANS LE SAHARA",
        trekEyebrow: "UNE AVENTURE SAHARIENNE UNIQUE",
        trekTitle: "Trekking dans le Sahara & aventure en bivouac",
        trekIntro: "Une expérience authentique entre le silence des dunes dorées, l’histoire minière de la région et l’hospitalité nomade, loin des itinéraires touristiques habituels.",
        trekDurationLabel: "DURÉE",
        trekDuration: "7 jours / 6 nuits, dont 5 jours de trekking et d’aventure dans le désert",
        trekWalkingLabel: "MARCHE",
        trekWalking: "Environ 5 heures par jour, réparties entre le matin et la fin d’après-midi, avec une pause à midi",
        trekStayLabel: "HÉBERGEMENT",
        trekStay: "Bivouacs mobiles en pleine nature et 1 nuit dans un hébergement confortable à Merzouga",
        trekTransportLabel: "TRANSPORT",
        trekTransport: "Véhicule 4x4 confortable et chameaux pour transporter les bagages pendant la randonnée",
        trekWhyTitle: "Pourquoi choisir ce trekking ?",
        trekWhy1: "Une expérience authentique loin de la foule, dans le véritable Sahara.",
        trekWhy2: "Une équipe locale expérimentée : guide du désert, cuisinier et chamelier.",
        trekWhy3: "Un rythme de marche agréable, adapté à la chaleur de midi.",
        trekCtaText: "Prêt pour l’aventure ? Contactez-nous sur WhatsApp ou envoyez une demande de voyage pour recevoir l’itinéraire complet et une offre personnalisée – pour les voyageurs seuls, les couples et les petits groupes.",
        trekWhatsApp: "Demander sur WhatsApp",
        trekContact: "Ou envoyer une demande de voyage",
    trekPhotoDays: "7 JOURS · 6 NUITS", trekEyebrow: "EXPÉDITION DE TREKKING DANS LE SAHARA", trekTitle: "EXPÉDITION DE <em>TREKKING DANS LE SAHARA</em>", trekSubtitle: "7 jours / 6 nuits – Une expérience authentique de trekking dans le désert", trekIntro: "Découvrez le côté paisible et authentique du Sahara marocain lors d'une aventure de trekking de 7 jours. Parcourez de magnifiques dunes dorées, des paysages désertiques isolés et une nature préservée, tout en découvrant l'hospitalité nomade traditionnelle et des nuits inoubliables sous les étoiles.", trekDurationLabel: "DURÉE", trekDuration: "7 jours / 6 nuits", trekDifficultyLabel: "DIFFICULTÉ", trekDifficulty: "Modérée – Adaptée aux amateurs de randonnée et de nature.", trekDepartureLabel: "DÉPART ET RETOUR", trekDeparture: "Marrakech, Agadir, Ouarzazate ou autres lieux sur demande.", trekTypeLabel: "TYPE DE VOYAGE", trekType: "Expédition privée de trekking dans le Sahara.", trekPriceLabel: "PRIX", trekPrice: "Sur demande – Le tarif varie selon la taille du groupe et l'organisation du voyage.", trekHighlightsTitle: "Points forts du voyage", trekHighlights: "<li>Explorez le Sahara lors de randonnées quotidiennes guidées.</li><li>Découvrez des dunes spectaculaires et des paysages désertiques isolés.</li><li>Vivez une expérience authentique de bivouac mobile dans le désert.</li><li>Savourez des repas marocains traditionnels préparés par un cuisinier local.</li><li>Découvrez la culture nomade locale et les traditions du désert.</li><li>Reposez-vous dans des hébergements locaux sélectionnés.</li><li>Profitez d'une expédition accompagnée par une équipe locale professionnelle.</li>", trekItineraryTitle: "Aperçu de l'itinéraire", trekItinerary: "Un voyage de 7 jours soigneusement conçu, combinant marches quotidiennes, exploration du désert, bivouacs mobiles et hébergements locaux confortables. L'itinéraire exact et les lieux de nuitée sont communiqués après confirmation de la réservation.", trekIncludedTitle: "Inclus", trekIncluded: "<li>Guide local de trekking et équipe d'assistance.</li><li>Transports intérieurs.</li><li>6 nuits en hébergement et en campement dans le désert.</li><li>Repas pendant les journées de trekking.</li><li>Équipement de camping de base.</li><li>Cuisinier et assistance au camp.</li><li>Eau potable pendant l'expédition.</li>", trekExcludedTitle: "Non inclus", trekExcluded: "<li>Vols internationaux et assurance voyage.</li><li>Équipement personnel de trekking.</li><li>Dépenses personnelles et pourboires.</li><li>Boissons supplémentaires et activités facultatives.</li>", trekClosing: "Sortez de l'ordinaire. Découvrez le Sahara à pied avec MOROCCO AL HAMADA TOURS.", trekWhatsApp: "Demander sur WhatsApp", trekContact: "Envoyer une demande de voyage"
  },

  es: {
    topline: "Tu aventura comienza en Marruecos",
    navHome: "Inicio", navTours: "Experiencias", navAbout: "Sobre nosotros",
    navFindAdventure: "Encuentra tu aventura", navHamada: "The Hamada Tour", navSaharaTrekking: "Senderismo por el Sáhara",
    navGallery: "Galería", navActivities: "Actividades", navActHorse: "Paseos a caballo", navActCamel: "Paseos en camello", navActQuad: "Rutas en quad", navActBuggy: "Buggy", navActJeep: "Jeep 4×4", navActKtm: "Motos KTM", navPrices: "Transporte", navContact: "Contacto", navCta: "Solicitar viaje",
    heroEyebrow: "EXPERIENCIAS AUTÉNTICAS EN MARRUECOS",
    heroTitle: "Donde el desierto<br><em>escribe tu historia.</em>",
    heroCopy: "Vive la magia del Sáhara en 4x4, a lomos de un camello o bajo un cielo estrellado.",
    heroButton: "Descubrir experiencias", heroMore: "Más sobre nosotros ↓",
    introLabel: "LA AVENTURA TE LLAMA",
    introTitle: "Mucho más que un viaje.<br><em>Una sensación que permanece.</em>",
    introCopy: "Desde las dunas doradas hasta las noches tranquilas en un campamento del desierto.",
    experiencesLabel: "NUESTRAS EXPERIENCIAS",
    experiencesTitle: "Encuentra tu <em>aventura.</em>",
    experiencesSub: "Momentos inolvidables en Marruecos.",
    pricesLabel: "TRANSPORTE Y PRECIOS", pricesTitle: "Viaja con seguridad.<br><em>Precios justos.</em>", pricesSub: "Una guía clara para tu viaje al Sáhara. Puedes consultar cada experiencia por separado.", priceUnitVehicle: "POR VEHÍCULO", priceUnitPerson: "POR PERSONA", price4x4ShortTitle: "Descubrimiento rápido", price4x4ShortCopy: "Una intensa excursión de una hora por las dunas: elige el amanecer o el atardecer.", price4x4CultureTitle: "Experiencia cultural y natural", price4x4CultureCopy: "Una excursión de 3 a 4 horas: visita a un oasis y a un pozo tradicional, encuentro con una familia nómada, conocimiento de su forma de vida y sus animales, además de té tradicional y un pequeño tentempié. Para terminar, contempla la puesta de sol desde una duna alta.", priceOnRequest: "Precio a consultar", priceUpTo4: "hasta 4 viajeros", priceCamelTitle: "Paseo en camello al atardecer", priceCamelCopy: "Un recorrido especial por las dunas doradas del Sáhara.", pricePerPerson: "por persona", priceStandardTitle: "Campamento estándar", priceStandardCopy: "Una noche en el corazón del desierto bajo un cielo lleno de estrellas.", pricePerNight: "por persona / noche", priceLuxuryTitle: "Campamento de lujo", priceLuxuryCopy: "Una noche especial en el desierto con un extra de comodidad.", pricePopular: "EXPERIENCIA ESPECIAL", priceTransferTitle: "Traslado en coche privado", priceTransferCopy: "Traslado privado entre Errachidia y Merzouga para hasta 4 personas con equipaje. Recogida en el aeropuerto, en tu hotel o en un punto acordado. La hora y el destino se coordinan contigo con antelación.", priceTaxiTitle: "Traslado en taxi", priceTaxiCopy: "Traslado directo en taxi entre Errachidia y Merzouga. Acordaremos la hora y el punto de recogida cuando nos consultes.", priceOneWay: "solo ida", priceAsk: "Solicitar ahora <span>↗</span>", priceOptionOne: "OPCIÓN 01", priceOptionTwo: "OPCIÓN 02", priceCustomTitle: "¿Otra ruta o un grupo más grande?", priceCustomCopy: "Contáctanos para recibir un presupuesto personalizado.", priceCustomButton: "Solicitar presupuesto",
    tour1Title: "Excursiones 4×4 por el Sáhara",
    tour1Copy: "Descubre el desierto y sus paisajes en un vehículo todoterreno.",
    tour2Title: "Paseos en camello",
    tour2Copy: "Disfruta del desierto de una manera tradicional y tranquila.",
    tour3Title: "Noche en un campamento del desierto",
    tour3Copy: "Disfruta de la puesta de sol y de un cielo estrellado.",
    tour4Title: "Traslados en jeep y taxi",
    tour4Copy: "Traslado privado en jeep o taxi entre Errachidia y Merzouga.",
    expImageCaption: "EXPEDICIÓN PRIVADA EN 4×4 · SUR DE MARRUECOS",
    expEyebrow: "VIAJE PRIVADO EXCLUSIVO",
    expDuration: "6 DÍAS · 5 NOCHES",
    expTitle: "The Hamada Tour — <em>6 días / 5 noches</em>",
    expSubtitle: "Expedición privada en 4×4",
    expIntro: "Seis días de auténtica aventura todoterreno por el sur de Marruecos, conectando el Alto Atlas, las inmensas hamadas rocosas y dunas desérticas intactas, sin renunciar a la comodidad. Esta ruta privada circular comienza y termina en Marrakech y se adentra mucho más allá de los recorridos turísticos habituales.",
    expLogisticsTitle: "Vehículo de apoyo exclusivo",
    expLogisticsCopy: "Tu 4×4 principal ofrece espacio y comodidad, mientras que un segundo vehículo de apoyo transporta durante toda la ruta el equipaje, el equipo de acampada y una cocina móvil.",
    expComfortTitle: "Inmersión en el desierto con comodidad",
    expComfortCopy: "Disfrutarás de dos noches lejos de las zonas habitadas, en campamentos privados y móviles de expedición en pleno desierto. La experiencia se completa con tres alojamientos seleccionados: un auténtico alojamiento del desierto en Foum Zguid, un bivac de lujo (Bivouac Luxe) con paseo en camello al atardecer en Merzouga y un riad o casa de huéspedes con carácter en Boumalne Dades.",
    expHeritageTitle: "Patrimonio, autenticidad y exclusividad",
    expHeritageCopy: "Desde valles de oasis y cañones espectaculares hasta territorios nómadas apartados, el viaje combina paisajes vírgenes con la artesanía y hospitalidad del sur de Marruecos. El itinerario detallado<br>día a día y las coordenadas de las pistas privadas se facilitan exclusivamente previa consulta.",
    expCta: "Consultar esta expedición privada <b>↗</b>",
    hamadaTitle: "THE HAMADA TOUR",
    hamadaSubtitle: "6 días / 5 noches – Expedición privada por el desierto en 4×4",
    hamadaLead: "Descubre la belleza salvaje del sur de Marruecos en una exclusiva expedición de 6 días en 4×4. Explora el Alto Atlas, las extensas hamadas rocosas, oasis remotos y dunas doradas, disfrutando de auténticas experiencias en el desierto y campamentos móviles privados.",
    hamadaStart: "Salida y regreso en el lugar que prefieras: Marrakech, Agadir, Ouarzazate u otros lugares bajo petición.",
    hamadaHighlightsTitle: "Lo más destacado del viaje",
    hamadaHighlights: "<li>Cruza las espectaculares montañas del Alto Atlas.</li><li>Explora mesetas desérticas remotas y valles escondidos.</li><li>Disfruta de campamentos móviles privados bajo las estrellas.</li><li>Descubre paisajes nómadas y la auténtica vida del desierto.</li><li>Realiza una ruta en camello al atardecer en Merzouga.</li><li>Visita las impresionantes gargantas del Todra y el valle del Dades.</li>",
    hamadaItineraryTitle: "Resumen del itinerario",
    hamadaItinerary: "<li><strong>Día 1:</strong> Lugar de salida – Alto Atlas – Foum Zguid.</li><li><strong>Día 2:</strong> Travesía todoterreno por la hamada – campamento privado.</li><li><strong>Día 3:</strong> Exploración del desierto profundo – territorios nómadas.</li><li><strong>Día 4:</strong> Hamada – Merzouga – paseo en camello al atardecer.</li><li><strong>Día 5:</strong> Merzouga – gargantas del Todra – valle del Dades.</li><li><strong>Día 6:</strong> Dades – Ouarzazate – destino final.</li>",
    hamadaIncludedTitle: "Qué incluye",
    hamadaIncluded: "<li>4×4 privado con conductor-guía profesional.</li><li>Vehículo 4×4 de apoyo exclusivo.</li><li>Equipo de expedición experimentado y cocinero privado.</li><li>5 noches en alojamientos seleccionados.</li><li>Campamentos móviles privados en el desierto.</li><li>Comidas durante los días de campamento.</li><li>Paseo en camello al atardecer en Merzouga.</li><li>Agua potable y traslados desde/hasta tu alojamiento.</li>",
    hamadaExcludedTitle: "No incluido",
    hamadaExcluded: "<li>Vuelos internacionales y seguro de viaje.</li><li>Algunos almuerzos y bebidas.</li><li>Gastos personales y propinas.</li><li>Entradas opcionales a monumentos.</li>",
    hamadaDurationLabel: "Duración",
    hamadaDepartureLabel: "Salida y regreso",
    hamadaTourTypeLabel: "Tipo de viaje",
    hamadaPriceLabel: "Precio",
    hamadaDeparture: "Marrakech, Agadir, Ouarzazate u otros lugares bajo petición.",
    hamadaTourType: "Expedición privada en 4×4",
    hamadaPrice: "A petición – según el tamaño del grupo y la categoría del alojamiento.",
    hamadaClosing: "Ve más allá de lo habitual. Descubre el auténtico Sáhara con MOROCCO AL HAMADA TOURS.",
    hamadaCta: "Solicitar esta expedición privada <b>↗</b>",

    quote: "Hay lugares que visitas y otros que llevas para siempre en el corazón.",
    aboutLabel: "SOBRE MOROCCO AL HAMADA TOUR",
    aboutTitle: "Descubre Marruecos.<br><em>Con los ojos bien abiertos.</em>",
    aboutCopy: "Morocco Al Hamada Tour quiere acercarte a la belleza de Marruecos.",
    aboutCopy2: "¿Tienes preguntas? Escríbenos.",
    aboutButton: "Conócenos",
    principlesEyebrow: "NUESTRA FILOSOFÍA",
    principlesTitle: "Lo que hace especial <em>cada viaje.</em>",
    principlesIntro: "Cuatro ideas que definen nuestra forma de viajar y recibir a nuestros huéspedes.",
    principleLocalTitle: "De la región",
    principleLocalCopy: "Colaboramos con personas de Merzouga y sus alrededores que conocen esta tierra y disfrutan compartiendo sus historias.",
    principleNatureTitle: "Respeto por la naturaleza",
    principleNatureCopy: "Las dunas son un entorno valioso. Exploramos el desierto con cuidado y queremos ayudar a conservarlo para el futuro.",
    principleSmallTitle: "Tiempo, no multitudes",
    principleSmallCopy: "Mantenemos grupos reducidos para ofrecer atención personal, paradas tranquilas y disfrutar de la calma del Sáhara.",
    principleCultureTitle: "Encuentros auténticos",
    principleCultureCopy: "Acercamos la cultura local de forma natural, mediante conversaciones sinceras, tradiciones y momentos compartidos.",
    galleryLabel: "MOMENTOS EN MARRUECOS",
    galleryTitle: "Descubre la <em>belleza.</em>",
    gallerySub: "Un pequeño adelanto de lo que te espera.",
    galleryMore: "Mostrar más", galleryAll: "Mostrar todo", galleryLess: "Mostrar menos",
    contactLabel: "TU PRÓXIMA AVENTURA",
    contactTitle: "¿Listo para<br><em>Marruecos?</em>",
    contactCopy: "Cuéntanos tus planes. Envíanos una consulta.",
    formName: "Tu nombre", formEmail: "Tu correo electrónico",
    formInterest: "¿Qué te interesa?",
    formChoose: "Por favor, selecciona",
    formOptionSahara: "Excursión 4×4 por el Sáhara",
    formOptionCamel: "Paseo en camello",
    formOptionCamp: "Campamento en el desierto",
    formOptionAirport: "Traslado en jeep o taxi",
    formOther: "Otro",
    formDate: "Fecha del viaje (opcional)", formMessage: "Tu mensaje",
    formSend: "Enviar consulta",
    formHint: "Tu consulta se enviará directamente a Morocco Al Hamada Tour.",
    formSuccess: "¡Gracias! Tu consulta se ha enviado correctamente.",
    formSavedNoEmail: "Tu consulta se guardó, pero no se pudo enviar el correo de notificación. Contáctanos también por WhatsApp.",
    formError: "No se pudo guardar tu consulta. Inténtalo de nuevo o contáctanos por WhatsApp.",
    footerLine: "Experiencias inolvidables. Recuerdos auténticos.",
    imprint: "Aviso legal", privacy: "Privacidad",
    formPlaceholder: "Tu mensaje ...",
    namePlaceholder: "Nombre", emailPlaceholder: "nombre@ejemplo.com",
        trekPhotoDays: "6 NOCHES",
        trekPhotoTitle: "TREKKING POR EL SÁHARA",
        trekEyebrow: "UNA AVENTURA ESPECIAL EN EL SÁHARA",
        trekTitle: "Trekking por el Sáhara y aventura de campamento",
        trekIntro: "Una experiencia auténtica entre el silencio de las dunas doradas, la antigua historia minera y la hospitalidad nómada, lejos de las rutas turísticas habituales.",
        trekDurationLabel: "DURACIÓN",
        trekDuration: "7 días / 6 noches, incluidos 5 días de trekking y aventura en el desierto",
        trekWalkingLabel: "CAMINATA",
        trekWalking: "Aproximadamente 5 horas al día, repartidas entre la mañana y el final de la tarde, con pausa al mediodía",
        trekStayLabel: "ALOJAMIENTO",
        trekStay: "Campamentos móviles tipo vivac en plena naturaleza y 1 noche en un alojamiento cómodo en Merzouga",
        trekTransportLabel: "TRANSPORTE",
        trekTransport: "Vehículo 4x4 cómodo y camellos para transportar el equipaje durante la caminata",
        trekWhyTitle: "¿Por qué elegir esta ruta?",
        trekWhy1: "Una experiencia auténtica lejos de las multitudes, en el verdadero Sáhara.",
        trekWhy2: "Equipo local experimentado: guía del desierto, cocinero y guía de camellos.",
        trekWhy3: "Un ritmo de caminata agradable que tiene en cuenta el calor del mediodía.",
        trekCtaText: "¿Preparado para la aventura? Contáctanos por WhatsApp o envía una solicitud de viaje para recibir el itinerario completo y una oferta personalizada, para viajeros individuales, parejas y grupos pequeños.",
        trekWhatsApp: "Consultar por WhatsApp",
        trekContact: "O enviar una solicitud de viaje",
    trekPhotoDays: "7 DÍAS · 6 NOCHES", trekEyebrow: "EXPEDICIÓN DE SENDERISMO POR EL SÁHARA", trekTitle: "EXPEDICIÓN DE <em>SENDERISMO POR EL SÁHARA</em>", trekSubtitle: "7 días / 6 noches – Una auténtica experiencia de senderismo por el desierto", trekIntro: "Descubre el lado tranquilo y auténtico del Sáhara marroquí en una aventura de senderismo de 7 días. Camina por impresionantes dunas doradas, paisajes desérticos remotos y entornos naturales intactos, mientras disfrutas de la hospitalidad nómada tradicional y de noches inolvidables bajo las estrellas.", trekDurationLabel: "DURACIÓN", trekDuration: "7 días / 6 noches", trekDifficultyLabel: "DIFICULTAD", trekDifficulty: "Moderada – Adecuada para amantes del senderismo y la naturaleza.", trekDepartureLabel: "SALIDA Y REGRESO", trekDeparture: "Marrakech, Agadir, Ouarzazate u otros lugares bajo petición.", trekTypeLabel: "TIPO DE VIAJE", trekType: "Expedición privada de senderismo por el Sáhara.", trekPriceLabel: "PRECIO", trekPrice: "Bajo petición – Las tarifas varían según el tamaño del grupo y la organización del viaje.", trekHighlightsTitle: "Lo más destacado", trekHighlights: "<li>Explora el Sáhara con rutas guiadas de senderismo cada día.</li><li>Descubre dunas espectaculares y paisajes desérticos remotos.</li><li>Disfruta de auténticos campamentos móviles en el desierto.</li><li>Saborea comidas tradicionales marroquíes preparadas por un cocinero local.</li><li>Conoce la cultura nómada local y las tradiciones del desierto.</li><li>Descansa en alojamientos locales seleccionados.</li><li>Vive una expedición con apoyo completo de un equipo local profesional.</li>", trekItineraryTitle: "Resumen del itinerario", trekItinerary: "Un viaje de 7 días cuidadosamente diseñado que combina caminatas diarias, exploración del desierto, campamentos móviles y cómodos alojamientos locales. La ruta exacta y los lugares de pernocta se comparten tras confirmar la reserva.", trekIncludedTitle: "Qué incluye", trekIncluded: "<li>Guía local de senderismo y equipo de apoyo.</li><li>Transporte interno.</li><li>6 noches de alojamiento y campamento en el desierto.</li><li>Comidas durante los días de trekking.</li><li>Equipo básico de camping.</li><li>Cocinero y asistencia en el campamento.</li><li>Agua potable durante la expedición.</li>", trekExcludedTitle: "Qué no incluye", trekExcluded: "<li>Vuelos internacionales y seguro de viaje.</li><li>Equipo personal de trekking.</li><li>Gastos personales y propinas.</li><li>Bebidas adicionales y actividades opcionales.</li>", trekClosing: "Ve más allá de lo habitual. Vive el Sáhara a pie con MOROCCO AL HAMADA TOURS.", trekWhatsApp: "Consultar por WhatsApp", trekContact: "Enviar solicitud de viaje"
  },

  ar: {
    topline: "مغامرتك تبدأ في المغرب",
    navHome: "الرئيسية", navTours: "التجارب", navAbout: "من نحن",
    navFindAdventure: "اكتشف مغامرتك", navHamada: "The Hamada Tour", navSaharaTrekking: "رحلات المشي في الصحراء",
    navGallery: "معرض الصور", navActivities: "الأنشطة", navActHorse: "ركوب الخيل", navActCamel: "ركوب الجمال", navActQuad: "جولات الكواد", navActBuggy: "قيادة الباغي", navActJeep: "جيب 4×4", navActKtm: "دراجات KTM", navPrices: "النقل", navContact: "اتصل بنا", navCta: "إرسال طلب الرحلة",
    heroEyebrow: "تجارب أصيلة في المغرب",
    heroTitle: "حيث تكتب الصحراء<br><em>قصتك الخاصة.</em>",
    heroCopy: "اكتشف سحر الصحراء الكبرى بسيارة الدفع الرباعي أو على ظهر الجمل أو تحت سماء مرصعة بالنجوم.",
    heroButton: "اكتشف التجارب", heroMore: "المزيد عنا ↓",
    introLabel: "المغامرة تناديك",
    introTitle: "أكثر من مجرد رحلة.<br><em>إحساس يبقى معك.</em>",
    introCopy: "من الكثبان الذهبية إلى الليالي الهادئة في مخيم الصحراء.",
    experiencesLabel: "تجاربنا",
    experiencesTitle: "اختر <em>مغامرتك.</em>",
    experiencesSub: "لحظات لا تُنسى في المغرب.",
    pricesLabel: "النقل والأسعار", pricesTitle: "تنقّل بأمان.<br><em>أسعار عادلة.</em>", pricesSub: "دليل واضح لرحلتك إلى الصحراء الكبرى. يمكنك الاستفسار عن كل تجربة بشكل منفصل.", priceUnitVehicle: "لكل سيارة", priceUnitPerson: "للشخص الواحد", price4x4ShortTitle: "جولة استكشاف سريعة", price4x4ShortCopy: "جولة مكثفة لمدة ساعة وسط الكثبان الرملية، ويمكن اختيار وقت شروق الشمس أو غروبها.", price4x4CultureTitle: "تجربة ثقافية وطبيعية", price4x4CultureCopy: "جولة لمدة 3 إلى 4 ساعات تشمل زيارة واحة وبئر تقليدي، ولقاء عائلة بدوية والتعرف على أسلوب حياتها وحيواناتها، مع شاي تقليدي ووجبة خفيفة. وفي الختام، استمتع بمشاهدة غروب الشمس من فوق كثيب رملي مرتفع.", priceOnRequest: "السعر عند الطلب", priceUpTo4: "حتى 4 ضيوف", priceCamelTitle: "ركوب الجمال وقت الغروب", priceCamelCopy: "رحلة مميزة بين الكثبان الذهبية للصحراء الكبرى.", pricePerPerson: "للشخص الواحد", priceStandardTitle: "مخيم صحراوي عادي", priceStandardCopy: "ليلة في قلب الصحراء تحت سماء مرصعة بالنجوم.", pricePerNight: "للشخص / الليلة", priceLuxuryTitle: "مخيم صحراوي فاخر", priceLuxuryCopy: "ليلة مميزة في الصحراء مع مزيد من الراحة.", pricePopular: "تجربة مميزة", priceTransferTitle: "النقل بسيارة خاصة", priceTransferCopy: "نقل خاص بين الرشيدية ومرزوكة لما يصل إلى 4 أشخاص مع الأمتعة. الاستقبال من المطار أو الفندق أو نقطة متفق عليها. ننسّق معك مسبقًا وقت الانطلاق والوجهة.", priceTaxiTitle: "النقل بسيارة أجرة", priceTaxiCopy: "تنقّل مباشر بسيارة أجرة بين الرشيدية ومرزوكة. ننسّق معك وقت الانطلاق ومكان الاستقبال عند إرسال طلبك.", priceOneWay: "اتجاه واحد", priceAsk: "استفسر الآن <span>↗</span>", priceOptionOne: "الخيار 01", priceOptionTwo: "الخيار 02", priceCustomTitle: "هل تحتاج إلى مسار مختلف أو مجموعة أكبر؟", priceCustomCopy: "تواصل معنا للحصول على عرض سعر مخصص.", priceCustomButton: "طلب عرض سعر",
    tour1Title: "رحلات الصحراء بسيارات الدفع الرباعي",
    tour1Copy: "اكتشف الصحراء ومناظرها الطبيعية بسيارة دفع رباعي.",
    tour2Title: "رحلات على ظهور الجمال",
    tour2Copy: "استمتع بالصحراء بطريقة تقليدية وهادئة.",
    tour3Title: "المبيت في مخيم صحراوي",
    tour3Copy: "استمتع بغروب الشمس وسماء مليئة بالنجوم.",
    tour4Title: "النقل بسيارة جيب أو سيارة أجرة",
    tour4Copy: "نقل خاص بسيارة جيب أو سيارة أجرة بين الرشيدية ومرزوكة.",
    expImageCaption: "رحلة خاصة بسيارة 4×4 · جنوب المغرب",
    expEyebrow: "رحلة خاصة وحصرية",
    expDuration: "6 أيام · 5 ليالٍ",
    expTitle: "جولة الحمادة — <em>6 أيام / 5 ليالٍ</em>",
    expSubtitle: "رحلة استكشافية خاصة بسيارة 4×4",
    expIntro: "ستة أيام من المغامرة الحقيقية على الطرق الوعرة في جنوب المغرب، تربط بين جبال الأطلس الكبير والهضاب الصخرية الواسعة وكثبان الصحراء البكر، دون التخلي عن الراحة. تبدأ هذه الرحلة الخاصة الدائرية من مراكش وتنتهي فيها، وتأخذكم بعيداً عن المسارات السياحية المعتادة.",
    expLogisticsTitle: "سيارة دعم مخصصة",
    expLogisticsCopy: "تبقى سيارة الدفع الرباعي الرئيسية واسعة ومريحة، بينما تتولى سيارة دعم مستقلة نقل الأمتعة ومعدات التخييم والمطبخ المتنقل طوال الرحلة.",
    expComfortTitle: "تجربة صحراوية عميقة مع الراحة",
    expComfortCopy: "تقضون ليلتين بعيداً عن المناطق المأهولة في مخيمات استكشافية متنقلة وخاصة في قلب الصحراء. وتكتمل التجربة بثلاث إقامات مختارة بعناية: نُزل صحراوي أصيل في فوم زكيد، ومخيم فاخر مع رحلة على ظهور الجمال وقت الغروب في مرزوكة، ورياض أو دار ضيافة مميزة في بومالن دادس.",
    expHeritageTitle: "التراث والأصالة والخصوصية",
    expHeritageCopy: "من وديان الواحات والأخاديد المهيبة إلى المناطق النائية التي تعيش فيها المجتمعات الرحّل، تجمع الرحلة بين الطبيعة البرية والحرف التقليدية وكرم الضيافة في جنوب المغرب. يُقدَّم المسار التفصيلي<br>يوماً بيوم وإحداثيات الطرق الخاصة حصرياً عند الاستفسار عن الحجز.",
    expCta: "استفسر عن هذه الرحلة الخاصة <b>↗</b>",
    hamadaTitle: "رحلة الحمادة",
    hamadaSubtitle: "6 أيام / 5 ليالٍ – رحلة صحراوية خاصة بسيارة دفع رباعي",
    hamadaLead: "اكتشف الجمال البري لجنوب المغرب في رحلة حصرية لمدة 6 أيام بسيارة دفع رباعي. استكشف جبال الأطلس الكبير والهضاب الصخرية الواسعة والواحات النائية والكثبان الذهبية، واستمتع بتجارب صحراوية أصيلة ومخيمات متنقلة خاصة.",
    hamadaStart: "الانطلاق والعودة من الموقع الذي تختاره: مراكش أو أكادير أو ورزازات أو مواقع أخرى عند الطلب.",
    hamadaHighlightsTitle: "أبرز محطات الرحلة",
    hamadaHighlights: "<li>عبور جبال الأطلس الكبير المذهلة.</li><li>استكشاف الهضاب الصحراوية النائية والوديان المخفية.</li><li>الإقامة في مخيمات متنقلة خاصة تحت النجوم.</li><li>اكتشاف مناظر البدو والحياة الصحراوية الأصيلة.</li><li>رحلة على ظهر الجمال وقت غروب الشمس في مرزوكة.</li><li>زيارة مضايق تودرا الرائعة ووادي دادس.</li>",
    hamadaItineraryTitle: "ملخص البرنامج اليومي",
    hamadaItinerary: "<li><strong>اليوم الأول:</strong> مكان الانطلاق – الأطلس الكبير – فم زكيد.</li><li><strong>اليوم الثاني:</strong> عبور الحمادة خارج الطرق المعبدة – مخيم صحراوي خاص.</li><li><strong>اليوم الثالث:</strong> استكشاف أعماق الصحراء – مناطق الرحّل.</li><li><strong>اليوم الرابع:</strong> الحمادة – مرزوكة – جولة على الجمال عند الغروب.</li><li><strong>اليوم الخامس:</strong> مرزوكة – مضايق تودرا – وادي دادس.</li><li><strong>اليوم السادس:</strong> دادس – ورزازات – الوجهة النهائية.</li>",
    hamadaIncludedTitle: "يشمل العرض",
    hamadaIncluded: "<li>سيارة دفع رباعي خاصة مع سائق ومرشد محترف.</li><li>سيارة دفع رباعي مخصصة للدعم اللوجستي.</li><li>فريق رحلات ذو خبرة وطاهٍ خاص.</li><li>5 ليالٍ في أماكن إقامة مختارة.</li><li>مخيمات صحراوية متنقلة خاصة.</li><li>الوجبات خلال أيام التخييم.</li><li>جولة على الجمال عند غروب الشمس في مرزوكة.</li><li>مياه الشرب والتنقلات من وإلى مكان الإقامة.</li>",
    hamadaExcludedTitle: "لا يشمل العرض",
    hamadaExcluded: "<li>تذاكر الطيران الدولية وتأمين السفر.</li><li>بعض وجبات الغداء والمشروبات.</li><li>المصاريف الشخصية والإكراميات.</li><li>رسوم دخول المعالم الاختيارية.</li>",
    hamadaDurationLabel: "المدة",
    hamadaDepartureLabel: "الانطلاق والعودة",
    hamadaTourTypeLabel: "نوع الرحلة",
    hamadaPriceLabel: "السعر",
    hamadaDeparture: "مراكش أو أكادير أو ورزازات أو مواقع أخرى عند الطلب.",
    hamadaTourType: "رحلة خاصة بسيارة دفع رباعي",
    hamadaPrice: "عند الطلب – حسب عدد أفراد المجموعة ومستوى الإقامة.",
    hamadaClosing: "تجاوز المألوف واكتشف الصحراء الحقيقية مع MOROCCO AL HAMADA TOURS.",
    hamadaCta: "استفسر عن هذه الرحلة الخاصة <b>↗</b>",

    quote: "هناك أماكن نزورها وأماكن تبقى في قلوبنا إلى الأبد.",
    aboutLabel: "عن MOROCCO AL HAMADA TOUR",
    aboutTitle: "اكتشف المغرب.<br><em>بعينين مفتوحتين.</em>",
    aboutCopy: "اكتشف جمال المغرب مع Morocco Al Hamada Tour.",
    aboutCopy2: "هل لديك أسئلة؟ اكتب لنا.",
    aboutButton: "تعرّف علينا",
    principlesEyebrow: "ما نؤمن به",
    principlesTitle: "ما يجعل كل رحلة <em>مميزة بالنسبة لنا.</em>",
    principlesIntro: "أربعة مبادئ ترشد طريقتنا في السفر والترحيب بضيوفنا.",
    principleLocalTitle: "من قلب المنطقة",
    principleLocalCopy: "نعمل مع أبناء مرزوكة والمناطق المجاورة الذين يعرفون أرضهم ويحبون مشاركة قصصها معكم.",
    principleNatureTitle: "احترام الطبيعة",
    principleNatureCopy: "الكثبان بيئة ثمينة. نستكشف الصحراء بعناية ونسعى إلى الحفاظ عليها للأجيال القادمة.",
    principleSmallTitle: "وقت هادئ ومجموعات صغيرة",
    principleSmallCopy: "نحرص على أن تكون مجموعاتنا صغيرة، لنمنح كل ضيف اهتماماً شخصياً ونستمتع بهدوء الصحراء.",
    principleCultureTitle: "لقاءات أصيلة",
    principleCultureCopy: "نعرّفكم على ثقافة المنطقة من خلال أحاديث صادقة وتقاليد محلية ولحظات جميلة نتشاركها.",
    galleryLabel: "لحظات في المغرب",
    galleryTitle: "اكتشف <em>الجمال.</em>",
    gallerySub: "لمحة صغيرة عمّا ينتظرك.",
    galleryMore: "عرض المزيد", galleryAll: "عرض الكل", galleryLess: "عرض أقل",
    contactLabel: "مغامرتك القادمة",
    contactTitle: "هل أنت مستعد<br><em>للمغرب؟</em>",
    contactCopy: "أخبرنا عن خططك وأرسل استفسارك.",
    formName: "اسمك", formEmail: "بريدك الإلكتروني",
    formInterest: "ما التجربة التي تهمك؟",
    formChoose: "يرجى الاختيار",
    formOptionSahara: "جولة صحراوية بسيارة الدفع الرباعي",
    formOptionCamel: "ركوب الجمال",
    formOptionCamp: "مخيم في الصحراء",
    formOptionAirport: "النقل من وإلى المطار",
    formOther: "شيء آخر",
    formDate: "تاريخ السفر (اختياري)", formMessage: "رسالتك",
    formSend: "إرسال الاستفسار",
    formHint: "سيتم إرسال استفسارك مباشرة إلى Morocco Al Hamada Tour.",
    formSuccess: "شكراً لك! تم إرسال استفسارك بنجاح.",
    formSavedNoEmail: "تم حفظ استفسارك، لكن تعذّر إرسال إشعار البريد الإلكتروني. يُرجى التواصل معنا أيضاً عبر واتساب.",
    formError: "تعذّر حفظ استفسارك. يُرجى المحاولة مرة أخرى أو التواصل معنا عبر واتساب.",
    footerLine: "تجارب لا تُنسى. ذكريات حقيقية.",
    imprint: "بيانات قانونية", privacy: "سياسة الخصوصية",
    formPlaceholder: "اكتب رسالتك هنا ...",
    namePlaceholder: "الاسم", emailPlaceholder: "name@example.com",
        trekEyebrow: "مغامرة مميزة في الصحراء الكبرى",
        trekTitle: "رحلة مشي وتخييم في الصحراء الكبرى",
        trekIntro: "تجربة أصيلة تجمع بين هدوء الكثبان الذهبية وتاريخ التعدين القديم وكرم الضيافة البدوية، بعيداً عن المسارات السياحية المعتادة.",
        trekDurationLabel: "المدة",
        trekDuration: "7 أيام / 6 ليالٍ، منها 5 أيام من المشي والمغامرة الصحراوية",
        trekWalkingLabel: "مدة المشي",
        trekWalking: "حوالي 5 ساعات يومياً، موزعة بين الصباح وآخر النهار مع استراحة وقت الظهيرة",
        trekStayLabel: "الإقامة",
        trekStay: "مخيمات مبيت متنقلة وسط الطبيعة وليلة واحدة في إقامة مريحة بمرزوكة",
        trekTransportLabel: "النقل",
        trekTransport: "سيارة دفع رباعي مريحة وجمال لنقل الأمتعة أثناء الرحلة",
        trekWhyTitle: "لماذا تختار هذه الرحلة؟",
        trekWhy1: "تجربة أصيلة بعيداً عن الحشود في عمق الصحراء الكبرى.",
        trekWhy2: "فريق محلي ذو خبرة يضم مرشداً صحراوياً وطاهياً ودليل جمال.",
        trekWhy3: "إيقاع مشي مريح يراعي حرارة وقت الظهيرة.",
        trekCtaText: "هل أنت مستعد للمغامرة؟ تواصل معنا عبر واتساب أو أرسل طلب رحلة للحصول على البرنامج الكامل وعرض مخصص للمسافرين بمفردهم والأزواج والمجموعات الصغيرة.",
        trekWhatsApp: "استفسر عبر واتساب",
        trekContact: "أو أرسل طلب رحلة",

    trekPhotoDays: "7 أيام · 6 ليالٍ", trekEyebrow: "رحلة مشي استكشافية في الصحراء الكبرى", trekTitle: "رحلة <em>المشي في الصحراء الكبرى</em>", trekSubtitle: "7 أيام / 6 ليالٍ – تجربة أصيلة للمشي في الصحراء", trekIntro: "اكتشف الجانب الهادئ والأصيل من الصحراء الكبرى المغربية في مغامرة مشي لمدة 7 أيام. تجوّل بين الكثبان الذهبية المذهلة والمناظر الصحراوية النائية والطبيعة البكر، واستمتع بكرم الضيافة البدوية التقليدية وليالٍ لا تُنسى تحت النجوم.", trekDurationLabel: "المدة", trekDuration: "7 أيام / 6 ليالٍ", trekDifficultyLabel: "مستوى الصعوبة", trekDifficulty: "متوسط – مناسب لمحبي المشي والطبيعة.", trekDepartureLabel: "الانطلاق والعودة", trekDeparture: "مراكش أو أكادير أو ورزازات أو مواقع أخرى عند الطلب.", trekTypeLabel: "نوع الرحلة", trekType: "رحلة مشي خاصة في الصحراء الكبرى.", trekPriceLabel: "السعر", trekPrice: "عند الطلب – تختلف الأسعار حسب حجم المجموعة وترتيبات الرحلة.", trekHighlightsTitle: "أبرز محطات الرحلة", trekHighlights: "<li>استكشف الصحراء عبر مسارات مشي يومية برفقة مرشد.</li><li>اكتشف الكثبان المذهلة والمناظر الصحراوية النائية.</li><li>عش تجربة تخييم متنقلة وأصيلة في الصحراء.</li><li>استمتع بوجبات مغربية تقليدية يعدّها طاهٍ محلي.</li><li>تعرّف على الثقافة البدوية المحلية وتقاليد الصحراء.</li><li>استرخِ في أماكن إقامة محلية مختارة.</li><li>استمتع برحلة مدعومة بالكامل مع فريق محلي محترف.</li>", trekItineraryTitle: "نظرة عامة على مسار الرحلة", trekItinerary: "رحلة مدروسة لمدة 7 أيام تجمع بين المشي اليومي واستكشاف الصحراء والتخييم المتنقل والإقامة المريحة في أماكن محلية. تتم مشاركة المسار الدقيق وأماكن المبيت بعد تأكيد الحجز.", trekIncludedTitle: "ما يشمله العرض", trekIncluded: "<li>مرشد مشي محلي وفريق دعم.</li><li>وسائل النقل الداخلية.</li><li>6 ليالٍ من الإقامة والتخييم في الصحراء.</li><li>وجبات الطعام خلال أيام المشي.</li><li>معدات التخييم الأساسية.</li><li>طاهٍ ومساعدة في المخيم.</li><li>مياه الشرب خلال الرحلة.</li>", trekExcludedTitle: "ما لا يشمله العرض", trekExcluded: "<li>تذاكر الطيران الدولية وتأمين السفر.</li><li>معدات المشي الشخصية.</li><li>النفقات الشخصية والإكراميات.</li><li>المشروبات الإضافية والأنشطة الاختيارية.</li>", trekClosing: "تجاوز المألوف. عِش تجربة الصحراء سيراً على الأقدام مع MOROCCO AL HAMADA TOURS.", trekWhatsApp: "استفسر عبر واتساب", trekContact: "إرسال طلب رحلة"
  }
};


// Texte für die ausführliche Reiseanfrage in allen Website-Sprachen
const travelFormTranslations = {
  de: {travelChoose:"Auswählen...",travelOtherCity:"Andere",travelOpen:"Reiseanfrage starten",travelEyebrow:"DEINE PERSÖNLICHE REISEANFRAGE",travelTitle:"Plane deine <em>Reise.</em>",travelIntro:"Nur dein Name und deine E-Mail-Adresse sind erforderlich. Je mehr du uns erzählst, desto besser wird unser erster Vorschlag.",travelStepOne:"Deine Reise",travelArrival:"Ankunftsdatum",travelDeparture:"Abreisedatum",travelFlexible:"Meine Termine sind flexibel",travelAdults:"Erwachsene",travelChildren:"Kinder",travelStartCity:"Startstadt",travelEndCity:"Zielstadt",travelStyle:"Reisestil",travelPrivate:"Privat",travelPrivateSub:"Nur deine Gruppe",travelShared:"Geteilt",travelSharedSub:"Kleine Gruppe",travelUnsure:"Nicht sicher",travelInterests:"Interessen (wähle alle passenden aus)",interestLuxuryCamp:"Luxus-Wüstencamp",interestStandardCamp:"Standard-Wüstencamp",interestKasbahs:"Kasbahs & Berge",interestCities:"Kaiserliche Städte",interestFood:"Essen & Kultur",interestPhotography:"Fotografie",interestHiking:"Wandern",interestFamily:"Familienfreundlich",interestHorse:"Reiten",interestCamelRide:"Kamelreiten",interestQuad:"Quadfahren",interestBuggy:"Buggyfahren",interestJeep:"Jeep 4×4",interestKtm:"KTM-Motorräder",travelNotes:"Sonst noch etwas? (optional)",travelNotesPlaceholder:"Besondere Anlässe, Ernährungsbedürfnisse, Orte, die du gerne sehen würdest, Flugzeiten...",travelStepTwo:"Deine Daten",travelFullName:"Vollständiger Name *",travelEmail:"E-Mail *",travelPhone:"Telefon / WhatsApp (optional)",travelReply:"Bevorzugte Art zu antworten",travelReplyEmail:"E-Mail",travelReplyWhatsApp:"WhatsApp",travelSubmit:"Meine Reiseanfrage senden",travelPrivacy:"Kostenlos und ohne Verpflichtung. Wir teilen deine Daten niemals.",travelSending:"Wird gesendet ...",travelSuccess:"Vielen Dank! Deine Reiseanfrage wurde gesendet.",travelSavedNoEmail:"Deine Reiseanfrage wurde gespeichert, aber die Benachrichtigungs-E-Mail konnte nicht gesendet werden. Bitte kontaktiere uns zusätzlich per WhatsApp.",travelError:"Die Anfrage konnte nicht gesendet werden. Bitte versuche es erneut."},
  en: {travelChoose:"Choose...",travelOtherCity:"Other",travelOpen:"Start your travel enquiry",travelEyebrow:"YOUR PERSONAL TRAVEL ENQUIRY",travelTitle:"Plan your <em>journey.</em>",travelIntro:"Only your name and email address are required. The more you tell us, the better your first proposal will be.",travelStepOne:"Your trip",travelArrival:"Arrival date",travelDeparture:"Departure date",travelFlexible:"My dates are flexible",travelAdults:"Adults",travelChildren:"Children",travelStartCity:"Starting city",travelEndCity:"Destination city",travelStyle:"Travel style",travelPrivate:"Private",travelPrivateSub:"Your group only",travelShared:"Shared",travelSharedSub:"Small group",travelUnsure:"Not sure",travelInterests:"Interests (select all that apply)",interestLuxuryCamp:"Luxury desert camp",interestStandardCamp:"Standard desert camp",interestKasbahs:"Kasbahs & mountains",interestCities:"Imperial cities",interestFood:"Food & culture",interestPhotography:"Photography",interestHiking:"Hiking",interestFamily:"Family-friendly",interestHorse:"Horse riding",interestCamelRide:"Camel riding",interestQuad:"Quad biking",interestBuggy:"Buggy driving",interestJeep:"Jeep 4×4",interestKtm:"KTM motorcycles",travelNotes:"Anything else? (optional)",travelNotesPlaceholder:"Special occasions, dietary needs, places you'd like to visit, flight times...",travelStepTwo:"Your details",travelFullName:"Full name *",travelEmail:"Email *",travelPhone:"Phone / WhatsApp (optional)",travelReply:"Preferred way to contact you",travelReplyEmail:"Email",travelReplyWhatsApp:"WhatsApp",travelSubmit:"Send my travel enquiry",travelPrivacy:"Free and without obligation. We never share your data.",travelSending:"Sending ...",travelSuccess:"Thank you! Your travel enquiry has been sent.",travelSavedNoEmail:"Your enquiry was saved, but the notification email could not be sent. Please also contact us via WhatsApp.",travelError:"Your enquiry could not be sent. Please try again."},
  fr: {travelChoose:"Choisir...",travelOtherCity:"Autre",travelOpen:"Commencer ma demande de voyage",travelEyebrow:"VOTRE DEMANDE DE VOYAGE PERSONNALISÉE",travelTitle:"Préparez votre <em>voyage.</em>",travelIntro:"Seuls votre nom et votre adresse e-mail sont nécessaires. Plus vous nous en dites, meilleure sera notre première proposition.",travelStepOne:"Votre voyage",travelArrival:"Date d’arrivée",travelDeparture:"Date de départ",travelFlexible:"Mes dates sont flexibles",travelAdults:"Adultes",travelChildren:"Enfants",travelStartCity:"Ville de départ",travelEndCity:"Ville d’arrivée",travelStyle:"Style de voyage",travelPrivate:"Privé",travelPrivateSub:"Votre groupe uniquement",travelShared:"Partagé",travelSharedSub:"Petit groupe",travelUnsure:"Je ne sais pas encore",travelInterests:"Centres d’intérêt (plusieurs choix possibles)",interestLuxuryCamp:"Campement de luxe dans le désert",interestStandardCamp:"Campement standard dans le désert",interestKasbahs:"Kasbahs et montagnes",interestCities:"Villes impériales",interestFood:"Cuisine et culture",interestPhotography:"Photographie",interestHiking:"Randonnée",interestFamily:"Adapté aux familles",interestHorse:"Équitation",interestCamelRide:"Balade à dos de chameau",interestQuad:"Quad",interestBuggy:"Buggy",interestJeep:"Jeep 4×4",interestKtm:"Motos KTM",travelNotes:"Autre chose ? (facultatif)",travelNotesPlaceholder:"Occasions spéciales, besoins alimentaires, lieux à visiter, horaires de vol...",travelStepTwo:"Vos coordonnées",travelFullName:"Nom complet *",travelEmail:"E-mail *",travelPhone:"Téléphone / WhatsApp (facultatif)",travelReply:"Moyen de réponse préféré",travelReplyEmail:"E-mail",travelReplyWhatsApp:"WhatsApp",travelSubmit:"Envoyer ma demande de voyage",travelPrivacy:"Gratuit et sans engagement. Nous ne partageons jamais vos données.",travelSending:"Envoi en cours ...",travelSuccess:"Merci ! Votre demande de voyage a bien été envoyée.",travelSavedNoEmail:"Votre demande a été enregistrée, mais l’e-mail de notification n’a pas pu être envoyé. Contactez-nous également via WhatsApp.",travelError:"La demande n’a pas pu être envoyée. Veuillez réessayer."},
  es: {travelChoose:"Seleccionar...",travelOtherCity:"Otra",travelOpen:"Iniciar solicitud de viaje",travelEyebrow:"TU SOLICITUD DE VIAJE PERSONALIZADA",travelTitle:"Prepara tu <em>viaje.</em>",travelIntro:"Solo necesitamos tu nombre y correo electrónico. Cuantos más detalles nos cuentes, mejor será nuestra primera propuesta.",travelStepOne:"Tu viaje",travelArrival:"Fecha de llegada",travelDeparture:"Fecha de salida",travelFlexible:"Mis fechas son flexibles",travelAdults:"Adultos",travelChildren:"Niños",travelStartCity:"Ciudad de salida",travelEndCity:"Ciudad de destino",travelStyle:"Estilo de viaje",travelPrivate:"Privado",travelPrivateSub:"Solo tu grupo",travelShared:"Compartido",travelSharedSub:"Grupo pequeño",travelUnsure:"No estoy seguro",travelInterests:"Intereses (puedes elegir varios)",interestLuxuryCamp:"Campamento de lujo",interestStandardCamp:"Campamento estándar en el desierto",interestKasbahs:"Kasbahs y montañas",interestCities:"Ciudades imperiales",interestFood:"Gastronomía y cultura",interestPhotography:"Fotografía",interestHiking:"Senderismo",interestFamily:"Ideal para familias",interestHorse:"Paseo a caballo",interestCamelRide:"Paseo en camello",interestQuad:"Quad",interestBuggy:"Buggy",interestJeep:"Jeep 4×4",interestKtm:"Motos KTM",travelNotes:"¿Algo más? (opcional)",travelNotesPlaceholder:"Ocasiones especiales, necesidades alimentarias, lugares que deseas visitar, horarios de vuelos...",travelStepTwo:"Tus datos",travelFullName:"Nombre completo *",travelEmail:"Correo electrónico *",travelPhone:"Teléfono / WhatsApp (opcional)",travelReply:"Forma de respuesta preferida",travelReplyEmail:"Correo electrónico",travelReplyWhatsApp:"WhatsApp",travelSubmit:"Enviar mi solicitud de viaje",travelPrivacy:"Gratis y sin compromiso. Nunca compartimos tus datos.",travelSending:"Enviando ...",travelSuccess:"¡Gracias! Tu solicitud de viaje se ha enviado.",travelSavedNoEmail:"Tu solicitud se guardó, pero no se pudo enviar el correo de notificación. Contáctanos también por WhatsApp.",travelError:"No se pudo enviar la solicitud. Inténtalo de nuevo."},
  ar: {travelChoose:"اختر...",travelOtherCity:"أخرى",travelOpen:"ابدأ طلب رحلتك",travelEyebrow:"طلب رحلتك الشخصي",travelTitle:"خطط <em>لرحلتك.</em>",travelIntro:"نحتاج فقط إلى اسمك وبريدك الإلكتروني. كلما أخبرتنا بالمزيد، كان اقتراحنا الأول أفضل.",travelStepOne:"رحلتك",travelArrival:"تاريخ الوصول",travelDeparture:"تاريخ المغادرة",travelFlexible:"مواعيدي مرنة",travelAdults:"البالغون",travelChildren:"الأطفال",travelStartCity:"مدينة الانطلاق",travelEndCity:"مدينة الوصول",travelStyle:"أسلوب السفر",travelPrivate:"خاص",travelPrivateSub:"مجموعتك فقط",travelShared:"مشترك",travelSharedSub:"مجموعة صغيرة",travelUnsure:"غير متأكد",travelInterests:"الاهتمامات (يمكن اختيار أكثر من خيار)",interestLuxuryCamp:"مخيم صحراوي فاخر",interestStandardCamp:"مخيم صحراوي عادي",interestKasbahs:"القصبات والجبال",interestCities:"المدن الإمبراطورية",interestFood:"الطعام والثقافة",interestPhotography:"التصوير",interestHiking:"المشي الجبلي",interestFamily:"مناسب للعائلات",interestHorse:"ركوب الخيل",interestCamelRide:"ركوب الجمال",interestQuad:"قيادة الدراجات الرباعية",interestBuggy:"قيادة الباغي",interestJeep:"جيب 4×4",interestKtm:"دراجات KTM النارية",travelNotes:"هل هناك شيء آخر؟ (اختياري)",travelNotesPlaceholder:"مناسبات خاصة، احتياجات غذائية، أماكن ترغب بزيارتها، مواعيد الرحلات...",travelStepTwo:"بياناتك",travelFullName:"الاسم الكامل *",travelEmail:"البريد الإلكتروني *",travelPhone:"الهاتف / واتساب (اختياري)",travelReply:"طريقة الرد المفضلة",travelReplyEmail:"البريد الإلكتروني",travelReplyWhatsApp:"واتساب",travelSubmit:"إرسال طلب الرحلة",travelPrivacy:"مجاناً وبدون التزام. لن نشارك بياناتك أبداً.",travelSending:"جارٍ الإرسال ...",travelSuccess:"شكراً لك! تم إرسال طلب رحلتك بنجاح.",travelSavedNoEmail:"تم حفظ طلبك، لكن تعذّر إرسال إشعار البريد الإلكتروني. يُرجى التواصل معنا أيضاً عبر واتساب.",travelError:"تعذّر إرسال الطلب. يُرجى المحاولة مرة أخرى."}
};
Object.entries(travelFormTranslations).forEach(([lang, values]) => Object.assign(translations[lang], values));

// Sprache einstellen und Formularauswahl übersetzen
const languageSelect = document.getElementById("languageSelect");

function translateInterestOptions(texts) {
  const select = document.querySelector(
    '#contactForm select[name="interest"], #contactForm select'
  );

  if (!select) return;

  const optionTexts = [
    texts.formChoose,
    texts.formOptionSahara,
    texts.formOptionCamel,
    texts.formOptionCamp,
    texts.formOptionAirport,
    texts.formOther
  ];

  Array.from(select.options).forEach((option, index) => {
    if (optionTexts[index] !== undefined) {
      option.textContent = optionTexts[index];
    }
  });
}

function setLanguage(language) {
  const lang = translations[language] ? language : "de";
  const texts = translations[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (texts[key] !== undefined) {
      element.innerHTML = texts[key];
    }
  });

  // Abschnitt „Über uns“ in derselben Sprachumschaltung aktualisieren
  document.querySelectorAll("#about [data-about-de]").forEach(element => {
    const translatedText = element.getAttribute("data-about-" + lang);
    element.textContent = translatedText || element.getAttribute("data-about-de");
  });
  const aboutSection = document.getElementById("about");
  if (aboutSection) {
    aboutSection.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    aboutSection.setAttribute("lang", lang);
  }

  const name = document.querySelector('[name="name"]');
  const email = document.querySelector('[name="email"]');
  const message = document.querySelector('[name="message"]');

  if (name) name.placeholder = texts.namePlaceholder;
  if (email) email.placeholder = texts.emailPlaceholder;
  if (message) message.placeholder = texts.formPlaceholder;
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.getAttribute("data-i18n-placeholder");
    const translated = texts[key] || travelFormTranslations[lang]?.[key];
    if (translated) element.placeholder = translated;
  });

  translateInterestOptions(texts);

  if (languageSelect) languageSelect.value = lang;

  try {
    localStorage.setItem("goldenDesertLanguage", lang);
  } catch (error) {
    console.warn("Sprache konnte nicht gespeichert werden.", error);
  }
}

if (languageSelect) {
  languageSelect.addEventListener("change", event => {
    setLanguage(event.target.value);

    // Sprachmenü nach der Auswahl auch auf dem Handy schließen
    const mobileNav = document.getElementById("mainNav");
    const mobileMenuToggle = document.getElementById("menuToggle");
    if (mobileNav) mobileNav.classList.remove("open");
    if (mobileMenuToggle) mobileMenuToggle.setAttribute("aria-expanded", "false");
  });

  ["es", "ar"].forEach(code => {
    if (!Array.from(languageSelect.options).some(option => option.value === code)) {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = code === "es" ? "Español" : "العربية";
      languageSelect.appendChild(option);
    }
  });
}

let savedLanguage = "de";

try {
  savedLanguage = localStorage.getItem("goldenDesertLanguage") || "de";
} catch (error) {}

setLanguage(savedLanguage);

// Mobiles Menü
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Desktop-Dropdowns: kurze Übergangszeit zwischen Navigation und Untermenü.
function enableDesktopDropdownHover(dropdown, toggle) {
  let closeTimer = null;
  const submenu = dropdown.querySelector(".nav-submenu");
  const header = document.querySelector(".header");

  // Das Untermenü beginnt immer direkt unter dem tatsächlich sichtbaren Header.
  const positionSubmenu = () => {
    if (!submenu || !header) return;
    submenu.style.top = Math.max(0, Math.round(header.getBoundingClientRect().bottom)) + "px";
  };

  const keepOpen = () => {
    if (window.matchMedia("(max-width: 680px)").matches) return;
    clearTimeout(closeTimer);
    positionSubmenu();
    dropdown.classList.remove("dismissed");
    dropdown.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
  };

  const closeMenu = () => {
    dropdown.classList.remove("open", "dismissed");
    toggle.setAttribute("aria-expanded", "false");
  };

  // Beim Verlassen des Hauptbuttons bleibt Zeit, den Mauszeiger
  // in das darunterliegende, fest positionierte Untermenü zu bewegen.
  const closeAfterLeaving = (delay = 750) => {
    if (window.matchMedia("(max-width: 680px)").matches) return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      const overDropdown = dropdown.matches(":hover");
      const overSubmenu = submenu?.matches(":hover");
      if (!overDropdown && !overSubmenu) closeMenu();
    }, delay);
  };

  window.addEventListener("scroll", positionSubmenu, { passive: true });
  window.addEventListener("resize", positionSubmenu);
  dropdown.addEventListener("mouseenter", keepOpen);
  submenu?.addEventListener("mouseenter", keepOpen);
  dropdown.addEventListener("mouseleave", () => closeAfterLeaving(750));
  submenu?.addEventListener("mouseleave", () => closeAfterLeaving(220));
}

// Dropdown „Erlebnisse“
const experiencesDropdown = document.getElementById("experiencesDropdown");
const experiencesToggle = experiencesDropdown?.querySelector(".nav-dropdown-toggle");
if (experiencesDropdown && experiencesToggle) {
  // Desktop: Dropdown per Hover; Mobil: per Klick öffnen.
  experiencesToggle.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 680px)").matches) {
      const open = experiencesDropdown.classList.toggle("open");
      experiencesDropdown.classList.remove("dismissed");
      experiencesToggle.setAttribute("aria-expanded", String(open));
      if (!open) {
        experiencesDropdown.classList.remove("active");
        experiencesToggle.classList.remove("active");
      }
    }
  });

  // Nach Auswahl eines Unterpunkts das Dropdown schließen.
  experiencesDropdown.querySelectorAll(".nav-submenu a").forEach(link => {
    link.addEventListener("click", () => {
      experiencesDropdown.classList.remove("open");
      experiencesDropdown.classList.add("dismissed");
      experiencesToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Das Untermenü bleibt beim Überbrücken des Abstands kurz geöffnet.
  enableDesktopDropdownHover(experiencesDropdown, experiencesToggle);

  document.addEventListener("click", event => {
    if (!experiencesDropdown.contains(event.target)) {
      experiencesDropdown.classList.remove("open", "dismissed");
      experiencesToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Dropdown „Aktivitäten“ – Desktop per Hover, Mobilgeräte per Klick.
const activitiesDropdown = document.getElementById("activitiesDropdown");
const activitiesToggle = activitiesDropdown?.querySelector(".nav-dropdown-toggle");
if (activitiesDropdown && activitiesToggle) {
  activitiesToggle.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 680px)").matches) {
      const open = activitiesDropdown.classList.toggle("open");
      activitiesDropdown.classList.remove("dismissed");
      activitiesToggle.setAttribute("aria-expanded", String(open));
      if (!open) {
        activitiesDropdown.classList.remove("active");
        activitiesToggle.classList.remove("active");
      }
    }
  });

  // Nach Auswahl eines Unterpunkts das Dropdown schließen.
  activitiesDropdown.querySelectorAll(".nav-submenu a").forEach(link => {
    link.addEventListener("click", () => {
      activitiesDropdown.classList.remove("open");
      activitiesDropdown.classList.add("dismissed");
      activitiesToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Gleiches Hover-Verhalten wie bei „Erlebnisse“.
  enableDesktopDropdownHover(activitiesDropdown, activitiesToggle);

  document.addEventListener("click", event => {
    if (!activitiesDropdown.contains(event.target)) {
      activitiesDropdown.classList.remove("open", "dismissed");
      activitiesToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  // Jeder Navigationslink schließt das mobile Menü und ein eventuell
  // geöffnetes Erlebnisse-Dropdown – auch beim Wechsel zu „Start“.
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");

      if (experiencesDropdown) {
        experiencesDropdown.classList.remove("open", "dismissed");
      }
      if (experiencesToggle) {
        experiencesToggle.setAttribute("aria-expanded", "false");
      }
      if (activitiesDropdown) activitiesDropdown.classList.remove("open");
      if (activitiesToggle) activitiesToggle.setAttribute("aria-expanded", "false");
    });
  });
}

  // „Start“ auf Mobilgeräten ausdrücklich zum Seitenanfang führen.
  // Der Link wird separat behandelt, damit das Menü sicher schließt.
  const startLink = mainNav.querySelector('a[href="#home"]');
  startLink?.addEventListener("click", event => {
    if (window.matchMedia("(max-width: 680px)").matches) {
      event.preventDefault();
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");

      if (experiencesDropdown) {
        experiencesDropdown.classList.remove("open", "dismissed");
      }
      if (experiencesToggle) {
        experiencesToggle.setAttribute("aria-expanded", "false");
      }

      if (window.location.hash !== "#home") {
        history.replaceState(null, "", "#home");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

// Aktiven Navigationspunkt erst nach dem Scrollen aktualisieren
(() => {
  const links = Array.from(document.querySelectorAll('#mainNav a[href^="#"]'))
    .filter(link => link.getAttribute("href").length > 1);
  const sections = links
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function setActive(id) {
    links.forEach(link => {
      const active = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });

    const experiencesDropdown = document.getElementById("experiencesDropdown");
    const experiencesToggle = experiencesDropdown?.querySelector(".nav-dropdown-toggle");
    if (experiencesDropdown && experiencesToggle) {
      const experienceSubitemActive = Array.from(
        experiencesDropdown.querySelectorAll(".nav-submenu a")
      ).some(link => link.classList.contains("active"));
      const currentPage = window.location.pathname.split("/").pop() || "index.html";
      const currentHash = window.location.hash.slice(1);
      const experiencePageActive =
        currentPage === "camp.html" ||
        ((currentPage === "index.html") &&
          ["experiences", "hamada-expedition", "sahara-trekking"].includes(currentHash));
      const experiencesActive = experienceSubitemActive || experiencePageActive;
      experiencesDropdown.classList.toggle("active", experiencesActive);
      experiencesToggle.classList.toggle("active", experiencesActive);
    }
  }

  function updateFromScroll() {
    const marker = window.innerHeight * 0.35;
    let current = sections[0];
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= marker) current = section;
    });
    if (current) setActive(current.id);
  }

  let scrollTimer;
  window.addEventListener("scroll", () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(updateFromScroll, 180);
  }, { passive: true });

  links.forEach(link => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      setActive(id);
    });
  });

  const initialId = window.location.hash.slice(1);
  if (initialId && sections.some(section => section.id === initialId)) {
    setActive(initialId);
  } else {
    updateFromScroll();
  }

  // Aktive Hauptbereiche auch auf Unterseiten zuverlässig markieren.
  const activitiesDropdown = document.getElementById("activitiesDropdown");
  const activitiesToggle = activitiesDropdown?.querySelector(".nav-dropdown-toggle");
  const currentPage = window.location.pathname.split("/").pop();
  const activityType = new URLSearchParams(window.location.search).get("typ");
  if (activitiesDropdown && activitiesToggle &&
      (currentPage === "aktivitaeten.html" ||
       (currentPage === "aktivitaet.html" &&
        ["pferde", "kamel", "quad", "buggy", "jeep", "ktm"].includes(activityType)))) {
    activitiesDropdown.classList.add("active");
    activitiesToggle.classList.add("active");
  }

  // Ein Klick auf einen Erlebnis-Unterpunkt markiert sofort auch den Hauptpunkt.
  const experiencesDropdown = document.getElementById("experiencesDropdown");
  const experiencesToggle = experiencesDropdown?.querySelector(".nav-dropdown-toggle");
  experiencesDropdown?.querySelectorAll(".nav-submenu a").forEach(link => {
    link.addEventListener("click", () => {
      experiencesDropdown.classList.add("active");
      experiencesToggle?.classList.add("active");
    });
  });
})();

// Mobiles Social-Menü: Instagram und YouTube auf-/zuklappen
(() => {
  const toggle = document.getElementById("shareToggle");
  const links = document.getElementById("socialLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    links.hidden = isOpen;
  });
})();

// Jahreszahl im Footer
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Touren aus dem Backend laden
let apiTours = [];

async function loadTours() {
  try {
    const response = await fetch(`${API_URL}/api/touren`);

    if (!response.ok) {
      throw new Error("Touren konnten nicht geladen werden.");
    }

    apiTours = await response.json();

    if ((languageSelect?.value || "de") === "de") {
      const cards = document.querySelectorAll(".tour-card");

      cards.forEach((card, index) => {
        const tour = apiTours[index];
        if (!tour) return;

        const heading = card.querySelector("h3");
        const paragraph = card.querySelector("p");

        if (heading) heading.textContent = tour.name;
        if (paragraph) paragraph.textContent = tour.beschreibung;
      });
    }
  } catch (error) {
    console.warn("Touren-API nicht erreichbar:", error);
  }
}

// Touren-Button: passende Auswahl im Kontaktformular setzen
function selectTourFromCard(card, index) {
  const select = document.querySelector(
    '#contactForm select[name="interest"], #contactForm select'
  );

  if (!select) return;

  const optionIndex = index + 1;

  if (select.options[optionIndex]) {
    select.selectedIndex = optionIndex;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
}

document.querySelectorAll(".tour-card").forEach((card, index) => {
  const buttons = card.querySelectorAll("a, button");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      selectTourFromCard(card, index);
    });
  });
});

// Kontaktformular an das Backend senden
// Ausführliches Reiseanfrage-Formular
const travelModal = document.getElementById("travelRequestModal");
const openTravelRequest = document.getElementById("openTravelRequest");
const closeTravelRequest = document.getElementById("closeTravelRequest");
const travelRequestForm = document.getElementById("travelRequestForm");

function openTravelModal() {
  if (!travelModal) return;
  travelModal.hidden = false;
  document.body.classList.add("travel-modal-open");
  closeTravelRequest?.focus();
}
function closeTravelModal() {
  if (!travelModal) return;
  travelModal.hidden = true;
  document.body.classList.remove("travel-modal-open");
}
openTravelRequest?.addEventListener("click", openTravelModal);
document.querySelector(".nav-cta")?.addEventListener("click", event => {
  event.preventDefault();
  openTravelModal();
  document.getElementById("mainNav")?.classList.remove("open");
  document.getElementById("menuToggle")?.setAttribute("aria-expanded", "false");
});
closeTravelRequest?.addEventListener("click", closeTravelModal);
travelModal?.querySelector("[data-close-travel]")?.addEventListener("click", closeTravelModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && travelModal && !travelModal.hidden) closeTravelModal();
});

// Angebot oder Aktivität aus der URL übernehmen und im Anfrageformular vorauswählen.
const params = new URLSearchParams(window.location.search);
const activityContext = params.get("activity");
const tourContext = params.get("tour");

if (travelRequestForm && (activityContext || tourContext)) {
  const activityNames = {
    pferde: "Reiten", kamel: "Kamelreiten", quad: "Quadfahren",
    buggy: "Buggyfahren", jeep: "Jeep 4×4", ktm: "KTM-Motorräder"
  };
  const tourNames = {
    hamada: "The Hamada Tour",
    "sahara-trekking": "Sahara Trekking",
    "camp-luxury": "Luxus-Wüstencamp",
    "camp-standard": "Standard-Wüstencamp",
    transport: "Transport"
  };
  const selectedActivity = tourNames[tourContext] || activityNames[activityContext] || activityContext || "";
  const activityField = travelRequestForm.querySelector('[name="activityContext"]');
  if (activityField) activityField.value = selectedActivity;

  const selectedCheckbox = Array.from(travelRequestForm.querySelectorAll('input[name="interests"]'))
    .find(input => input.value === selectedActivity);
  if (selectedCheckbox) selectedCheckbox.checked = true;

  if (window.location.hash === "#contact") openTravelModal();
}

if (travelRequestForm) {
  travelRequestForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!travelRequestForm.reportValidity()) return;
    const data = new FormData(travelRequestForm);
    const interests = data.getAll("interests");
    const lang = languageSelect?.value || "de";
    const labels = {
      de:["REISEANFRAGE – MOROCCO AL HAMADA TOUR","Aktivität","Keine bestimmte Aktivität","Ankunft","Nicht angegeben","Abreise","Termine flexibel","Ja","Nein","Erwachsene","Kinder","Startstadt","Zielstadt","Reisestil","Interessen","Keine Auswahl","Weitere Wünsche","Keine","Telefon / WhatsApp","Bevorzugte Antwort","E-Mail"],
      en:["TRAVEL ENQUIRY – MOROCCO AL HAMADA TOUR","Activity","No specific activity","Arrival","Not specified","Departure","Dates flexible","Yes","No","Adults","Children","Starting city","Destination","Travel style","Interests","None selected","Additional wishes","None","Phone / WhatsApp","Preferred contact","Email"],
      fr:["DEMANDE DE VOYAGE – MOROCCO AL HAMADA TOUR","Activité","Aucune activité précise","Arrivée","Non indiqué","Départ","Dates flexibles","Oui","Non","Adultes","Enfants","Ville de départ","Destination","Style de voyage","Centres d’intérêt","Aucun choix","Autres souhaits","Aucun","Téléphone / WhatsApp","Réponse souhaitée","E-mail"],
      es:["SOLICITUD DE VIAJE – MOROCCO AL HAMADA TOUR","Actividad","Ninguna actividad específica","Llegada","No indicado","Salida","Fechas flexibles","Sí","No","Adultos","Niños","Ciudad de salida","Destino","Estilo de viaje","Intereses","Ninguna selección","Otros deseos","Ninguno","Teléfono / WhatsApp","Respuesta preferida","Correo electrónico"],
      ar:["طلب رحلة – MOROCCO AL HAMADA TOUR","النشاط","لا يوجد نشاط محدد","الوصول","غير محدد","المغادرة","التواريخ مرنة","نعم","لا","البالغون","الأطفال","مدينة الانطلاق","الوجهة","أسلوب الرحلة","الاهتمامات","لم يتم الاختيار","طلبات إضافية","لا يوجد","الهاتف / واتساب","طريقة التواصل المفضلة","البريد الإلكتروني"]
    }[lang] || [];
    const valueTranslations = {
      "Privat":{en:"Private",fr:"Privé",es:"Privado",ar:"خاص"},
      "Geteilt":{en:"Shared",fr:"Partagé",es:"Compartido",ar:"مشترك"},
      "Nicht sicher":{en:"Not sure",fr:"Pas sûr",es:"No estoy seguro",ar:"غير متأكد"},
      "Buggyfahren":{en:"Buggy driving",fr:"Conduite de buggy",es:"Conducción de buggy",ar:"قيادة الباغي"},
      "Quadfahren":{en:"Quad biking",fr:"Quad",es:"Conducción de quad",ar:"قيادة الدراجات الرباعية"},
      "Kamelreiten":{en:"Camel riding",fr:"Balade à dos de chameau",es:"Paseo en camello",ar:"ركوب الجمال"},
      "Reiten":{en:"Horse riding",fr:"Équitation",es:"Paseo a caballo",ar:"ركوب الخيل"},
      "Wandern":{en:"Hiking",fr:"Randonnée",es:"Senderismo",ar:"المشي لمسافات طويلة"},
      "KTM-Motorräder":{en:"KTM motorcycles",fr:"Motos KTM",es:"Motocicletas KTM",ar:"دراجات KTM النارية"},
      "Luxus-Wüstencamp":{en:"Luxury desert camp",fr:"Campement de luxe dans le désert",es:"Campamento de lujo en el desierto",ar:"مخيم صحراوي فاخر"},
      "Standard-Wüstencamp":{en:"Standard desert camp",fr:"Campement standard dans le désert",es:"Campamento estándar en el desierto",ar:"مخيم صحراوي عادي"},
      "Andere":{en:"Other",fr:"Autre",es:"Otro",ar:"أخرى"},
      "E-Mail":{en:"Email",fr:"E-mail",es:"Correo electrónico",ar:"البريد الإلكتروني"}
    };
    const translateValue = value => {
      const item = valueTranslations[String(value || "").trim()];
      return item && item[lang] ? item[lang] : (value || labels[4]);
    };
    const details = [
      labels[0],
      labels[1] + ": " + translateValue(data.get("activityContext") || labels[2]),
      labels[3] + ": " + (data.get("arrival") || labels[4]),
      labels[5] + ": " + (data.get("departure") || labels[4]),
      labels[6] + ": " + (data.get("flexible") ? labels[7] : labels[8]),
      labels[9] + ": " + (data.get("adults") || "2"),
      labels[10] + ": " + (data.get("children") || "0"),
      labels[11] + ": " + translateValue(data.get("startCity")),
      labels[12] + ": " + translateValue(data.get("endCity")),
      labels[13] + ": " + translateValue(data.get("style")),
      labels[14] + ": " + (interests.length ? interests.map(translateValue).join(", ") : labels[15]),
      labels[16] + ": " + (data.get("notes") || labels[17]),
      labels[18] + ": " + (data.get("phone") || labels[4]),
      labels[19] + ": " + translateValue(data.get("reply") || "E-Mail")
    ].join("\n");
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      interest: "Individuelle Reiseanfrage",
      date: String(data.get("arrival") || "").trim(),
      message: details,
      language: document.documentElement.lang || "de"
    };
    const button = travelRequestForm.querySelector('button[type="submit"]');
    const lang = languageSelect?.value || "de";
    const texts = travelFormTranslations[lang] || travelFormTranslations.de;
    if (button) { button.disabled = true; button.querySelector("span").textContent = texts.travelSending; }
    try {
      const response = await fetch(CONTACT_URL, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.detail || result.message || "Request failed");
      alert(result.email_sent === false ? texts.travelSavedNoEmail : texts.travelSuccess);
      travelRequestForm.reset();
      closeTravelModal();
    } catch (error) {
      console.error("Fehler beim Senden der Reiseanfrage:", error);
      alert(texts.travelError);
    } finally {
      if (button) {
        button.disabled = false;
        button.querySelector("span").textContent = texts.travelSubmit;
      }
    }
  });
}

// Website starten
loadTours();



// Kundenbewertungen: Originaltexte und Übersetzungen aus dem Backend
const reviewTranslations = {
  de: {nav:"Bewertungen",eyebrow:"GÄSTESTIMMEN",title:"Erlebnisse, die <em>in Erinnerung bleiben.</em>",subtitle:"Lies, was unsere Gäste über ihre Zeit in der Sahara berichten.",formTitle:"Teile deine Erfahrung",formIntro:"Deine Bewertung wird vor der Veröffentlichung geprüft.",name:"Dein Name",rating:"Deine Bewertung",comment:"Dein Kommentar",send:"Bewertung senden",empty:"Noch keine freigegebenen Bewertungen.",success:"Vielen Dank! Deine Bewertung wartet auf Freigabe.",error:"Die Bewertung konnte nicht gesendet werden. Bitte versuche es erneut.",more:"Mehr anzeigen",less:"Weniger anzeigen"},
  en: {nav:"Reviews",eyebrow:"GUEST REVIEWS",title:"Experiences that <em>stay with you.</em>",subtitle:"Read what our guests say about their time in the Sahara.",formTitle:"Share your experience",formIntro:"Your review will be checked before publication.",name:"Your name",rating:"Your rating",comment:"Your comment",send:"Submit review",empty:"There are no approved reviews yet.",success:"Thank you! Your review is awaiting approval.",error:"Your review could not be submitted. Please try again.",more:"Read more",less:"Show less"},
  fr: {nav:"Avis",eyebrow:"AVIS DES VOYAGEURS",title:"Des expériences <em>inoubliables.</em>",subtitle:"Découvrez les témoignages de nos voyageurs dans le Sahara.",formTitle:"Partagez votre expérience",formIntro:"Votre avis sera vérifié avant publication.",name:"Votre nom",rating:"Votre note",comment:"Votre commentaire",send:"Envoyer l’avis",empty:"Aucun avis approuvé pour le moment.",success:"Merci ! Votre avis attend sa validation.",error:"L’envoi de votre avis a échoué. Veuillez réessayer.",more:"Afficher plus",less:"Afficher moins"},
  es: {nav:"Opiniones",eyebrow:"OPINIONES DE VIAJEROS",title:"Experiencias que <em>permanecen.</em>",subtitle:"Lee lo que nuestros viajeros cuentan sobre su estancia en el Sáhara.",formTitle:"Comparte tu experiencia",formIntro:"Tu opinión será revisada antes de publicarse.",name:"Tu nombre",rating:"Tu valoración",comment:"Tu comentario",send:"Enviar opinión",empty:"Todavía no hay opiniones aprobadas.",success:"¡Gracias! Tu opinión está pendiente de aprobación.",error:"No se pudo enviar tu opinión. Inténtalo de nuevo.",more:"Mostrar más",less:"Mostrar menos"},
  ar: {nav:"التقييمات",eyebrow:"آراء الضيوف",title:"تجارب <em>تبقى في الذاكرة.</em>",subtitle:"اقرأ ما يقوله ضيوفنا عن رحلتهم في الصحراء الكبرى.",formTitle:"شارك تجربتك",formIntro:"ستتم مراجعة تقييمك قبل نشره.",name:"اسمك",rating:"تقييمك",comment:"تعليقك",send:"إرسال التقييم",empty:"لا توجد تقييمات منشورة بعد.",success:"شكراً لك! تقييمك بانتظار الموافقة.",error:"تعذر إرسال تقييمك. يرجى المحاولة مرة أخرى.",more:"عرض المزيد",less:"عرض أقل"}
};
function updateReviewLabels() {
  const lang = languageSelect?.value || "de";
  const texts = reviewTranslations[lang] || reviewTranslations.de;
  document.querySelectorAll("[data-review-i18n]").forEach(el => {
    const key = el.dataset.reviewI18n;
    if (texts[key]) el.innerHTML = texts[key];
  });
  const section = document.getElementById("reviews");
  if (section) { section.dir = lang === "ar" ? "rtl" : "ltr"; section.lang = lang; }
}
async function loadReviews() {
  const list = document.getElementById("reviewsList");
  if (!list) return;
  const lang = languageSelect?.value || "de";
  const texts = reviewTranslations[lang] || reviewTranslations.de;
  try {
    const response = await fetch(`${API_URL}/api/bewertungen?sprache=${lang}`);
    if (!response.ok) throw new Error("Reviews unavailable");
    const reviews = await response.json();
    list.replaceChildren();
    if (!reviews.length) {
      const empty = document.createElement("p"); empty.className = "reviews-empty";
      empty.textContent = texts.empty; list.appendChild(empty); return;
    }
    reviews.forEach(review => {
      const card = document.createElement("article"); card.className = "review-card";
      const stars = document.createElement("div"); stars.className = "review-stars";
      stars.textContent = "★".repeat(review.rating) + "☆".repeat(5-review.rating);
      stars.setAttribute("aria-label", `${review.rating} / 5`);

      const fullComment = String(review.comment || "").trim();
      const sentences = fullComment.match(/[^.!?؟۔…]+[.!?؟۔…]+(?:["'’”»)}\]]+)?|[^.!?؟۔…]+$/gu) || [fullComment];
      const hasMore = sentences.length > 2;
      const comment = document.createElement("p");
      comment.className = "review-text";
      comment.textContent = hasMore ? sentences.slice(0, 2).join(" ").trim() : fullComment;

      const author = document.createElement("strong"); author.textContent = review.name;
      card.append(stars, comment, author);

      if (hasMore) {
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "review-read-more";
        toggle.textContent = texts.more;
        toggle.setAttribute("aria-expanded", "false");
        toggle.addEventListener("click", () => {
          const expanded = toggle.getAttribute("aria-expanded") === "true";
          comment.textContent = expanded ? sentences.slice(0, 2).join(" ").trim() : fullComment;
          toggle.setAttribute("aria-expanded", String(!expanded));
          toggle.textContent = expanded ? texts.more : texts.less;
        });
        card.appendChild(toggle);
      }

      list.appendChild(card);
    });
  } catch (error) {
    console.warn("Bewertungen konnten nicht geladen werden:", error);
    list.replaceChildren();
  }
}
const reviewForm = document.getElementById("reviewForm");
if (reviewForm) {
  reviewForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(reviewForm);
    const button = reviewForm.querySelector('button[type="submit"]');
    const message = document.getElementById("reviewMessage");
    const lang = languageSelect?.value || "de";
    const texts = reviewTranslations[lang] || reviewTranslations.de;
    button.disabled = true;
    try {
      const response = await fetch(`${API_URL}/api/bewertungen`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name:String(data.get("name")||"").trim(),rating:Number(data.get("rating")),comment:String(data.get("comment")||"").trim(),language:lang})
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.detail || "Request failed");
      message.textContent = texts.success; message.className = "review-message success";
      reviewForm.reset();
    } catch (error) {
      message.textContent = texts.error; message.className = "review-message error";
    } finally { button.disabled = false; }
  });
}
languageSelect?.addEventListener("change", () => {
  updateReviewLabels();
  loadReviews().then(() => window.dispatchEvent(new Event("reviews-layout-updated")));
});
updateReviewLabels();
loadReviews().then(() => window.dispatchEvent(new Event("reviews-layout-updated")));


// Sanfte Einblendung der Preiskarten beim Scrollen
if ("IntersectionObserver" in window) {
  const priceCards = document.querySelectorAll(".price-card");
  const priceObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("price-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  priceCards.forEach(card => priceObserver.observe(card));
}


// Fotogalerie mit Großansicht und Vor-/Zurück-Navigation
(() => {
  const photos = ["Aérodrome Errachidia-Moulay Ali Chérif.webp","autocrossfahrer.jpg","autofahrerinmitkurzenhosen.jpg","autostrassemitwueste.jpg","einkamelinderwueste.jpg","einwegzumzelt.jpg","eurofraumitkopftuchundkamel.jpg","eurofrausitzaufeinempferd.jpg","eurojepfahrerinderwueste.jpg","eurokamelreiterinderwueste.jpg","fraureitetaufeinpferdinderwueste.jpg","fuenfkamelreiterinderwueste.jpg","kameleinderwueste.jpg","kamelfuehrerunddiereiter.jpg","kamelreiter.jpg","motorradfahrer2.jpg","motorradfahrerinderwueste.jpg","nachtstanzenumdasfeuer.jpg","nahaufnahmedervierkamelreiter.jpg","nurduenen.jpg","riesenkaravane.jpg","schoeneshausinderwueste.jpg","siebenkamelreiter.jpg","sonnenuntergangmit baueme.jpg","sonnenuntergangmitKamelreiter.jpg","sonnenuntergangundzelte.jpg","vierkamelreiter.jpg","wohnzimmerinderwueste.jpg","wuestenaraberspielmitsandimsonnenuntergang.jpg","zelteinderwuese.jpg","zweiarabermithandyinderwueste.jpg","zweieurofrauenreitenaufkamel.jpg","zweieuromaennerschauensichdenuntergangan.jpg","zweikamelreiter.jpg","neu_Kamele_auf_einer_duene.jpg","neu_Quad_ATV_fahrzeuge.jpg","neu_al_hamada_tour.jpg","neu_feuer_am zelt.jpg","neu_feuer_in_der_nacht.jpg","neu_jeep_weiß.jpg","neu_jeeps_fahren.jpg","neu_jeeps_in_der_sahara.jpg","neu_kamel_beobachtet_den_sonnenuntergang.jpg","neu_kamelfuehrer_und_Kamele.jpg","neu_palmen_wald.jpg","neu_sand_skiing_fahren.jpg","neu_tor_zu.jpg","neu_tuareg_backt_brot.jpg","neu_weiße_zelte_sahara.jpg","neu_zelte_leuchten_im_dunkeln.jpg","neu_Jeep_schawrz_wueste.jpg","neu_al_hamada_tour - Kopie.jpg","neu_jeep_weiss_berge.jpg","neu_zelte_leuchten_im_dunkeln2.jpg"
  ];
  const grid = document.getElementById("galleryGrid");
  const lightbox = document.getElementById("galleryLightbox");
  const largeImage = document.getElementById("galleryLightboxImage");
  const counter = document.getElementById("galleryCounter");
  if (!grid || !lightbox || !largeImage || !counter) return;

  let currentPhoto = 0;
  const initialVisible = 8;
  const batchSize = 8;
  let visibleCount = Math.min(initialVisible, photos.length);
  const galleryButtons = [];
  const galleryActions = document.getElementById("galleryActions");
  const moreButton = document.getElementById("galleryMore");
  const allButton = document.getElementById("galleryAll");
  const lessButton = document.getElementById("galleryLess");

  photos.forEach((filename, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-tile";
    button.setAttribute("aria-label", `Foto ${index + 1} groß anzeigen`);
    button.hidden = index >= visibleCount;

    const img = document.createElement("img");
    img.src = "images/" + encodeURIComponent(filename);
    img.alt = `Morocco Al Hamada Tour – Sahara-Foto ${index + 1}`;
    img.loading = index < initialVisible ? "eager" : "lazy";
    img.decoding = "async";
    button.appendChild(img);

    button.addEventListener("click", () => {
      currentPhoto = index;
      showPhoto();
      lightbox.showModal();
    });
    grid.appendChild(button);
    galleryButtons.push(button);
  });

  const galleryControlLabels = {
    de: { all: "Alle anzeigen", less: "Weniger anzeigen" },
    en: { all: "Show all", less: "Show less" },
    fr: { all: "Tout afficher", less: "Afficher moins" },
    es: { all: "Mostrar todo", less: "Mostrar menos" },
    ar: { all: "عرض الكل", less: "عرض أقل" }
  };

  function updateGalleryControls() {
    if (!galleryActions || !moreButton || !allButton || !lessButton) return;
    const hasMore = visibleCount < photos.length;
    const hasExpanded = visibleCount > initialVisible;
    const lang = languageSelect?.value || "de";
    const labels = galleryControlLabels[lang] || galleryControlLabels.de;
    galleryActions.hidden = false;
    moreButton.hidden = !hasMore;
    allButton.hidden = !hasMore;
    lessButton.hidden = !hasExpanded;
    allButton.textContent = labels.all;
    lessButton.textContent = labels.less;
  }

  function revealPhotos(count) {
    visibleCount = Math.min(count, photos.length);
    galleryButtons.forEach((button, index) => {
      button.hidden = index >= visibleCount;
    });
    updateGalleryControls();
  }

  moreButton?.addEventListener("click", () => revealPhotos(visibleCount + batchSize));
  allButton?.addEventListener("click", () => revealPhotos(photos.length));
  lessButton?.addEventListener("click", () => {
    revealPhotos(initialVisible);

    // Nach dem Ausblenden der zusätzlichen Fotos zur Galerie zurückkehren,
    // damit der darunterliegende Bewertungsbereich nicht an die Stelle rutscht.
    const gallery = document.getElementById("gallery");
    if (!gallery) return;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const header = document.querySelector(".header");
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const top = window.scrollY + gallery.getBoundingClientRect().top - headerHeight - 12;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      });
    });
  });
  languageSelect?.addEventListener("change", updateGalleryControls);
  updateGalleryControls();

  function showPhoto() {
    largeImage.src = "images/" + encodeURIComponent(photos[currentPhoto]);
    largeImage.alt = `Sahara-Foto ${currentPhoto + 1} von ${photos.length}`;
    counter.textContent = `${currentPhoto + 1} / ${photos.length}`;
  }

  function movePhoto(direction) {
    currentPhoto = (currentPhoto + direction + photos.length) % photos.length;
    showPhoto();
  }

  document.getElementById("galleryClose")?.addEventListener("click", () => lightbox.close());
  document.getElementById("galleryPrev")?.addEventListener("click", () => movePhoto(-1));
  document.getElementById("galleryNext")?.addEventListener("click", () => movePhoto(1));

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") movePhoto(-1);
    if (event.key === "ArrowRight") movePhoto(1);
  });
})();


// KONTAKT-LINK: Nach dem vollständigen Laden direkt zum Kontaktbereich scrollen.
// So bleibt das Bewertungsformular oberhalb des Kontaktbereichs nicht im Bild.
(function () {
  function showContactTarget() {
    if (window.location.hash !== "#contact") return;

    const contact = document.getElementById("contact");
    if (!contact) return;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const header = document.querySelector(".header");
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const top = window.scrollY + contact.getBoundingClientRect().top - headerHeight;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      });
    });
  }

  // Die Bewertungen werden asynchron geladen und verändern die Höhe des
  // Abschnitts oberhalb von Kontakt. Danach den Kontaktpunkt erneut ausrichten.
  window.addEventListener("reviews-layout-updated", showContactTarget);

  if (document.readyState === "complete") {
    showContactTarget();
  } else {
    window.addEventListener("load", showContactTarget, { once: true });
  }
})();
