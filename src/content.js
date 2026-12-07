// All user-facing copy lives here, keyed by language.
// Projects and skills are shared; only their text is translated.

export const links = {
  github: "https://github.com/chengharv-pen",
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

// kind: "github" | "colab" decides the icon and the link label.
// Ordered and worded after the CV's Projects section.
export const projects = [
  {
    kind: "github",
    link: "https://github.com/yoshi0428/recommendosu",
    tags: ["Java", "Spring Boot", "React", "XGBoost", "Docker", "JDA"],
    title: { en: "recommendosu", fr: "recommendosu" },
    description: {
      en: "A personalized osu! beatmap recommender used by 35+ players, scoring 3.1M mod-specific variants of 155k ranked and loved beatmaps. A hybrid ranking pipeline blends nearest-neighbour similarity, difficulty, mod preferences and play history with XGBoost + MLP slot predictions matched to each player's top and recent plays. The Java 25 + Spring Boot backend uses virtual threads and a memory-mapped index to answer a typical request in about 60 ms, behind a React app with osu! OAuth and a Java Discord bot, both deployed on a VPS with Docker.",
      fr: "Un système de recommandation personnalisé de beatmaps osu! utilisé par plus de 35 joueurs, évaluant 3,1 M de variantes par combinaison de mods de 155k beatmaps classées et « loved ». Un pipeline de classement hybride combine similarité par plus proches voisins, difficulté, préférences de mods et historique de jeu avec des prédictions de slots XGBoost + MLP ajustées aux meilleures performances et parties récentes de chaque joueur. Le backend Java 25 + Spring Boot, avec fils virtuels et index mappé en mémoire, répond à une requête typique en environ 60 ms, derrière une application React avec OAuth osu! et un bot Discord en Java, déployés sur un VPS avec Docker.",
    },
  },
  {
    kind: "github",
    link: "https://github.com/yoshi0428/maze-generalization",
    tags: ["PyTorch", "Optuna", "Recurrent networks"],
    title: { en: "maze-generalization", fr: "maze-generalization" },
    description: {
      en: "Do neural maze solvers generalize to unseen maze generators, larger sizes and mazes with loops? Trained on size-15 mazes, a weight-tied recurrent network with zero-initialized blocks solves every unseen-generator maze up to size 511 (34x larger) given more test-time iterations, while a feedforward baseline fails beyond size 31. Multi-seed runs, an Optuna search and pixel-level error analysis explain why loops still break it.",
      fr: "Les solveurs neuronaux de labyrinthes généralisent-ils à des générateurs inconnus, à des tailles plus grandes et à des labyrinthes avec boucles? Entraîné sur des labyrinthes de taille 15, un réseau récurrent à poids partagés et blocs initialisés à zéro résout tous les labyrinthes de générateurs inconnus jusqu'à la taille 511 (34 fois plus grand) avec plus d'itérations au test, alors qu'une base feedforward échoue au-delà de la taille 31. Des essais multi-graines, une recherche Optuna et une analyse d'erreurs par pixel expliquent pourquoi les boucles la font encore échouer.",
    },
  },
  {
    kind: "github",
    link: "https://github.com/chengharv-pen/ComputerVision/tree/main",
    tags: ["NumPy", "OpenCV", "From scratch"],
    title: { en: "Computer Vision Algorithms", fr: "Algorithmes de vision par ordinateur" },
    description: {
      en: "Classical algorithms implemented from scratch (Harris corners, Canny edges, Hough lines) plus a SIFT + DLT + RANSAC pipeline that estimates a homography to project an image onto a book cover.",
      fr: "Des algorithmes classiques implémentés à partir de zéro (coins de Harris, contours de Canny, lignes de Hough), ainsi qu'un pipeline SIFT + DLT + RANSAC qui estime une homographie pour projeter une image sur une couverture de livre.",
    },
  },
  {
    kind: "colab",
    link: "https://colab.research.google.com/github/chengharv-pen/Temperature-Forecasting/blob/main/LSTM.ipynb",
    tags: ["LSTM", "Transformer", "Time series"],
    title: { en: "Temperature Forecasting", fr: "Prévision de température" },
    description: {
      en: "LSTM and Transformer models that predict temperatures, given a time series of mean temperatures.",
      fr: "LSTM et Transformer qui prédisent les températures, étant donné une série chronologique de températures moyennes.",
    },
  },
  // Hidden for now; uncomment to show it again.
  // {
  //   kind: "colab",
  //   link: "https://colab.research.google.com/github/chengharv-pen/Recommender-System/blob/main/project_notebook.ipynb",
  //   tags: ["Collaborative filtering", "Association rules"],
  //   title: { en: "Recommender System", fr: "Système de recommandation" },
  //   description: {
  //     en: "Applying Collaborative Filtering and Association Rule Mining on an e-commerce dataset.",
  //     fr: "Application du filtrage collaboratif et de l'extraction de règles d'association à un ensemble de données de commerce électronique.",
  //   },
  // },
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
        "I started computer science at Concordia leaning toward software engineering. That changed once I took courses in big data, machine learning, deep learning and computer vision. Neural networks were completely foreign to me before those classes; after them, I kept noticing problems that data could help solve.",
        "That's why I'm now doing an M.Sc. in Data Science & Business Analytics at HEC Montréal. The part I enjoy most is the whole path from raw data to something people actually use: for recommendosu, that meant processing 154k osu! beatmaps, building a hybrid ranking pipeline around a CNN-XGBoost model, and shipping it as a web app and Discord bot that 35+ players use.",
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
      github: "Open on GitHub",
      colab: "Open in Colab",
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
        "J'ai commencé l'informatique à Concordia en penchant plutôt vers le génie logiciel. Ça a changé quand j'ai suivi des cours en big data, en apprentissage automatique, en apprentissage profond et en vision par ordinateur. Les réseaux de neurones m'étaient complètement étrangers avant ces cours; après, je voyais partout des problèmes que les données pouvaient aider à résoudre.",
        "C'est pourquoi je fais maintenant une M. Sc. en science des données et analytique d'affaires à HEC Montréal. Ce que je préfère, c'est tout le chemin entre les données brutes et quelque chose que les gens utilisent vraiment : pour recommendosu, ça voulait dire traiter 154k beatmaps osu!, construire un pipeline de classement hybride autour d'un modèle CNN-XGBoost, puis le déployer dans une application web et un bot Discord utilisés par plus de 35 joueurs.",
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
      github: "Ouvrir sur GitHub",
      colab: "Ouvrir dans Colab",
    },
    contact: {
      kicker: "# me joindre",
      heading: "Contact",
      text: "Une question ou une opportunité en tête? Contactez-moi par l'un de ces moyens et je vous répondrai dès que possible.",
    },
    settings: { language: "Switch to English" },
  },
};
