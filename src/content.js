// All user-facing copy lives here, keyed by language.
// Projects and skills are shared; only their text is translated.

export const links = {
  github: "https://github.com/yoshi0428",
  linkedin: "https://www.linkedin.com/in/chengharv-pen",
  facebook: "https://www.facebook.com/chengharv.pen",
  whatsapp: "https://wa.me/15145130099",
  email: "chengharvp@gmail.com",
  // __CV_VERSION__ is a content hash injected by vite.config.js (cache-busting).
  cv: {
    en: `res/ChengharvPen_CV_EN.pdf?v=${__CV_VERSION__.en}`,
    fr: `res/ChengharvPen_CV_FR.pdf?v=${__CV_VERSION__.fr}`,
  },
};

// Grouped skills; `group` is a key into text[lang].about.groups.
// Mirrors the "Technical Skills" section of the CV.
export const skills = [
  {
    group: "languages",
    items: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "SQL", icon: "devicon-azuresqldatabase-plain" },
      { name: "R", icon: "devicon-r-plain colored" },
      { name: "Java", icon: "devicon-java-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "C/C++", icon: "devicon-cplusplus-plain colored" },
    ],
  },
  {
    group: "ml",
    items: [
      { name: "PyTorch", icon: "devicon-pytorch-original colored" },
      { name: "scikit-learn", icon: "devicon-scikitlearn-plain colored" },
      { name: "XGBoost", icon: "fa-solid fa-tree" },
      { name: "OpenCV", icon: "devicon-opencv-plain colored" },
      { name: "pandas", icon: "devicon-pandas-plain" },
      { name: "NumPy", icon: "devicon-numpy-plain colored" },
      { name: "Matplotlib", icon: "devicon-matplotlib-plain colored" },
    ],
  },
  {
    group: "web",
    items: [
      { name: "React", icon: "devicon-react-original colored" },
      { name: "Spring Boot", icon: "devicon-spring-original colored" },
      { name: "FastAPI", icon: "devicon-fastapi-plain colored" },
    ],
  },
  {
    group: "tools",
    items: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "Docker", icon: "devicon-docker-plain colored" },
      { name: "Linux", icon: "devicon-linux-plain" },
      { name: "IntelliJ IDEA", icon: "devicon-intellij-plain colored" },
    ],
  },
];

export const education = [
  {
    school: "HEC Montréal",
    years: { en: "2026 - present", fr: "2026 - aujourd'hui" },
    degree: {
      en: "M.Sc. Data Science & Business Analytics",
      fr: "M. Sc. Science des données et analytique d'affaires",
    },
  },
  {
    school: "Concordia University",
    years: { en: "2023 - 2026", fr: "2023 - 2026" },
    degree: {
      en: "B.Sc. Computer Science, with Distinction",
      fr: "B. Sc. Informatique, avec distinction",
    },
  },
];

const GITHUB_LABEL = { en: "Open on GitHub", fr: "Ouvrir sur GitHub" };

// Full-width split-row showcase bands, ordered after the CV's Projects section.
export const projects = [
  {
    id: "recommendosu",
    kind: "github",
    tags: ["Java 25", "Spring Boot", "React", "XGBoost", "Docker", "JDA"],
    title: { en: "recommendosu", fr: "recommendosu" },
    description: {
      en: "A personalized osu! beatmap recommender used by 35+ players, scoring 3.1M mod-specific variants of 155k ranked and loved beatmaps. A hybrid ranking pipeline blends nearest-neighbour similarity, difficulty, mod preferences and play history with XGBoost + MLP slot predictions matched to each player's top and recent plays. The Java 25 + Spring Boot backend uses virtual threads and a memory-mapped index to answer a typical request in about 60 ms, behind a React app with osu! OAuth and a Java Discord bot, both deployed on a VPS with Docker.",
      fr: "Un système de recommandation personnalisé de beatmaps osu! utilisé par plus de 35 joueurs, évaluant 3,1 M de variantes par combinaison de mods de 155k beatmaps classées et « loved ». Un pipeline de classement hybride combine similarité par plus proches voisins, difficulté, préférences de mods et historique de jeu avec des prédictions de slots XGBoost + MLP ajustées aux meilleures performances et parties récentes de chaque joueur. Le backend Java 25 + Spring Boot, avec fils virtuels et index mappé en mémoire, répond à une requête typique en environ 60 ms, derrière une application React avec OAuth osu! et un bot Discord en Java, déployés sur un VPS avec Docker.",
    },
    links: [
      { href: "https://recommendosu.com/", label: { en: "Open live app", fr: "Voir le site" }, primary: true },
      { href: "https://github.com/yoshi0428/recommendosu", label: GITHUB_LABEL },
    ],
    media: [
      // {
      //   type: "video",
      //   src: "res/projects/", // TODO: CHANGE ACCORDINGLY
      //   surface: "dark",
      //   alt: {
      //     en: "Demo walkthrough video for recommendosu.",
      //     fr: "Vidéo de démonstration de recommendosu.",
      //   },
      //   caption: {
      //     en: "Placeholder demo clip",
      //     fr: "Vidéo temporaire",
      //   },
      // },
    ],
  },
  {
    id: "maze-generalization",
    kind: "github",
    tags: ["PyTorch", "Optuna", "Recurrent networks"],
    title: { en: "maze-generalization", fr: "maze-generalization" },
    description: {
      en: "Do neural maze solvers generalize to unseen maze generators, larger sizes and mazes with loops? Trained on size-15 mazes, a weight-tied recurrent network with zero-initialized blocks solves every unseen-generator maze up to size 511 (34x larger) given more test-time iterations, while a feedforward baseline fails beyond size 31. Multi-seed runs, an Optuna search and pixel-level error analysis explain why loops still break it.",
      fr: "Les solveurs neuronaux de labyrinthes généralisent-ils à des générateurs inconnus, à des tailles plus grandes et à des labyrinthes avec boucles? Entraîné sur des labyrinthes de taille 15, un réseau récurrent à poids partagés et blocs initialisés à zéro résout tous les labyrinthes de générateurs inconnus jusqu'à la taille 511 (34 fois plus grand) avec plus d'itérations au test, alors qu'une base feedforward échoue au-delà de la taille 31. Des essais multi-graines, une recherche Optuna et une analyse d'erreurs par pixel expliquent pourquoi les boucles la font encore échouer.",
    },
    links: [{ href: "https://github.com/yoshi0428/maze-generalization", label: GITHUB_LABEL }],
    media: [
      {
        type: "image",
        src: "res/projects/maze_predictions.png",
        surface: "light",
        label: { en: "Maze predictions", fr: "Prédictions" },
        alt: {
          en: "Grid of DTNet maze predictions from size 15 up to 511: top row solves perfect mazes cleanly, bottom row shows extra paths in magenta when 10% of walls are removed to create loops.",
          fr: "Grille des prédictions de DTNet de la taille 15 à 511 : la ligne du haut résout les labyrinthes parfaits, celle du bas montre les chemins en trop en magenta lorsque 10 % des murs sont retirés.",
        },
        caption: {
          en: "DTNet predictions from 15x15 to 511x511: perfect mazes solved cleanly (top) vs. extra loop branches in magenta (bottom).",
          fr: "Prédictions DTNet de 15x15 à 511x511 : labyrinthes parfaits résolus (haut) contre branches superflues en magenta avec boucles (bas).",
        },
      },
      {
        type: "image",
        src: "res/projects/maze_perfect.png",
        surface: "light",
        label: { en: "Size extrapolation", fr: "Extrapolation" },
        alt: {
          en: "Bar chart comparing solved percentage across maze sizes 31x31 to 511x511, showing zero-initialized DTNet solving 100% up to 511x511 while the feedforward baseline drops to 0%.",
          fr: "Graphique comparant le taux de résolution des labyrinthes de 31x31 à 511x511, montrant DTNet initialisé à zéro à 100 % jusqu'à 511x511 contre 0 % pour la base feedforward.",
        },
        caption: {
          en: "Trained on 15x15 mazes: zero-initialized DTNet solves 100% of unseen-generator perfect mazes up to 511x511.",
          fr: "Entraîné sur des labyrinthes 15x15 : DTNet initialisé à zéro résout 100 % des labyrinthes parfaits inconnus jusqu'à 511x511.",
        },
      },
      {
        type: "image",
        src: "res/projects/maze_loops_errors.png",
        surface: "light",
        label: { en: "Loop error analysis", fr: "Erreurs (boucles)" },
        alt: {
          en: "Pixel-level error breakdown on 31x31 mazes with 10% wall removal showing extra loop routes kept by the recurrent solver.",
          fr: "Analyse d'erreurs par pixel sur des labyrinthes 31x31 avec boucles montrant les trajets superflus conservés par le modèle.",
        },
        caption: {
          en: "Pixel-level error breakdown on 31x31 mazes with loops: the network preserves extra loop branches instead of pruning to a single shortest path.",
          fr: "Analyse par pixel sur labyrinthes 31x31 avec boucles : le réseau conserve des branches superflues au lieu de ne garder qu'un plus court chemin.",
        },
      },
    ],
  },
  {
    id: "bixi-analysis",
    kind: "report",
    tags: ["R", "nlme", "Mixed-effects", "Quarto"],
    title: {
      en: "BIXI Trip Duration Modelling",
      fr: "Modélisation de la durée des trajets BIXI",
    },
    description: {
      en: "Co-developed a four-person statistical analysis of 2025 BIXI usage (4.1M trips aggregated to 50,286 station-days across 361 stations), comparing trip duration between Plateau-Mont-Royal and Greater Montréal suburbs on weekdays vs. weekends and statutory holidays. Compared additive, interaction, weather (tested and omitted) and weighted station random-intercept mixed models in R (nlme) using AIC/BIC, partial F-tests and likelihood-ratio tests; a log transform cut residual skewness from 2.51 to 0.28. Found typical suburban durations 1.66–1.84x longer than Plateau on weekdays (F = 361, p < 0.0001), widening on weekends/holidays — most on the North Shore (2.59x).",
      fr: "Analyse statistique réalisée en équipe de quatre sur l'usage BIXI 2025 (4,1 M de trajets agrégés en 50 286 station-jours sur 361 stations), comparant la durée des trajets entre le Plateau-Mont-Royal et les banlieues du Grand Montréal en semaine, la fin de semaine et les jours fériés. Comparaison en R (nlme) de modèles additifs, à interactions, avec météo (testée et non retenue) et mixtes pondérés à intercepts aléatoires par station (AIC/BIC, tests F partiels et rapports de vraisemblance) : la transformation logarithmique réduit l'asymétrie résiduelle de 2,51 à 0,28. Les durées typiques en banlieue sont 1,66 à 1,84x plus longues qu'au Plateau en semaine (F = 361, p < 0,0001), un écart qui s'accentue la fin de semaine, surtout sur la Rive-Nord (2,59x).",
    },
    links: [
      { href: "bixi/part1_eda.html", label: { en: "Part 1: EDA", fr: "Partie 1 : EDA" } },
      { href: "bixi/part2_modelling.html", label: { en: "Part 2: Modelling", fr: "Partie 2 : Modélisation" } },
    ],
    media: [
      {
        type: "image",
        src: "res/projects/bixi_region_weekend.png",
        surface: "light",
        label: { en: "Region x weekend", fr: "Région x fin de semaine" },
        alt: {
          en: "Grouped bar chart of trip-weighted mean BIXI duration across Plateau-Mont-Royal, Laval, North Shore, and South Shore on weekdays vs. weekends.",
          fr: "Diagramme à barres de la durée moyenne pondérée des trajets BIXI selon la région et le type de jour (semaine vs fin de semaine).",
        },
        caption: {
          en: "Trip-weighted mean duration by region and day type: suburban trips are longer, with the largest weekend jump on the North Shore.",
          fr: "Durée moyenne pondérée par région et type de jour : trajets plus longs en banlieue, avec la plus forte hausse sur la Rive-Nord la fin de semaine.",
        },
      },
      {
        type: "image",
        src: "res/projects/bixi_final_residuals.png",
        surface: "light",
        label: { en: "Final model diagnostics", fr: "Diagnostics du modèle final" },
        alt: {
          en: "Normalized residuals vs. fitted values for the final weighted log-scale linear mixed-effects model across all four regions.",
          fr: "Résidus normalisés en fonction des valeurs ajustées pour le modèle mixte final sur l'échelle logarithmique.",
        },
        caption: {
          en: "Weighted log-scale mixed model (nlme::lme): normalized residuals stabilize across regions (skewness 2.51 → 0.28).",
          fr: "Modèle mixte pondéré sur échelle log (nlme::lme) : les résidus normalisés se stabilisent entre régions (asymétrie 2,51 → 0,28).",
        },
      },
    ],
  },
  {
    id: "computer-vision",
    kind: "github",
    tags: ["NumPy", "OpenCV", "From scratch"],
    title: { en: "Computer Vision Algorithms", fr: "Algorithmes de vision par ordinateur" },
    description: {
      en: "Classical algorithms implemented from scratch (Harris corners, Canny edges, Hough lines) plus a SIFT + DLT + RANSAC pipeline that estimates a homography to project an image onto a book cover.",
      fr: "Des algorithmes classiques implémentés à partir de zéro (coins de Harris, contours de Canny, lignes de Hough), ainsi qu'un pipeline SIFT + DLT + RANSAC qui estime une homographie pour projeter une image sur une couverture de livre.",
    },
    links: [{ href: "https://github.com/chengharv-pen/ComputerVision/tree/main", label: GITHUB_LABEL }],
    media: [
      {
        type: "image",
        src: "res/projects/cv_composite.png",
        surface: "dark",
        label: { en: "Homography overlay", fr: "Projection par homographie" },
        alt: {
          en: "Book cover projected onto a textbook on a desk using an estimated SIFT + DLT + RANSAC homography.",
          fr: "Couverture projetée sur un manuel posé sur un bureau à l'aide d'une homographie estimée par SIFT + DLT + RANSAC.",
        },
        caption: {
          en: "Final composited projection onto the target book cover via SIFT + DLT + RANSAC homography.",
          fr: "Projection finale sur la couverture cible par homographie SIFT + DLT + RANSAC.",
        },
      },
      {
        type: "image",
        src: "res/projects/cv_ransac.png",
        surface: "dark",
        label: { en: "RANSAC inliers", fr: "Correspondances RANSAC" },
        alt: {
          en: "SIFT feature correspondences retained after RANSAC outlier rejection between template cover and desk scene.",
          fr: "Correspondances SIFT conservées après filtrage RANSAC entre l'image modèle et la scène.",
        },
        caption: {
          en: "Consensus SIFT feature correspondences kept after 10,000-iteration RANSAC filtering.",
          fr: "Correspondances SIFT retenues après filtrage RANSAC (10 000 itérations).",
        },
      },
      {
        type: "image",
        src: "res/projects/cv_lanes.png",
        surface: "dark",
        label: { en: "Hough lane lines", fr: "Lignes de Hough" },
        alt: {
          en: "Highway image with left and right major lane lines detected using a custom Hough accumulator.",
          fr: "Image d'autoroute avec les deux voies principales détectées par transformée de Hough.",
        },
        caption: {
          en: "Major lane detection using Canny edges, ROI masking, and a custom polar Hough accumulator.",
          fr: "Détection des voies principales par contours de Canny, masque ROI et accumulateur de Hough.",
        },
      },
    ],
  },
];

export const text = {
  en: {
    pageTitle: "Chengharv Pen | Data Science",
    nav: { about: "About", projects: "Projects", contact: "Contact" },
    hero: {
      kicker: "M.Sc. student · HEC Montréal",
      tagline: "I build models from messy, real-world data, and the pipelines that get them there.",
      primary: "See projects",
      secondary: "View CV",
    },
    about: {
      kicker: "# who I am",
      heading: "About",
      blurb: [
        {
          id: "intro",
          text: "I'm an M.Sc. student in Data Science & Business Analytics at HEC Montréal with a B.Sc. in Computer Science (with Distinction) from Concordia University, fluent in both French and English.",
        },
        {
          id: "highlights",
          text: "What excites me most is taking messy, real-world data all the way to something people actually use: combining statistical rigor, machine learning, and solid software engineering. Recently, I built and deployed recommendosu, a hybrid XGBoost + MLP recommender scoring 3.1M beatmap variants in ~60 ms for 35+ active players, researched out-of-distribution generalization in recurrent neural networks (maze-generalization), and co-led a mixed-effects statistical analysis of 50k+ BIXI station-days in R.",
        },
      ],
      photoAlt: "Portrait of Chengharv Pen",
      groups: { languages: "Languages", ml: "ML & data", web: "Web", tools: "Tools" },
      education: "Education",
      interestsLabel: "Interests",
      interests: ["Rhythm games", "Music", "Manga"],
    },
    projects: {
      kicker: "# selected work",
      heading: "Projects",
      reportBadge: "quarto report",
      closePreview: "Close preview",
    },
    contact: {
      kicker: "# get in touch",
      heading: "Contact",
      text: "Have a question or an opportunity in mind? Reach out through any of these and I'll get back to you as soon as I can.",
    },
    settings: { language: "Passer en français" },
  },
  fr: {
    pageTitle: "Chengharv Pen | Science des données",
    nav: { about: "À propos", projects: "Projets", contact: "Contact" },
    hero: {
      kicker: "M. Sc. en science des données · HEC Montréal",
      tagline: "Je construis des modèles à partir de données réelles et désordonnées, ainsi que les pipelines qui les rendent possibles.",
      primary: "Voir les projets",
      secondary: "Voir CV",
    },
    about: {
      kicker: "# qui je suis",
      heading: "À propos",
      blurb: [
        {
          id: "intro",
          text: "Étudiant à la maîtrise en science des données et analytique d'affaires à HEC Montréal, je suis diplômé d'un baccalauréat en informatique (avec distinction) de l'Université Concordia et bilingue en français et en anglais.",
        },
        {
          id: "highlights",
          text: "Ce qui me motive le plus, c'est de partir de données réelles et complexes pour bâtir des modèles et des pipelines qui servent concrètement aux utilisateurs. J'ai notamment conçu et déployé recommendosu, un système de recommandation hybride (XGBoost + MLP) évaluant 3,1 M de variantes en ~60 ms pour plus de 35 joueurs actifs, étudié la généralisation hors distribution de réseaux récurrents (maze-generalization) et co-réalisé une modélisation par effets mixtes en R sur plus de 50 000 station-jours BIXI.",
        },
      ],
      photoAlt: "Portrait de Chengharv Pen",
      groups: { languages: "Langages", ml: "ML et données", web: "Web", tools: "Outils" },
      education: "Formation",
      interestsLabel: "Intérêts",
      interests: ["Jeux de rythme", "Musique", "Manga"],
    },
    projects: {
      kicker: "# travaux choisis",
      heading: "Projets",
      reportBadge: "rapport quarto",
      closePreview: "Fermer l'aperçu",
    },
    contact: {
      kicker: "# me joindre",
      heading: "Contact",
      text: "Une question ou une opportunité en tête? Contactez-moi par l'un de ces moyens et je vous répondrai dès que possible.",
    },
    settings: { language: "Switch to English" },
  },
};
