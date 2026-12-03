/**
 * Interface text.
 *
 * I18N  English and German for every element marked data-i18n / data-i18n-aria / data-i18n-alt
 *       in index.html. Spanish is not repeated here: app.js reads it from the HTML on load.
 * UI    Text that app.js builds itself (sheets, desk tooltips, roadmap), in all three languages.
 */
window.I18N = {
  en: {
    // navigation
    docTitle: "Alexander Adarme · Systems and Microsoft 365",
    skip: "Skip to content", home: "Alexander Adarme, home", navLabel: "Sections", menu: "Menu",
    navAbout: "About", navWork: "Projects", navPath: "Path", navContact: "Contact", langLabel: "Language",
    // hero and badge
    heroHi: "Hi, I'm",
    heroLead: "I run systems and Microsoft 365 from Valencia and I'm heading into identity and access management. Before that I built software people use every day: an AI exam simulator and a desktop app for a language school.",
    heroDesk: "Explore my desk", cv: "Download CV", cvShort: "CV as PDF",
    badgeLabel: "Access card, press to flip it.", badgeOrg: "Access · Valencia", portraitAlt: "Portrait of Alexander Adarme",
    badgeRole: "Systems · Microsoft 365 → IAM", granted: "Access granted", permTitle: "Permissions",
    permLic: "licensing", permAccess: "access control", permNet: "Networking", permCode: "Code", permLang: "Languages",
    permLangs: "Spanish · English&nbsp;C1 · German&nbsp;B1", permNote: "Extending to IAM in 2027", badgeHint: "drag · tap to flip",
    // about
    aboutTitle: "About me",
    about1: "I'm a computer engineer living in Valencia. I started out building websites and analysing data. Today I run Microsoft 365 for a language school in Germany, and I'm training to work in systems administration and, later, identity and access management.",
    about2: "I like to finish what I start. I learned that competing for Colombia's national teams in taekwondo, basketball and athletics, and I bring it to a server the same way I bring it to an app.",
    factEdu: "Education", eduMaster: "Master's in Software Systems Engineering and Technology", eduMasterM: "UPV · studying now (2026–)",
    eduGrado: "Bachelor's in Computer Engineering", eduGradoM: "UNIR · completed (2021–2025)",
    factExp: "Experience", exp1: "Systems administrator and developer", exp1m: "Sprachschule loro, remote · 2026–",
    exp2: "Freelance web developer", exp2m: "Mentor 360 and own projects · 2019–", exp3: "Junior data analyst",
    factCert: "Certificates", certNext: "in preparation · February 2027",
    factLang: "Languages", langEs: "Spanish", native: "native", langEn: "English", langDe: "German",
    // projects
    workTitle: "My desk", workHint: "Tap the things on my desk to see what I've built",
    deskLabel: "Illustrated desk with projects", deskSwipe: "Swipe to see it all →", allTitle: "Or see them all", filterLabel: "Filter projects",
    fAll: "All", fSys: "Systems", fSoft: "Software", fWeb: "Web",
    // path
    pathTitle: "My path right now",
    pathLead: "Thirteen weeks, from 2 December to 7 March, to go from zero to Microsoft 365 administrator with the MD-102 certification. I log every week in my GitHub lab.",
    afterTitle: "Next", after0: "Microsoft Security, Compliance and Identity Fundamentals",
    after1: "Microsoft Identity and Access Administrator", after2: "PIM, access reviews and entitlement management in a real job",
    // contact
    contactTitle: "Let's talk",
    contactLead: "I'm looking for my first role in systems administration, L2 support or Microsoft 365, in Valencia, remote or elsewhere in the EU.",
    toTop: "Back to top", close: "Close",
  },
  de: {
    docTitle: "Alexander Adarme · Systeme und Microsoft 365",
    skip: "Zum Inhalt springen", home: "Alexander Adarme, Startseite", navLabel: "Bereiche", menu: "Menü",
    navAbout: "Über mich", navWork: "Projekte", navPath: "Weg", navContact: "Kontakt", langLabel: "Sprache",
    heroHi: "Hallo, ich bin",
    heroLead: "Ich betreue Systeme und Microsoft 365 von Valencia aus und bin auf dem Weg ins Identity and Access Management. Davor habe ich Software gebaut, die täglich genutzt wird: einen Prüfungssimulator mit KI und eine Desktop-App für eine Sprachschule.",
    heroDesk: "Meinen Schreibtisch ansehen", cv: "Lebenslauf herunterladen", cvShort: "Lebenslauf als PDF",
    badgeLabel: "Zugangskarte, zum Umdrehen drücken.", badgeOrg: "Zugang · Valencia", portraitAlt: "Porträt von Alexander Adarme",
    badgeRole: "Systeme · Microsoft 365 → IAM", granted: "Zugang erteilt", permTitle: "Berechtigungen",
    permLic: "Lizenzen", permAccess: "Zugriffssteuerung", permNet: "Netzwerke", permCode: "Code", permLang: "Sprachen",
    permLangs: "Spanisch · Englisch&nbsp;C1 · Deutsch&nbsp;B1", permNote: "Erweiterung auf IAM 2027", badgeHint: "ziehen · tippen zum Umdrehen",
    aboutTitle: "Über mich",
    about1: "Ich bin Informatikingenieur und lebe in Valencia. Angefangen habe ich mit Webseiten und Datenanalyse. Heute betreue ich Microsoft 365 für eine Sprachschule in Deutschland und bilde mich für die Systemadministration weiter, später für Identity and Access Management.",
    about2: "Ich bringe zu Ende, was ich anfange. Das habe ich in Kolumbiens Nationalteams im Taekwondo, Basketball und in der Leichtathletik gelernt, und so gehe ich an einen Server genauso heran wie an eine App.",
    factEdu: "Ausbildung", eduMaster: "Master in Software-Systemtechnik", eduMasterM: "UPV · studiere ich gerade (2026–)",
    eduGrado: "Bachelor in Informatik", eduGradoM: "UNIR · abgeschlossen (2021–2025)",
    factExp: "Erfahrung", exp1: "Systemadministrator und Entwickler", exp1m: "Sprachschule loro, remote · 2026–",
    exp2: "Freiberuflicher Webentwickler", exp2m: "Mentor 360 und eigene Projekte · 2019–", exp3: "Junior-Datenanalyst",
    factCert: "Zertifikate", certNext: "in Vorbereitung · Februar 2027",
    factLang: "Sprachen", langEs: "Spanisch", native: "Muttersprache", langEn: "Englisch", langDe: "Deutsch",
    workTitle: "Mein Schreibtisch", workHint: "Tippe auf die Dinge auf meinem Schreibtisch, um meine Arbeit zu sehen",
    deskLabel: "Illustrierter Schreibtisch mit Projekten", deskSwipe: "Wischen, um alles zu sehen →", allTitle: "Oder alle auf einmal", filterLabel: "Projekte filtern",
    fAll: "Alle", fSys: "Systeme", fSoft: "Software", fWeb: "Web",
    pathTitle: "Mein Weg gerade",
    pathLead: "Dreizehn Wochen, vom 2. Dezember bis 7. März, von null zum Microsoft-365-Administrator mit der Zertifizierung MD-102. Jede Woche dokumentiere ich in meinem GitHub-Labor.",
    afterTitle: "Danach", after0: "Microsoft Security, Compliance and Identity Fundamentals",
    after1: "Microsoft Identity and Access Administrator", after2: "PIM, Zugriffsüberprüfungen und Berechtigungsverwaltung im echten Job",
    contactTitle: "Lass uns reden",
    contactLead: "Ich suche meine erste Stelle in der Systemadministration, im 2nd-Level-Support oder rund um Microsoft 365, in Valencia, remote oder anderswo in der EU.",
    toTop: "Nach oben", close: "Schließen",
  },
};

window.UI = {
  es: {
    themeToDark: "Cambiar a modo oscuro", themeToLight: "Cambiar a modo claro",
    found: (seen, total) => (seen === total ? "(¡todo descubierto!)" : `(${total - seen} por descubrir)`),
    did: "Qué hice", plan: "Qué va a cubrir", role: "Papel", stack: "Herramientas",
    visit: "Ver la web", code: "Ver en GitHub",
    // education sheet blocks
    now: "Estudiando ahora", doneEdu: "Terminado", cert: "Certificados", practice: "Prácticas durante la formación", prep: "Preparando",
    // roadmap
    nowWeek: (n, title) => `Esta semana: <b>semana ${n}</b> · ${title}`,
    before: "Empieza el 2 de diciembre.", afterEnd: "Roadmap completado. Ahora, SC-900 y SC-300.",
    months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
    // desk tooltips, keyed by data-label
    hot: { cal: "Calendario: mi camino ahora", webs: "Tablero: webs para clientes", belt: "Cinturón negro: deporte",
      diploma: "Diploma: formación", rack: "Mini rack y router: it-lab", monitor: "Monitor: Redetakt",
      laptop: "Portátil: app FSP-Simulation", phone: "Móvil con MFA: Microsoft 365 para loro" },
  },
  en: {
    themeToDark: "Switch to dark mode", themeToLight: "Switch to light mode",
    found: (seen, total) => (seen === total ? "(all found!)" : `(${total - seen} left to find)`),
    did: "What I did", plan: "What it will cover", role: "Role", stack: "Tools",
    visit: "Visit the site", code: "View on GitHub",
    now: "Studying now", doneEdu: "Completed", cert: "Certificates", practice: "Practice during my studies", prep: "Preparing",
    nowWeek: (n, title) => `This week: <b>week ${n}</b> · ${title}`,
    before: "Starts on 2 December.", afterEnd: "Roadmap done. Next up, SC-900 and SC-300.",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    hot: { cal: "Calendar: my path right now", webs: "Pinboard: client websites", belt: "Black belt: sport",
      diploma: "Diploma: education", rack: "Mini rack and router: it-lab", monitor: "Monitor: Redetakt",
      laptop: "Laptop: FSP-Simulation app", phone: "Phone with MFA: Microsoft 365 for loro" },
  },
  de: {
    themeToDark: "Zum dunklen Modus wechseln", themeToLight: "Zum hellen Modus wechseln",
    found: (seen, total) => (seen === total ? "(alles entdeckt!)" : `(noch ${total - seen} zu entdecken)`),
    did: "Was ich gemacht habe", plan: "Was es abdecken wird", role: "Rolle", stack: "Werkzeuge",
    visit: "Website ansehen", code: "Auf GitHub ansehen",
    now: "Studiere ich gerade", doneEdu: "Abgeschlossen", cert: "Zertifikate", practice: "Übungen während der Ausbildung", prep: "In Vorbereitung",
    nowWeek: (n, title) => `Diese Woche: <b>Woche ${n}</b> · ${title}`,
    before: "Beginnt am 2. Dezember.", afterEnd: "Roadmap abgeschlossen. Als Nächstes SC-900 und SC-300.",
    months: ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."],
    hot: { cal: "Kalender: mein Weg gerade", webs: "Pinnwand: Kunden-Websites", belt: "Schwarzer Gürtel: Sport",
      diploma: "Urkunde: Ausbildung", rack: "Mini-Rack und Router: it-lab", monitor: "Monitor: Redetakt",
      laptop: "Laptop: App FSP-Simulation", phone: "Handy mit MFA: Microsoft 365 für loro" },
  },
};
