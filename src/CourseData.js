// export const courseData = {
//   courses: [
//     // --------------------------- New Biology Course ---------------------------
//     {
//       id: "1",
//       title: "Introduction to Biology",
//       description: "Biology is the science of life. It studies living things, how they grow, survive, and interact with the environment.",
//       category: "Science",
//       icon: "🧬",
//       modules: [
//         {
//           id: "1",
//           title: "Biology Basics",
//           topics: [
//             {
//               id: "1",
//               title: "What is Biology?",
//               completed: false,
//               content: {
//                 main: "Biology is the scientific study of life and living organisms, including their structure, function, growth, evolution, distribution, and taxonomy.",
//                 sections: [
//                   {
//                     title: "Why Study Biology?",
//                     content: "Biology helps us understand the fundamental processes of life, from microscopic cells to complex ecosystems. It explains how our bodies work, how diseases spread, and how we can protect our environment.",
//                     video: "https://www.youtube.com/watch?v=wENh2VprZug",
//                     image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmlvbG9neXxlbnwwfHwwfHx8MA%3D%3D",
//                   },
//                   {
//                     title: "Major Branches of Biology",
//                     content: "• Botany: Study of plants\n• Zoology: Study of animals\n• Microbiology: Study of microorganisms\n• Genetics: Study of heredity and variation\n• Ecology: Study of organisms and their environment\n• Anatomy: Study of body structure\n• Physiology: Study of body functions",
//                     video: "https://www.youtube.com/watch?v=9j59GkZ0tIY",
//                     image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJpb2xvZ3klMjBicmFuY2hlc3xlbnwwfHwwfHx8MA%3D%3D",
//                   },
//                   {
//                     title: "Characteristics of Living Organisms",
//                     content: "All living things share these characteristics:\n• Cellular organization\n• Reproduction\n• Metabolism\n• Homeostasis\n• Heredity\n• Response to stimuli\n• Growth and development\n• Adaptation through evolution",
//                     video: "https://www.youtube.com/watch?v=2D5eLQyqM0Y",
//                     image: "https://images.unsplash.com/photo-1414609245224-afa02f1db3e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGl2aW5nJTIwb3JnYW5pc21zfGVufDB8fDB8fHww",
//                   },
//                 ],
//               },
//             },
//             // {
//             //   id: "2",
//             //   title: "Human Respiratory System",
//             //   completed: false,
//             //   content: {
//             //     main: "The human respiratory system is a biological system consisting of specific organs and structures used for gas exchange in humans.",
//             //     sections: [
//             //       {
//             //         title: "Structure of Respiratory System",
//             //         content: "The respiratory system includes:\n• Nose and nasal cavity\n• Pharynx (throat)\n• Larynx (voice box)\n• Trachea (windpipe)\n• Bronchi and bronchioles\n• Alveoli (air sacs)\n• Lungs and diaphragm",
//             //         video: "https://www.youtube.com/watch?v=8NUxvJS-_0k",
//             //         image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzcGlyYXRvcnklMjBzeXN0ZW18ZW58MHx8MHx8fDA%3D",
//             //       },
//             //       {
//             //         title: "Gaseous Exchange Process",
//             //         content: "Gaseous exchange occurs in the alveoli through diffusion:\n• Oxygen from inhaled air diffuses into blood capillaries\n• Carbon dioxide from blood diffuses into alveoli\n• Hemoglobin in red blood cells carries oxygen\n• The diaphragm and intercostal muscles control breathing",
//             //         video: "https://www.youtube.com/watch?v=0gFcC0a8pW0",
//             //         image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWx2ZW9saXxlbnwwfHwwfHx8MA%3D%3D",
//             //       },
//             //       {
//             //         title: "Breathing Mechanism",
//             //         content: "Inhalation:\n• Diaphragm contracts and moves down\n• Rib cage expands\n• Lung volume increases\n• Air rushes in\n\nExhalation:\n• Diaphragm relaxes and moves up\n• Rib cage contracts\n• Lung volume decreases\n• Air is pushed out",
//             //         video: "https://www.youtube.com/watch?v=9fxm85Fy4sQ",
//             //         image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YnJlYXRoaW5nfGVufDB8fDB8fHww",
//             //       },
//             //     ],
//             //   },
//             // },
//             // {
//             //   id: "3",
//             //   title: "Blood and Transport System",
//             //   completed: false,
//             //   content: {
//             //     main: "The circulatory system transports oxygen, nutrients, hormones, and waste products throughout the body using blood as the medium.",
//             //     sections: [
//             //       {
//             //         title: "Components of Blood",
//             //         content: "Blood consists of:\n• Red Blood Cells (RBCs): Carry oxygen using hemoglobin\n• White Blood Cells (WBCs): Fight infections\n• Platelets: Help in blood clotting\n• Plasma: Liquid component carrying nutrients and waste",
//             //         video: "https://www.youtube.com/watch?v=5MAmqFgQ1Kw",
//             //         image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ymxvb2QlMjBjZWxsc3xlbnwwfHwwfHx8MA%3D%3D",
//             //       },
//             //       {
//             //         title: "Oxygen Transport Mechanism",
//             //         content: "• Oxygen binds with hemoglobin in lungs forming oxyhemoglobin\n• RBCs travel through arteries to body tissues\n• In tissues, oxygen is released from hemoglobin\n• Carbon dioxide is picked up and transported back to lungs",
//             //         video: "https://www.youtube.com/watch?v=WXOBJEXxNEo",
//             //         image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG94eWdlbiUyMHRyYW5zcG9ydHxlbnwwfHwwfHx8MA%3D%3D",
//             //       },
//             //       {
//             //         title: "Circulatory Pathways",
//             //         content: "Pulmonary Circulation:\nHeart → Lungs → Heart\n\nSystemic Circulation:\nHeart → Body tissues → Heart\n\nCoronary Circulation:\nHeart → Heart muscles → Heart",
//             //         video: "https://www.youtube.com/watch?v=APyGMLOaB6U",
//             //         image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2lyY3VsYXRvcnklMjBzeXN0ZW18ZW58MHx8MHx8fDA%3D",
//             //       },
//             //     ],
//             //   },
//             // },
//             // {
//             //   id: "4",
//             //   title: "Plant Gaseous Exchange",
//             //   completed: false,
//             //   content: {
//             //     main: "Plants exchange gases through specialized structures for photosynthesis and respiration, primarily through stomata in leaves.",
//             //     sections: [
//             //       {
//             //         title: "Stomata Structure and Function",
//             //         content: "Stomata are tiny pores on leaf surfaces:\n• Guard cells control opening and closing\n• Allow CO₂ entry for photosynthesis\n• Allow O₂ release as byproduct\n• Enable water vapor release (transpiration)",
//             //         video: "https://www.youtube.com/watch?v=IlmgFYmbAUg",
//             //         image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RvbWF0YXxlbnwwfHwwfHx8MA%3D%3D",
//             //       },
//             //       {
//             //         title: "Photosynthesis and Respiration",
//             //         content: "Daytime:\n• Photosynthesis dominant\n• CO₂ absorbed, O₂ released\n• Stomata open\n\nNighttime:\n• Respiration only\n• O₂ absorbed, CO₂ released\n• Stomata partially closed",
//             //         video: "https://www.youtube.com/watch?v=g78utcLQrJ4",
//             //         image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGhvdG9zeW50aGVzaXN8ZW58MHx8MHx8fDA%3D",
//             //       },
//             //       {
//             //         title: "Plant Adaptations",
//             //         content: "Different plants have adapted for efficient gas exchange:\n• Aquatic plants: Have air spaces in tissues\n• Desert plants: Stomata open at night\n• Floating plants: Stomata on upper surface",
//             //         video: "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
//             //         image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGxhbnQlMjBhZGFwdGF0aW9uc3xlbnwwfHwwfHx8MA%3D%3D",
//             //       },
//             //     ],
//             //   },
//             // },
//             // {
//             //   id: "5",
//             //   title: "Factors Affecting Gaseous Exchange",
//             //   completed: false,
//             //   content: {
//             //     main: "Various environmental and physiological factors can affect the efficiency of gaseous exchange in organisms.",
//             //     sections: [
//             //       {
//             //         title: "Environmental Factors",
//             //         content: "• Altitude: Lower oxygen at high altitudes\n• Temperature: Affects diffusion rates\n• Humidity: Influences water loss in plants\n• Pollution: Damages respiratory surfaces\n• Exercise: Increases oxygen demand",
//             //         video: "https://www.youtube.com/watch?v=W0eXHUxv1_w",
//             //         image: "https://images.unsplash.com/photo-1562077981-4d7eafd88c7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWx0aXR1ZGV8ZW58MHx8MHx8fDA%3D",
//             //       },
//             //       {
//             //         title: "Health Conditions",
//             //         content: "• Asthma: Bronchial tube inflammation\n• Emphysema: Alveoli damage\n• Pneumonia: Fluid in alveoli\n• Anemia: Reduced oxygen-carrying capacity\n• Smoking: Destroys cilia and alveoli",
//             //         video: "https://www.youtube.com/watch?v=UCI2mu7URBc",
//             //         image: "https://images.unsplash.com/photo-1584467735871-8db9ac8e5e3a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzcGlyYXRvcnklMjBkaXNlYXNlfGVufDB8fDB8fHww",
//             //       },
//             //       {
//             //         title: "Adaptations for Efficiency",
//             //         content: "Human adaptations:\n• Large alveolar surface area\n• Moist respiratory surface\n• Rich blood supply\n• Thin membrane barriers\n\nPlant adaptations:\n• Numerous stomata\n• Guard cell control\n• Lenticels in stems",
//             //         video: "https://www.youtube.com/watch?v=k5E2AVpwsko",
//             //         image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFkYXB0YXRpb258ZW58MHx8MHx8fDA%3D",
//             //       },
//             //     ],
//             //   },
//             // },
//             // {
//             //   id: "6",
//             //   title: "Comparative Gaseous Exchange",
//             //   completed: false,
//             //   content: {
//             //     main: "Different organisms have evolved various specialized structures for gaseous exchange based on their environment and evolutionary history.",
//             //     sections: [
//             //       {
//             //         title: "Aquatic Animals - Gills",
//             //         content: "Fish and aquatic organisms:\n• Gills extract oxygen from water\n• Counter-current flow system\n• Large surface area with filaments\n• Operculum protects gills",
//             //         video: "https://www.youtube.com/watch?v=qiASQlodDBs",
//             //         image: "https://images.unsplash.com/photo-1518834107812-67d4d918d635?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmlzaCUyMGdpbGxzfGVufDB8fDB8fHww",
//             //       },
//             //       {
//             //         title: "Insects - Tracheal System",
//             //         content: "Insects use:\n• Spiracles: External openings\n• Tracheae: Air tubes\n• Tracheoles: Smallest branches\n• Direct oxygen delivery to tissues\n• No blood involvement in gas transport",
//             //         video: "https://www.youtube.com/watch?v=Kz6xAioP0rA",
//             //         image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5zZWN0JTIwdHJhY2hlYXxlbnwwfHwwfHx8MA%3D%3D",
//             //       },
//             //       {
//             //         title: "Amphibians and Earthworms",
//             //         content: "Amphibians:\n• Cutaneous respiration through skin\n• Buccal pumping for lung ventilation\n\nEarthworms:\n• Moist skin for gas exchange\n• Requires humid environments\n• Simple diffusion through epidermis",
//             //         video: "https://www.youtube.com/watch?v=Zx2b7t1LqzM",
//             //         image: "https://images.unsplash.com/photo-1573164713714-d95e436ab994?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YW1waGliaWFufGVufDB8fDB8fHww",
//             //       },
//             //     ],
//             //   },
//             // },
           
//           ],

//           test: {
//             title: "Biology Assessment",
//             questions: [
//               {
//                 id: "1",
//                 question: "What is gaseous exchange?",
//                 options: [
//                   "Food digestion process",
//                   "Oxygen and carbon dioxide transfer",
//                   "Blood circulation",
//                   "Waste elimination",
//                 ],
//                 correctAnswer: 1,
//               },
//               {
//                 id: "2",
//                 question: "The main purpose of gaseous exchange is to:",
//                 options: ["Digest food", "Produce energy", "Pump blood", "Filter air"],
//                 correctAnswer: 1,
//               },
//               {
//                 id: "3",
//                 question: "Gaseous exchange in humans primarily occurs in:",
//                 options: ["Heart", "Liver", "Lungs", "Stomach"],
//                 correctAnswer: 2,
//               },
//               {
//                 id: "4",
//                 question: "The process where particles move from high to low concentration is called:",
//                 options: ["Osmosis", "Diffusion", "Active transport", "Filtration"],
//                 correctAnswer: 1,
//               },
//               {
//                 id: "5",
//                 question: "During gaseous exchange, oxygen moves:",
//                 options: [
//                   "From blood to alveoli",
//                   "From alveoli to blood",
//                   "From heart to lungs",
//                   "From nose to trachea",
//                 ],
//                 correctAnswer: 1,
//               },
//               {
//                 id: "6",
//                 question: "Carbon dioxide is primarily:",
//                 options: ["A nutrient gas", "A waste product", "An energy source", "A breathing gas"],
//                 correctAnswer: 1,
//               },
//               {
//                 id: "7",
//                 question: "The scientific term for breathing is:",
//                 options: ["Photosynthesis", "Respiration", "Digestion", "Circulation"],
//                 correctAnswer: 1,
//               },
//               {
//                 id: "8",
//                 question: "Gaseous exchange in plants occurs through:",
//                 options: ["Roots only", "Flowers only", "Stomata", "Stem only"],
//                 correctAnswer: 2,
//               },
//               {
//                 id: "9",
//                 question: "Which gas is taken in during human respiration?",
//                 options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
//                 correctAnswer: 2,
//               },
//               {
//                 id: "10",
//                 question: "Which gas is released during human respiration?",
//                 options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"],
//                 correctAnswer: 2,
//               },
//             ],
//           },
//         },
//       ],
//     },
//   ],
// };
