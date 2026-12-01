window.EDUCATION = [
  {
    institution: 'ETH Zurich',
    title: 'MSc Data Science',
    dates: '2025–2028 · In progress',
    note: 'Minor in Neural Information Processing.',
    coursework: [
      {
        topic: 'Maths',
        courses: ['High-Dimensional Statistics']
      },
      {
        topic: 'Computer science',
        courses: [
          'Advanced Machine Learning',
          'Probabilistic Artificial Intelligence',
          'Algorithmic Foundations of Data Science',
          'Big Data',
          'Large-Scale AI Engineering'
        ]
      },
      {
        topic: 'Neuroscience',
        courses: ['Introduction to Neuroinformatics', 'Translational Neuromodeling']
      }
    ]
  },
  {
    institution: 'EPFL',
    title: 'BSc Computer Science',
    dates: '2022–2025',
    note: 'Including a computer science exchange at the University of Sydney.',
    coursework: [
      {
        topic: 'Maths',
        courses: [
          'Analysis I',
          'Analysis II',
          'Analysis III',
          'Analysis IV',
          'Linear Algebra',
          'Probability and Statistics',
          'Stochastic Processes'
        ]
      },
      {
        topic: 'Computer science',
        courses: [
          'Introduction to Programming',
          'Object-Oriented Programming',
          'Software Construction',
          'Algorithms I',
          'Computer Systems',
          'Advanced Information, Computation, Communication I',
          'Advanced Information, Computation, Communication II',
          'Introduction to Machine Learning',
          'Artificial Intelligence',
          'Signal Processing'
        ]
      },
      {
        topic: 'Physics',
        courses: ['Mechanics', 'General Physics: Electromagnetism', 'Introduction to Bioelectronics']
      },
      {
        topic: 'Neuroscience',
        courses: ['Introduction to Neurobiology', 'Behavioral and Cognitive Neuroscience']
      }
    ]
  }
];

window.PORTFOLIO = {
  neuro: {
    title: 'Neuroscience', accent: '#d3aec9',
    projects: [
      {title:'Neural decoding & spiking representations',year:'2026',context:'Research internship · Institute of Neuroinformatics',description:'Worked with high-dimensional neural spike data from a primate grasping dataset to decode continuous movement.',details:['Benchmarked temporal decoders for continuous kinematics.','Evaluated a spiking autoencoder trained with Differentiated Target Propagation against PCA and raw features.'],tools:'Neural data · Spiking autoencoders · Temporal decoding'},
      {title:'Generative EEG embeddings',year:'2026',context:'Research project · ETH Zurich',description:'Used model parameters to study muscarinic neuromodulation of the mismatch-negativity circuit.',details:['Applied Bayesian dynamic causal modelling to EEG event-related potentials.','Used the inferred parameters to build an individual-level classifier.'],tools:'EEG · Dynamic causal modelling · Bayesian inference'},
      {title:'FaceAge',year:'2024',context:'Psychology lab · University of Sydney',description:'Decoded age-related information from EEG and compared neural and vision-model representations over time.',details:['Aligned EEG preprocessing and epochs with behavioural metadata, then used block-aware cross-validation for time-resolved decoding to reduce leakage.','Compared cohort-averaged neural dissimilarity matrices with CORnet-style vision models using permutation-based representational similarity analysis.'],tools:'MATLAB · EEGLAB · RSA · Parallel computing'},
      {title:'Brain Explorer',year:'2026',context:'Personal',description:'A 3D atlas connecting brain anatomy with region functions, learning mechanisms, and linked scientific literature.',tools:'JavaScript · Three.js · Scientific visualization',links:[{label:'Explore the atlas',url:'https://lacha25.github.io/brain-explorer/'},{label:'Source code',url:'https://github.com/lacha25/brain-explorer'}]}
    ]
  },
  serious: {
    title: 'Engineering', accent: '#b9dbd6',
    projects: [
      {title:'Flow Matching Neural Processes for Weather Downscaling',year:'2026 · ongoing',context:'ETH Zurich',description:'Investigating probabilistic weather downscaling with Flow Matching Neural Processes and their ability to generalise to unseen geographical regions.',details:['Adapting the RainShift benchmark for station-level predictions, using ERA5 grids as inputs and GHCNh observations as targets.','Comparing flow-based, Transformer, and convolutional neural processes for calibration, spatial realism, and consistency under geographical shift.'],tools:'Flow matching · Neural processes · Probabilistic modelling · ERA5'},
      {title:'AI Scientist Harness & Benchmark',year:'2026 · ongoing',context:'ETH Zurich',description:'Developing an agent harness for the mechanical engineering department, with an exam-based evaluation pipeline.',tools:'AI agents · Evaluation · Research tooling'},
      {title:'Polymarket',context:'Personal',description:'A research project analysing Polymarket prediction markets and testing trading strategies in simulation.',details:['Processed price and order-book events through an asynchronous event queue.','Modelled limit-order fills, trading fees, and spreads in a simulated broker.'],tools:'Python · asyncio · WebSockets · NumPy'},
      {title:'Gipfelsturm LLM Training Challenge',year:'2026',context:'ETH Zurich · CSCS',description:'Explored the trade-offs of training 125M–8B parameter models with Megatron-LM under a 30-minute compute budget.',details:['Compared microbatch sizes, numerical precision, dataloader workers, and gradient checkpointing.','Used Chinchilla scaling laws to reason about compute allocation.'],tools:'Megatron-LM · Distributed training · Benchmarking'},
      {title:'Brain age prediction from MRI',year:'2025',context:'ETH Zurich · Advanced Machine Learning',description:'Built an ensemble regression pipeline to predict age from brain MRI features.',details:['Combined missing-value imputation, PCA and Isolation Forest outlier filtering, and correlation-based feature selection.','Stacked support-vector regression and tree-based models, with cross-validation to compare predictive performance.'],tools:'Python · scikit-learn · XGBoost · CatBoost'},
      {title:'Mitral valve segmentation',year:'2025',context:'ETH Zurich · Advanced Machine Learning',description:'A frame-by-frame pipeline for segmenting the mitral valve in cardiac videos.',details:['Implemented a U-Net with a ResNet-18 encoder, using Dice and binary cross-entropy losses.','Oversampled expert-labelled frames and tuned the mask threshold using IoU on held-out expert videos.'],tools:'Python · PyTorch · OpenCV · Segmentation Models PyTorch',links:[{label:'Source code',url:'https://github.com/lacha25/AML_task2'}]},
      {title:'Alpine Guard',year:'2025',context:'A team prototype · Swiss AI Hackathon',description:'Exploring Swiss glaciers and estimating risk. I contributed to the Python backend and machine learning risk-model pipeline.',tools:'Python · FastAPI · scikit-learn · Geospatial data',links:[{label:'View the project',url:'https://github.com/eliemada/swiss-ai-hackathon-25'}]},
      {title:'Image filesystem',year:'2024',context:'EPFL',description:'An image store built around a custom .imgfs format, with command-line and HTTP interfaces.',details:['Used a versioned header and fixed metadata table with SHA-256 deduplication and thumbnail generation on demand.','Served concurrent HTTP requests using sockets, pthreads, and mutex-protected shared state.'],tools:'libvips · OpenSSL · pthreads · HTTP'},
      {title:'Fashion-MNIST classification',year:'2024',context:'EPFL · 2nd out of 133',description:'Compared CNNs, multilayer perceptrons, and Vision Transformers with data augmentation and architecture and optimizer sweeps.',tools:'Deep learning · Image classification · Model selection'},
      {title:'Live aircraft tracking',year:'2023',context:'A collaborative project · EPFL',description:'Decoding ADS-B aircraft broadcasts and displaying aircraft positions and trajectories on an interactive map.',tools:'Java · JavaFX · Signal processing',links:[{label:'View the project',url:'https://github.com/lacha25/flight-tracker-'}]}
    ]
  },
  fun: {
    title: 'Playground', accent: '#beb9e7',
    projects: [
      {title:'PokerLens',year:'2026',context:'Personal',description:'A local desktop app that reads Texas Hold’em cards from the screen and calculates showdown odds against random opponents.',details:['Combined template matching and local OCR for card recognition, with manual corrections and live tracking.','Integrated OMPEval through a native C++ adapter for exact enumeration and Monte Carlo simulation, keeping calculations off the UI thread.'],tools:'Python · PySide6 · C++ · OpenCV · Tesseract OCR'},
      {title:'PubCrawl — Crawl App',year:'2024',context:'A team hackathon build',description:'A mobile app for planning a pub crawl, with an interactive map and directions between stops. I contributed to the map and route interface.',tools:'TypeScript · React Native · Expo',links:[{label:'View the project',url:'https://github.com/Crawl-App/app-frontend'}]},
      {title:'RunMap',year:'2026',context:'Personal',description:'A transit planner that compares walking and running connections while respecting vehicle timetables, with an interactive map and a Google Maps companion extension.',tools:'Python · JavaScript · Google Routes API',links:[{label:'View the project',url:'https://github.com/lacha25/Running-Routes'}]},
      {title:'wAI',year:'2025',context:'Personal',description:'A local tool for exploring sentiment, response times, and conversation patterns in Instagram message exports, using rule-based metrics and confidence indicators.',tools:'Python · Streamlit'},
      {title:'Cooking',year:'2025',context:'Personal',description:'A personal recipe manager for keeping recipes, cooking ideas, and techniques together, with a chat-based culinary assistant.',tools:'JavaScript · React · Node.js · Express'},
      {title:'Moment',year:'2023',context:'Personal',description:'Co-designing and developing a productivity app that rewards completed work blocks in-game to help build a regular work habit.',tools:'Kotlin · Jetpack Compose'},
      {title:'Cucumber Jump',year:'2023',context:'Personal',description:'A 2D mobile game where you rotate a cucumber through randomly assembled obstacle courses, collect coins, and unlock skins.',tools:'C# · Unity · 2D physics'}
    ]
  }
};
