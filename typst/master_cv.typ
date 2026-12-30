// Master CV & LinkedIn Reference — Chengharv Pen
// Compile: typst compile typst/master_cv.typ typst/master_cv.pdf

#set page(paper: "us-letter", margin: 0.75in, numbering: "1 / 1")
#set text(font: "Carlito", size: 10.5pt)
#set par(leading: 0.55em, spacing: 0.6em)

= Chengharv Pen
Montréal, QC | +1 514-513-0099 | #link("mailto:chengharvp@gmail.com")[chengharvp\@gmail.com] \
#link("https://linkedin.com/in/chengharv-pen")[linkedin.com/in/chengharv-pen] |
#link("https://chengharv-pen.github.io/")[chengharv-pen.github.io] |
#link("https://github.com/yoshi0428")[github.com/yoshi0428] |
#link("https://github.com/chengharv-pen")[github.com/chengharv-pen]

== LinkedIn Headlines & About (Reference)

*Headline (EN):* M.Sc. Data Science & Business Analytics \@ HEC Montréal | B.Sc. Computer Science (Distinction) | Machine Learning, Python, SQL, R, Java

*Headline (FR):* M. Sc. Science des données et analytique d’affaires \@ HEC Montréal | B. Sc. Informatique (avec distinction) | Apprentissage automatique, Python, SQL, R, Java

*About (EN):* \
I’m an M.Sc. student in Data Science & Business Analytics at HEC Montréal with a B.Sc. in Computer Science (with Distinction) from Concordia University.

What excites me most is taking messy, real-world data all the way to something people actually use—combining statistical rigor, machine learning, and solid software engineering. Recently, I built and deployed *recommendosu*, a hybrid XGBoost + MLP recommender scoring 3.1M beatmap variants in ~60 ms for 35+ active players, researched out-of-distribution generalization in recurrent neural networks (*maze-generalization*), and co-led a mixed-effects statistical analysis of 50k+ BIXI station-days in R.

Core stack: Python, SQL, R, Java · PyTorch, Scikit-learn, XGBoost, Pandas, OpenCV · Spring Boot, FastAPI, React, Docker, Git. \
Languages: Bilingual (French & English).

Always happy to connect about data science, machine learning engineering, or analytics opportunities in Montreal and beyond. Portfolio: chengharv-pen.github.io

*About (FR):* \
Étudiant à la maîtrise en science des données et analytique d’affaires à HEC Montréal, diplômé d’un baccalauréat en informatique (avec distinction) de l’Université Concordia.

Ce qui me motive le plus, c’est de partir de données réelles et complexes pour bâtir des modèles et des pipelines qui servent concrètement aux utilisateurs. J’ai notamment conçu et déployé *recommendosu*, un système de recommandation hybride (XGBoost + MLP) évaluant 3,1 M de variantes en ~60 ms pour plus de 35 joueurs actifs, étudié la généralisation hors distribution de réseaux récurrents (*maze-generalization*) et co-réalisé une modélisation par effets mixtes en R sur plus de 50 000 station-jours BIXI.

Outils principaux : Python, SQL, R, Java · PyTorch, Scikit-learn, XGBoost, Pandas, OpenCV · Spring Boot, FastAPI, React, Docker, Git. \
Langues : Bilingue (français et anglais).

Au plaisir d’échanger sur des opportunités en science des données, apprentissage automatique ou analytique d’affaires. Portfolio : chengharv-pen.github.io

== Education

*HEC Montréal* — Montréal, QC #h(1fr) *Sept. 2026 – Present* \
_Master of Science in Data Science and Business Analytics_ \
Focus: Statistical Modelling, Machine Learning, and Business Analytics. _(Add expected graduation year & key M.Sc. courses.)_

*Concordia University* — Montréal, QC #h(1fr) *Sept. 2023 – June 2026* \
_Bachelor of Science in Computer Science, with Distinction_ \
Relevant Coursework: Big Data Analytics, Machine Learning, Deep Learning, Computer Vision, Databases, Computer Networks.

== Technical & Language Skills

- *Programming:* Python, SQL, R, Java, JavaScript, HTML/CSS, C/C++, PHP
- *ML & Data Science:* PyTorch, Scikit-learn, XGBoost, Optuna, OpenCV, Pandas, NumPy, Matplotlib, Seaborn, mlxtend, NetworkX, Linear Mixed-Effects Models
- *Web & Deployment:* Spring Boot, FastAPI, React, REST APIs, OAuth, Express, Bootstrap, TanStack, SQLite, Docker, Linux, Google Cloud Platform (GCP), Redis
- *Developer Tools:* Git, Postman, IntelliJ IDEA, Jupyter Notebook, Typst, LaTeX
- *Languages:* French (Bilingual), English (Bilingual)

== Data Science, Machine Learning & Engineering Projects

*recommendosu — Personalized osu! Beatmap Recommender* (#link("https://github.com/yoshi0428/recommendosu")[GitHub]) #h(1fr) *Sept. 2026 – Dec. 2026* \
_Java 25, Spring Boot, React, SQLite, Docker, XGBoost, PyTorch, JDA_
- Built and deployed an end-to-end personalized beatmap recommender serving 35+ authenticated players, scoring 3.1M mod-specific variants across 155k ranked and loved beatmaps on content and player preferences.
- Designed a hybrid ranking pipeline combining nearest-neighbor similarity, difficulty, mod preferences, and play history with XGBoost and MLP slot predictions matched to each player’s top and recent plays.
- Rewrote the backend from Python/FastAPI to Java 25 and Spring Boot using virtual threads and a memory-mapped binary index, reducing typical request latency to ~60 ms (~160 ms worst case).
- Developed the React/REST web application (osu! OAuth, HTTPS, incremental loading, automated tests) and a companion Java Discord bot (JDA) sharing the backend, both deployed on a VPS with Docker.

*maze-generalization — Out-of-Distribution Recurrent Maze Solvers* (#link("https://github.com/yoshi0428/maze-generalization")[GitHub]) #h(1fr) *Oct. 2026 – Dec. 2026* \
_Python, PyTorch, Optuna, Jupyter_
- Investigated whether recurrent neural maze solvers generalize to unseen maze generators, larger grid sizes, and mazes with loops by implementing nine maze generators, a weight-tied recurrent network (DTNet), and a feedforward baseline.
- Trained on size-15 mazes from three generators; using zero-initialized residual blocks and additional test-time iterations, solved 100% of unseen-generator mazes up to size 511 (34× larger) where the baseline failed past size 31.
- Diagnosed training loss spikes and loop-maze failures via multi-seed experiments, an Optuna hyperparameter search, and pixel-level error analysis, resolving instability with a lower learning rate.

*BIXI Trip Duration Modelling (Team Project)* (#link("https://chengharv-pen.github.io/#project-bixi-analysis")[Reports]) #h(1fr) *Fall 2026* \
_R, Linear Mixed-Effects Models_
- Co-developed a four-person statistical analysis of 2025 BIXI usage (50,286 station-days), comparing trip durations between Plateau-Mont-Royal and suburban regions across weekdays and weekends with outlier-cutoff sensitivity checks.
- Compared interaction, weather (not retained), and weighted station random-intercept models in R using AIC/BIC and likelihood-ratio tests; applied a log transformation reducing residual skewness from 2.51 to 0.28.
- Quantified typical suburban durations as 1.66–1.84× longer than Plateau on weekdays ($F = 361$, $p < 0.0001$), with the gap widening on weekends/holidays—most notably on the North Shore (2.59×).

*Brain-to-Text '25 — Neural Speech Decoding (COMP 433 Team Project)* (#link("https://github.com/chengharv-pen/comp433_braintotext")[GitHub]) #h(1fr) *Oct. 2025 – Dec. 2025* \
_Python, PyTorch, CNN-Transformer, RNN, Docker, GCP, Redis, OPT LLM_
- Tackled the Kaggle Brain-to-Text '25 speech neuroprosthesis benchmark (10,948 sentences, 512 neural features across 256 microelectrodes) to decode attempted speech into text evaluated by Word Error Rate (WER).
- Implemented and compared CNN-Transformer and RNN acoustic models with AdamER optimization, alongside beam search vs. greedy search decoding integrated with a 1-gram Kaldi language model and Facebook OPT LLM rescoring.
- Built a reproducible GPU Docker container (`chengharvp/comp433-b2txt25-test`) and authored Google Cloud Platform (GCP) GPU setup documentation for team training and evaluation. _(Optional: add best validation/Kaggle WER.)_

*Computer Vision Algorithms from Scratch* (#link("https://github.com/chengharv-pen/ComputerVision")[GitHub]) #h(1fr) *June 2026* \
_Python, NumPy, OpenCV, Matplotlib, Typst_
- Implemented classical computer vision algorithms from scratch—including Gaussian subsampling, Harris corner detection, Canny edge detection, and Hough line detection—using NumPy and OpenCV.
- Built an image-projection pipeline combining SIFT feature matching, Direct Linear Transform (DLT), and RANSAC to robustly estimate homographies and project target images onto a book cover.
- Authored technical reports analyzing parameter sensitivity and failure modes with step-by-step visualizations.

== Additional Analytics, ML & Software Projects

*50-Object Image Classifier (Kaggle Competition)* (#link("https://github.com/chengharv-pen/50-Object-Classifier")[GitHub]) #h(1fr) *Dec. 2025 – Feb. 2026* \
_Python, PyTorch, Scikit-learn, CUDA_
- Designed a PyTorch MLP classifier trained on frozen CNN feature embeddings to classify 50 object categories, running random hyperparameter search and K-fold cross-validation.
- Structured a modular training/evaluation pipeline with timestamped submission and hyperparameter JSON tracking and documented results in a technical report. _(Optional: add best validation/test accuracy.)_

*E-Commerce Recommender System & Association Rule Mining* (#link("https://github.com/chengharv-pen/Recommender-System")[GitHub]) #h(1fr) *Winter 2025* \
_Python, Scikit-learn, mlxtend, NetworkX, Pandas, Seaborn_
- Applied collaborative filtering and association rule mining (`mlxtend`) on e-commerce user and product data to generate personalized recommendations and uncover high-lift cross-selling rules, visualized with NetworkX.

*Customer Churn Prediction* (#link("https://github.com/chengharv-pen/Customer-Churn-Prediction")[GitHub]) #h(1fr) *Winter 2025* \
_Python, Scikit-learn, Decision Trees, Random Forest_
- Trained and evaluated Decision Tree and Random Forest classifiers on a streaming service dataset to predict customer churn and identify key retention drivers. _(Optional: add ROC-AUC / F1 score.)_

*Temperature Forecasting* (#link("https://github.com/chengharv-pen/Temperature-Forecasting")[GitHub]) #h(1fr) *Feb. 2026* \
_Python, LSTM, Transformer, Time Series_
- Built and compared LSTM and Transformer sequence models to forecast future mean temperatures from historical time-series data. _(Optional: add MAE/RMSE comparison.)_

*Social Network Website (COMP 353)* (#link("https://github.com/chengharv-pen/Social-Network-Website")[GitHub]) #h(1fr) *Fall 2024* \
_PHP, SQL, HTML/CSS_
- Designed and delivered a full database-backed social networking web application solo after an originally team-scoped course project required individual completion, demonstrating ownership and relational database design.

== Work Experience

*Crew Member*, McDonald's — Saint-Eustache, QC #h(1fr) *June 2023 – Jan. 2024*
- Executed high-volume orders accurately in a fast-paced, time-constrained environment while balancing full-time Computer Science studies.
- Collaborated with shift teammates to adapt quickly to shifting peak-hour priorities and workload demands.
- Upheld standardized operational, quality, and food-safety procedures with consistent attention to detail.

== Demonstrated Transferable Skills

- *End-to-End Product Ownership:* Took `recommendosu` from raw dataset processing (155k beatmaps) to a production Dockerized web app and Discord bot used by 35+ active players, and independently delivered the COMP 353 database web application.
- *Analytical & Experimental Rigor:* Diagnosed deep learning training instability (`maze-generalization`), benchmarked speech-decoding architectures on GCP (`comp433_braintotext`), and validated statistical model assumptions on 50k+ BIXI station-days.
- *Collaboration & Technical Communication:* Co-developed multi-person analytics and deep learning projects (BIXI, Brain-to-Text '25) and authored clear technical reports and reproducible Docker/GCP documentation.
- *Time Management Under Pressure:* Balanced part-time customer service work at McDonald's alongside full-time university coursework, graduating with Distinction.

== Interests

Rhythm games, Music, Manga
