// CBPS-1 Causal Graph — 42 rules with full do-calculus metadata
// { id, cause, effect, relationship, verdict, strength, evidence_level, mechanism, confounder, pearl_level }
window.CBPS_CAUSAL_GRAPH = [
    // ── SPURIOUS CORRELATIONS (verdict: "NO_CAUSATION") ──────
    {
        id: "icecream_drowning", cause: "ice cream sales", effect: "drowning", alternates_cause: ["ice cream", "icecream"],
        relationship: "spurious", verdict: "NO_CAUSATION", strength: 0.0, evidence_level: "debunked",
        confounder: "hot weather (increases both ice cream sales and swimming activity)",
        mechanism: null, pearl_level: 2,
        correction: "Hot weather causes both ice cream consumption and increased swimming. Controlling for temperature eliminates the correlation."
    },
    {
        id: "stork_birth", cause: "stork population", effect: "birth rate", alternates_cause: ["storks", "stork"],
        relationship: "spurious", verdict: "NO_CAUSATION", strength: 0.0, evidence_level: "classic_example",
        confounder: "urbanization (rural areas have more storks and higher birth rates)",
        mechanism: null, pearl_level: 2,
        correction: "Urban vs. rural demographics confound both variables. Storks do not cause human births."
    },
    {
        id: "chocolate_nobel", cause: "chocolate consumption", effect: "nobel prize winners", alternates_cause: ["chocolate"],
        relationship: "spurious", verdict: "NO_CAUSATION", strength: 0.0, evidence_level: "debunked",
        confounder: "national wealth (wealthier nations have more resources for both chocolate and research)",
        mechanism: null, pearl_level: 2,
        correction: "GDP and research funding drive Nobel Prize rates. Chocolate is irrelevant."
    },
    {
        id: "firetruck_fire", cause: "fire trucks", effect: "fire damage", alternates_cause: ["fire truck", "fire trucks", "fire engine"],
        relationship: "spurious", verdict: "NO_CAUSATION", strength: 0.0, evidence_level: "classic_example",
        confounder: "fire (causes both fire truck dispatch and fire damage)",
        mechanism: null, pearl_level: 2,
        correction: "Fire itself causes both fire trucks to appear and fire damage. Fire trucks reduce, not cause, damage."
    },
    {
        id: "rooster_sunrise", cause: "rooster crowing", effect: "sunrise", alternates_cause: ["rooster", "rooster crowing"],
        relationship: "spurious", verdict: "NO_CAUSATION", strength: 0.0, evidence_level: "classic_example",
        confounder: "circadian clock (light triggers both rooster crowing and sunrise perception)",
        mechanism: null, pearl_level: 2,
        correction: "Roosters react to light cues. They do not cause the Sun to rise."
    },
    {
        id: "hospital_death", cause: "hospital visits", effect: "death", alternates_cause: ["hospital", "hospitals", "hospital visit"],
        relationship: "spurious", verdict: "NO_CAUSATION", strength: 0.0, evidence_level: "well_known",
        confounder: "illness severity (sicker people both visit hospitals more and have higher mortality)",
        mechanism: null, pearl_level: 2,
        correction: "Selection bias: hospitals admit the sickest patients. Controlling for illness level reverses the association."
    },
    {
        id: "shoe_reading", cause: "shoe size", effect: "reading ability", alternates_cause: ["shoe size"],
        relationship: "spurious", verdict: "NO_CAUSATION", strength: 0.0, evidence_level: "classic_example",
        confounder: "age (older children have larger feet AND better reading ability)",
        mechanism: null, pearl_level: 2,
        correction: "Age confounds both shoe size and literacy. Adult vs. child comparison eliminates the correlation."
    },
    {
        id: "piracy_temperature", cause: "pirate population", effect: "global temperature", alternates_cause: ["pirates", "piracy"],
        relationship: "spurious", verdict: "NO_CAUSATION", strength: 0.0, evidence_level: "satirical_example",
        confounder: "economic development over centuries (correlated with both decline in piracy and industrialization causing warming)",
        mechanism: null, pearl_level: 2,
        correction: "Both piracy decline and global warming correlate with industrialization independently."
    },
    {
        id: "organic_food_autism", cause: "organic food sales", effect: "autism diagnoses", alternates_cause: ["organic food", "organic"],
        relationship: "spurious", verdict: "NO_CAUSATION", strength: 0.0, evidence_level: "debunked",
        confounder: "time (both trends increasing over decades due to unrelated causes: health awareness and improved autism diagnosis criteria)",
        mechanism: null, pearl_level: 2,
        correction: "Organic food sales and autism diagnosis improvements are both growing trends, unrelated to each other."
    },

    // ── TRUE CAUSAL RELATIONSHIPS (verdict: "CAUSATION") ──────
    {
        id: "smoking_cancer", cause: "smoking", effect: "lung cancer", alternates_cause: ["smoking", "cigarettes", "tobacco", "smoke"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.85, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Carcinogens in tobacco smoke (PAHs, nitrosamines) cause DNA mutations in bronchial cells, leading to uncontrolled proliferation.",
        correction: "Smoking increases lung cancer risk by ~15–30× in heavy smokers. Causal mechanism is well-established."
    },
    {
        id: "exercise_health", cause: "exercise", effect: "cardiovascular health", alternates_cause: ["exercise", "physical activity", "workout"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.80, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Aerobic exercise strengthens the heart, reduces LDL cholesterol, lowers blood pressure, and improves insulin sensitivity.",
        correction: null
    },
    {
        id: "rain_wet", cause: "rain", effect: "wet ground", alternates_cause: ["rain", "rainfall", "rainwater", "precipitation"],
        relationship: "causal", verdict: "CAUSATION", strength: 1.0, evidence_level: "direct_physical",
        confounder: null, pearl_level: 2,
        mechanism: "Rainwater falls onto the ground surface, directly wetting it by physical contact.",
        correction: null
    },
    {
        id: "uv_skincancer", cause: "uv radiation", effect: "skin cancer", alternates_cause: ["uv", "ultraviolet", "uv radiation", "sun exposure", "tanning"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.70, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "UV-B radiation causes pyrimidine dimers and DNA double-strand breaks in skin cells, leading to mutations in p53 and other tumor suppressors.",
        correction: null
    },
    {
        id: "alcohol_liver", cause: "alcohol", effect: "liver disease", alternates_cause: ["alcohol", "drinking", "alcoholism", "alcohol consumption"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.78, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Ethanol metabolism in the liver produces acetaldehyde, a toxic compound causing hepatocyte inflammation and fibrosis.",
        correction: null
    },
    {
        id: "vaccination_prevention", cause: "vaccination", effect: "disease prevention", alternates_cause: ["vaccination", "vaccine", "vaccines", "immunization"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.90, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Vaccines prime the adaptive immune system with antigens, generating memory B- and T-cells that mount rapid responses upon real infection.",
        correction: null
    },
    {
        id: "sleep_deprivation_cognition", cause: "sleep deprivation", effect: "cognitive impairment", alternates_cause: ["sleep deprivation", "lack of sleep", "sleep loss"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.82, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Sleep is required for synaptic consolidation, glymphatic clearance of metabolic waste, and restoration of prefrontal cortex function.",
        correction: null
    },
    {
        id: "obesity_diabetes", cause: "obesity", effect: "type 2 diabetes", alternates_cause: ["obesity", "overweight", "bmi", "fat"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.73, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Excess adipose tissue causes chronic inflammation and releases free fatty acids, impairing insulin signaling pathways (insulin resistance).",
        correction: null
    },
    {
        id: "co2_warming", cause: "co2 emissions", effect: "global warming", alternates_cause: ["co2", "carbon dioxide", "emissions", "greenhouse gases", "carbon emissions"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.95, evidence_level: "scientific_consensus",
        confounder: null, pearl_level: 2,
        mechanism: "CO₂ molecules absorb infrared radiation emitted by Earth's surface and re-emit it in all directions, reducing energy loss to space and raising surface temperatures.",
        correction: null
    },
    {
        id: "deforestation_climate", cause: "deforestation", effect: "climate change", alternates_cause: ["deforestation", "logging", "cutting trees", "chopping trees"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.70, evidence_level: "strong",
        confounder: null, pearl_level: 2,
        mechanism: "Trees sequester CO₂; their removal releases stored carbon and reduces future CO₂ absorption, amplifying greenhouse warming.",
        correction: null
    },
    {
        id: "antibiotics_resistance", cause: "antibiotic overuse", effect: "antibiotic resistance", alternates_cause: ["antibiotics", "antibiotic resistance", "antibiotic overuse"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.85, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Exposure to sub-lethal antibiotic concentrations selects for bacteria with resistance mutations or resistance genes via natural selection.",
        correction: null
    },
    {
        id: "sugar_cavities", cause: "sugar", effect: "tooth decay", alternates_cause: ["sugar", "sugary food", "sweets", "candy", "soda"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.76, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Oral bacteria (Streptococcus mutans) ferment dietary sugars into lactic acid, which demineralizes tooth enamel causing cavities.",
        correction: null
    },
    {
        id: "caffeine_alertness", cause: "caffeine", effect: "alertness", alternates_cause: ["caffeine", "coffee", "tea", "energy drink"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.80, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Caffeine is an adenosine receptor antagonist; by blocking adenosine receptors in the brain it prevents drowsiness and increases arousal.",
        correction: null
    },
    {
        id: "sunlight_vitamind", cause: "sunlight", effect: "vitamin d synthesis", alternates_cause: ["sunlight", "sun", "sunlight exposure"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.90, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "UVB radiation converts 7-dehydrocholesterol in skin to pre-vitamin D3, which is then isomerized to vitamin D3.",
        correction: null
    },
    {
        id: "handwashing_infection", cause: "handwashing", effect: "reduced infection", alternates_cause: ["handwashing", "hand washing", "hand hygiene", "washing hands"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.78, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Soap disrupts lipid membranes of bacteria and viruses and removes microorganisms mechanically from skin surfaces.",
        correction: null
    },
    {
        id: "education_income", cause: "education", effect: "income", alternates_cause: ["education", "degree", "university", "college"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.65, evidence_level: "strong",
        confounder: "innate ability and socioeconomic background partially confound (but not fully explain) the relationship",
        pearl_level: 2,
        mechanism: "Education increases human capital, skill sets, and professional networks, leading to access to higher-paying occupations.",
        correction: null
    },
    {
        id: "screen_sleep", cause: "screen time before bed", effect: "sleep disruption", alternates_cause: ["screen time", "phone before bed", "blue light"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.65, evidence_level: "moderate_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Blue light (450–490 nm) from screens suppresses melatonin secretion by inhibiting retinal ipRGC cells, delaying circadian clock.",
        correction: null
    },
    {
        id: "fertilizer_yield", cause: "fertilizer", effect: "crop yield", alternates_cause: ["fertilizer", "nitrogen fertilizer", "farming"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.80, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Nitrogen, phosphorus, and potassium in fertilizers are essential macronutrients for plant growth; supplementation overcomes soil nutrient limitations.",
        correction: null
    },
    {
        id: "pollution_respiratory", cause: "air pollution", effect: "respiratory disease", alternates_cause: ["air pollution", "pollution", "smog", "particulate matter", "pm2.5"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.79, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Fine particulate matter (PM2.5) and ozone penetrate deep into lung alveoli, causing chronic inflammation and airway remodeling.",
        correction: null
    },
    {
        id: "gravity_fall", cause: "gravity", effect: "falling objects", alternates_cause: ["gravity", "gravitation", "gravitational force"],
        relationship: "causal", verdict: "CAUSATION", strength: 1.0, evidence_level: "fundamental_law",
        confounder: null, pearl_level: 2,
        mechanism: "Gravitational force F = Gmm'/r² accelerates all masses toward Earth's center (9.81 m/s²).",
        correction: null
    },
    {
        id: "stress_hypertension", cause: "chronic stress", effect: "hypertension", alternates_cause: ["stress", "chronic stress", "anxiety"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.68, evidence_level: "strong",
        confounder: null, pearl_level: 2,
        mechanism: "Stress activates HPA axis → cortisol and catecholamines → vasoconstriction and increased heart rate → elevated blood pressure over time.",
        correction: null
    },
    {
        id: "nicotine_addiction", cause: "nicotine", effect: "nicotine addiction", alternates_cause: ["nicotine", "vaping", "vape"],
        relationship: "causal", verdict: "CAUSATION", strength: 0.92, evidence_level: "very_strong",
        confounder: null, pearl_level: 2,
        mechanism: "Nicotine binds nAChRs in the nucleus accumbens, triggering dopamine release and establishing reinforced reward circuitry.",
        correction: null
    },
    {
        id: "heat_molecular_motion", cause: "heat", effect: "increased molecular motion", alternates_cause: ["heat", "temperature increase", "heating"],
        relationship: "causal", verdict: "CAUSATION", strength: 1.0, evidence_level: "fundamental_law",
        confounder: null, pearl_level: 2,
        mechanism: "Kinetic energy of molecules is directly proportional to absolute temperature (KE = 3/2 kT). Adding heat energy increases molecular speed.",
        correction: null
    },

    // ── DEBATED / MIXED EVIDENCE (verdict: "MIXED") ───────────
    {
        id: "social_media_depression", cause: "social media", effect: "depression", alternates_cause: ["social media", "instagram", "tiktok", "facebook"],
        relationship: "debated", verdict: "MIXED", strength: 0.40, evidence_level: "mixed",
        confounder: "pre-existing depression may drive passive social media use (reverse causation also likely)",
        pearl_level: 2,
        mechanism: "Passive consumption of idealized content and social comparison may lower self-esteem; active communication shows neutral effects.",
        correction: "Evidence is mixed. Passive use correlates with lower mood; active social interaction may be neutral or positive."
    },
    {
        id: "minimum_wage_unemployment", cause: "minimum wage increase", effect: "unemployment", alternates_cause: ["minimum wage", "minimum wage increase"],
        relationship: "debated", verdict: "MIXED", strength: 0.30, evidence_level: "contested",
        confounder: "local labor market conditions, industry type strongly moderate the effect",
        pearl_level: 2,
        mechanism: "Classical economics: higher wages increase labor costs, reducing demand for workers. Monopsony theory: may actually raise employment and wages.",
        correction: "Real-world studies show mixed results. Large increases in high-elasticity industries may reduce employment; modest increases often do not."
    },
];
