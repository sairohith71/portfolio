/* ==========================================================================
   PORTFOLIO SCRIPT - GADEKARI KONDA SAI ROHITH ROYAL
   Includes: Neural Mesh Canvas, Term Explainer Engine, AI Predictor Simulator
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. NEURAL CANVAS PARTICLES BACKGROUND
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('neuralCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 15), 80);

    let mouse = { x: null, y: null, radius: 150 };
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#00f2fe';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateNeural() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${1 - dist / 120})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Mouse connection
        if (mouse.x && mouse.y) {
          const mdx = particles[i].x - mouse.x;
          const mdy = particles[i].y - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.8 - mdist / mouse.radius})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateNeural);
    }
    animateNeural();
  }

  /* ------------------------------------------------------------------------
     2. TECHNICAL TERM DICTIONARY & EXPLAINER ENGINE
     ------------------------------------------------------------------------ */
  const termsDatabase = {
    cnn: {
      title: "CNN (Convolutional Neural Network)",
      category: "aiml",
      categoryName: "AI & Deep Learning",
      eli5: "Imagine looking through a magnifying glass at tiny pieces of a picture to spot shapes like circles, lines, or shadows, then assembling them to recognize a face or an X-ray fracture. That is what a CNN does!",
      technical: "A class of deep neural networks most commonly applied to analyzing visual imagery. Uses convolutional layers with learnable filter kernels to extract spatial hierarchies of feature maps (edges, textures, shapes, complex semantics) followed by pooling layers and fully connected layers for classification.",
      implementation: "Rohith built a CNN model for his 'Bone Fracture Analysis & Detection System' to automatically process medical X-ray images, isolate fracture zones, and classify fractures with high diagnostic precision."
    },
    xgboost: {
      title: "XGBoost (eXtreme Gradient Boosting)",
      category: "ml",
      categoryName: "Machine Learning Algorithms",
      eli5: "Think of a team of detectives where each detective learns from the mistakes made by the previous detective to make a final bulletproof prediction.",
      technical: "An optimized distributed gradient boosting library designed to be highly efficient, flexible, and portable. It implements machine learning algorithms under the Gradient Boosting framework using decision tree ensembles with regularization (L1/L2) to prevent overfitting.",
      implementation: "Applied in Rohith's 'Multi Disease Prediction System' to analyze complex tabular patient medical datasets, accurately predicting disease risks for Diabetes, Lung Cancer, and Breast Cancer."
    },
    randomforest: {
      title: "Random Forest Classifier",
      category: "ml",
      categoryName: "Machine Learning Algorithms",
      eli5: "Instead of asking just one expert for advice, you ask a whole forest of 100 experts to vote, and you pick the decision with the majority votes!",
      technical: "An ensemble learning method for classification and regression that operates by constructing a multitude of decision trees during training time and outputting the mode of the classes (classification) or mean prediction (regression) of the individual trees.",
      implementation: "Rohith integrated Random Forest algorithms into his multi-disease prediction pipeline to handle feature variance, preventing single-tree overfitting and boosting classification metrics."
    },
    neuralnetwork: {
      title: "Neural Networks & Deep Learning",
      category: "aiml",
      categoryName: "AI & Deep Learning",
      eli5: "Computer brain networks inspired by human neurons. They take input signals, pass them through hidden layers, and output decisions.",
      technical: "Computational models composed of interconnected artificial neurons (nodes) structured in layers (input, hidden, output). Neurons apply weighted linear combinations followed by non-linear activation functions (ReLU, Sigmoid, Softmax) to learn non-linear decision boundaries.",
      implementation: "Utilized across Rohith's Bone Fracture Detection system and Multi Disease Prediction platform to recognize complex non-linear biomedical data patterns."
    },
    datapreprocessing: {
      title: "Data Preprocessing & Feature Selection",
      category: "aiml",
      categoryName: "AI & Data Engineering",
      eli5: "Cleaning up messy ingredients before cooking a recipe—removing bad data points, filling in missing numbers, and picking only the best information so the AI model learns accurately.",
      technical: "The pipeline of cleaning raw data, handling missing values, encoding categorical variables, normalizing/standardizing features (MinMax/Z-score), and selecting the most relevant feature subsets to optimize model convergence and accuracy.",
      implementation: "Rohith performed data cleaning, outlier removal, and correlation analysis on patient datasets to ensure his predictive models achieved high performance without bias."
    },
    predictiveanalysis: {
      title: "Predictive Analysis & Analytics",
      category: "ml",
      categoryName: "Machine Learning",
      eli5: "Using past data patterns to forecast what will happen in the future, like predicting health risk levels based on patient vitals.",
      technical: "The branch of advanced analytics that makes predictions about future outcomes using historical data combined with statistical modeling, data mining techniques, and machine learning algorithms.",
      implementation: "Applied in both Proximity Management during crisis scenarios and Multi-Disease Prediction to output risk probabilities before severe conditions escalate."
    },
    ultrasonicsensor: {
      title: "Ultrasonic Sensors & Obstacle Detection",
      category: "hardware",
      categoryName: "Sensors & Hardware",
      eli5: "Like how bats use sound waves to fly in the dark without hitting walls! The sensor sends a high-frequency sound pulse and measures how long it takes to bounce back to calculate distance.",
      technical: "Electronic transducers that measure distance to an object using sound waves at ultrasonic frequencies. Calculates distance based on time-of-flight (Distance = (Speed of Sound × Time) / 2).",
      implementation: "Rohith built the 'Blind Guidance Glasses' equipped with ultrasonic sensors on the front frame to detect nearby physical obstacles in real-time."
    },
    voicefeedback: {
      title: "Voice Feedback / Audio Guidance",
      category: "hardware",
      categoryName: "Sensors & Hardware",
      eli5: "Converting sensor data into spoken audio alerts (e.g. 'Obstacle 2 feet ahead!') so visually impaired users don't need a screen.",
      technical: "Synthesized speech output or prerecorded audio alerts triggered by threshold conditions from microcontrollers or edge computing modules.",
      implementation: "Integrated into the Blind Guidance Glasses to provide hands-free, real-time auditory warnings to assist visually impaired individuals with safe walking."
    },
    proximitymanagement: {
      title: "Proximity Management in Crisis Scenarios",
      category: "aiml",
      categoryName: "AI & Public Safety",
      eli5: "Monitoring how close people are standing to each other in crowded public spaces during health emergencies or panic situations to prevent crowding.",
      technical: "Algorithmic tracking of spatial distance between physical entities using sensor networks, camera feeds, or spatial coordinate data to detect unsafe density thresholds.",
      implementation: "Rohith engineered an AI system to analyze proximity patterns in crisis scenarios, enabling early emergency response alerts for public safety teams."
    },
    publichealthsurveillance: {
      title: "Public Health Surveillance AI",
      category: "aiml",
      categoryName: "AI & Public Safety",
      eli5: "Using smart computer monitoring systems to track crowd movements and health metrics during disease outbreaks or crises.",
      technical: "Continuous, systematic collection, analysis, and interpretation of health-related spatial and crowd data for use in public health action.",
      implementation: "Integrated machine learning with sensor data feeds to monitor high-risk crowd interactions and safeguard public safety."
    },
    python: {
      title: "Python Programming",
      category: "software",
      categoryName: "Software Engineering",
      eli5: "The world's most popular programming language for AI, data analytics, and building powerful web backends with clean readability.",
      technical: "An interpreted, high-level, general-purpose programming language emphasizing code readability. Offers rich data science libraries including NumPy, Pandas, Scikit-Learn, PyTorch, and TensorFlow.",
      implementation: "Rohith's primary programming language for implementing machine learning algorithms, deep learning models, data preprocessing pipelines, and analytics scripts."
    },
    java: {
      title: "Java Programming",
      category: "software",
      categoryName: "Software Engineering",
      eli5: "A robust, object-oriented language used for building enterprise software applications and Android apps.",
      technical: "A high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible (Write Once, Run Anywhere via JVM).",
      implementation: "Studied and applied during B.Tech coursework for Object-Oriented Programming (OOP), Data Structures, and backend logic development."
    },
    c: {
      title: "C Language",
      category: "software",
      categoryName: "Software Engineering",
      eli5: "The foundational building block language of modern computing, close to system hardware and memory control.",
      technical: "A procedural computer programming language supporting structured programming, lexical variable scope, and recursion, with a static type system.",
      implementation: "Used for microcontroller programming and low-level hardware sensor communication in the Blind Guidance Glasses project."
    },
    sql: {
      title: "SQL (Structured Query Language)",
      category: "software",
      categoryName: "Software Engineering",
      eli5: "The universal language used to ask databases questions, retrieve specific records, and organize large datasets efficiently.",
      technical: "A domain-specific language used in programming and designed for managing data held in a relational database management system (RDBMS).",
      implementation: "Used to design relational database schemas, execute data queries, filter medical metrics, and store structured patient prediction logs."
    },
    dbms: {
      title: "DBMS (Database Management Systems)",
      category: "software",
      categoryName: "Software Engineering",
      eli5: "Software systems designed to store, manage, secure, and retrieve data safely and quickly.",
      technical: "Software system that enables users to define, create, maintain, and control access to relational or non-relational databases adhering to ACID properties.",
      implementation: "Core competency mastered during B.Tech coursework, applied for backend data modeling and query optimization."
    },
    html: {
      title: "HTML5 (HyperText Markup Language)",
      category: "software",
      categoryName: "Web Technologies",
      eli5: "The skeleton of any web page, defining headers, sections, paragraphs, forms, and interactive buttons.",
      technical: "The standard markup language for documents designed to be displayed in a web browser, supported by modern W3C semantic guidelines.",
      implementation: "Used to construct clean, accessible, and structured portfolio and project dashboard web interfaces."
    },
    css: {
      title: "CSS3 (Cascading Style Sheets)",
      category: "software",
      categoryName: "Web Technologies",
      eli5: "The styling engine that gives web applications modern colors, animations, glassmorphic layouts, and responsive designs.",
      technical: "Style sheet language used for describing the presentation of a document written in markup languages, including Flexbox, Grid, CSS Variables, and Animations.",
      implementation: "Custom written for this portfolio to create dark cyberpunk glassmorphism, responsive grids, and glowing UI components."
    },
    js: {
      title: "JavaScript (ES6+)",
      category: "software",
      categoryName: "Web Technologies",
      eli5: "The engine that makes web pages interactive and alive—handling button clicks, running algorithms, and animating canvas particles.",
      technical: "A high-level, dynamic, lightweight, interpreted programming language with first-class functions, driving event-driven client-side and server-side execution.",
      implementation: "Powers the interactive Term Explainer Engine, Neural Canvas mesh animation, and the live AI Disease Predictor Simulator on this portfolio."
    },
    colab: {
      title: "Google Colab",
      category: "software",
      categoryName: "Tools & Environments",
      eli5: "A cloud-based Jupyter Notebook environment that provides free GPU power to train complex AI and Deep Learning models in Python.",
      technical: "A hosted Jupyter notebook service provided by Google that offers free access to computing resources including GPUs (T4/V100) and TPUs.",
      implementation: "Rohith used Google Colab to train CNN X-ray fracture detection models and evaluate Random Forest/XGBoost hyperparameters on cloud GPUs."
    },
    eclipse: {
      title: "Eclipse IDE",
      category: "software",
      categoryName: "Tools & Environments",
      eli5: "An integrated development environment used by software developers to write, debug, and test Java programs.",
      technical: "An open-source integrated development environment (IDE) used extensively in computer programming, particularly for Java and C/C++.",
      implementation: "Utilized during academic coursework for Java object-oriented application development and algorithm testing."
    },
    github: {
      title: "Git & GitHub Version Control",
      category: "software",
      categoryName: "Tools & Environments",
      eli5: "A digital safe and time-machine for code that lets developers track changes, backup projects, and collaborate with teams worldwide.",
      technical: "Git is a distributed version control system; GitHub is a cloud platform for hosting Git repositories with pull requests, CI/CD pipelines, and code reviews.",
      implementation: "All 4 of Rohith's major engineering projects have complete public source code repositories hosted on GitHub (`github.com/sairohith71`)."
    },
    ccna: {
      title: "CCNA (Cisco Certified Network Associate)",
      category: "software",
      categoryName: "Networking & Security",
      eli5: "A certification proving deep understanding of how computer networks, routers, switches, IP addresses, and the internet connect securely.",
      technical: "Cisco credential covering network fundamentals, network access, IP connectivity, IP services, security fundamentals, and automation.",
      implementation: "Rohith completed 'CCNAv7: Introduction to Networks' certification via Cisco Networking Academy in 2024."
    },
    softwaretesting: {
      title: "Software Testing & QA",
      category: "software",
      categoryName: "Software Engineering",
      eli5: "Systematically testing software programs to catch bugs, verify accuracy, and ensure applications don't crash under real-world usage.",
      technical: "Process of evaluating and verifying that a software application does what it is supposed to do, encompassing unit testing, integration testing, boundary analysis, and test case creation.",
      implementation: "Completed 'Software Testing - Testing Techniques' certification via Infosys Springboard in 2025."
    },
    dsa: {
      title: "Data Structures & Algorithms (DSA)",
      category: "software",
      categoryName: "Computer Science Core",
      eli5: "The fundamental toolset of computer science—organizing data efficiently (trees, graphs, arrays) and solving problems fast.",
      technical: "Core CS topic studying computational complexity (Big-O notation), dynamic programming, graph traversal, sorting algorithms, and data structures.",
      implementation: "Completed 'Infosys: Data Structures and Algorithms' certification with high distinction in 2024."
    },
    veltech: {
      title: "Vel Tech R&D Institute of Science and Technology",
      category: "software",
      categoryName: "Academic Institution",
      eli5: "A top-ranked NAAC A++ accredited technical university located in Chennai, Tamil Nadu, India.",
      technical: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology is a premier deemed-to-be university in Chennai known for engineering and research.",
      implementation: "Rohith is completing his B.Tech in Computer Science & Engineering (2022–2026) with an outstanding CGPA of 8.6."
    },
    parkinsons: {
      title: "Parkinson's Disease Prediction",
      category: "ml",
      categoryName: "Healthcare AI",
      eli5: "Using machine learning to analyze subtle motor tremor patterns and vocal signals to detect early signs of Parkinson's disease.",
      technical: "Biomedical predictive analytics utilizing patient motor metrics, voice frequency variations (jitter, shimmer), and kinematic data to classify neurodegenerative risk.",
      implementation: "Integrated as one of the 5 core disease diagnostic modules in Rohith's Multi Disease Prediction System."
    },
    adiposity: {
      title: "Adiposity & Obesity Analytics",
      category: "ml",
      categoryName: "Healthcare AI",
      eli5: "Evaluating body composition parameters (BMI, waist-to-hip ratio, age factors) to predict metabolic risk levels.",
      technical: "Quantitative assessment of body fat distribution using anthropometric feature scaling and supervised regression/classification models.",
      implementation: "Built into the Multi Disease Prediction System to calculate patient metabolic health indices alongside Diabetes and Cancer metrics."
    },
    api: {
      title: "API (Application Programming Interface)",
      category: "software",
      categoryName: "Software Architecture",
      eli5: "A digital waiter that carries your request to a server, gets the answer, and brings it back to your app seamlessly.",
      technical: "A set of definitions and protocols for building and integrating application software, enabling communication between distinct software components via HTTP REST or RPC.",
      implementation: "Rohith builds clean, reliable Python APIs to expose trained ML models to web dashboards and mobile clients."
    }
  };

  // Render Term Cards in Explainer Hub Grid
  const termsGrid = document.getElementById('termsGrid');

  function renderTermCards(filterCat = 'all', searchQuery = '') {
    if (!termsGrid) return;
    termsGrid.innerHTML = '';

    const keys = Object.keys(termsDatabase);
    let count = 0;

    keys.forEach(key => {
      const item = termsDatabase[key];

      // Category filter match
      const catMatch = (filterCat === 'all') || (item.category === filterCat);
      
      // Search match
      const q = searchQuery.toLowerCase().trim();
      const searchMatch = !q || 
        item.title.toLowerCase().includes(q) || 
        item.eli5.toLowerCase().includes(q) || 
        item.technical.toLowerCase().includes(q) ||
        key.toLowerCase().includes(q);

      if (catMatch && searchMatch) {
        count++;
        const card = document.createElement('div');
        card.className = 'term-card';
        card.setAttribute('data-term', key);
        card.innerHTML = `
          <div class="term-card-header">
            <h4 class="term-card-title">${item.title}</h4>
            <span class="term-card-cat">${item.categoryName}</span>
          </div>
          <p class="term-card-eli5">${item.eli5.substring(0, 110)}...</p>
          <span class="term-card-readmore"><i class="fa-solid fa-arrow-right"></i> Read Full Breakdown</span>
        `;
        
        card.addEventListener('click', () => openTermModal(key));
        termsGrid.appendChild(card);
      }
    });

    if (count === 0) {
      termsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--color-text-muted);">
          <i class="fa-solid fa-folder-open" style="font-size: 2rem; margin-bottom: 12px; color: var(--color-primary);"></i>
          <p>No matching terms found. Try searching for "CNN", "XGBoost", "Python", or "Sensors".</p>
        </div>
      `;
    }
  }

  renderTermCards();

  // Category filter click events
  const catChips = document.querySelectorAll('.cat-chip');
  catChips.forEach(chip => {
    chip.addEventListener('click', () => {
      catChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const cat = chip.getAttribute('data-cat');
      const searchVal = document.getElementById('termSearchInput').value;
      renderTermCards(cat, searchVal);
    });
  });

  // Search Input Handler
  const searchInput = document.getElementById('termSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const activeCatChip = document.querySelector('.cat-chip.active');
      const activeCat = activeCatChip ? activeCatChip.getAttribute('data-cat') : 'all';
      renderTermCards(activeCat, e.target.value);
    });
  }

  const clearSearchBtn = document.getElementById('clearSearchBtn');
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      const activeCatChip = document.querySelector('.cat-chip.active');
      const activeCat = activeCatChip ? activeCatChip.getAttribute('data-cat') : 'all';
      renderTermCards(activeCat, '');
    });
  }

  /* ------------------------------------------------------------------------
     3. TERM MODAL POPUP SYSTEM
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('termModalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCategory = document.getElementById('modalTermCategory');
  const modalTitle = document.getElementById('modalTermTitle');
  const modalEli5 = document.getElementById('modalEli5');
  const modalTechnical = document.getElementById('modalTechnical');
  const modalImplementation = document.getElementById('modalImplementation');

  function openTermModal(termKey) {
    const data = termsDatabase[termKey];
    if (!data) return;

    if (modalCategory) modalCategory.textContent = data.categoryName;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalEli5) modalEli5.textContent = data.eli5;
    if (modalTechnical) modalTechnical.textContent = data.technical;
    if (modalImplementation) modalImplementation.textContent = data.implementation;

    if (modalBackdrop) modalBackdrop.classList.add('active');
  }

  function closeTermModal() {
    if (modalBackdrop) modalBackdrop.classList.remove('active');
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeTermModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeTermModal();
    });
  }

  // Global delegate click for any element with .term-trigger
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.term-trigger');
    if (trigger) {
      const key = trigger.getAttribute('data-term');
      if (key && termsDatabase[key]) {
        e.preventDefault();
        openTermModal(key);
      }
    }
  });

  /* ------------------------------------------------------------------------
     4. LIVE INTERACTIVE AI DISEASE PREDICTOR SIMULATOR
     ------------------------------------------------------------------------ */
  const glucoseInput = document.getElementById('glucoseInput');
  const bmiInput = document.getElementById('bmiInput');
  const ageInput = document.getElementById('ageInput');
  const tremorInput = document.getElementById('tremorInput');

  const glucoseVal = document.getElementById('glucoseVal');
  const bmiVal = document.getElementById('bmiVal');
  const ageVal = document.getElementById('ageVal');
  const tremorVal = document.getElementById('tremorVal');

  const runSimulationBtn = document.getElementById('runSimulationBtn');

  function updateInputDisplays() {
    if (glucoseVal && glucoseInput) glucoseVal.textContent = glucoseInput.value;
    if (bmiVal && bmiInput) bmiVal.textContent = bmiInput.value;
    if (ageVal && ageInput) ageVal.textContent = ageInput.value;
    if (tremorVal && tremorInput) tremorVal.textContent = tremorInput.value;
  }

  [glucoseInput, bmiInput, ageInput, tremorInput].forEach(inp => {
    if (inp) {
      inp.addEventListener('input', () => {
        updateInputDisplays();
        calculateMLPredictions();
      });
    }
  });

  function calculateMLPredictions() {
    if (!glucoseInput || !bmiInput || !ageInput || !tremorInput) return;

    const g = parseFloat(glucoseInput.value);
    const b = parseFloat(bmiInput.value);
    const a = parseFloat(ageInput.value);
    const t = parseFloat(tremorInput.value);

    // Simulated XGBoost & Random Forest Weighted Ensemble Calculations
    // Diabetes Risk Probability Calculation
    let diabetesProb = Math.min(Math.max(Math.round(((g - 70) / 150) * 65 + ((b - 15) / 30) * 35), 5), 98);
    
    // Adiposity Risk Probability Calculation
    let adiposityProb = Math.min(Math.max(Math.round(((b - 15) / 30) * 85 + ((a - 18) / 67) * 15), 5), 98);
    
    // Parkinson's Risk Probability Calculation
    let parkinsonsProb = Math.min(Math.max(Math.round(((t) / 50) * 80 + ((a - 18) / 67) * 20), 2), 95);

    // Render Diabetes
    const barDiabetes = document.getElementById('barDiabetes');
    const probDiabetes = document.getElementById('probDiabetes');
    const badgeDiabetes = document.getElementById('badgeDiabetes');
    if (barDiabetes) barDiabetes.style.width = diabetesProb + '%';
    if (probDiabetes) probDiabetes.textContent = diabetesProb + '%';
    if (badgeDiabetes) {
      badgeDiabetes.textContent = diabetesProb > 65 ? 'High Risk' : (diabetesProb > 35 ? 'Moderate' : 'Low Risk');
      badgeDiabetes.style.background = diabetesProb > 65 ? 'rgba(239, 68, 68, 0.2)' : (diabetesProb > 35 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)');
      badgeDiabetes.style.color = diabetesProb > 65 ? '#f87171' : (diabetesProb > 35 ? '#fbbf24' : '#34d399');
    }

    // Render Adiposity
    const barAdiposity = document.getElementById('barAdiposity');
    const probAdiposity = document.getElementById('probAdiposity');
    const badgeAdiposity = document.getElementById('badgeAdiposity');
    if (barAdiposity) barAdiposity.style.width = adiposityProb + '%';
    if (probAdiposity) probAdiposity.textContent = adiposityProb + '%';
    if (badgeAdiposity) {
      badgeAdiposity.textContent = adiposityProb > 65 ? 'High Risk' : (adiposityProb > 35 ? 'Moderate' : 'Low Risk');
      badgeAdiposity.style.background = adiposityProb > 65 ? 'rgba(239, 68, 68, 0.2)' : (adiposityProb > 35 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)');
      badgeAdiposity.style.color = adiposityProb > 65 ? '#f87171' : (adiposityProb > 35 ? '#fbbf24' : '#34d399');
    }

    // Render Parkinson's
    const barParkinsons = document.getElementById('barParkinsons');
    const probParkinsons = document.getElementById('probParkinsons');
    const badgeParkinsons = document.getElementById('badgeParkinsons');
    if (barParkinsons) barParkinsons.style.width = parkinsonsProb + '%';
    if (probParkinsons) probParkinsons.textContent = parkinsonsProb + '%';
    if (badgeParkinsons) {
      badgeParkinsons.textContent = parkinsonsProb > 65 ? 'High Risk' : (parkinsonsProb > 35 ? 'Moderate' : 'Low Risk');
      badgeParkinsons.style.background = parkinsonsProb > 65 ? 'rgba(239, 68, 68, 0.2)' : (parkinsonsProb > 35 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)');
      badgeParkinsons.style.color = parkinsonsProb > 65 ? '#f87171' : (parkinsonsProb > 35 ? '#fbbf24' : '#34d399');
    }

    const expText = document.getElementById('simExplanation');
    if (expText) {
      expText.innerHTML = `Model Ensemble Inference: Patient metrics (Glucose: ${g} mg/dL, BMI: ${b}, Age: ${a}, Tremor: ${t}) processed via feature scaling. Highest predicted concern is <strong>${
        diabetesProb >= adiposityProb && diabetesProb >= parkinsonsProb ? 'Diabetes Risk (' + diabetesProb + '%)' : 
        (adiposityProb >= parkinsonsProb ? 'Adiposity Risk (' + adiposityProb + '%)' : 'Parkinson\'s Risk (' + parkinsonsProb + '%)')
      }</strong>.`;
    }
  }

  if (runSimulationBtn) {
    runSimulationBtn.addEventListener('click', () => {
      calculateMLPredictions();
      runSimulationBtn.innerHTML = `<i class="fa-solid fa-check"></i> ML Ensemble Calculated!`;
      setTimeout(() => {
        runSimulationBtn.innerHTML = `<i class="fa-solid fa-brain"></i> Compute ML Prediction Ensemble`;
      }, 2000);
    });
  }

  updateInputDisplays();
  calculateMLPredictions();

  /* ------------------------------------------------------------------------
     5. MOBILE NAVIGATION TOGGLE
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. CONTACT FORM SUBMISSION HANDLER
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;

      formStatus.style.color = '#34d399';
      formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, ${name}! Your message has been sent. Opening email client...`;

      setTimeout(() => {
        window.location.href = `mailto:Sairohithroyal01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message)}`;
      }, 1000);
    });
  }

});
