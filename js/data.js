/**
 * Site content: projects (desk objects, list rows and sheets) and the roadmap weeks.
 *
 * Every visible text is L(es, en, de). A project has:
 *   id, cat          id used by the desk (data-open) and the URL hash; cat = sys | soft | web | extra
 *                    ("extra" entries open from the desk only and are not listed as projects)
 *   title, short     sheet heading and one-line description in the list
 *   when, role       period and Alexander's part in it
 *   summary, did     paragraph plus bullet list ({ es: [], en: [], de: [] }); plan: true when the list is still a plan
 *   stack, note      tools (plain text) and an optional footnote
 *   shots, links     images ({ src, cap }; the first one is the list thumbnail) and outbound links ({ href, kind, label? })
 *   blocks           instead of summary/did: labelled groups of items, used by the education sheet
 */
(function () {
  const L = (es, en, de) => ({ es, en, de });

  window.PROJECTS = [
    {
      id: "m365",
      cat: "sys",
      title: L(
        "Microsoft 365 para Sprachschule loro",
        "Microsoft 365 for Sprachschule loro",
        "Microsoft 365 für die Sprachschule loro",
      ),
      short: L(
        "Tenant, correo y accesos de una escuela de idiomas, montados desde cero.",
        "Tenant, mail and access for a language school, set up from scratch.",
        "Tenant, E-Mail und Zugänge einer Sprachschule, von Grund auf eingerichtet.",
      ),
      when: L("Noviembre 2026 – hoy", "November 2026 – now", "November 2026 – heute"),
      role: L(
        "Administrador de sistemas freelance, en remoto para Münster (Alemania)",
        "Freelance systems administrator, remote for Münster (Germany)",
        "Freiberuflicher Systemadministrator, remote für Münster",
      ),
      summary: L(
        "La escuela trabajaba con cuentas de Gmail sueltas. Ahora tiene un tenant propio de Microsoft 365, con su dominio, buzones compartidos y acceso controlado.",
        "The school ran on loose Gmail accounts. It now has its own Microsoft 365 tenant, with its domain, shared mailboxes and controlled access.",
        "Die Schule arbeitete mit einzelnen Gmail-Konten. Jetzt hat sie einen eigenen Microsoft-365-Tenant mit eigener Domain, geteilten Postfächern und geregeltem Zugriff.",
      ),
      did: {
        es: [
          "Tenant, dominio, licencias y buzones compartidos.",
          "Migración de correo y calendario de Gmail a Exchange Online sin perder datos.",
          "SPF, DKIM y DMARC; MFA y control de acceso en Entra ID, con adaptación al RGPD.",
          "Un asistente de IA (Claude) conectado a Microsoft 365 con acceso restringido en Entra ID.",
        ],
        en: [
          "Tenant, domain, licensing and shared mailboxes.",
          "Mail and calendar migration from Gmail to Exchange Online with no data loss.",
          "SPF, DKIM and DMARC; MFA and access control in Entra ID, aligned with GDPR.",
          "An AI assistant (Claude) connected to Microsoft 365 with restricted access in Entra ID.",
        ],
        de: [
          "Tenant, Domain, Lizenzen und geteilte Postfächer.",
          "Migration von E-Mail und Kalender von Gmail zu Exchange Online ohne Datenverlust.",
          "SPF, DKIM und DMARC; MFA und Zugriffssteuerung in Entra ID, DSGVO-konform.",
          "Ein KI-Assistent (Claude), angebunden an Microsoft 365 mit eingeschränktem Zugriff in Entra ID.",
        ],
      },
      stack: "Microsoft 365 · Exchange Online · Entra ID · DNS · MFA",
      shots: [
        {
          src: "assets/img/m365-diagram.svg",
          cap: L(
            "Lo que monté, en un esquema (sin datos del tenant)",
            "What I set up, as a diagram (no tenant data)",
            "Was ich eingerichtet habe, als Schema (ohne Tenant-Daten)",
          ),
        },
      ],
    },
    {
      id: "itlab",
      cat: "sys",
      title: L("it-lab", "it-lab", "it-lab"),
      short: L(
        "Mi laboratorio de sistemas, documentado semana a semana en GitHub.",
        "My systems lab, documented week by week on GitHub.",
        "Mein Systemlabor, Woche für Woche auf GitHub dokumentiert.",
      ),
      when: L("Diciembre 2026 – en curso", "December 2026 – ongoing", "Dezember 2026 – laufend"),
      role: L("Proyecto propio", "Personal project", "Eigenes Projekt"),
      summary: L(
        "Un entorno de prácticas en máquinas virtuales donde monto lo que pide un puesto de sistemas y escribo lo que aprendo, con capturas y scripts.",
        "A practice environment on virtual machines where I build what a systems job asks for and write down what I learn, with screenshots and scripts.",
        "Eine Übungsumgebung auf virtuellen Maschinen, in der ich aufbaue, was eine Stelle in der Systemadministration verlangt, und festhalte, was ich lerne, mit Screenshots und Skripten.",
      ),
      did: {
        es: [
          "Windows Server, Active Directory y directivas de grupo.",
          "Entra ID, Exchange Online e Intune en un tenant de pruebas.",
          "Gestión de incidencias con GLPI.",
          "Automatización de altas y bajas con PowerShell y Microsoft Graph.",
        ],
        en: [
          "Windows Server, Active Directory and Group Policy.",
          "Entra ID, Exchange Online and Intune in a test tenant.",
          "Ticketing with GLPI.",
          "Joiner and leaver automation with PowerShell and Microsoft Graph.",
        ],
        de: [
          "Windows Server, Active Directory und Gruppenrichtlinien.",
          "Entra ID, Exchange Online und Intune in einem Test-Tenant.",
          "Ticketverwaltung mit GLPI.",
          "Automatisierte Ein- und Austritte mit PowerShell und Microsoft Graph.",
        ],
      },
      plan: true,
      stack: "VirtualBox · Windows Server · AD · Intune · GLPI · PowerShell · Git",
      shots: [
        {
          src: "assets/img/itlab-github.jpg",
          cap: L("El README de it-lab en GitHub", "The it-lab README on GitHub", "Das README von it-lab auf GitHub"),
        },
      ],
      links: [{ href: "https://github.com/Lexeuz/it-lab", kind: "code" }],
      note: L(
        "En construcción: avanza con el roadmap.",
        "Work in progress: it grows with the roadmap.",
        "Im Aufbau: wächst mit der Roadmap.",
      ),
    },
    {
      id: "redetakt",
      cat: "soft",
      title: L("Redetakt", "Redetakt", "Redetakt"),
      short: L(
        "Simulador con IA del examen de idioma médico alemán (FSP).",
        "AI simulator of the German medical language exam (FSP).",
        "KI-Simulator der Fachsprachprüfung (FSP) für Ärztinnen und Ärzte.",
      ),
      when: L("2026", "2026", "2026"),
      role: L(
        "Diseño y desarrollo completo, con Lea, profesora de la FSP, como autoridad de contenido",
        "Full design and development, with Lea, an FSP teacher, as content authority",
        "Komplette Konzeption und Entwicklung, mit Lea, FSP-Lehrerin, als fachlicher Instanz",
      ),
      summary: L(
        "Los médicos extranjeros que quieren trabajar en Alemania pasan la Fachsprachprüfung. Redetakt les deja ensayarla entera: un paciente y un examinador con IA, el mismo caso en las tres partes y, al terminar cada una, lo que faltó y cómo se dice en alemán.",
        "Foreign doctors who want to work in Germany must pass the Fachsprachprüfung. Redetakt lets them rehearse all of it: an AI patient and examiner, one case across the three parts and, after each part, what was missing and how to say it in German.",
        "Ausländische Ärztinnen und Ärzte müssen für Deutschland die Fachsprachprüfung bestehen. Mit Redetakt üben sie sie komplett: KI-Patient und KI-Prüfer, ein Fall durch alle drei Teile und nach jedem Teil, was gefehlt hat und wie man es sagt.",
      ),
      did: {
        es: [
          "Anamnese, Arztbrief y Fallvorstellung seguidos, con tiempo real y sin volver atrás.",
          "Feedback por parte, siguiendo al pie de la letra el método de Lea.",
          "2.085 Fachbegriffe por especialidad, con repetición espaciada.",
          "Interfaz en español, alemán e inglés y panel para academias.",
        ],
        en: [
          "Anamnese, Arztbrief and Fallvorstellung in sequence, with real timing and no going back.",
          "Feedback after each part, following Lea's method to the letter.",
          "2,085 Fachbegriffe by specialty, with spaced repetition.",
          "Interface in Spanish, German and English, plus a panel for academies.",
        ],
        de: [
          "Anamnese, Arztbrief und Fallvorstellung am Stück, mit echter Zeit und ohne Zurück.",
          "Feedback nach jedem Teil, genau nach Leas Methode.",
          "2.085 Fachbegriffe nach Fachgebiet, mit verteilter Wiederholung.",
          "Oberfläche auf Spanisch, Deutsch und Englisch, dazu ein Bereich für Sprachschulen.",
        ],
      },
      stack:
        "Next.js 16 · React 19 · TypeScript · Tailwind 4 · PostgreSQL + Drizzle · Anthropic API · Azure Speech · Vitest · GitHub Actions",
      shots: [
        {
          src: "assets/img/redetakt-landing.jpg",
          cap: L("Página pública de Redetakt", "Redetakt's public page", "Öffentliche Seite von Redetakt"),
        },
      ],
      links: [{ href: "https://proyectofsp-production.up.railway.app/es", kind: "visit" }],
      note: L(
        "En beta. No es un examen oficial: las puntuaciones orientan, no califican.",
        "In beta. Not an official exam: scores guide, they do not grade.",
        "Beta. Keine offizielle Prüfung: Die Punkte dienen der Orientierung, nicht der Bewertung.",
      ),
    },
    {
      id: "loroapp",
      cat: "soft",
      title: L(
        "FSP-Simulation para la escuela loro",
        "FSP-Simulation for the loro school",
        "FSP-Simulation für die Sprachschule loro",
      ),
      short: L(
        "App de escritorio con la que Lea dirige y corrige sus simulaciones.",
        "Desktop app Lea uses to run and grade her exam simulations.",
        "Desktop-App, mit der Lea ihre Simulationen durchführt und korrigiert.",
      ),
      when: L(
        "Noviembre 2026 · versiones 1.3 a 4.0",
        "November 2026 · versions 1.3 to 4.0",
        "November 2026 · Versionen 1.3 bis 4.0",
      ),
      role: L(
        "Diseño y desarrollo para una clienta real, que la usa a diario",
        "Design and development for a real client who uses it daily",
        "Konzeption und Entwicklung für eine echte Kundin, die sie täglich nutzt",
      ),
      summary: L(
        "Lea prepara a médicos para la FSP con simulaciones en directo. Antes lo hacía con plantillas de Word; ahora tiene una app para Windows que funciona sin internet y guarda todo en su portátil.",
        "Lea coaches doctors for the FSP with live simulations. She used to work from Word templates; now she has a Windows app that runs offline and keeps everything on her laptop.",
        "Lea bereitet Ärztinnen und Ärzte mit Live-Simulationen auf die FSP vor. Früher mit Word-Vorlagen, heute mit einer Windows-App, die offline läuft und alles auf ihrem Laptop speichert.",
      ),
      did: {
        es: [
          "Clientes, citas, calendario y la primera conversación con cada alumno.",
          "Simulación en vivo con cronómetros por parte y hoja de corrección en PDF.",
          "Biblioteca de casos con importación JSON validada y estadísticas por alumno.",
          "Actualizaciones firmadas con un clic, para que Lea nunca tenga que reinstalar.",
        ],
        en: [
          "Clients, appointments, calendar and the first meeting with each student.",
          "Live simulation with per-part timers and a PDF correction sheet.",
          "Case library with validated JSON import and per-student statistics.",
          "Signed one-click updates, so Lea never has to reinstall.",
        ],
        de: [
          "Kunden, Termine, Kalender und das Erstgespräch mit jeder Person.",
          "Live-Simulation mit Uhren je Teil und Korrekturbogen als PDF.",
          "Fallbibliothek mit geprüftem JSON-Import und Statistik je Person.",
          "Signierte Updates per Klick, damit Lea nie neu installieren muss.",
        ],
      },
      stack: "Electron · TypeScript · Vite · Zustand · PDF/DOCX export",
      shots: [
        {
          src: "assets/img/loro-app-erstgespraech.jpg",
          cap: L(
            "Primera conversación con una alumna (datos de ejemplo)",
            "First meeting with a student (sample data)",
            "Erstgespräch mit einer Kundin (Beispieldaten)",
          ),
        },
        {
          src: "assets/img/loro-app-vorlage.jpg",
          cap: L("Una plantilla de caso abierta", "An open case template", "Eine geöffnete Fallvorlage"),
        },
      ],
    },
    {
      id: "webs",
      cat: "web",
      title: L("Webs para clientes", "Client websites", "Websites für Kunden"),
      short: L(
        "Sitios en WordPress, desde el diseño hasta el hosting.",
        "WordPress sites, from design to hosting.",
        "WordPress-Seiten, vom Design bis zum Hosting.",
      ),
      when: L("2019 – hoy", "2019 – now", "2019 – heute"),
      role: L(
        "Desarrollador web freelance, en trato directo con cada cliente",
        "Freelance web developer, working directly with each client",
        "Freiberuflicher Webentwickler, im direkten Kontakt mit jedem Kunden",
      ),
      summary: L(
        "Webs responsive y multilingües que diseño, publico y mantengo, con cuidado por la velocidad y el mantenimiento.",
        "Responsive, multilingual sites I design, publish and maintain, with care for speed and upkeep.",
        "Responsive, mehrsprachige Seiten, die ich gestalte, veröffentliche und pflege, mit Blick auf Tempo und Wartung.",
      ),
      did: {
        es: [
          "Sprachschule loro: la web de la escuela de idiomas, en alemán, español e inglés.",
          "Trec Colombia: web corporativa.",
          "Distripolen: plataforma para presentar productos y servicios.",
        ],
        en: [
          "Sprachschule loro: the language school's site, in German, Spanish and English.",
          "Trec Colombia: corporate website.",
          "Distripolen: platform to present products and services.",
        ],
        de: [
          "Sprachschule loro: die Website der Sprachschule, auf Deutsch, Spanisch und Englisch.",
          "Trec Colombia: Unternehmenswebsite.",
          "Distripolen: Plattform für Produkte und Leistungen.",
        ],
      },
      stack: "WordPress · HTML · CSS · JavaScript · Hostinger",
      shots: [
        {
          src: "assets/img/web-loro.jpg",
          cap: L("sprachschule-loro.com", "sprachschule-loro.com", "sprachschule-loro.com"),
        },
        { src: "assets/img/web-trec.jpg", cap: L("treccolombia.com.co", "treccolombia.com.co", "treccolombia.com.co") },
        {
          src: "assets/img/web-distripolen.jpg",
          cap: L("distripolen.com.co", "distripolen.com.co", "distripolen.com.co"),
        },
      ],
      links: [
        { href: "https://sprachschule-loro.com/", kind: "visit", label: "sprachschule-loro.com" },
        { href: "https://www.treccolombia.com.co/", kind: "visit", label: "treccolombia.com.co" },
        { href: "https://distripolen.com.co/", kind: "visit", label: "distripolen.com.co" },
      ],
    },
    {
      id: "formacion",
      cat: "extra",
      title: L("Formación", "Education", "Ausbildung"),
      when: L(
        "Lo que estudio ahora y lo que ya terminé",
        "What I'm studying now and what I've completed",
        "Was ich gerade studiere und was ich abgeschlossen habe",
      ),
      blocks: [
        {
          h: "now",
          items: [
            {
              t: L(
                "Máster Universitario en Ingeniería y Tecnología de Sistemas Software (MUITSS)",
                "Master's in Software Systems Engineering and Technology (MUITSS)",
                "Master in Software-Systemtechnik (MUITSS)",
              ),
              m: L(
                "Universitat Politècnica de València · desde 2026, en curso",
                "Universitat Politècnica de València · since 2026, in progress",
                "Universitat Politècnica de València · seit 2026, laufend",
              ),
            },
          ],
        },
        {
          h: "doneEdu",
          items: [
            {
              t: L("Grado en Ingeniería Informática", "Bachelor's in Computer Engineering", "Bachelor in Informatik"),
              m: L(
                "Universidad Internacional de La Rioja (UNIR) · 2021–2025",
                "Universidad Internacional de La Rioja (UNIR) · 2021–2025",
                "Universidad Internacional de La Rioja (UNIR) · 2021–2025",
              ),
            },
            {
              t: L(
                "Diplomado en Analítica de Datos en la Gestión Empresarial",
                "Diploma in Data Analytics for Business Management",
                "Diplomkurs in Datenanalyse für das Unternehmensmanagement",
              ),
              m: L(
                "UNIR · agosto–octubre de 2024 · 160 horas: estadística con R, Power BI, minería de datos con Weka y business intelligence",
                "UNIR · August–October 2024 · 160 hours: statistics with R, Power BI, data mining with Weka and business intelligence",
                "UNIR · August–Oktober 2024 · 160 Stunden: Statistik mit R, Power BI, Data Mining mit Weka und Business Intelligence",
              ),
            },
          ],
        },
        {
          h: "cert",
          items: [
            {
              t: L(
                "Google IT Automation with Python",
                "Google IT Automation with Python",
                "Google IT Automation with Python",
              ),
              m: L("Google", "Google", "Google"),
            },
            {
              t: L(
                "Google Cybersecurity Professional Certificate",
                "Google Cybersecurity Professional Certificate",
                "Google Cybersecurity Professional Certificate",
              ),
              m: L("Google", "Google", "Google"),
            },
            {
              t: L("IBM Cybersecurity Analyst", "IBM Cybersecurity Analyst", "IBM Cybersecurity Analyst"),
              m: L("IBM", "IBM", "IBM"),
            },
          ],
        },
        {
          h: "practice",
          items: [
            {
              t: L("Laboratorio de vulnerabilidades", "Vulnerability lab", "Schwachstellenlabor"),
              m: L(
                "Escaneo de redes con Nmap y OpenVAS y seguridad web sobre DVWA (OWASP Top 10)",
                "Network scanning with Nmap and OpenVAS, and web security on DVWA (OWASP Top 10)",
                "Netzwerkscans mit Nmap und OpenVAS, Websicherheit mit DVWA (OWASP Top 10)",
              ),
            },
            {
              t: L("Analizador de logs en Python", "Python log analyser", "Log-Analysator in Python"),
              m: L(
                "Revisión de registros del sistema para detectar actividad sospechosa",
                "Reviews system logs to spot suspicious activity",
                "Prüft Systemprotokolle auf verdächtige Aktivität",
              ),
            },
          ],
        },
        {
          h: "prep",
          items: [
            {
              t: L(
                "SC-300 · Microsoft Identity and Access Administrator",
                "SC-300 · Microsoft Identity and Access Administrator",
                "SC-300 · Microsoft Identity and Access Administrator",
              ),
              m: L(
                "Examen previsto el 12 de marzo de 2027",
                "Exam planned for 12 March 2027",
                "Prüfung geplant am 12. März 2027",
              ),
            },
          ],
        },
      ],
    },
    {
      id: "deporte",
      cat: "extra",
      title: L("Deporte", "Sport", "Sport"),
      when: L("Colombia", "Colombia", "Kolumbien"),
      role: L("Seleccionado nacional de Colombia", "Colombian national team athlete", "Kolumbianischer Nationalkader"),
      summary: L(
        "Competí con la selección de Colombia en taekwondo, baloncesto y atletismo. De ahí me queda la constancia: entrenar cuando nadie mira, medir el progreso y llegar preparado al día del examen.",
        "I competed for Colombia's national teams in taekwondo, basketball and athletics. What stayed with me is consistency: training when nobody is watching, tracking progress and arriving ready on exam day.",
        "Ich bin für Kolumbiens Nationalteams im Taekwondo, Basketball und in der Leichtathletik angetreten. Geblieben ist die Beständigkeit: trainieren, wenn niemand zusieht, Fortschritt messen und am Prüfungstag bereit sein.",
      ),
    },
  ];

  /* Roadmap: 2 Dec 2026 to 21 Mar 2027. SC-300 exam on 12 Mar 2027. */
  window.WEEKS = [
    {
      n: 0,
      s: "2026-12-02",
      e: "2026-12-06",
      t: L("Preparación", "Preparation", "Vorbereitung"),
    },
    {
      n: 1,
      s: "2026-12-07",
      e: "2026-12-13",
      t: L("Hardware y Windows cliente", "Hardware and Windows client", "Hardware und Windows-Client"),
    },
    {
      n: 2,
      s: "2026-12-14",
      e: "2026-12-20",
      t: L(
        "Redes, DNS, HTTP y certificados",
        "Networking, DNS, HTTP and certificates",
        "Netzwerke, DNS, HTTP und Zertifikate",
      ),
    },
    {
      n: 3,
      s: "2026-12-21",
      e: "2026-12-27",
      t: L("Active Directory y GPO", "Active Directory and GPO", "Active Directory und GPO"),
    },
    {
      n: 4,
      s: "2026-12-28",
      e: "2027-01-03",
      t: L("LDAP y Kerberos", "LDAP and Kerberos", "LDAP und Kerberos"),
    },
    {
      n: 5,
      s: "2027-01-04",
      e: "2027-01-10",
      t: L(
        "Linux, Docker y Python para identidad",
        "Linux, Docker and Python for identity",
        "Linux, Docker und Python für Identität",
      ),
    },
    {
      n: 6,
      s: "2027-01-11",
      e: "2027-01-17",
      t: L(
        "Microsoft 365 y Entra ID: identidades",
        "Microsoft 365 and Entra ID: identities",
        "Microsoft 365 und Entra ID: Identitäten",
      ),
    },
    {
      n: 7,
      s: "2027-01-18",
      e: "2027-01-24",
      t: L(
        "Autenticación y acceso condicional",
        "Authentication and conditional access",
        "Authentifizierung und bedingter Zugriff",
      ),
    },
    {
      n: 8,
      s: "2027-01-25",
      e: "2027-01-31",
      t: L(
        "Correo, dispositivos y altas y bajas",
        "Mail, devices and joiners and leavers",
        "E-Mail, Geräte sowie Ein- und Austritte",
      ),
    },
    {
      n: 9,
      s: "2027-02-01",
      e: "2027-02-07",
      t: L(
        "OAuth 2.0 y OpenID Connect (1/2)",
        "OAuth 2.0 and OpenID Connect (1/2)",
        "OAuth 2.0 und OpenID Connect (1/2)",
      ),
    },
    {
      n: 10,
      s: "2027-02-08",
      e: "2027-02-14",
      t: L(
        "OAuth 2.0 y OpenID Connect (2/2)",
        "OAuth 2.0 and OpenID Connect (2/2)",
        "OAuth 2.0 und OpenID Connect (2/2)",
      ),
    },
    {
      n: 11,
      s: "2027-02-15",
      e: "2027-02-21",
      t: L("Keycloak, SAML y federación", "Keycloak, SAML and federation", "Keycloak, SAML und Föderation"),
    },
    {
      n: 12,
      s: "2027-02-22",
      e: "2027-02-28",
      t: L("SCIM y gobierno de identidades", "SCIM and identity governance", "SCIM und Identity Governance"),
    },
    {
      n: 13,
      s: "2027-03-01",
      e: "2027-03-07",
      t: L(
        "Acceso privilegiado y identidades de carga de trabajo",
        "Privileged access and workload identities",
        "Privilegierter Zugriff und Workload-Identitäten",
      ),
    },
    {
      n: 14,
      s: "2027-03-08",
      e: "2027-03-14",
      t: L("Examen SC-300", "SC-300 exam", "Prüfung SC-300"),
      exam: true,
    },
    {
      n: 15,
      s: "2027-03-15",
      e: "2027-03-21",
      t: L("Cierre del laboratorio", "Lab wrap-up", "Abschluss des Labors"),
    },
  ];
})();
