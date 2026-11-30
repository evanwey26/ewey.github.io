// Edit facts and add your own writing here. Each array contains one string per paragraph.
window.PORTFOLIO = {
  "draft": true,
  "profile": {
    "name": "Evan Wey",
    "field": "Aerospace Engineering",
    "university": "University of South Carolina",
    "graduation": "May 2027 (expected)",
    "minor": "Mechanical Engineering",
    "gpa": "4.00 / 4.00",
    "email": "evanreedwey@gmail.com",
    "linkedin": "https://www.linkedin.com/in/evan-wey-86b314292/",
    "github": "https://github.com/evanwey26",
    "siteURL": "",
    "resume": "C:/GitHub/portfolio-site/assets/documents/ResumeEvanWeyGen.pdf",
    "headshot": "",
    "headshotAlt": "",
    "intro": ["Hello! My name is Evan and I am an Aerospace Engineering student at the University of South Carolina. I am currently working at McNair Aerospace Center as an undergraduate research assistant. I also serve as the Project Coordinator for the University of South Carolina SAMPE chapter."],
    "bio": [
  "[Your first paragraph]",
  "[Your second paragraph]"
]
  },
  "roles": [
    {
      "title": "Undergraduate Research Assistant",
      "organization": "MSMOMS Lab · University of South Carolina",
      "dates": "February 2025 – May 2027",
      "writing": ["I have worked as an undergraduate research assistant in the Multiscale Manufacturing and Mechanics of Materials and Structures Group (MSMOMS) since my sophomore year. My main project has been to develop an image generation tool used to virtually perform material tests. I have adapted this image generation tool to simulate quasistatic and dynamic testing of metals and composite materials, characterizing the effect of camera noise on image based inverse methods for determining material properties. Apart from my main project, I help with manufactring composite and metal specimens, conduct quaistatic, dynamic, and fatigue tests, and presenting my research at university-wide and state-wide symposiums."]
    },
    {
      "title": "Project Coordinator",
      "organization": "SAMPE · University of South Carolina Chapter",
      "dates": "August 2025 – May 2027",
      "writing": ["As the project coordinator for the University of South Carolina SAMPE Chapter, I lead development of all composite design competition for our chapter. In 2026, we entered the carbon fiber I-Beam competition, with 1 top 10 finish, and the composite pickleball paddle design competition. In 2027, we plan to enter every bridge competition and the pickleball paddle design competition. I lead material procurement, finite element modelling and verification, and layup and manufacturing coordination. I have also led may educational sessions in finite element modelling, composite part manufacturing, and material testing for more than 30 students, as well as organized industry tour with multiple companies in the process and materials engineering field. Our efforts led to our chapter being recognized as the 2026 SAMPE Student Chapter of the Year."]
    },
    {
      "title": "Teaching Assistant / Grader",
      "organization": "University of South Carolina",
      "dates": "August 2025 - December 2026",
      "writing": ["I was a grader for Statics (EMCH200) and Solid Mechanics (EMCH260) for 2 years. My main roles were grading quizzes and midterm exams, and I also would speak with students about solutions to assessments and general tips for success in engineering courses."]
    }
  ],
  "projects": [
    {
      "id": "inverse-methods",
      "title": "Image-based material characterization",
      "category": "Research",
      "dates": "Summer 2025",
      "tools": [
        "Python",
        "ABAQUS",
        "LS-DYNA",
        "VIC-2D"
      ],
      "visible": true,
      "featured": true,
      "includeInPDF": true,
      "role": "Research Assistant",
      "summary": [],
      "problem": [],
      "contribution": [],
      "method": [],
      "results": [],
      "limitations": [],
      "nextSteps": [],
      "figures": [],
      "links": []
    },
   {
  "id": "asc-challenge",
  "title": "ASC Student Simulation Challenge: Machine Learning-Assisted Delamination Characterization",
  "category": "Composite Simulation and Machine Learning",
  "dates": "Aug–Sep 2026",
  "tools": [
    "Abaqus/Standard",
    "Python",
    "PyTorch",
    "Principal Component Analysis",
    "Gaussian Process Regression",
    "Differential Evolution"
  ],
  "visible": true,
  "featured": true,
  "includeInPDF": true,
  "role": "Co-author and member of a two-person simulation team",
  "summary": [
    "Developed a simulation and machine-learning workflow with Zach Siwicki to characterize mixed-mode delamination in IM7/8552 carbon-fiber composites for the ASC-41 Student Simulation Challenge. The project combined finite element benchmarking, dimensionality reduction, surrogate modeling, and global inverse optimization.",
    "A neural-network surrogate trained on 60 selected simulations achieved mean held-out functional R² = 0.974916. Coupled with differential evolution, the surrogate identified fracture parameters that reproduced the supplied target response with R² = 0.974040 and a force RMSE of 9.003 N."
  ],
  "problem": [
    "Delamination can reduce a composite laminate's stiffness and load-carrying capability without producing obvious surface damage. Predicting this behavior requires fracture properties that describe the interface's resistance to opening and sliding.",
    "The challenge required reproducing benchmark mixed-mode bending responses, developing an efficient surrogate for force-displacement prediction, and identifying unknown fracture parameters from a supplied target curve. Repeated finite element simulations would make the inverse search computationally expensive, motivating a reduced-order prediction model."
  ],
  "contribution": [
    "I co-authored the final technical report with Zach Siwicki. As a two-person team, we developed and compared two-dimensional and three-dimensional delamination models, generated a parameterized simulation database, evaluated compression and surrogate-modeling approaches, and performed inverse identification of fracture properties.",
    "Our workflow connected fracture mechanics with data-driven modeling: benchmark comparisons informed the production model, cross-validation guided dimensionality reduction, and held-out prediction accuracy and deployment cost informed the surrogate selected for optimization."
  ],
  "method": [
    "Constructed two-dimensional plane-strain and three-dimensional solid mixed-mode bending models in Abaqus/Standard. Delamination propagated along a prescribed interface using the virtual crack closure technique (VCCT) and the Benzeggagh-Kenane mixed-mode fracture criterion. VCCT suited the precracked specimen and known crack path without requiring additional cohesive stiffness or strength calibration.",
    "Compared both model representations with published benchmark force-displacement curves at 20%, 50%, and 80% Mode II contribution. Selected the two-dimensional model for production because it provided the strongest benchmark agreement with substantially lower computational cost.",
    "Reconfigured the model to 40% Mode II contribution and generated 100 Latin-hypercube samples spanning Mode I fracture energy from 0.1 to 0.8 N/mm, Mode II fracture energy from 0.3 to 1.2 N/mm, and a Benzeggagh-Kenane exponent from 1.0 to 3.0. Interpolated each simulated response onto a common grid of 1,001 displacement points.",
    "Compared principal component analysis (PCA) with a sparse autoencoder for response compression. Selected 27 PCA components using explained variance and leave-one-out reconstruction criteria. Evaluated Gaussian-process and neural-network surrogates that mapped the three fracture parameters to the reduced response representation.",
    "Used maximin sampling to select training cases with broad coverage of the parameter space. Compared surrogate performance across three selection seeds and a fixed 20-case test set. Selected a neural network with two hidden layers of 48 tanh units for repeated prediction during inverse optimization.",
    "Coupled the exported PCA-neural-network surrogate with bounded differential evolution. The optimizer minimized force RMSE against the supplied target over 313 overlapping displacement samples using 72 population members and 120 generations."
  ],
  "results": [
    "Finite element benchmarking: the two-dimensional model achieved R² values of 0.932, 0.971, and 0.837 for the 20%, 50%, and 80% Mode II cases, respectively. Corresponding solver times were 165, 126, and 137 seconds using four CPU cores.",
    "Dimensionality reduction: 27 PCA components represented each 1,001-point response, providing a 37.1× reduction in output dimension while retaining 99.796% of response variance. Leave-one-out reconstruction achieved R² = 0.995007.",
    "Compression comparison: on the matched 20-case holdout, 27-component PCA achieved functional R² = 0.989950 and RMSE = 3.510 N, compared with R² = 0.979084 and RMSE = 5.063 N for the tested sparse autoencoder.",
    "Surrogate selection: the 60-case PCA-neural-network configuration achieved mean held-out functional R² = 0.974916, mean RMSE = 7.399 N, and a one-sided 97% lower confidence bound of 0.970934 across three maximin selection seeds.",
    "Prediction efficiency: the neural network required an average of 0.000561 ms per reconstructed curve under the report's warmed-up, batch-256 timing protocol, approximately 4.6× faster than the one-kernel Gaussian process at the same training budget. This is an amortized batch measurement, not a standalone prediction-time guarantee.",
    "Inverse identification: after 8,712 surrogate evaluations, differential evolution identified GIc = 0.168329 kJ/m², GIIc = 0.499616 kJ/m², and a Benzeggagh-Kenane exponent of 2.697046. The predicted target response achieved R² = 0.974040, RMSE = 9.003 N, and MAE = 7.547 N."
  ],
  "limitations": [
    "The workflow was evaluated for a specific precracked IM7/8552 mixed-mode bending configuration. Performance outside the sampled fracture-parameter ranges, specimen geometry, or selected mode mix was not established.",
    "The 80% Mode II benchmark remained sensitive to discrete crack-release timing and fixture response. The two-dimensional production model also cannot resolve widthwise crack-front variations represented by the three-dimensional model.",
    "The parameters used to generate the inverse target were not disclosed. Agreement with the target curve therefore measures response fit rather than the accuracy or uniqueness of the identified material parameters.",
    "The inverse analysis used one exported neural network and did not propagate model uncertainty into parameter confidence intervals. Different parameter combinations may produce similar responses over the target's limited displacement range.",
    "Reported inference timings exclude training, file input/output, and optimizer overhead. Results from the separate Gaussian-process Pareto study and fixed-test comparison also use different holdout protocols and should not be treated as a controlled head-to-head comparison."
  ],
  "nextSteps": [
    "Proposed extensions include evaluating the optimized parameters with an independent finite element simulation and testing the workflow against additional mode mixes or experimental responses.",
    "Further work could examine parameter identifiability and uncertainty using multiple target curves, surrogate ensembles, profile likelihoods, or Gaussian-process posterior sampling.",
    "Adaptive sampling near crack-initiation and rapid post-initiation transitions could improve local prediction accuracy while limiting additional simulation cost."
  ],
  "figures": [
    {
      "image": "assets/images/asc-benchmark-comparison.png",
      "alt": "Force-displacement comparisons between benchmark responses and two-dimensional and three-dimensional mixed-mode bending simulations.",
      "caption": [
        "Finite element benchmark comparisons at 20%, 50%, and 80% Mode II contribution. The two-dimensional model provided the preferred balance of benchmark agreement and computational cost. Source: final report, Figure 4."
      ]
    },
    {
      "image": "assets/images/asc-pca-diagnostics.png",
      "alt": "Simulation database coverage, response variation, and principal component analysis reconstruction diagnostics.",
      "caption": [
        "The 100-case database and PCA diagnostics. Twenty-seven components reduced the 1,001-point responses by 37.1× while retaining 99.796% of response variance. Source: final report, Figure 10."
      ]
    },
    {
      "image": "assets/images/asc-surrogate-comparison.png",
      "alt": "Held-out prediction accuracy, deployment latency, training coverage, and representative predicted force-displacement curves for Gaussian-process and neural-network surrogates.",
      "caption": [
        "Fixed-test surrogate comparison using the same 20 held-out cases and three maximin selection seeds. The selected 60-case neural-network configuration achieved mean functional R² = 0.974916. Source: final report, Figure 13."
      ]
    },
    {
      "image": "assets/images/asc-inverse-identification.png",
      "alt": "Target and optimized force-displacement curves, residuals, differential-evolution convergence, and identified fracture parameters.",
      "caption": [
        "Surrogate-assisted inverse identification using differential evolution. The optimized response matched the supplied target with R² = 0.974040 and RMSE = 9.003 N after 8,712 surrogate evaluations. Source: final report, Figure 14."
      ]
    }
  ],
  "links": [
    {
      "label": "Final technical report (PDF)",
      "url": "assets/documents/asc-challenge-report.pdf"
    }
  ]
},
    {
      "id": "sampe",
      "title": "SAMPE composite competitions",
      "category": "Manufacturing",
      "dates": "Aug 2025–present",
      "tools": [
        "Composite layup",
        "Tooling",
        "ABAQUS",
        "Fusion 360"
      ],
      "visible": true,
      "featured": false,
      "includeInPDF": false,
      "role": "",
      "summary": [],
      "problem": [],
      "contribution": [],
      "method": [],
      "results": [],
      "limitations": [],
      "nextSteps": [],
      "figures": [],
      "links": []
    },
    {
      "id": "senior-design",
      "title": "Medical delivery UAV · senior design",
      "category": "Aircraft design",
      "dates": "2026–2027",
      "tools": [
        "XFLR5",
        "JavaFoil",
        "Excel",
        "Fusion 360"
      ],
      "visible": true,
      "featured": false,
      "includeInPDF": false,
      "role": "",
      "summary": [],
      "problem": [],
      "contribution": [],
      "method": [],
      "results": [],
      "limitations": [],
      "nextSteps": [],
      "figures": [],
      "links": []
    },
    {
      "id": "swarm",
      "title": "S.W.A.R.M. autonomous UAV framework",
      "category": "Software",
      "dates": "Oct 2026",
      "tools": [
        "Python",
        "PyBullet",
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "visible": true,
      "featured": false,
      "includeInPDF": false,
      "role": "",
      "summary": [],
      "problem": [],
      "contribution": [],
      "method": [],
      "results": [],
      "limitations": [],
      "nextSteps": [],
      "figures": [],
      "links": []
    },
    {
      "id": "telemetry",
      "title": "Real-time flight telemetry",
      "category": "Instrumentation",
      "dates": "",
      "tools": [
        "Arduino",
        "C++",
        "Sensors"
      ],
      "visible": true,
      "featured": false,
      "includeInPDF": false,
      "role": "",
      "summary": [],
      "problem": [],
      "contribution": [],
      "method": [],
      "results": [],
      "limitations": [],
      "nextSteps": [],
      "figures": [],
      "links": []
    },
    {
      "id": "winglets",
      "title": "UAV winglet aerodynamics",
      "category": "Aircraft design",
      "dates": "Oct–Dec 2025",
      "tools": [
        "Creo",
        "ANSYS Fluent"
      ],
      "visible": true,
      "featured": false,
      "includeInPDF": false,
      "role": "",
      "summary": [],
      "problem": [],
      "contribution": [],
      "method": [],
      "results": [],
      "limitations": [],
      "nextSteps": [],
      "figures": [],
      "links": []
    }
  ],
  "insights": [
    {
      "title": "Key Insight 1",
      "statement": [],
      "reflection": [],
      "classroom": {
        "title": "",
        "context": "",
        "file": "",
        "image": "",
        "alt": "",
        "caption": []
      },
      "beyond": {
        "title": "",
        "context": "",
        "file": "",
        "image": "",
        "alt": "",
        "caption": []
      }
    },
    {
      "title": "Key Insight 2",
      "statement": [],
      "reflection": [],
      "classroom": {
        "title": "",
        "context": "",
        "file": "",
        "image": "",
        "alt": "",
        "caption": []
      },
      "beyond": {
        "title": "",
        "context": "",
        "file": "",
        "image": "",
        "alt": "",
        "caption": []
      }
    },
    {
      "title": "Key Insight 3",
      "statement": [],
      "reflection": [],
      "classroom": {
        "title": "",
        "context": "",
        "file": "",
        "image": "",
        "alt": "",
        "caption": []
      },
      "beyond": {
        "title": "",
        "context": "",
        "file": "",
        "image": "",
        "alt": "",
        "caption": []
      }
    }
  ],
  "leadership": {
    "title": "Leadership",
    "problem": [],
    "recommendations": [],
    "implementation": [],
    "evaluation": [],
    "references": []
  }
};
