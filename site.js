(() => {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const translations = {
    pt: {
      documentTitle: "Nautam IoT Protocol — Hubstry Deep Tech",
      ogTitle: "Nautam IoT Protocol — Hubstry Deep Tech",
      ogDescription:
        "Comunicação harmônica digital para dispositivos e cidades conectadas.",
      description:
        "Nautam é uma tecnologia brasileira de comunicação harmônica digital para aplicações IoT e Smart Cities, desenvolvida pela Hubstry Deep Tech.",
      skipLink: "Pular para o conteúdo",
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      navTechnology: "Tecnologia",
      navCapabilities: "Capacidades",
      navApplications: "Aplicações",
      navEcosystem: "Ecossistema",
      navResearch: "Pesquisa",
      navAbout: "Hubstry",
      brandHome: "Nautam — início",
      navMainLabel: "Navegação principal",
      navFooterLabel: "Navegação do rodapé",
      languageLabel: "Idioma",
      waveLabel: "Representação visual de ondas harmônicas",
      heroEyebrow: "Hubstry Deep Tech · Brasil · Visão internacional",
      heroTitle: "Comunicação harmônica digital para cidades conectadas",
      heroLead:
        "O Nautam organiza endereços e canais de dispositivos IoT pelas relações matemáticas da série harmônica. Hoje, transmite dados públicos reais da América Latina em sinais digitais.",
      heroPrimary: "Ouça o Nautam LATAM",
      heroSecondary: "Conheça a tecnologia",
      evidenceTrl: "Prova de conceito digital",
      evidenceH16: "159 razões irredutíveis",
      evidenceOmnigrid: "318 endereços lógicos",
      evidenceHpm: "12 canais coerentes no perfil digital testado",
      evidenceLabel: "Base técnica demonstrada",
      technologyEyebrow: "Fundamentação tecnológica",
      technologyTitle: "HALE + HPG: matemática aplicada à comunicação",
      technologyIntro:
        "O framework organiza identidades e canais por relações racionais da série harmônica. A proposta cria uma base determinística para endereçamento, composição de sinais e recepção digital.",
      haleText:
        "Harmonic Addressing & Labeling Equation: pipeline matemático de endereçamento e organização de dispositivos.",
      hpgText:
        "Harmonic Protocol Grid: grade lógica que relaciona razões harmônicas, polaridades e canais digitais.",
      h16Text:
        "159 razões positivas irredutíveis na definição retangular 1 ≤ a,b ≤ 16.",
      omnigridText:
        "H16 combinado a duas polaridades forma 318 endereços lógicos bidimensionais.",
      hpmTitle: "Um perfil digital coerente e reproduzível",
      hpmText:
        "O perfil experimental usa 12 canais, taxa de 48 kHz, 480 amostras por quadro de 10 ms, frequência fundamental de 6 kHz, PCM de 16 bits e receptor Goertzel.",
      capabilitiesEyebrow: "Capacidades e verticais",
      capabilitiesTitle: "Dados públicos reais em sinais digitais",
      capabilitiesIntro:
        "Cada vertical conecta o Nautam a uma fonte pública e a um problema concreto.",
      stageDemonstrated: "Verticais integradas",
      stageExperimental: "Verticais experimentais",
      stageQualification: "Verticais em estudo",
      smartAirText:
        "Qualidade do ar nos Estados Unidos, com dados da AirNow recebidos pela OpenAQ.",
      smartEnergyText:
        "Carga e geração hidráulica, eólica e solar do Sistema Interligado Nacional, publicadas pelo ONS.",
      smartMobilityText:
        "Telemetria dos ônibus do Rio de Janeiro, publicada pela Secretaria Municipal de Transportes (SMTR), em um quadro digital próprio.",
      smartClimateText:
        "Temperatura e vento na região de 12 portos latino-americanos, com boletins de aeroportos publicados pela NOAA. Base do Nautam LATAM.",
      smartCoastText:
        "Aplicações costeiras e oceanográficas, como nível do mar e condições de operação.",
      smartWaterText:
        "Aplicações para monitoramento de rios, reservatórios e abastecimento.",
      statusIntegrated: "Integrada",
      statusExperimental: "Experimental",
      statusCandidate: "Em estudo",
      applicationsEyebrow: "Aplicações",
      applicationsTitle: "Uma plataforma de pesquisa para sistemas conectados",
      applicationsIntro:
        "Desenvolvido no Brasil para desafios globais, o Nautam investiga como a organização harmônica pode apoiar aplicações IoT em cidades, energia, mobilidade, ambiente e infraestrutura.",
      applicationCitiesTitle: "Cidades inteligentes",
      applicationCitiesText:
        "Organização digital de telemetria para qualidade ambiental, mobilidade urbana e serviços conectados.",
      applicationInfrastructureTitle: "Infraestrutura e energia",
      applicationInfrastructureText:
        "Representação harmônica de dados operacionais publicados por órgãos oficiais.",
      applicationEnvironmentTitle: "Inteligência ambiental",
      applicationEnvironmentText:
        "Dados de ar, clima, água e costa, sempre com origem e licença identificadas.",
      maturityEyebrow: "Maturidade tecnológica",
      maturityTitle: "TRL 3: prova de conceito digital reproduzível",
      maturityText:
        "TRL é o nível de maturidade tecnológica, de 1 a 9. No estágio atual, o Nautam transmite leituras públicas reais por áudio digital entre programas independentes, em computadores diferentes. O código e os resultados estão abertos para verificação.",
      milestoneFrameTitle: "Mensagem completa: demonstrado",
      milestoneFrameText:
        "Endereço, valor, horário e verificação de erro recuperados somente a partir do áudio.",
      milestoneEvidenceTitle: "Resultados abertos: publicado",
      milestoneEvidenceText:
        "Código, dados e metodologia disponíveis no repositório.",
      milestonePhysicalTitle: "Validação em campo: próxima etapa",
      milestonePhysicalText:
        "Ensaios em ambiente real com empresas, governos e centros de pesquisa parceiros.",
      ecosystemEyebrow: "Ecossistema de demonstrações",
      ecosystemTitle: "Experimente o Nautam",
      ecosystemIntro:
        "Ouça a transmissão, explore a matemática e consulte o código.",
      repoTitle: "Repositório principal",
      repoText:
        "Código aberto à consulta, documentação técnica e histórico do projeto.",
      simulatorTitle: "Energia e mobilidade",
      simulatorText:
        "Energia do Brasil e ônibus do Rio em canais harmônicos, com leituras públicas reais.",
      streamlitTitle: "Dashboard matemático",
      streamlitText:
        "Explore a codificação e a recuperação de leituras públicas reais nos canais harmônicos do Nautam.",
      orcidTitle: "Autoria",
      openLink: "Abrir ↗",
      researchEyebrow: "Publicações técnicas",
      researchTitle: "Fundamentos publicados e citáveis",
      researchIntro:
        "Conheça os fundamentos matemáticos do Nautam, documentados nas publicações técnicas HALE e HPG disponíveis no Zenodo.",
      aboutTitle: "Deep tech brasileira com visão internacional",
      aboutText:
        "A Hubstry desenvolve o Nautam no Brasil e conecta pesquisa matemática, engenharia de software e aplicações para cidades, logística e infraestrutura.",
      founderLabel: "Fundador e autor",
      founderLogoAlt: "Símbolo Nautam",
      founderLocation: "Hubstry Deep Tech · Brasil",
      newTab: "abre em nova aba",
      latamEyebrow: "Demonstração ao vivo",
      latamTitle: "O clima de 12 portos viaja em um som",
      latamText:
        "Escolha um porto no mapa. O Nautam transforma a leitura meteorológica de um aeroporto da região em um arquivo de áudio, e o receptor recupera porto, valor e horário no próprio navegador, com verificação de erro.",
      latamPorts: "portos",
      latamCountries: "países latino-americanos",
      latamLanguages: "idiomas: português, espanhol e inglês",
      latamMapAlt: "Mapa com 12 portos em 8 países da América Latina",
      latamOpen: "Abrir a demonstração",
      latamNote:
        "Observações públicas da NOAA, agência de oceanos e atmosfera dos Estados Unidos. Canal digital emulado em software.",
      latamCardText:
        "Mapa de 12 portos, áudio, espectro e recuperação da mensagem no navegador.",
      methodTitle: "Metodologia e resultados",
      methodText:
        "Como os ensaios foram feitos, com números, condições e limites.",
      footerTagline: "The Frequency That Connects Everything.",
      footerStage: "Nautam · Prova de conceito digital · TRL 3",
    },
    es: {
      documentTitle: "Nautam IoT Protocol — Hubstry Deep Tech",
      ogTitle: "Nautam IoT Protocol — Hubstry Deep Tech",
      ogDescription:
        "Comunicación armónica digital para dispositivos y ciudades conectadas.",
      description:
        "Nautam es una tecnología brasileña de comunicación armónica digital para aplicaciones IoT y Smart Cities, desarrollada por Hubstry Deep Tech.",
      skipLink: "Saltar al contenido",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      navTechnology: "Tecnología",
      navCapabilities: "Capacidades",
      navApplications: "Aplicaciones",
      navEcosystem: "Ecosistema",
      navResearch: "Investigación",
      navAbout: "Hubstry",
      brandHome: "Nautam — inicio",
      navMainLabel: "Navegación principal",
      navFooterLabel: "Navegación del pie de página",
      languageLabel: "Idioma",
      waveLabel: "Representación visual de ondas armónicas",
      heroEyebrow: "Hubstry Deep Tech · Brasil · Visión internacional",
      heroTitle: "Comunicación armónica digital para ciudades conectadas",
      heroLead:
        "Nautam organiza direcciones y canales de dispositivos IoT mediante las relaciones matemáticas de la serie armónica. Hoy transmite datos públicos reales de América Latina en señales digitales.",
      heroPrimary: "Escucha Nautam LATAM",
      heroSecondary: "Conoce la tecnología",
      evidenceTrl: "Prueba de concepto digital",
      evidenceH16: "159 razones irreducibles",
      evidenceOmnigrid: "318 direcciones lógicas",
      evidenceHpm: "12 canales coherentes en el perfil digital probado",
      evidenceLabel: "Base técnica demostrada",
      technologyEyebrow: "Fundamentos tecnológicos",
      technologyTitle: "HALE + HPG: matemática aplicada a la comunicación",
      technologyIntro:
        "El framework organiza identidades y canales mediante relaciones racionales de la serie armónica. La propuesta crea una base determinista para direccionamiento, composición de señales y recepción digital.",
      haleText:
        "Harmonic Addressing & Labeling Equation: proceso matemático de direccionamiento y organización de dispositivos.",
      hpgText:
        "Harmonic Protocol Grid: grilla lógica que relaciona razones armónicas, polaridades y canales digitales.",
      h16Text:
        "159 razones positivas irreducibles en la definición rectangular 1 ≤ a,b ≤ 16.",
      omnigridText:
        "H16 combinado con dos polaridades forma 318 direcciones lógicas bidimensionales.",
      hpmTitle: "Un perfil digital coherente y reproducible",
      hpmText:
        "El perfil experimental usa 12 canales, frecuencia de muestreo de 48 kHz, 480 muestras por trama de 10 ms, frecuencia fundamental de 6 kHz, PCM de 16 bits y receptor Goertzel.",
      capabilitiesEyebrow: "Capacidades y verticales",
      capabilitiesTitle: "Datos públicos reales en señales digitales",
      capabilitiesIntro:
        "Cada vertical conecta Nautam con una fuente pública y un problema concreto.",
      stageDemonstrated: "Verticales integradas",
      stageExperimental: "Verticales experimentales",
      stageQualification: "Verticales en estudio",
      smartAirText:
        "Calidad del aire en Estados Unidos, con datos de AirNow recibidos a través de OpenAQ.",
      smartEnergyText:
        "Carga y generación hidráulica, eólica y solar del Sistema Interconectado Nacional de Brasil, publicadas por el ONS.",
      smartMobilityText:
        "Telemetría de los autobuses de Río de Janeiro, publicada por la Secretaría Municipal de Transportes (SMTR), en una trama digital propia.",
      smartClimateText:
        "Temperatura y viento en la zona de 12 puertos latinoamericanos, con informes de aeropuertos publicados por la NOAA. Base de Nautam LATAM.",
      smartCoastText:
        "Aplicaciones costeras y oceanográficas, como nivel del mar y condiciones de operación.",
      smartWaterText:
        "Aplicaciones para el monitoreo de ríos, embalses y abastecimiento de agua.",
      statusIntegrated: "Integrada",
      statusExperimental: "Experimental",
      statusCandidate: "En estudio",
      applicationsEyebrow: "Aplicaciones",
      applicationsTitle:
        "Una plataforma de investigación para sistemas conectados",
      applicationsIntro:
        "Desarrollado en Brasil para desafíos globales, Nautam investiga cómo la organización armónica puede apoyar aplicaciones IoT en ciudades, energía, movilidad, medio ambiente e infraestructura.",
      applicationCitiesTitle: "Ciudades inteligentes",
      applicationCitiesText:
        "Organización digital de telemetría para calidad ambiental, movilidad urbana y servicios conectados.",
      applicationInfrastructureTitle: "Infraestructura y energía",
      applicationInfrastructureText:
        "Representación armónica de datos operativos publicados por organismos oficiales.",
      applicationEnvironmentTitle: "Inteligencia ambiental",
      applicationEnvironmentText:
        "Datos de aire, clima, agua y costa, siempre con origen y licencia identificados.",
      maturityEyebrow: "Madurez tecnológica",
      maturityTitle: "TRL 3: prueba de concepto digital reproducible",
      maturityText:
        "TRL es el nivel de madurez tecnológica, de 1 a 9. En la etapa actual, Nautam transmite lecturas públicas reales por audio digital entre programas independientes, en computadoras distintas. El código y los resultados están abiertos para su verificación.",
      milestoneFrameTitle: "Mensaje completo: demostrado",
      milestoneFrameText:
        "Dirección, valor, hora y verificación de errores recuperados solo a partir del audio.",
      milestoneEvidenceTitle: "Resultados abiertos: publicado",
      milestoneEvidenceText:
        "Código, datos y metodología disponibles en el repositorio.",
      milestonePhysicalTitle: "Validación en campo: próxima etapa",
      milestonePhysicalText:
        "Ensayos en entornos reales con empresas, gobiernos y centros de investigación asociados.",
      ecosystemEyebrow: "Ecosistema de demostraciones",
      ecosystemTitle: "Prueba Nautam",
      ecosystemIntro:
        "Escucha la transmisión, explora la matemática y consulta el código.",
      repoTitle: "Repositorio principal",
      repoText:
        "Código abierto a consulta, documentación técnica e historial del proyecto.",
      simulatorTitle: "Energía y movilidad",
      simulatorText:
        "Energía de Brasil y autobuses de Río en canales armónicos, con lecturas públicas reales.",
      streamlitTitle: "Panel matemático",
      streamlitText:
        "Explora la codificación y la recuperación de lecturas públicas reales en los canales armónicos de Nautam.",
      orcidTitle: "Autoría",
      openLink: "Abrir ↗",
      researchEyebrow: "Publicaciones técnicas",
      researchTitle: "Fundamentos publicados y citables",
      researchIntro:
        "Conoce los fundamentos matemáticos de Nautam, documentados en las publicaciones técnicas HALE y HPG disponibles en Zenodo.",
      aboutTitle: "Deep tech brasileña con visión internacional",
      aboutText:
        "Hubstry desarrolla Nautam en Brasil y conecta investigación matemática, ingeniería de software y aplicaciones para ciudades, logística e infraestructura.",
      founderLabel: "Fundador y autor",
      founderLogoAlt: "Símbolo de Nautam",
      founderLocation: "Hubstry Deep Tech · Brasil",
      newTab: "se abre en una pestaña nueva",
      latamEyebrow: "Demostración en vivo",
      latamTitle: "El clima de 12 puertos viaja en un sonido",
      latamText:
        "Elige un puerto en el mapa. Nautam convierte la lectura meteorológica de un aeropuerto de la zona en un archivo de audio, y el receptor recupera puerto, valor y hora en el propio navegador, con verificación de errores.",
      latamPorts: "puertos",
      latamCountries: "países latinoamericanos",
      latamLanguages: "idiomas: portugués, español e inglés",
      latamMapAlt: "Mapa con 12 puertos en 8 países de América Latina",
      latamOpen: "Abrir la demostración",
      latamNote:
        "Observaciones públicas de la NOAA, agencia de océanos y atmósfera de Estados Unidos. Canal digital emulado por software.",
      latamCardText:
        "Mapa de 12 puertos, audio, espectro y recuperación del mensaje en el navegador.",
      methodTitle: "Metodología y resultados",
      methodText:
        "Cómo se hicieron los ensayos, con cifras, condiciones y límites.",
      footerTagline: "The Frequency That Connects Everything.",
      footerStage: "Nautam · Prueba de concepto digital · TRL 3",
    },
    en: {
      documentTitle: "Nautam IoT Protocol — Hubstry Deep Tech",
      ogTitle: "Nautam IoT Protocol — Hubstry Deep Tech",
      ogDescription:
        "Harmonic digital communication for connected devices and cities.",
      description:
        "Nautam is a Brazilian harmonic digital communication technology for IoT and Smart Cities applications, developed by Hubstry Deep Tech.",
      skipLink: "Skip to content",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      navTechnology: "Technology",
      navCapabilities: "Capabilities",
      navApplications: "Applications",
      navEcosystem: "Ecosystem",
      navResearch: "Research",
      navAbout: "Hubstry",
      brandHome: "Nautam — home",
      navMainLabel: "Main navigation",
      navFooterLabel: "Footer navigation",
      languageLabel: "Language",
      waveLabel: "Visual representation of harmonic waves",
      heroEyebrow: "Hubstry Deep Tech · Brazil · International vision",
      heroTitle: "Harmonic digital communication for connected cities",
      heroLead:
        "Nautam organizes IoT device addresses and channels through the mathematical relationships of the harmonic series. Today, it carries real public data from Latin America in digital signals.",
      heroPrimary: "Listen to Nautam LATAM",
      heroSecondary: "Discover the technology",
      evidenceTrl: "Digital proof of concept",
      evidenceH16: "159 irreducible ratios",
      evidenceOmnigrid: "318 logical addresses",
      evidenceHpm: "12 coherent channels in the tested digital profile",
      evidenceLabel: "Demonstrated technical baseline",
      technologyEyebrow: "Technology foundations",
      technologyTitle: "HALE + HPG: mathematics applied to communication",
      technologyIntro:
        "The framework organizes identities and channels through rational relationships in the harmonic series. It provides a deterministic foundation for addressing, signal composition, and digital reception.",
      haleText:
        "Harmonic Addressing & Labeling Equation: a mathematical pipeline for device addressing and organization.",
      hpgText:
        "Harmonic Protocol Grid: a logical grid connecting harmonic ratios, polarities, and digital channels.",
      h16Text:
        "159 positive irreducible ratios under the rectangular definition 1 ≤ a,b ≤ 16.",
      omnigridText:
        "H16 combined with two polarities forms 318 two-dimensional logical addresses.",
      hpmTitle: "A coherent and reproducible digital profile",
      hpmText:
        "The experimental profile uses 12 channels, a 48 kHz sample rate, 480 samples per 10 ms frame, a 6 kHz fundamental frequency, 16-bit PCM, and a Goertzel receiver.",
      capabilitiesEyebrow: "Capabilities and verticals",
      capabilitiesTitle: "Real public data in digital signals",
      capabilitiesIntro:
        "Each vertical connects Nautam to a public source and a concrete problem.",
      stageDemonstrated: "Integrated verticals",
      stageExperimental: "Experimental verticals",
      stageQualification: "Verticals under study",
      smartAirText:
        "Air quality in the United States, with AirNow data received through OpenAQ.",
      smartEnergyText:
        "Load and hydro, wind, and solar generation from Brazil's National Interconnected System, published by ONS.",
      smartMobilityText:
        "Bus telemetry from Rio de Janeiro, published by the Municipal Transport Department (SMTR), in a dedicated digital frame.",
      smartClimateText:
        "Temperature and wind in the area of 12 Latin American ports, from airport reports published by NOAA. The basis of Nautam LATAM.",
      smartCoastText:
        "Coastal and oceanographic applications, such as sea level and operating conditions.",
      smartWaterText:
        "Applications for monitoring rivers, reservoirs, and water supply.",
      statusIntegrated: "Integrated",
      statusExperimental: "Experimental",
      statusCandidate: "Under study",
      applicationsEyebrow: "Applications",
      applicationsTitle: "A research platform for connected systems",
      applicationsIntro:
        "Developed in Brazil for global challenges, Nautam investigates how harmonic organization can support IoT applications across cities, energy, mobility, the environment, and infrastructure.",
      applicationCitiesTitle: "Smart cities",
      applicationCitiesText:
        "Digital telemetry organization for environmental quality, urban mobility, and connected services.",
      applicationInfrastructureTitle: "Infrastructure and energy",
      applicationInfrastructureText:
        "Harmonic representation of operational data published by official bodies.",
      applicationEnvironmentTitle: "Environmental intelligence",
      applicationEnvironmentText:
        "Air, climate, water, and coastal data, always with identified source and license.",
      maturityEyebrow: "Technology maturity",
      maturityTitle: "TRL 3: reproducible digital proof of concept",
      maturityText:
        "TRL is the technology readiness level, from 1 to 9. At the current stage, Nautam carries real public readings as digital audio between independent programs on different computers. The code and results are open for verification.",
      milestoneFrameTitle: "Complete message: demonstrated",
      milestoneFrameText:
        "Address, value, time, and error check recovered from the audio alone.",
      milestoneEvidenceTitle: "Open results: published",
      milestoneEvidenceText:
        "Code, data, and methodology available in the repository.",
      milestonePhysicalTitle: "Field validation: next step",
      milestonePhysicalText:
        "Trials in real environments with partner companies, governments, and research centers.",
      ecosystemEyebrow: "Demonstration ecosystem",
      ecosystemTitle: "Try Nautam",
      ecosystemIntro:
        "Listen to the transmission, explore the mathematics, and read the code.",
      repoTitle: "Main repository",
      repoText:
        "Publicly viewable code, technical documentation, and project history.",
      simulatorTitle: "Energy and mobility",
      simulatorText:
        "Brazil's energy and Rio's buses in harmonic channels, with real public readings.",
      streamlitTitle: "Mathematical dashboard",
      streamlitText:
        "Explore how real public readings are encoded and recovered in Nautam's harmonic channels.",
      orcidTitle: "Authorship",
      openLink: "Open ↗",
      researchEyebrow: "Technical publications",
      researchTitle: "Published and citable foundations",
      researchIntro:
        "Explore the mathematical foundations of Nautam, documented in the HALE and HPG technical publications available on Zenodo.",
      aboutTitle: "Brazilian deep tech with an international vision",
      aboutText:
        "Hubstry develops Nautam in Brazil, connecting mathematical research, software engineering, and applications for cities, logistics, and infrastructure.",
      founderLabel: "Founder and author",
      founderLogoAlt: "Nautam symbol",
      founderLocation: "Hubstry Deep Tech · Brazil",
      newTab: "opens in a new tab",
      latamEyebrow: "Live demonstration",
      latamTitle: "The weather at 12 ports travels in a sound",
      latamText:
        "Pick a port on the map. Nautam turns the weather reading from an airport in the area into an audio file, and the receiver recovers the port, value, and time right in your browser, with error checking.",
      latamPorts: "ports",
      latamCountries: "Latin American countries",
      latamLanguages: "languages: Portuguese, Spanish, and English",
      latamMapAlt: "Map of 12 ports in 8 Latin American countries",
      latamOpen: "Open the demonstration",
      latamNote:
        "Public observations from NOAA, the US ocean and atmosphere agency. Software-emulated digital channel.",
      latamCardText:
        "Map of 12 ports, audio, spectrum, and message recovery in the browser.",
      methodTitle: "Methodology and results",
      methodText:
        "How the tests were run, with figures, conditions, and limits.",
      footerTagline: "The Frequency That Connects Everything.",
      footerStage: "Nautam · Digital proof of concept · TRL 3",
    },
  };

  const languageButtons = document.querySelectorAll("[data-language]");
  const menuButton = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-nav]");
  const header = document.querySelector("[data-header]");
  const description = document.querySelector('meta[name="description"]');
  const openGraphTitle = document.querySelector('meta[property="og:title"]');
  const openGraphDescription = document.querySelector(
    'meta[property="og:description"]',
  );

  let currentLanguage = "pt";

  function setMenu(open, manageFocus = false) {
    if (!menuButton || !navigation) return;

    navigation.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);

    const label = menuButton.querySelector("[data-i18n='menuOpen']");
    if (label) {
      label.textContent =
        translations[currentLanguage][open ? "menuClose" : "menuOpen"];
    }

    if (manageFocus && open) {
      navigation.querySelector("a")?.focus();
    } else if (manageFocus && !open) {
      menuButton.focus();
    }
  }

  function setLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;
    const dictionary = translations[language];

    document.documentElement.lang = language === "pt" ? "pt-BR" : language;
    document.title = dictionary.documentTitle;
    if (description)
      description.setAttribute("content", dictionary.description);
    if (openGraphTitle)
      openGraphTitle.setAttribute("content", dictionary.ogTitle);
    if (openGraphDescription)
      openGraphDescription.setAttribute("content", dictionary.ogDescription);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.textContent = dictionary[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const key = element.dataset.i18nAria;
      if (dictionary[key]) element.setAttribute("aria-label", dictionary[key]);
    });

    document.querySelectorAll("[data-href-en]").forEach((element) => {
      element.dataset.hrefPt ??= element.getAttribute("href");
      const target = { pt: "hrefPt", es: "hrefEs", en: "hrefEn" }[language];
      element.setAttribute("href", element.dataset[target]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const key = element.dataset.i18nAlt;
      if (dictionary[key]) element.setAttribute("alt", dictionary[key]);
    });

    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
      link.setAttribute(
        "aria-label",
        `${link.innerText.trim() || link.querySelector("img")?.alt || ""} (${dictionary.newTab})`,
      );
    });

    languageButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.language === language),
      );
    });

    try {
      localStorage.setItem("nautam-language", language);
    } catch {
      // Local storage may be unavailable; language switching still works.
    }

    setMenu(false);
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () =>
      setLanguage(button.dataset.language),
    );
  });

  if (menuButton) {
    menuButton.addEventListener("click", () => {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true", true);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuButton?.getAttribute("aria-expanded") === "true"
    ) {
      setMenu(false, true);
    }
  });

  if (navigation) {
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 20);
    },
    { passive: true },
  );

  let preferredLanguage = "pt";
  let storedLanguage = null;
  const queryLanguage = new URLSearchParams(window.location.search).get("lang");

  try {
    storedLanguage = localStorage.getItem("nautam-language");
    preferredLanguage = storedLanguage || preferredLanguage;
  } catch {
    // Keep Portuguese as the default language.
  }

  const browserLanguage = navigator.language?.slice(0, 2);
  if (Object.hasOwn(translations, queryLanguage ?? "")) {
    preferredLanguage = queryLanguage;
  } else if (
    !storedLanguage &&
    Object.hasOwn(translations, browserLanguage ?? "")
  ) {
    preferredLanguage = browserLanguage;
  }

  setLanguage(preferredLanguage);
})();
