/* CONTENU DU PORTFOLIO : modifiez ici les textes. Chaque bloc { ... } est une carte ; ajoutez ou supprimez des blocs en gardant les virgules. Images : déposez-les dans le dossier images/ puis indiquez leur nom dans « images ». */
window.CONTENU = {
  nom: "Charles Delierre",
  titre: "Conseiller pédagogique · Ingénieur de formation · Enseignant FLE (PRCE)",
  accroche: "Une trajectoire construite entre enseignement, conseil pédagogique auprès des enseignants-chercheurs et ingénierie de dispositifs internationaux.",
  intro: "J’interviens auprès des équipes pédagogiques et des ingénieurs pédagogiques sur la construction de l’identité professionnelle des enseignants, la formation à la pédagogie universitaire et l’ingénierie de formation.",
  chiffres: [
    { valeur: "20+ ans", texte: "dans l’enseignement supérieur, à l’Université Toulouse – Jean Jaurès depuis 2001 (titulaire depuis 2017)." },
    { valeur: "2022–2025", texte: "Direction adjointe du DEFLE, de novembre 2022 à mars 2025 : stratégie, budget, ressources humaines." },
    { valeur: "~60 pers.", texte: "dans le département : titulaires (PU, MCF, PRAG/PRCE), personnel administratif et environ 40 vacataires." },
    { valeur: "5 prog.", texte: "Lund (Suède), Al-Quds Open (Palestine), Malaisie, Classe Internationale SHS, université d’été." }
  ],
  menu: [["mandats","01. Mandats & réseaux"],["competences","02. Compétences"],["experiences","03. Focus expérience"],["atelier","04. Atelier concepts"],["parcours","05. Parcours & contact"]],

  mandats: { titre: "Mon positionnement institutionnel", intro: "Gouvernance universitaire, accompagnement des enseignants et formation de formateurs.", cartes: [
    { titre: "Responsable de programmes internationaux", dates: "depuis plus de 10 ans", texte: "Ingénierie de formation : conception et pilotage de programmes pour des étudiants internationaux, avec des partenaires en France et à l’étranger. Directeur adjoint du DEFLE de novembre 2022 à mars 2025.",
      points: ["Programme Lund (Suède), depuis 2022 : maquette sur mesure, validation par les instances de l’université, première promotion en 2023", "Programme Malaisie, depuis 2020, en partenariat avec Campus France", "Classe Internationale SHS, depuis 2020 : co-responsabilité et référentiel de compétences", "Direction adjointe : pilotage du département, gestion budgétaire, recrutements"] },
    { titre: "Conseiller pédagogique", dates: "depuis sept. 2021", texte: "Accompagnement des maîtres de conférences stagiaires et des équipes pédagogiques de l’Université Toulouse – Jean Jaurès.",
      points: ["Pilotage du parcours de formation à la pédagogie universitaire des MCF stagiaires (32 h de formation)", "Contribution à la rénovation de l’offre de formation destinée aux enseignants", "Collaboration avec les ingénieurs pédagogiques de la MIN ; membre du Réseau des Accompagnateurs Pédagogiques (RAP) de Toulouse", "Veille sur l’approche par compétences, l’hybridation et l’IA"] },
    { titre: "Formateur de formateurs", dates: "INSPE depuis 2017", texte: "Formation de futurs enseignants et de formateurs en français langue étrangère.",
      points: ["INSPE : masters « Enseigner à l’étranger » et « Didalap » (à distance), encadrement de mémoires et de rapports de stage", "CNED : expert associé du programme PROFLE (2009-2011), missions au Costa Rica, au Mexique, au Cap-Vert, en Argentine et au Burundi", "Habilité à former les examinateurs-correcteurs du DELF-DALF (France Éducation international)"] }
  ]},

  competences: { titre: "Cartographie de mes compétences", intro: "Six champs complémentaires, filtrables par domaine ou par mot-clé.", domaines: [
    { id: "ingenierie", nom: "Ingénierie de formation & coopération internationale", description: "Je conçois des maquettes à partir des besoins d’établissements partenaires, de l’analyse initiale jusqu’à la validation par les instances de l’université.",
      realisations: ["Programme Lund : maquette, convention, validation en conseil du DEFLE, UFR, SOFI, CFVU et CA", "Mineure FLE hybride pour l’Université Al-Quds Open (2014-2017)", "Programmes Malaisie, Classe Internationale SHS et université d’été"] },
    { id: "conseil", nom: "Conseil pédagogique", description: "J’accompagne les enseignants et les équipes comme référent plutôt que comme sachant.",
      realisations: ["Parcours des MCF stagiaires : trois rendez-vous collectifs par an et échanges individuels", "Comité éditorial de la newsletter du RAP", "Veille : approche par compétences, hybridation, IA"] },
    { id: "pilotage", nom: "Pilotage & RH", description: "Pilotage opérationnel et stratégique d’un département et de projets collectifs.",
      realisations: ["Direction adjointe du DEFLE (novembre 2022 – mars 2025) : budget, recrutements, concertation pédagogique", "Création de l’organisme de formation Trèfle (2006) : catalogue, recrutement de formateurs", "Coordination d’équipes pédagogiques et administratives sur le programme Lund"] },
    { id: "didactique", nom: "Didactique & formation de formateurs", description: "Je transmets la didactique du FLE et accompagne la réflexivité des futurs enseignants.",
      realisations: ["INSPE : cours de didactique, mémoires et rapports de stage", "CNED : tutorat méthodologique (2008-2017) et formation de tuteurs PROFLE", "Formation des examinateurs-correcteurs du DELF-DALF"] },
    { id: "docimologie", nom: "Docimologie (évaluation)", description: "Je veille à l’alignement entre objectifs, activités et évaluation.",
      realisations: ["Grilles d’évaluation de l’oral du DUEF A2 : versions 2014 et 2023", "France Éducation international : concepteur d’items du TCF (2009-2017), puis chef d’équipe de rédacteurs (2014-2016)", "Responsable de la certification TCF et DELF-DALF à l’UT2J jusqu’en 2025"] },
    { id: "techno", nom: "Techno-pédagogie & IA", description: "J’intègre le numérique là où il apporte une valeur pédagogique et j’aide les collègues à devenir autonomes.",
      realisations: ["Référent usages numériques du DEFLE depuis plus de dix ans : Moodle, H5P, bascule à distance", "INSPE : cours sur les questions à poser à l’IA pour concevoir un programme", "ISAE : fiches d’activités et corrigés produits avec l’IA, contextualisés au métier d’ingénieur"] }
  ]},

  experiences: [
    { titre: "Programme Lund (Suède)", meta: "Ingénierie de formation · depuis 2022", texte: "Programme sur mesure pour des étudiants suédois, un semestre en France : comparaison des unités de Lund avec le DUEF B2, création des unités manquantes, et une unité à distance gérée depuis Lund.",
      points: ["Réflexion initiale d’un an et demi, avec une réunion toutes les 6 à 8 semaines", "Réponse à l’appel d’offres, convention de partenariat, devis financier", "Validation par le conseil du DEFLE, l’UFR, la commission SOFI, la CFVU puis le CA", "Enseignement tiré : associer l’équipe administrative dès le début du projet", "Première promotion en 2023 ; renouvellement du programme en cours"],
      images: [{ src: "images/maquette-lund.jpg", legende: "Maquette de travail du programme, utilisée lors des premières réunions (dossier VAE)" }] },
    { titre: "Mineure FLE hybride, Al-Quds Open (Palestine)", meta: "Formation à distance · 2014-2017", texte: "Mise en place locale d’une mineure de FLE en ligne : curriculum, outils d’apprentissage et formation des équipes sur place.",
      points: ["Formation des conceptrices pédagogiques et des technicien·nes, à Toulouse, à Ramallah et en visioconférence", "Conception de la maquette et des outils d’apprentissage en ligne"] },
    { titre: "Du cours au programme : le DUEF A2", meta: "Conception de curriculum · DEFLE", texte: "À l’initiative d’un programme pédagogique commun : les objectifs portent sur des compétences à communiquer plutôt que sur les activités langagières propres à chaque unité.",
      points: ["Approche programme plutôt qu’approche cours (Prégent et al., 2009)", "Une à deux réunions de concertation par an, plus efficaces en fin de semestre", "Trame méthodique repère (Laurens, 2010) pour scénariser séances et séquences"],
      images: [{ src: "images/programme-duef-a2.jpg", legende: "Programme pédagogique du DUEF A2, 2025-2026 (dossier VAE)" }] },
    { titre: "Évolution des grilles d’évaluation (2014 et 2023)", meta: "Docimologie · DUEF A2", texte: "Analyse de deux versions de la grille d’évaluation de la production orale, au regard de l’alignement pédagogique (Biggs).",
      points: ["2014 : 10 points, peu de rubriques ; biais de subjectivité et d’interdépendance entre items", "2023 : 20 points, rubriques plus détaillées ; biais de tendance à noter au milieu", "Principe : les consignes de l’évaluation reprennent celles travaillées en cours"],
      images: [{ src: "images/grille-2014.jpg", legende: "Grille 2014 (dossier VAE)" }, { src: "images/grille-2023.jpg", legende: "Grille 2023 (dossier VAE)" }] },
    { titre: "Accompagner les MCF stagiaires", meta: "Conseil pédagogique · depuis 2021", texte: "Parcours de formation à la pédagogie universitaire de 32 heures et trois rendez-vous collectifs au cours de l’année d’installation.",
      points: ["Septembre : droits et devoirs, parcours de formation, début de la construction de l’identité professionnelle", "Janvier : retour sur une « bonne » expérience du premier semestre pour nommer les gestes professionnels", "Juin : les dix compétences de l’enseignant universitaire, bilan des formations suivies et perspectives", "Échanges individuels, en lien avec les ingénieurs pédagogiques de la MIN"] },
    { titre: "Concevoir un programme avec l’IA", meta: "INSPE · master Didalap (à distance)", texte: "Dans le cours de FLE langue de spécialité, les étudiants apprennent à se poser, et à poser à l’IA, les bonnes questions pour concevoir un programme.",
      points: ["Analyse du contexte et des besoins, description de situations professionnelles, puis objectifs", "Exemple de consigne : programme de 60 heures pour des infirmiers étrangers", "Présentation orale évaluée sur le produit, le processus et le propos", "Format expérimenté depuis deux ans"],
      images: [{ src: "images/consigne-ia.jpg", legende: "Exemple de consigne donnée aux étudiants (dossier VAE)" }] }
  ],

  atelier: { titre: "Atelier concepts universitaires", intro: "Mises en situation d’illustration, fondées sur les principes de mon dossier VAE : alignement pédagogique et posture d’accompagnateur.", scenarios: [
    { nom: "Passer à l’hybride", situation: "Des enseignants-chercheurs veulent transformer leur cours magistral de première année en dispositif hybride orienté compétences. Quelle démarche privilégiez-vous d’abord ?", options: [
      { texte: "A. Leur proposer une prise en main des outils (Moodle, H5P).", titre: "Option A.", retour: "Un outil sans réflexion préalable sur les objectifs risque de n’apporter qu’un effet de mode. La valeur ajoutée du numérique se juge après les objectifs." },
      { texte: "B. Organiser un atelier sur les objectifs d’apprentissage et les situations d’évaluation.", titre: "Option B, démarche recommandée.", retour: "C’est l’alignement pédagogique : objectifs, activités et évaluation cohérents. Le choix des outils et de l’hybridation vient ensuite." },
      { texte: "C. Rédiger à leur place la nouvelle maquette et la leur soumettre.", titre: "Option C.", retour: "Faire à la place des enseignants freine leur appropriation. La posture d’accompagnateur donne les clés et co-construit." }
    ]},
    { nom: "Une évaluation qui surprend", situation: "Un collègue constate que ses étudiants échouent sur un test en ligne qu’ils n’ont jamais pratiqué en cours. Que regardez-vous en premier ?", options: [
      { texte: "A. Réviser le barème pour relever les notes.", titre: "Option A.", retour: "Cela traite le symptôme, pas la cause : on ne sait toujours pas si l’évaluation mesure ce qui a été travaillé." },
      { texte: "B. Vérifier la cohérence entre les objectifs, les activités de cours et les modalités d’évaluation.", titre: "Option B, démarche recommandée.", retour: "Les étudiants doivent avoir pratiqué le format et la consigne avant l’évaluation. C’est le point de vigilance de mon analyse du cours d’expression orale du DUEF A2." },
      { texte: "C. Ajouter des questions pour rendre le test plus complet.", titre: "Option C.", retour: "Plus de questions ne règle pas un défaut d’alignement entre ce qui est enseigné et ce qui est évalué." }
    ]}
  ]},

  parcours: { titre: "Parcours & contact", chronologie: [
    ["2001", "Début à l’Université Toulouse – Jean Jaurès, comme chargé d’enseignement vacataire"],
    ["2006", "Création de l’organisme de formation Trèfle"],
    ["2008-2017", "CNED : tuteur méthodologique, puis expert associé (2009-2011)"],
    ["2009-2017", "France Éducation international : concepteur d’items du TCF, puis chef d’équipe"],
    ["2009", "Début des cours de français à l’ISAE"],
    ["2014-2017", "Projet Al-Quds Open (Palestine)"],
    ["2017", "Titulaire (PRCE) à l’UT2J ; début à l’INSPE"],
    ["2021", "Conseiller pédagogique à l’UT2J"],
    ["2022-2025", "Directeur adjoint du DEFLE ; programme Lund"],
    ["2026", "Master d’ingénierie pédagogique IPEF ENS (Université de Poitiers), par la VAE"]
  ], formation: ["Master Ingénierie pédagogique de l’éducation, de la formation et de l’enseignement supérieur (IPEF ENS), Université de Poitiers, 2026 (VAE)", "Maîtrise Français langue étrangère, Université de Strasbourg, 1998", "DEA Sciences du langage, Université de Strasbourg, 1996"],
  contact: { email: "charles.delierre@orange.fr", linkedin: "https://www.linkedin.com/in/charlesdelierre/" } }
};
