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
      "title": "Mechanical Engineer Co-Op",
      "organization": "Elite Tool and Design",
      "dates": "January 2027 – May 2027",
      "writing": ["Temp"]
    },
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
      "title": "SAMPE student competitions",
      "category": "Composite Manufacturing and Modeling",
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
  "title": "S.W.A.R.M. Autonomous Drone Delivery — Palmetto Hacks Winner",
  "category": "Autonomous Systems and Software",
  "dates": "Oct 2026",
  "tools": [
    "Python",
    "PyBullet",
    "HTML",
    "CSS",
    "JavaScript",
    "Autodesk Fusion 360",
    "OpenStreetMap"
  ],
  "visible": true,
  "featured": true,
  "includeInPDF": true,
  "role": "Consumer-facing web application development and initial business planning",
  "contribution": [
    "I developed the consumer-facing web application using HTML, CSS, and JavaScript. The interface displayed simulated drone geolocation on a Columbia-based map and an estimated delivery countdown, giving users a visual way to follow delivery progress.",
    "I also developed the initial business plan, outlining the target customers, delivery-service concept, and proposed revenue structure. This connected the team's technical demonstrations to a potential commercial application."
  ],
  "summary": [
    "Won first overall at USC's Palmetto Hacks competition with S.W.A.R.M. — Smart Warehouse-to-site Aerial Response Mobility. Our team developed a drone-delivery concept supported by a browser-based delivery demonstration, a Python flight simulator, and a conceptual aircraft design.",
    "The project connected customer-facing delivery tracking with engineering simulations of waypoint navigation, obstacle avoidance, and environmental disturbances. The presentation also outlined a future flight-control architecture using ArduCopter, MAVLink, and a Pixhawk 6C flight controller."
  ],
  "problem": [
    "Urgent delivery of a single small package can require substantial driver time, vehicle capacity, and dispatch effort. Our concept explored how aerial delivery could serve qualifying short-notice orders while giving fulfillment staff and recipients visibility into mission progress.",
    "The technical challenge was to demonstrate both the delivery service and the aircraft behavior behind it. This required a clear tracking interface, a way to investigate flight behavior before physical deployment, and a proposed connection between mission-management software and flight-control hardware."
  ],
  "contribution": [
    "I contributed to the Python simulation and weather-aware obstacle-detection work, helping represent autonomous UAV behavior in a three-dimensional PyBullet environment. I also contributed to the web interface for visualizing simulated UAV location and delivery status.",
    "Working with my teammates, I helped connect the engineering demonstrations to the broader delivery-service concept presented to the judges. The team combined software development, flight simulation, conceptual aircraft design, and a proposed operating model."
  ],
  "method": [
    "Developed a browser-based delivery demonstration using HTML, CSS, and JavaScript. The interface used OpenStreetMap map data to display simulated UAV movement around Columbia, South Carolina, with delivery-status updates and an estimated delivery countdown.",
    "Included a 30-second package-preparation delay and multiple delivery demonstrations to communicate the sequence from order preparation through simulated flight.",
    "Developed a four-rotor flight simulator in Python using PyBullet. The simulator incorporated waypoint navigation, flight stabilization, and depth-camera obstacle avoidance.",
    "Represented environmental disturbances including wind, turbulence, rain loading, and motor-response delay. The presentation described using historical weather information aligned with NOAA monthly averages to represent Columbia's climate.",
    "Recorded simulation telemetry and supported MP4 output with diagnostic graphs for thrust, weather forces, and controller response. Compared visualizations under nominal and applied-weather conditions.",
    "Presented a Fusion 360 aircraft concept showing the quadrotor layout and payload arrangement. Selected candidate propulsion, sensing, computing, and telemetry components to outline a potential hardware implementation.",
    "Outlined a flight-control architecture in which Python mission-processing software would validate routes and exchange waypoint commands through MAVLink with ArduCopter flight software. Software-in-the-loop simulation was presented as a step toward eventual hardware integration."
  ],
  "results": [
    "Competition outcome: earned first overall at USC's Palmetto Hacks competition.",
    "Delivery-interface demonstration: presented simulated UAV movement, delivery timing, and package-preparation status on a Columbia-based map.",
    "Flight-simulation capability: developed a framework for investigating waypoint navigation, stabilization, obstacle avoidance, and responses to modeled weather disturbances.",
    "Engineering visualization: presented nominal and applied-weather flight views showing the aircraft, payload, thrust, weight, and environmental effects.",
    "System concept: combined the software demonstrations with an aircraft CAD model, candidate hardware selection, and a proposed mission-to-flight-control architecture."
  ],
  "limitations": [
    "The demonstrated delivery tracking used simulated movement. It should not be interpreted as live GPS tracking from a deployed aircraft.",
    "Simulation behavior does not establish real-world flight performance. Physical flight testing, payload capability, endurance, and delivery reliability were not established by the supplied presentation.",
    "The presentation does not provide quantitative benchmarks for obstacle-avoidance success, tracking error, disturbance rejection, or mission completion rate.",
    "The PyBullet simulator, browser demonstration, and proposed ArduCopter architecture represent different parts of the project. Their inclusion does not establish a fully integrated, end-to-end autonomous flight system.",
    "The aircraft design, component selection, and business model describe a proposed implementation. Their inclusion does not demonstrate completed hardware qualification or validated operating economics."
  ],
  "nextSteps": [
    "Proposed follow-up work includes connecting the delivery interface to a shared telemetry source so that displayed position, mission state, and diagnostics reflect the same simulated aircraft.",
    "Establish repeatable simulation scenarios and measure waypoint-tracking error, obstacle clearance, mission completion rate, and controller response under defined disturbances.",
    "Evaluate the mission-management interface with ArduCopter software-in-the-loop before progressing to hardware integration.",
    "Refine aircraft mass, propulsion, battery, and payload estimates, then compare predicted performance with controlled hardware measurements."
  ],
  "figures": [
    {
      "image": "assets/images/swarm-aircraft-concept.png",
      "alt": "Conceptual quadrotor delivery aircraft with a centrally mounted package, landing gear, and onboard components.",
      "caption": [
        "Fusion 360 aircraft concept from presentation slide 6, showing the proposed quadrotor configuration and payload arrangement."
      ]
    },
    {
      "image": "assets/images/swarm-nominal-flight.png",
      "alt": "Nominal-condition drone simulation showing the aircraft, symbolic payload, wind indicators, thrust vector, and weight vector.",
      "caption": [
        "Nominal flight visualization from presentation slide 9. The view displays the simulated aircraft and the forces used to interpret its behavior."
      ]
    },
    {
      "image": "assets/images/swarm-weather-flight.png",
      "alt": "Drone simulation under applied weather, showing an inclined aircraft, rain indicators, wind, thrust, and weight.",
      "caption": [
        "Applied-weather visualization from presentation slide 9, illustrating the simulated aircraft's attitude alongside environmental and force indicators."
      ]
    }
  ],
  "links": [
    {
      "label": "Project repository on GitHub",
      "url": "https://github.com/ethanpsmith/drone"
    },
    {
      "label": "Final presentation (PDF)",
      "url": "assets/documents/swarm-presentation.pdf"
    }
  ]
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
  "title": "Winglet Design Optimization for a Small UAV",
  "category": "Aerodynamic Design and CFD",
  "dates": "Oct–Dec 2025",
  "tools": [
    "Creo Parametric",
    "ANSYS Fluent",
    "Computational Fluid Dynamics",
    "Spalart–Allmaras Turbulence Model",
    "Q-Criterion Visualization"
  ],
  "visible": true,
  "featured": false,
  "includeInPDF": false,
  "role": "Team lead; winglet geometry development and aerodynamic analysis",
  "summary": [
    "Investigated how winglet height and cant angle influence the aerodynamic performance of a small UAV wing. Five winglet configurations were modeled in Creo Parametric and evaluated against a baseline NACA 0012 wing using computational fluid dynamics in ANSYS Fluent.",
    "Selected a 0.12 m winglet with a 45° cant angle as the strongest overall configuration among the designs tested. It achieved a lift-to-drag ratio of 14.86 and a 4.99% reduction in computed drag coefficient relative to the baseline at the specified operating condition."
  ],
  "problem": [
    "Wingtip vortices contribute to the aerodynamic losses of finite wings. Winglets can improve performance, but their added surface area and orientation introduce competing effects on lift and drag. The project investigated which combination of winglet height and cant angle provided the most favorable aerodynamic tradeoff within a prescribed design space.",
    "The baseline wing used a NACA 0012 airfoil with a 0.20 m chord, 1.20 m span, and aspect ratio of 6. Five winglet configurations explored heights of 0.06, 0.09, and 0.12 m and cant angles of 45°, 60°, and 75°. Sweep, toe angle, and blend radius were held at 30°, 0°, and 10% of chord, respectively."
  ],
  "contribution": [
    "As team lead, I coordinated the project and developed the winglet geometry in Creo Parametric. I also performed all of the CFD analysis and interpretation of lift, drag, and flow-field results. Finally, I collaborated in writing a final report, which we received a 120/100 on for our final project.",
    "Working with Bernard Diego Green and Hugo Luck, I helped compare the candidate configurations, assess their aerodynamic tradeoffs, and document the methodology and design recommendation in the final report."
  ],
  "method": [
    "Imported a NACA 0012 airfoil profile into Creo Parametric and constructed a half-span baseline wing for a symmetry-based simulation. Created five winglet variants by sweeping the airfoil section along paths defining the selected heights and cant angles, then exported the geometries as STEP files.",
    "Built a half-cylindrical computational wind-tunnel domain around each configuration. Rotated the wing to a 6° angle of attack and subtracted its volume from the enclosure to define the fluid region.",
    "Generated meshes with a global maximum element size of 0.10 m and additional refinement near the leading edge. The baseline mesh contained approximately 470,284 elements; winglet cases required additional elements because of their geometric complexity.",
    "Applied a symmetry condition at the wing-root plane, a velocity inlet of 14.7 m/s, a downstream pressure outlet, and no-slip conditions on the wing and outer tunnel walls. Specified air density as 1.225 kg/m³ and dynamic viscosity as 1.7894 × 10⁻⁵ kg/(m·s).",
    "Used the Spalart–Allmaras turbulence model and monitored lift and drag coefficients over 100 solver iterations for each case. Compared configurations using lift coefficient, drag coefficient, lift-to-drag ratio, and percentage drag reduction relative to the baseline.",
    "Used Q-criterion flow visualizations to compare vortical structures for the baseline and selected winglet configurations. Considered the resulting flow patterns alongside the force-coefficient comparisons when interpreting performance."
  ],
  "results": [
    "The 0.12 m winglets produced the largest reductions in computed drag coefficient: 4.99% for the 45° cant configuration and 5.07% for the 75° cant configuration.",
    "The 0.09 m winglet with a 60° cant angle achieved a smaller drag reduction of 1.62%. The 0.06 m winglet with a 75° cant angle increased drag relative to the baseline, demonstrating that adding a winglet did not guarantee a drag benefit.",
    "The 45° cant, 0.12 m winglet achieved the highest lift-to-drag ratio of the five candidates at 14.86. It was selected over the 75° cant, 0.12 m design because its overall aerodynamic efficiency was higher despite its slightly smaller drag reduction.",
    "All five winglet configurations increased lift-to-drag ratio relative to the baseline under the simulated conditions. Within the tested design space, the taller winglets provided the strongest drag reductions, while the selected shallower-cant design provided the best combined lift and drag performance."
  ],
  "limitations": [
    "The recommendation applies to five discrete candidate geometries at a single angle of attack and freestream velocity. It does not establish a global optimum or demonstrate performance across the UAV's flight envelope.",
    "The report documents coefficient histories over 100 iterations but does not include a formal mesh-independence study, detailed residual-based convergence assessment, or experimental validation. The reported improvements should therefore be interpreted as comparative CFD predictions.",
    "The comparisons were performed at a fixed angle of attack rather than matched lift. The reported drag reductions describe changes in the computed drag coefficient and do not isolate induced drag from other drag contributions.",
    "The computational enclosure used no-slip outer walls, so sensitivity to tunnel-wall placement and confinement remains a consideration.",
    "Structural loading, wing-root bending moment, added mass, manufacturing complexity, and aeroelastic effects were outside the reported aerodynamic comparison. These factors could influence the preferred design for a flight-ready aircraft."
  ],
  "nextSteps": [
    "Proposed follow-up work includes mesh refinement, a longer convergence assessment, and sensitivity checks for domain size and outer-boundary treatment.",
    "Evaluate the leading candidates over multiple angles of attack and airspeeds, including matched-lift comparisons, to determine whether the observed efficiency benefits persist across operating conditions.",
    "Expand the geometry study around the selected configuration and investigate sweep, toe angle, and blend radius rather than keeping them fixed.",
    "Compare aerodynamic benefits with added mass, structural loads, and manufacturing requirements, then validate the leading design through physical testing."
  ],
  "figures": [
    {
      "image": "assets/images/winglet-geometry.png",
      "alt": "Winglet geometry investigated in parametric design.",
      "caption": [
        "Creo Parametric geometry shown in the report's Methodology section."
      ]
    },
    {
      "image": "assets/images/winglet-drag-reduction.png",
      "alt": "Drag reduction relative to the baseline for the tested winglet configurations.",
      "caption": [
        "Drag-reduction comparison from Results Section B. The 0.12 m winglets achieved reductions of 4.99% at 45° cant and 5.07% at 75° cant."
      ]
    },
    {
      "image": "assets/images/winglet-lift-to-drag.png",
      "alt": "Lift-to-drag ratios for the baseline and tested winglet configurations.",
      "caption": [
        "Lift-to-drag comparison from Results Section C. The 45° cant, 0.12 m winglet achieved the highest ratio at 14.86."
      ]
    },
    {
      "image": "assets/images/winglet-q-criterion.png",
      "alt": "Q-criterion comparison showing the baseline, 45CA12H, and 75CA06H configurations from left to right.",
      "caption": [
        "Q-criterion visualization from Results Section D. From left to right: baseline wing, 45° cant with 0.12 m height, and 75° cant with 0.06 m height."
      ]
    }
  ],
  "links": [
    {
      "label": "Final winglet design report (PDF)",
      "url": "assets/documents/winglet-design.pdf"
    }
  ]
},
{
  "id": "smith-machine-cad",
  "title": "Smith Machine CAD Assembly and Static Analysis",
  "category": "Mechanical Design and Structural Analysis",
  "dates": "Spring 2024",
  "tools": [
    "Creo Parametric",
    "Parametric CAD",
    "Assembly Constraints",
    "Static Structural Analysis",
    "Engineering Drawings"
  ],
  "visible": true,
  "featured": false,
  "includeInPDF": false,
  "role": "Team lead; full CAD assembly, half of the static analysis, and presentation development",
  "summary": [
    "Led an Introduction to CAD final project modeling a Smith machine in Creo Parametric. The project combined component modeling, mechanical assembly, motion demonstrations, engineering drawings, and component-level static analysis.",
    "I created the full CAD assembly, completed half of the static analysis, and helped develop the final presentation. The completed model demonstrated guided bar movement and rotating locking clips while supporting an introductory evaluation of structural response."
  ],
  "problem": [
    "A Smith machine guides a weightlifting bar along two rails and uses rotating clips to engage support pins at different heights. Representing this mechanism required compatible component geometry and assembly constraints that preserved the intended movement.",
    "The project required combining the frame, bar, and locking components into a functional CAD assembly, demonstrating their motion, and examining stresses and displacements under selected loading conditions."
  ],
  "contribution": [
    "As team lead, I coordinated the team's work and created the full Smith machine CAD assembly in Creo Parametric. I brought the component models together and established the relationships needed to represent the assembled mechanism.",
    "I completed half of the project's static analysis and helped prepare the final presentation, which documented component creation, assembly constraints, motion demonstrations, and structural-analysis results."
  ],
  "method": [
    "Developed component geometry using sketch-based features, extrusions, rounds, and patterns. The presentation documented the construction of the bar, supporting frame, and locking clips, together with their engineering drawing views.",
    "Matched the clip's inner rounded surface to the frame's support-pin radius to represent the locking interface.",
    "Created the complete assembly using cylinder constraints for the bar and pin constraints for the clips. Prepared assembled and exploded views to communicate the component arrangement.",
    "Demonstrated bar movement and clip rotation to show how the assembly constraints represented the machine's intended operation.",
    "Performed static analyses separately for the bar, frame, and clip components using assigned loads and constraints. Reviewed stress and displacement visualizations to examine the response of each modeled part.",
    "Resolved incomplete-constraint issues encountered during simulation setup so that the component analyses could run."
  ],
  "results": [
    "Completed a full CAD assembly representing the Smith machine's frame, guided bar, and rotating locking clips.",
    "Produced assembled and exploded views, component drawing views, and motion demonstrations showing bar movement and clip rotation.",
    "Generated component-level structural results, including bar von Mises stress, frame displacement, and principal-stress visualizations.",
    "Completed the project presentation documenting the modeling sequence, assembly behavior, analysis setup, and challenges encountered during simulation."
  ],
  "limitations": [
    "The static analyses treated components separately rather than evaluating load transfer through a complete assembly with interacting contacts.",
    "Results depend on the selected loads, material assignments, and constraints. They do not establish a verified load rating or demonstrate the safety of a manufactured machine.",
    "The presentation does not document a mesh-convergence study, physical validation, or a systematic factor-of-safety assessment.",
    "The motion demonstrations illustrate the modeled mechanism but do not establish performance under dynamic lifting, impact, fatigue, or wear."
  ],
  "nextSteps": [
    "Proposed improvements include analyzing the complete assembly with contact interactions and load transfer between the bar, locking clips, support pins, and frame.",
    "Document loading assumptions and material properties more fully, refine the mesh around critical features, and compare selected simulation results with hand calculations.",
    "Evaluate additional loading positions and asymmetric loads, then assess yielding, deflection, fatigue, and stability against defined design requirements."
  ],
  "figures": [
    {
      "image": "assets/images/smith-machine-assembly.jpg",
      "alt": "Complete Smith machine CAD assembly showing the supporting frame, guide rails, bar, and locking components.",
      "caption": [
        "Full Smith machine assembly created in Creo Parametric. Image from presentation slide 9."
      ]
    },
    {
      "image": "assets/images/smith-machine-exploded.png",
      "alt": "Exploded Smith machine CAD view with the bar and locking components separated from the supporting frame.",
      "caption": [
        "Exploded view showing the relationship between the frame, bar, and locking components. Image from presentation slide 9."
      ]
    },
    {
      "image": "assets/images/smith-machine-bar-analysis.jpg",
      "alt": "Bar-component static-analysis results showing von Mises stress contours and principal-stress vectors.",
      "caption": [
        "Bar-component structural results under the assigned loading and constraints. Image from presentation slide 13."
      ]
    },
    {
      "image": "assets/images/smith-machine-frame-analysis.jpg",
      "alt": "Smith machine frame static-analysis results showing displacement magnitude and principal-stress vectors.",
      "caption": [
        "Frame displacement and principal-stress results from the component-level analysis. Image from presentation slide 15."
      ]
    }
  ],
  "links": [
    {
      "label": "Final CAD project presentation (PDF)",
      "url": "assets/documents/smith-machine-presentation.pdf"
    }
  ]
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
