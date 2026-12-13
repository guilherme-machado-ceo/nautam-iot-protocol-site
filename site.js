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
        "O Nautam investiga uma nova organização matemática de canais para dispositivos IoT, combinando endereçamento harmônico, processamento digital e dados públicos qualificados.",
      heroPrimary: "Conheça a tecnologia",
      heroSecondary: "Explore as demonstrações",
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
      capabilitiesTitle: "Evidência digital organizada por estágio",
      capabilitiesIntro:
        "O programa diferencia capacidades demonstradas, implementações experimentais, qualificações de fontes e aplicações candidatas.",
      stageDemonstrated: "Capacidades demonstradas",
      stageExperimental: "Implementação experimental",
      stageQualification: "Qualificação e aplicações candidatas",
      smartAirText:
        "Observações elegíveis de qualidade do ar da AirNow, nos Estados Unidos, integradas por meio da OpenAQ.",
      smartEnergyText:
        "Carga e geração hidráulica, eólica e solar do Sistema Interligado Nacional, publicadas pelo ONS.",
      smartMobilityText:
        "Quadro HPM-D48 separado para telemetria de ônibus da SMTR no Rio de Janeiro. A implementação é opt-in, usa mapa provisório e ainda depende da homologação longitudinal.",
      smartClimateText:
        "Vertical em qualificação de fontes de dados para observações meteorológicas por estações físicas.",
      smartCoastText:
        "Vertical candidata para aplicações costeiras e oceanográficas, com qualificação de fontes como etapa própria.",
      smartWaterText:
        "Vertical candidata a uma qualificação futura delimitada, sem data ou compromisso de implementação.",
      statusIntegrated: "Integrada",
      statusExperimental: "Experimental",
      statusQualification: "Em qualificação",
      statusCandidate: "Candidata",
      applicationsEyebrow: "Aplicações globais em investigação",
      applicationsTitle: "Uma plataforma de pesquisa para sistemas conectados",
      applicationsIntro:
        "Desenvolvido no Brasil para desafios globais, o Nautam investiga como a organização harmônica pode apoiar aplicações IoT em cidades, energia, mobilidade, ambiente e infraestrutura.",
      applicationCitiesTitle: "Cidades inteligentes",
      applicationCitiesText:
        "Organização digital de telemetria para qualidade ambiental, mobilidade urbana e serviços conectados.",
      applicationInfrastructureTitle: "Infraestrutura e energia",
      applicationInfrastructureText:
        "Representação harmônica de observações operacionais publicadas por fontes qualificadas.",
      applicationEnvironmentTitle: "Inteligência ambiental",
      applicationEnvironmentText:
        "Pesquisa orientada a ar, clima, água e costa com proveniência, licenciamento e qualidade de dados como gates.",
      maturityEyebrow: "Maturidade tecnológica",
      maturityTitle: "TRL 3: evidência digital reproduzível",
      maturityText:
        "O Nautam já demonstra geração e recepção de quadros digitais, coerência do HPM-D48, reconstrução por canal emulado e integração com fontes públicas. Essa base sustenta a próxima agenda de validação.",
      milestoneFrameTitle: "Quadro e integridade",
      milestoneFrameText:
        "Completar enquadramento binário, sincronização e medição de erro.",
      milestoneEvidenceTitle: "Artefatos verificáveis",
      milestoneEvidenceText:
        "Publicar evidências digitais com hashes e proveniência.",
      milestonePhysicalTitle: "Canal físico",
      milestonePhysicalText:
        "Medir alcance, energia e interferência com parceiro e equipamento.",
      ecosystemEyebrow: "Ecossistema de demonstrações",
      ecosystemTitle: "Do conceito visual à evidência digital",
      ecosystemIntro:
        "Cada superfície tem uma finalidade específica. Os links abaixo foram autorizados pelo fundador; a disponibilidade externa pode variar conforme a plataforma.",
      repoTitle: "Repositório principal",
      repoText: "Código, documentação técnica e fonte de verdade tecnológica.",
      simulatorTitle: "Simulador visual",
      simulatorText: "Interface conceitual com atividade e métricas simuladas.",
      streamlitTitle: "Dashboard matemático",
      streamlitText:
        "Matemática HALE/HPG real sobre entradas simuladas. No plano gratuito, a aplicação pode estar temporariamente hibernando.",
      liveText:
        "Processamento de observações públicas reais por quadros digitais e canal emulado. O endereço operacional ainda não foi confirmado.",
      swaggerText:
        "Documentação da API em /docs num host configurado. Nenhum endpoint público é anunciado sem evidência operacional.",
      orcidTitle: "Autoria científica",
      openLink: "Abrir ↗",
      availabilityPending: "Publicação a confirmar",
      researchEyebrow: "Publicações científicas",
      researchTitle: "Fundamentos publicados e citáveis",
      researchIntro:
        "Os registros Zenodo documentam os fundamentos HALE e HPG. Revisão científica independente e validação física são gates separados da publicação com DOI.",
      aboutTitle: "Deep tech brasileira com visão internacional",
      aboutText:
        "A Hubstry desenvolve o Nautam no Brasil e conecta pesquisa matemática, engenharia de software e aplicações de cidades inteligentes. O programa avança por evidências, qualificações e entregas digitais reproduzíveis.",
      founderLabel: "Fundador e autor",
      founderLogoAlt: "Símbolo Nautam",
      founderLocation: "Hubstry Deep Tech · Brasil",
      newTab: "abre em nova aba",
      footerTagline: "The Frequency That Connects Everything.",
      footerStage: "Nautam · Prova de conceito digital · TRL 3",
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
        "Nautam investigates a new mathematical organization of channels for IoT devices, combining harmonic addressing, digital processing, and qualified public data.",
      heroPrimary: "Discover the technology",
      heroSecondary: "Explore demonstrations",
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
      capabilitiesTitle: "Digital evidence organized by stage",
      capabilitiesIntro:
        "The program distinguishes demonstrated capabilities, experimental implementations, source qualifications, and candidate applications.",
      stageDemonstrated: "Demonstrated capabilities",
      stageExperimental: "Experimental implementation",
      stageQualification: "Qualification and candidate applications",
      smartAirText:
        "Eligible AirNow air-quality observations from the United States, integrated through OpenAQ.",
      smartEnergyText:
        "Load and hydro, wind, and solar generation from Brazil's National Interconnected System, published by ONS.",
      smartMobilityText:
        "A separate HPM-D48 frame for SMTR bus telemetry in Rio de Janeiro. The implementation is opt-in, uses a provisional map, and still depends on longitudinal approval.",
      smartClimateText:
        "A vertical qualifying data sources for meteorological observations from physical stations.",
      smartCoastText:
        "A candidate vertical for coastal and oceanographic applications, with source qualification as a dedicated stage.",
      smartWaterText:
        "A candidate vertical for a future bounded qualification, without a delivery date or implementation commitment.",
      statusIntegrated: "Integrated",
      statusExperimental: "Experimental",
      statusQualification: "In qualification",
      statusCandidate: "Candidate",
      applicationsEyebrow: "Global applications under investigation",
      applicationsTitle: "A research platform for connected systems",
      applicationsIntro:
        "Developed in Brazil for global challenges, Nautam investigates how harmonic organization can support IoT applications across cities, energy, mobility, the environment, and infrastructure.",
      applicationCitiesTitle: "Smart cities",
      applicationCitiesText:
        "Digital telemetry organization for environmental quality, urban mobility, and connected services.",
      applicationInfrastructureTitle: "Infrastructure and energy",
      applicationInfrastructureText:
        "Harmonic representation of operational observations published by qualified sources.",
      applicationEnvironmentTitle: "Environmental intelligence",
      applicationEnvironmentText:
        "Research focused on air, climate, water, and coast, with provenance, licensing, and data quality as gates.",
      maturityEyebrow: "Technology maturity",
      maturityTitle: "TRL 3: reproducible digital evidence",
      maturityText:
        "Nautam already demonstrates digital-frame generation and reception, HPM-D48 coherence, reconstruction over an emulated channel, and integration with public sources. This foundation supports the next validation agenda.",
      milestoneFrameTitle: "Framing and integrity",
      milestoneFrameText:
        "Complete binary framing, synchronization, and error measurement.",
      milestoneEvidenceTitle: "Verifiable artifacts",
      milestoneEvidenceText:
        "Publish digital evidence with hashes and provenance.",
      milestonePhysicalTitle: "Physical channel",
      milestonePhysicalText:
        "Measure range, energy, and interference with a partner and equipment.",
      ecosystemEyebrow: "Demonstration ecosystem",
      ecosystemTitle: "From visual concept to digital evidence",
      ecosystemIntro:
        "Each surface has a specific purpose. The links below were authorized by the founder; external availability may vary by platform.",
      repoTitle: "Main repository",
      repoText:
        "Code, technical documentation, and technology source of truth.",
      simulatorTitle: "Visual simulator",
      simulatorText:
        "A conceptual interface with simulated activity and metrics.",
      streamlitTitle: "Mathematical dashboard",
      streamlitText:
        "Real HALE/HPG mathematics over simulated inputs. On the free plan, the application may be temporarily asleep.",
      liveText:
        "Processing of real public observations through digital frames and an emulated channel. The operational address has not yet been confirmed.",
      swaggerText:
        "API documentation at /docs on a configured host. No public endpoint is announced without operational evidence.",
      orcidTitle: "Scientific authorship",
      openLink: "Open ↗",
      availabilityPending: "Publication to be confirmed",
      researchEyebrow: "Scientific publications",
      researchTitle: "Published and citable foundations",
      researchIntro:
        "The Zenodo records document the HALE and HPG foundations. Independent scientific review and physical validation are separate evidence gates from DOI publication.",
      aboutTitle: "Brazilian deep tech with an international vision",
      aboutText:
        "Hubstry develops Nautam in Brazil, connecting mathematical research, software engineering, and smart-city applications. The program advances through evidence, qualification, and reproducible digital deliveries.",
      founderLabel: "Founder and author",
      founderLogoAlt: "Nautam symbol",
      founderLocation: "Hubstry Deep Tech · Brazil",
      newTab: "opens in a new tab",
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

    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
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

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const key = element.dataset.i18nAlt;
      if (dictionary[key]) element.setAttribute("alt", dictionary[key]);
    });

    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
      link.setAttribute(
        "aria-label",
        `${link.innerText.trim()} (${dictionary.newTab})`,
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

  if (queryLanguage === "pt" || queryLanguage === "en") {
    preferredLanguage = queryLanguage;
  } else if (!storedLanguage && navigator.language?.startsWith("en")) {
    preferredLanguage = "en";
  }

  setLanguage(preferredLanguage);
})();
