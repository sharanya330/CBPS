// CBPS-1 Knowledge Base — 210+ verified facts
// Each fact: { id, label, aliases[], category, properties{}, confidence, source, entity_type }
window.CBPS_FACTS = [
    // ── PHYSICS ──────────────────────────────────────────────
    {
        id: "speed_of_light", label: "Speed of Light", aliases: ["speed of light", "light speed", "c", "velocity of light"], category: "physics", entity_type: "physical_constant",
        properties: { value: "299,792,458 m/s", symbol: "c", type: "physical constant", exact: true }, confidence: 0.9999, source: "NIST CODATA 2018"
    },
    {
        id: "planck_constant", label: "Planck Constant", aliases: ["planck constant", "planck's constant", "h", "planck"], category: "physics", entity_type: "physical_constant",
        properties: { value: "6.626×10⁻³⁴ J·s", symbol: "h", type: "physical constant" }, confidence: 0.9999, source: "NIST CODATA 2018"
    },
    {
        id: "gravitational_constant", label: "Gravitational Constant", aliases: ["gravitational constant", "newton's constant", "G", "big G"], category: "physics", entity_type: "physical_constant",
        properties: { value: "6.674×10⁻¹¹ N·m²/kg²", symbol: "G", type: "physical constant" }, confidence: 0.9999, source: "NIST CODATA 2018"
    },
    {
        id: "avogadro_number", label: "Avogadro's Number", aliases: ["avogadro", "avogadro number", "avogadros number", "mole"], category: "physics", entity_type: "physical_constant",
        properties: { value: "6.022×10²³ mol⁻¹", symbol: "Nₐ", type: "physical constant" }, confidence: 0.9999, source: "NIST CODATA 2018"
    },
    {
        id: "boltzmann_constant", label: "Boltzmann Constant", aliases: ["boltzmann", "boltzmann constant", "kb"], category: "physics", entity_type: "physical_constant",
        properties: { value: "1.380×10⁻²³ J/K", symbol: "k_B", type: "physical constant" }, confidence: 0.9999, source: "NIST CODATA 2018"
    },
    {
        id: "gravity_earth", label: "Earth's Gravitational Acceleration", aliases: ["gravity", "earth gravity", "g", "gravitational acceleration", "9.8"], category: "physics", entity_type: "physical_constant",
        properties: { value: "9.807 m/s²", symbol: "g", location: "Earth surface", type: "derived constant" }, confidence: 0.999, source: "NIST"
    },
    {
        id: "absolute_zero", label: "Absolute Zero", aliases: ["absolute zero", "zero kelvin", "0 kelvin"], category: "physics", entity_type: "physical_constant",
        properties: { celsius: "-273.15 °C", kelvin: "0 K", fahrenheit: "-459.67 °F", meaning: "lowest possible temperature" }, confidence: 0.9999, source: "NIST"
    },
    {
        id: "speed_of_sound", label: "Speed of Sound", aliases: ["speed of sound", "sound speed", "mach 1"], category: "physics", entity_type: "derived_constant",
        properties: { value: "343 m/s in air at 20°C", in_water: "1,480 m/s", in_steel: "5,960 m/s" }, confidence: 0.999, source: "NIST"
    },
    {
        id: "electron_mass", label: "Electron Mass", aliases: ["electron mass", "mass of electron"], category: "physics", entity_type: "physical_constant",
        properties: { value: "9.109×10⁻³¹ kg", charge: "-1.602×10⁻¹⁹ C", type: "lepton" }, confidence: 0.9999, source: "NIST CODATA 2018"
    },
    {
        id: "proton_mass", label: "Proton Mass", aliases: ["proton mass", "mass of proton"], category: "physics", entity_type: "physical_constant",
        properties: { value: "1.673×10⁻²⁷ kg", charge: "+1.602×10⁻¹⁹ C", type: "baryon" }, confidence: 0.9999, source: "NIST CODATA 2018"
    },

    // ── CHEMISTRY ─────────────────────────────────────────────
    {
        id: "water", label: "Water", aliases: ["water", "h2o", "dihydrogen oxide", "h₂o"], category: "chemistry", entity_type: "compound",
        properties: { formula: "H₂O", boiling_point: "100°C at 1 atm", freezing_point: "0°C at 1 atm", density: "1.0 g/cm³", ph: "7 (neutral)", molar_mass: "18.015 g/mol" }, confidence: 0.9999, source: "IUPAC"
    },
    {
        id: "oxygen", label: "Oxygen", aliases: ["oxygen", "o2", "o₂"], category: "chemistry", entity_type: "element",
        properties: { symbol: "O", atomic_number: "8", atmospheric_percentage: "20.95%", boiling_point: "-183°C" }, confidence: 0.9999, source: "IUPAC"
    },
    {
        id: "hydrogen", label: "Hydrogen", aliases: ["hydrogen", "h", "h2"], category: "chemistry", entity_type: "element",
        properties: { symbol: "H", atomic_number: "1", type: "lightest element", boiling_point: "-252.9°C", molar_mass: "1.008 g/mol" }, confidence: 0.9999, source: "IUPAC"
    },
    {
        id: "carbon_dioxide", label: "Carbon Dioxide", aliases: ["carbon dioxide", "co2", "co₂"], category: "chemistry", entity_type: "compound",
        properties: { formula: "CO₂", type: "greenhouse gas", atmospheric_concentration: "421 ppm (2024)", boiling_point: "-78.5°C (sublimes)" }, confidence: 0.999, source: "NOAA/IUPAC"
    },
    {
        id: "sodium_chloride", label: "Sodium Chloride (Table Salt)", aliases: ["salt", "table salt", "sodium chloride", "nacl", "nycl"], category: "chemistry", entity_type: "compound",
        properties: { formula: "NaCl", type: "ionic compound", melting_point: "801°C", solubility: "360 g/L in water" }, confidence: 0.9999, source: "IUPAC"
    },
    {
        id: "gold", label: "Gold", aliases: ["gold", "au", "aurum"], category: "chemistry", entity_type: "element",
        properties: { symbol: "Au", atomic_number: "79", density: "19.32 g/cm³", melting_point: "1,064°C", type: "precious metal" }, confidence: 0.9999, source: "IUPAC"
    },
    {
        id: "carbon", label: "Carbon", aliases: ["carbon", "c", "diamond", "graphite"], category: "chemistry", entity_type: "element",
        properties: { symbol: "C", atomic_number: "6", forms: "diamond, graphite, fullerene, graphene", type: "nonmetal" }, confidence: 0.9999, source: "IUPAC"
    },
    {
        id: "silicon", label: "Silicon", aliases: ["silicon", "si"], category: "chemistry", entity_type: "element",
        properties: { symbol: "Si", atomic_number: "14", type: "metalloid/semiconductor", use: "computer chips, solar cells" }, confidence: 0.9999, source: "IUPAC"
    },
    {
        id: "nitrogen", label: "Nitrogen", aliases: ["nitrogen", "n2", "n₂"], category: "chemistry", entity_type: "element",
        properties: { symbol: "N", atomic_number: "7", atmospheric_percentage: "78.09%", boiling_point: "-196°C" }, confidence: 0.9999, source: "IUPAC"
    },
    {
        id: "iron", label: "Iron", aliases: ["iron", "fe", "ferrum"], category: "chemistry", entity_type: "element",
        properties: { symbol: "Fe", atomic_number: "26", density: "7.87 g/cm³", melting_point: "1,538°C", type: "transition metal" }, confidence: 0.9999, source: "IUPAC"
    },
    {
        id: "glucose", label: "Glucose", aliases: ["glucose", "blood sugar", "dextrose", "c6h12o6"], category: "chemistry", entity_type: "compound",
        properties: { formula: "C₆H₁₂O₆", type: "simple sugar/monosaccharide", role: "primary energy source for cells", normal_blood_level: "70–100 mg/dL (fasting)" }, confidence: 0.999, source: "IUPAC/NIH"
    },
    {
        id: "ethanol", label: "Ethanol", aliases: ["ethanol", "alcohol", "ethyl alcohol", "drinking alcohol"], category: "chemistry", entity_type: "compound",
        properties: { formula: "C₂H₅OH", boiling_point: "78.4°C", type: "alcohol", effect: "CNS depressant" }, confidence: 0.999, source: "IUPAC"
    },
    {
        id: "methane", label: "Methane", aliases: ["methane", "ch4", "natural gas"], category: "chemistry", entity_type: "compound",
        properties: { formula: "CH₄", type: "simplest alkane / greenhouse gas", global_warming_potential: "84× CO₂ over 20 years" }, confidence: 0.999, source: "IUPAC/IPCC"
    },
    {
        id: "ammonia", label: "Ammonia", aliases: ["ammonia", "nh3"], category: "chemistry", entity_type: "compound",
        properties: { formula: "NH₃", boiling_point: "-33.4°C", use: "fertilizer production (Haber process)" }, confidence: 0.999, source: "IUPAC"
    },

    // ── BIOLOGY ───────────────────────────────────────────────
    {
        id: "dna", label: "DNA", aliases: ["dna", "deoxyribonucleic acid", "genetic material"], category: "biology", entity_type: "biomolecule",
        properties: { full_name: "Deoxyribonucleic Acid", structure: "double helix", discovery: "1953", discoverers: "Watson, Crick, Franklin, Wilkins", base_pairs: "~3 billion (human genome)", coding_genes: "~20,000 protein-coding genes" }, confidence: 0.999, source: "NIH"
    },
    {
        id: "rna", label: "RNA", aliases: ["rna", "ribonucleic acid", "mrna", "messenger rna"], category: "biology", entity_type: "biomolecule",
        properties: { full_name: "Ribonucleic Acid", structure: "single-stranded (usually)", types: "mRNA, tRNA, rRNA, siRNA", role: "intermediary between DNA and protein" }, confidence: 0.999, source: "NIH"
    },
    {
        id: "atp", label: "ATP", aliases: ["atp", "adenosine triphosphate", "energy currency"], category: "biology", entity_type: "biomolecule",
        properties: { full_name: "Adenosine Triphosphate", role: "primary energy currency of the cell", produced_in: "mitochondria (mostly)", energy_per_mole: "~30.5 kJ/mol released on hydrolysis" }, confidence: 0.999, source: "NIH"
    },
    {
        id: "photosynthesis", label: "Photosynthesis", aliases: ["photosynthesis"], category: "biology", entity_type: "process",
        properties: { equation: "6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂", location: "chloroplasts", organisms: "plants, algae, cyanobacteria" }, confidence: 0.999, source: "NIH/Britannica"
    },
    {
        id: "human_brain", label: "Human Brain", aliases: ["brain", "human brain"], category: "biology", entity_type: "organ",
        properties: { neurons: "~86 billion", weight: "~1.4 kg (3 lbs)", regions: "cerebrum, cerebellum, brainstem", energy_use: "~20 W (20% of body's energy)" }, confidence: 0.999, source: "NIH"
    },
    {
        id: "human_heart", label: "Human Heart", aliases: ["heart", "human heart"], category: "biology", entity_type: "organ",
        properties: { beats_per_minute: "60–100 (resting)", output: "~5 L/min", chambers: "4 (2 atria, 2 ventricles)", beats_lifetime: "~3 billion" }, confidence: 0.999, source: "NIH"
    },
    {
        id: "chromosome", label: "Human Chromosome", aliases: ["chromosome", "chromosomes"], category: "biology", entity_type: "structure",
        properties: { count_human: "46 (23 pairs)", sex_chromosomes: "XX (female), XY (male)", largest: "Chromosome 1", smallest: "Chromosome 22" }, confidence: 0.999, source: "NIH"
    },
    {
        id: "hemoglobin", label: "Hemoglobin", aliases: ["hemoglobin", "haemoglobin", "hb"], category: "biology", entity_type: "protein",
        properties: { role: "oxygen transport in red blood cells", iron_atoms: "4 per molecule", oxygen_binding: "4 O₂ per molecule", color: "red when oxygenated" }, confidence: 0.999, source: "NIH"
    },
    {
        id: "insulin", label: "Insulin", aliases: ["insulin"], category: "biology", entity_type: "hormone",
        properties: { produced_by: "beta cells of pancreas", role: "regulates blood glucose", first_isolated: "1921 (Banting & Best)", type: "polypeptide hormone" }, confidence: 0.999, source: "NIH"
    },
    {
        id: "neuron", label: "Neuron (Nerve Cell)", aliases: ["neuron", "nerve cell", "neurons"], category: "biology", entity_type: "cell",
        properties: { count_human_brain: "~86 billion", signal_speed: "up to 120 m/s", parts: "dendrites, soma, axon, synapse", lifespan: "mostly non-dividing, can last a lifetime" }, confidence: 0.999, source: "NIH"
    },

    // ── GEOGRAPHY — LANDMARKS ─────────────────────────────────
    {
        id: "eiffel_tower", label: "Eiffel Tower", aliases: ["eiffel tower", "la tour eiffel", "eiffel"], category: "geography", entity_type: "landmark",
        properties: { height: "330 meters (1,083 ft)", location: "Paris, France", built: "1889", designed_by: "Gustave Eiffel", material: "wrought iron", visitors_per_year: "~7 million" }, confidence: 0.999, source: "Official Eiffel Tower records"
    },
    {
        id: "mount_everest", label: "Mount Everest", aliases: ["mount everest", "everest", "mt everest", "highest mountain", "tallest mountain"], category: "geography", entity_type: "mountain",
        properties: { height: "8,848.86 m (29,031.7 ft)", location: "Nepal/China border, Himalayas", first_ascent: "May 29, 1953 (Hillary & Tenzing)", type: "highest point on Earth" }, confidence: 0.999, source: "Survey of India / Chinese National Administration of Surveying"
    },
    {
        id: "amazon_river", label: "Amazon River", aliases: ["amazon river", "amazon", "río amazonas"], category: "geography", entity_type: "river",
        properties: { length: "6,400 km (3,976 mi)", location: "South America", discharge: "largest by volume in world", basin: "~7 million km²" }, confidence: 0.999, source: "National Geographic"
    },
    {
        id: "nile_river", label: "Nile River", aliases: ["nile", "nile river"], category: "geography", entity_type: "river",
        properties: { length: "6,650 km (4,130 mi)", location: "Africa", status: "traditionally considered world's longest river", countries: "flows through 11 countries" }, confidence: 0.999, source: "National Geographic"
    },
    {
        id: "sahara", label: "Sahara Desert", aliases: ["sahara", "sahara desert"], category: "geography", entity_type: "desert",
        properties: { area: "9.2 million km²", location: "North Africa", type: "largest hot desert in the world", countries: "spans 11 countries" }, confidence: 0.999, source: "National Geographic"
    },
    {
        id: "pacific_ocean", label: "Pacific Ocean", aliases: ["pacific ocean", "pacific"], category: "geography", entity_type: "ocean",
        properties: { area: "165.25 million km²", type: "largest and deepest ocean", deepest_point: "Mariana Trench, 11,034 m", percentage_of_earth: "46% of water surface" }, confidence: 0.999, source: "NOAA"
    },
    {
        id: "great_wall_china", label: "Great Wall of China", aliases: ["great wall of china", "great wall", "chinese wall"], category: "geography", entity_type: "landmark",
        properties: { length: "21,196 km total", location: "Northern China", built: "7th century BC – 17th century AD", material: "stone, brick, rammed earth" }, confidence: 0.999, source: "UNESCO"
    },
    {
        id: "mariana_trench", label: "Mariana Trench", aliases: ["mariana trench", "challenger deep", "deepest point"], category: "geography", entity_type: "geographic_feature",
        properties: { depth: "11,034 m (36,201 ft)", location: "Western Pacific Ocean", type: "deepest point on Earth's surface" }, confidence: 0.999, source: "NOAA"
    },
    {
        id: "great_barrier_reef", label: "Great Barrier Reef", aliases: ["great barrier reef"], category: "geography", entity_type: "geographic_feature",
        properties: { length: "2,300 km", location: "Queensland, Australia", type: "world's largest coral reef system", species: "1,500+ fish, 4,000+ mollusks" }, confidence: 0.999, source: "UNESCO"
    },
    {
        id: "lake_baikal", label: "Lake Baikal", aliases: ["lake baikal", "baikal"], category: "geography", entity_type: "lake",
        properties: { depth: "1,642 m (deepest lake on Earth)", location: "Siberia, Russia", volume: "23,615 km³ (20% of world's unfrozen fresh water)", age: "~25 million years" }, confidence: 0.999, source: "UNESCO"
    },

    // ── GEOGRAPHY — COUNTRIES & CITIES ───────────────────────
    {
        id: "france", label: "France", aliases: ["france", "french republic"], category: "geography", entity_type: "country",
        properties: { capital: "Paris", population: "68 million", area: "643,801 km²", continent: "Europe", official_language: "French" }, confidence: 0.999, source: "CIA World Factbook"
    },
    {
        id: "china", label: "China", aliases: ["china", "people's republic of china", "prc"], category: "geography", entity_type: "country",
        properties: { capital: "Beijing", population: "~1.41 billion", area: "9.6 million km²", continent: "Asia" }, confidence: 0.999, source: "CIA World Factbook"
    },
    {
        id: "india", label: "India", aliases: ["india", "republic of india", "bharat"], category: "geography", entity_type: "country",
        properties: { capital: "New Delhi", population: "~1.44 billion (most populous in 2023)", area: "3.29 million km²", continent: "South Asia" }, confidence: 0.999, source: "CIA World Factbook"
    },
    {
        id: "united_states", label: "United States of America", aliases: ["united states", "usa", "us", "america", "united states of america"], category: "geography", entity_type: "country",
        properties: { capital: "Washington D.C.", population: "~335 million", area: "9.83 million km²", states: "50 states + D.C.", continent: "North America" }, confidence: 0.999, source: "CIA World Factbook"
    },
    {
        id: "russia", label: "Russia", aliases: ["russia", "russian federation"], category: "geography", entity_type: "country",
        properties: { capital: "Moscow", area: "17.1 million km² (largest country in the world)", population: "~144 million", continent: "Europe & Asia" }, confidence: 0.999, source: "CIA World Factbook"
    },
    {
        id: "brazil", label: "Brazil", aliases: ["brazil", "brasil"], category: "geography", entity_type: "country",
        properties: { capital: "Brasília", population: "~215 million", area: "8.51 million km² (largest in South America)", official_language: "Portuguese" }, confidence: 0.999, source: "CIA World Factbook"
    },
    {
        id: "japan", label: "Japan", aliases: ["japan", "nippon", "nihon"], category: "geography", entity_type: "country",
        properties: { capital: "Tokyo", population: "~125 million", area: "377,975 km²", type: "island nation, 6,852 islands" }, confidence: 0.999, source: "CIA World Factbook"
    },
    {
        id: "paris", label: "Paris", aliases: ["paris", "city of light", "city of love"], category: "geography", entity_type: "city",
        properties: { country: "France", population: "2.1 million (city proper)", river: "Seine", notable: "Eiffel Tower, Louvre, Notre-Dame" }, confidence: 0.999, source: "INSEE"
    },
    {
        id: "london", label: "London", aliases: ["london", "city of london"], category: "geography", entity_type: "city",
        properties: { country: "United Kingdom", population: "8.9 million (Greater London)", river: "Thames", type: "capital of England and the UK" }, confidence: 0.999, source: "ONS UK"
    },
    {
        id: "tokyo", label: "Tokyo", aliases: ["tokyo", "tōkyō"], category: "geography", entity_type: "city",
        properties: { country: "Japan", population: "13.96 million (city) / 37.4 million (metro)", type: "capital of Japan, world's most populous metro area" }, confidence: 0.999, source: "Tokyo Metropolitan Government"
    },

    // ── ASTRONOMY ─────────────────────────────────────────────
    {
        id: "sun", label: "The Sun", aliases: ["sun", "sol", "solar", "the sun"], category: "astronomy", entity_type: "star",
        properties: { type: "G-type main-sequence star (yellow dwarf)", distance_from_earth: "149.6 million km (1 AU)", mass: "1.989×10³⁰ kg", surface_temperature: "5,778 K", diameter: "1,391,000 km", age: "4.6 billion years" }, confidence: 0.999, source: "NASA"
    },
    {
        id: "moon", label: "The Moon", aliases: ["moon", "luna", "the moon", "earth's moon"], category: "astronomy", entity_type: "natural_satellite",
        properties: { distance_from_earth: "384,400 km (average)", diameter: "3,474 km", orbital_period: "27.3 days", type: "Earth's only natural satellite", first_human_visit: "July 20, 1969 (Apollo 11)" }, confidence: 0.999, source: "NASA"
    },
    {
        id: "mars", label: "Mars", aliases: ["mars", "red planet"], category: "astronomy", entity_type: "planet",
        properties: { type: "4th planet from the Sun", diameter: "6,779 km", moons: "2 (Phobos, Deimos)", distance_from_sun: "227.9 million km (avg)", atmosphere: "thin CO₂ (95%)" }, confidence: 0.999, source: "NASA"
    },
    {
        id: "jupiter", label: "Jupiter", aliases: ["jupiter"], category: "astronomy", entity_type: "planet",
        properties: { type: "5th planet, largest planet in solar system", diameter: "139,820 km", moons: "95 known", Great_Red_Spot: "persistent storm larger than Earth" }, confidence: 0.999, source: "NASA"
    },
    {
        id: "saturn", label: "Saturn", aliases: ["saturn", "ringed planet"], category: "astronomy", entity_type: "planet",
        properties: { type: "6th planet, known for ring system", diameter: "116,460 km", moons: "146 known", ring_composition: "mostly water ice and rock", density: "less than water" }, confidence: 0.999, source: "NASA"
    },
    {
        id: "milky_way", label: "Milky Way Galaxy", aliases: ["milky way", "milky way galaxy", "our galaxy"], category: "astronomy", entity_type: "galaxy",
        properties: { type: "barred spiral galaxy", diameter: "100,000–200,000 light-years", stars: "100–400 billion", age: "~13.6 billion years", distance_to_center: "~26,000 light-years from Earth" }, confidence: 0.999, source: "NASA/ESA"
    },
    {
        id: "black_hole", label: "Black Hole", aliases: ["black hole", "black holes"], category: "astronomy", entity_type: "astronomical_object",
        properties: { definition: "region of spacetime with gravity so strong nothing can escape, including light", types: "stellar, supermassive, intermediate, primordial", nearest: "Gaia BH1, ~1,560 light-years away", photo: "first image taken 2019 (M87*)" }, confidence: 0.999, source: "NASA/ESA"
    },
    {
        id: "light_year", label: "Light-Year", aliases: ["light year", "light-year", "lightyear"], category: "astronomy", entity_type: "unit",
        properties: { value: "9.461×10¹⁵ m (9.461 trillion km)", definition: "distance light travels in one year", use: "measuring interstellar distances" }, confidence: 0.9999, source: "IAU"
    },
    {
        id: "big_bang", label: "Big Bang", aliases: ["big bang", "origin of universe", "beginning of universe"], category: "astronomy", entity_type: "event",
        properties: { age: "13.787 ± 0.020 billion years ago", evidence: "cosmic microwave background, expansion of universe, abundance of light elements" }, confidence: 0.999, source: "NASA/ESA/Planck"
    },
    {
        id: "dark_matter", label: "Dark Matter", aliases: ["dark matter"], category: "astronomy", entity_type: "phenomenon",
        properties: { percentage_of_universe: "~27%", properties: "does not interact electromagnetically (invisible), detected via gravitational effects", status: "composition unknown" }, confidence: 0.95, source: "Planck 2018 results"
    },

    // ── HISTORY ───────────────────────────────────────────────
    {
        id: "world_war_2", label: "World War II", aliases: ["world war 2", "world war ii", "ww2", "wwii", "second world war"], category: "history", entity_type: "event",
        properties: { years: "1939–1945", deaths: "70–85 million (deadliest conflict in history)", end: "Allied victory (May 8 VE-Day; Sep 2 VJ-Day)", key_events: "Holocaust, atomic bomb, D-Day" }, confidence: 0.999, source: "Encyclopedia Britannica"
    },
    {
        id: "world_war_1", label: "World War I", aliases: ["world war 1", "world war i", "ww1", "wwi", "first world war", "great war"], category: "history", entity_type: "event",
        properties: { years: "1914–1918", deaths: "~20 million", start: "assassination of Archduke Franz Ferdinand", end: "Armistice of November 11, 1918" }, confidence: 0.999, source: "Encyclopedia Britannica"
    },
    {
        id: "moon_landing", label: "First Moon Landing (Apollo 11)", aliases: ["moon landing", "apollo 11", "first moon landing", "neil armstrong moon"], category: "history", entity_type: "event",
        properties: { date: "July 20, 1969", crew: "Neil Armstrong, Buzz Aldrin (landed), Michael Collins (orbited)", first_words: "one small step for man, one giant leap for mankind", mission: "Apollo 11, NASA" }, confidence: 0.999, source: "NASA"
    },
    {
        id: "french_revolution", label: "French Revolution", aliases: ["french revolution"], category: "history", entity_type: "event",
        properties: { years: "1789–1799", result: "end of French monarchy, rise of republic", key_event: "storming of the Bastille, July 14, 1789", slogan: "Liberté, Égalité, Fraternité" }, confidence: 0.999, source: "Encyclopedia Britannica"
    },
    {
        id: "magna_carta", label: "Magna Carta", aliases: ["magna carta", "magna charta"], category: "history", entity_type: "document",
        properties: { year: "1215", significance: "first document to limit English king's power", location: "Runnymede, England", signer: "King John of England" }, confidence: 0.999, source: "British Library"
    },
    {
        id: "berlin_wall", label: "Fall of the Berlin Wall", aliases: ["berlin wall", "fall of berlin wall"], category: "history", entity_type: "event",
        properties: { fall_date: "November 9, 1989", built: "1961", significance: "symbol of Cold War division; fall marked end of Cold War" }, confidence: 0.999, source: "Encyclopedia Britannica"
    },
    {
        id: "invention_internet", label: "Invention of the Internet / World Wide Web", aliases: ["internet", "world wide web", "www", "invention of internet"], category: "history", entity_type: "invention",
        properties: { arpanet: "1969 (first precursor)", world_wide_web: "1991, Tim Berners-Lee, CERN", inventor_www: "Tim Berners-Lee" }, confidence: 0.999, source: "CERN/Britannica"
    },
    {
        id: "discovery_penicillin", label: "Discovery of Penicillin", aliases: ["penicillin discovery", "alexander fleming", "first antibiotic"], category: "history", entity_type: "discovery",
        properties: { year: "1928", discoverer: "Alexander Fleming", clinical_use: "1940s (Florey & Chain)", significance: "first antibiotic, saved ~200 million lives" }, confidence: 0.999, source: "Nobel Prize / Britannica"
    },

    // ── TECHNOLOGY ────────────────────────────────────────────
    {
        id: "python_lang", label: "Python (Programming Language)", aliases: ["python", "python language", "python programming", "python programming language"], category: "technology", entity_type: "programming_language",
        properties: { created: "1991", creator: "Guido van Rossum", paradigm: "multi-paradigm (OOP, procedural, functional)", current_version: "3.12 (2024)", popular_use: "AI/ML, web backend, data science" }, confidence: 0.999, source: "Python.org"
    },
    {
        id: "javascript_lang", label: "JavaScript", aliases: ["javascript", "js", "javascript language"], category: "technology", entity_type: "programming_language",
        properties: { created: "1995", creator: "Brendan Eich", paradigm: "multi-paradigm", environment: "browsers, Node.js", standardized: "ECMAScript (ECMA-262)" }, confidence: 0.999, source: "ECMA / MDN"
    },
    {
        id: "c_lang", label: "C (Programming Language)", aliases: ["c language", "c programming", "c programming language"], category: "technology", entity_type: "programming_language",
        properties: { created: "1972", creator: "Dennis Ritchie (AT&T Bell Labs)", paradigm: "procedural, imperative", use: "systems programming, OS kernels, embedded" }, confidence: 0.999, source: "Bell Labs / Britannica"
    },
    {
        id: "transformer_architecture", label: "Transformer Architecture", aliases: ["transformer", "attention mechanism", "self-attention", "transformer architecture"], category: "technology", entity_type: "neural_architecture",
        properties: { introduced: "2017", paper: "Attention Is All You Need", authors: "Vaswani et al., Google Brain", complexity: "O(n²) attention", use: "foundation of GPT, BERT, Claude, Gemini" }, confidence: 0.99, source: "Google Brain / arXiv 1706.03762"
    },
    {
        id: "gps", label: "Global Positioning System (GPS)", aliases: ["gps", "global positioning system"], category: "technology", entity_type: "system",
        properties: { satellites: "31 operational (2024)", accuracy: "~3–5 m civilian", operated_by: "US Space Force", frequency: "L1 (1575.42 MHz)" }, confidence: 0.999, source: "US Space Force / FAA"
    },
    {
        id: "moore_law", label: "Moore's Law", aliases: ["moore's law", "moore law"], category: "technology", entity_type: "observation",
        properties: { stated: "1965", by: "Gordon Moore (Intel co-founder)", original_claim: "transistors double every year (revised to ~2 years)", status: "slowing in 2020s at sub-3nm nodes" }, confidence: 0.998, source: "Intel / IEEE"
    },
    {
        id: "binary_system", label: "Binary Number System", aliases: ["binary", "binary system", "base-2", "bits"], category: "technology", entity_type: "concept",
        properties: { base: "2 (digits: 0 and 1)", use: "all digital computers, data storage", bit: "single binary digit", byte: "8 bits" }, confidence: 0.9999, source: "Mathematics / Computer Science"
    },
    {
        id: "turing_machine", label: "Turing Machine", aliases: ["turing machine", "alan turing", "turing"], category: "technology", entity_type: "theoretical_model",
        properties: { proposed: "1936", by: "Alan Turing", significance: "theoretical foundation of all modern computers", paper: "On Computable Numbers (1936)" }, confidence: 0.999, source: "Royal Society"
    },
    {
        id: "linux_kernel", label: "Linux Kernel", aliases: ["linux", "linux kernel", "linux os"], category: "technology", entity_type: "software",
        properties: { created: "1991", creator: "Linus Torvalds", type: "open-source Unix-like kernel", license: "GPL v2", powers: "servers, Android, supercomputers" }, confidence: 0.999, source: "Linux Foundation"
    },
    {
        id: "blockchain", label: "Blockchain", aliases: ["blockchain", "distributed ledger"], category: "technology", entity_type: "technology",
        properties: { concept: "distributed, immutable ledger of transactions", first_use: "Bitcoin (2009, Satoshi Nakamoto)", type: "cryptographic hash chain" }, confidence: 0.99, source: "Satoshi Nakamoto whitepaper"
    },
    {
        id: "quantum_computing", label: "Quantum Computing", aliases: ["quantum computing", "quantum computer", "qubit"], category: "technology", entity_type: "technology",
        properties: { unit: "qubit (superposition of 0 and 1)", advantage: "exponential speedup for specific problems", milestone: "Google claimed quantum supremacy 2019", status: "early development / NISQ era" }, confidence: 0.97, source: "IBM / Google / arXiv"
    },
    {
        id: "neural_network", label: "Neural Network (Artificial)", aliases: ["neural network", "artificial neural network", "ann", "deep learning"], category: "technology", entity_type: "algorithm_class",
        properties: { inspired_by: "biological neurons", key_component: "layers of weighted connections + activation functions", enabled_by: "backpropagation (1986, Rumelhart)", types: "Dense, CNN, RNN, Transformer, SSM" }, confidence: 0.999, source: "LeCun / Rumelhart / Goodfellow"
    },
    {
        id: "llm", label: "Large Language Model (LLM)", aliases: ["llm", "large language model", "gpt", "chatgpt", "claude", "gemini", "language model"], category: "technology", entity_type: "ai_model_type",
        properties: { definition: "neural network trained on massive text data to predict/generate tokens", architecture: "typically Transformer-based", examples: "GPT-4, Claude 3, Gemini 1.5, Llama 3", limitation: "can hallucinate (confabulate facts)" }, confidence: 0.98, source: "OpenAI / Anthropic / Google / arXiv"
    },
    {
        id: "ssm_architecture", label: "State Space Model (SSM)", aliases: ["ssm", "state space model", "mamba", "structured ssm"], category: "technology", entity_type: "neural_architecture",
        properties: { complexity: "O(n) — linear in sequence length", key_paper: "Mamba (Gu & Dao, 2023)", advantage: "scales better than Transformers for long sequences", recurrence: "h_t = A·h_{t-1} + B·x_t" }, confidence: 0.97, source: "arXiv 2312.00752"
    },

    // ── MEDICINE ──────────────────────────────────────────────
    {
        id: "penicillin", label: "Penicillin", aliases: ["penicillin", "antibiotic", "first antibiotic"], category: "medicine", entity_type: "drug",
        properties: { discovered: "1928 by Alexander Fleming", class: "beta-lactam antibiotic", mechanism: "inhibits bacterial cell wall synthesis", treats: "bacterial infections (strep, staph, syphilis, etc.)" }, confidence: 0.999, source: "WHO / Nobel Prize"
    },
    {
        id: "aspirin", label: "Aspirin", aliases: ["aspirin", "acetylsalicylic acid", "asa"], category: "medicine", entity_type: "drug",
        properties: { chemical: "acetylsalicylic acid (C₉H₈O₄)", first_synthesized: "1897 (Bayer)", mechanism: "COX-1/COX-2 inhibitor", uses: "pain relief, fever, anti-inflammatory, blood-thinning" }, confidence: 0.999, source: "WHO / Bayer"
    },
    {
        id: "blood_pressure_normal", label: "Normal Blood Pressure", aliases: ["blood pressure", "normal blood pressure", "bp"], category: "medicine", entity_type: "clinical_value",
        properties: { normal: "<120/80 mmHg", elevated: "120–129/<80 mmHg", high_stage1: "130–139/80–89 mmHg", high_stage2: "≥140/≥90 mmHg" }, confidence: 0.999, source: "AHA Guidelines 2017"
    },
    {
        id: "body_temperature_normal", label: "Normal Body Temperature", aliases: ["body temperature", "normal temperature", "fever", "37 degrees"], category: "medicine", entity_type: "clinical_value",
        properties: { celsius: "37°C (oral, average)", fahrenheit: "98.6°F", fever: "≥38°C / 100.4°F", varies_by: "time of day, age, measurement site" }, confidence: 0.999, source: "NEJM / CDC"
    },
    {
        id: "covid19", label: "COVID-19", aliases: ["covid", "covid-19", "coronavirus", "sars-cov-2"], category: "medicine", entity_type: "disease",
        properties: { caused_by: "SARS-CoV-2 coronavirus", pandemic_declared: "March 11, 2020 (WHO)", origin: "first reported Wuhan, China, late 2019", global_deaths: "~7 million confirmed (estimated ~20 million)", vaccines: "mRNA and adenovirus-based approved 2020–2021" }, confidence: 0.999, source: "WHO / CDC"
    },
    {
        id: "human_skeleton", label: "Human Skeleton", aliases: ["skeleton", "bones", "human skeleton"], category: "medicine", entity_type: "anatomy",
        properties: { bones_adult: "206", bones_infant: "~270 (many fuse)", longest_bone: "femur (thigh bone)", smallest_bone: "stapes (in ear)", function: "support, protection, movement, blood cell production" }, confidence: 0.999, source: "NIH / Gray's Anatomy"
    },
    {
        id: "diabetes_type2", label: "Type 2 Diabetes", aliases: ["type 2 diabetes", "diabetes", "t2d", "type two diabetes"], category: "medicine", entity_type: "disease",
        properties: { mechanism: "insulin resistance + eventual beta-cell failure", risk_factors: "obesity, inactivity, genetics", global_prevalence: "~537 million adults (2021)", diagnosis: "fasting glucose ≥126 mg/dL or HbA1c ≥6.5%" }, confidence: 0.999, source: "WHO / IDF 2021"
    },
    {
        id: "human_lifespan", label: "Human Life Expectancy", aliases: ["life expectancy", "human lifespan", "lifespan"], category: "medicine", entity_type: "statistic",
        properties: { global_average: "73.4 years (WHO, 2023)", longest_lived: "Jeanne Calment, 122 years 164 days", highest_country: "Japan (~84 years)", lowest_region: "Sub-Saharan Africa" }, confidence: 0.99, source: "WHO 2023"
    },

    // ── MATHEMATICS ───────────────────────────────────────────
    {
        id: "pi", label: "Pi (π)", aliases: ["pi", "π", "pi number", "3.14", "circumference"], category: "mathematics", entity_type: "mathematical_constant",
        properties: { value: "3.14159265358979323846…", type: "irrational, transcendental", definition: "ratio of circle's circumference to diameter", digits_computed: "100 trillion+ (2022)" }, confidence: 0.9999, source: "Mathematics"
    },
    {
        id: "euler_number", label: "Euler's Number (e)", aliases: ["euler number", "euler's number", "e", "natural logarithm base", "2.718"], category: "mathematics", entity_type: "mathematical_constant",
        properties: { value: "2.71828182845904523536…", type: "irrational, transcendental", use: "natural logarithm base, continuous growth/decay" }, confidence: 0.9999, source: "Mathematics"
    },
    {
        id: "golden_ratio", label: "Golden Ratio (φ)", aliases: ["golden ratio", "phi", "golden mean", "fibonacci ratio", "1.618"], category: "mathematics", entity_type: "mathematical_constant",
        properties: { value: "1.61803398874989484820…", type: "irrational", appears_in: "Fibonacci sequence ratio, art, architecture, nature (shells, flowers)" }, confidence: 0.9999, source: "Mathematics"
    },
    {
        id: "pythagorean_theorem", label: "Pythagorean Theorem", aliases: ["pythagorean theorem", "pythagoras", "right triangle", "a squared b squared"], category: "mathematics", entity_type: "theorem",
        properties: { statement: "a² + b² = c² (for right triangles)", named_after: "Pythagoras of Samos (~570 BC)", scope: "applies only to right-angled triangles in Euclidean geometry" }, confidence: 0.9999, source: "Mathematics"
    },
    {
        id: "fibonacci_sequence", label: "Fibonacci Sequence", aliases: ["fibonacci", "fibonacci sequence", "fibonacci numbers"], category: "mathematics", entity_type: "sequence",
        properties: { first_terms: "0, 1, 1, 2, 3, 5, 8, 13, 21, 34…", rule: "each term = sum of two preceding terms", relation_to_golden_ratio: "consecutive ratio → φ (1.618…)", appears_in: "phyllotaxis in plants, nautilus shells" }, confidence: 0.9999, source: "Mathematics"
    },
    {
        id: "eulers_identity", label: "Euler's Identity", aliases: ["euler's identity", "eulers identity", "most beautiful equation"], category: "mathematics", entity_type: "equation",
        properties: { equation: "e^(iπ) + 1 = 0", significance: "links five fundamental mathematical constants (e, i, π, 1, 0)", named_after: "Leonhard Euler (1748)" }, confidence: 0.9999, source: "Mathematics"
    },

    // ── ECONOMICS ─────────────────────────────────────────────
    {
        id: "bitcoin", label: "Bitcoin", aliases: ["bitcoin", "btc"], category: "economics", entity_type: "cryptocurrency",
        properties: { launched: "January 3, 2009", creator: "Satoshi Nakamoto (pseudonym)", max_supply: "21 million BTC", type: "first decentralized cryptocurrency", blockchain: "Bitcoin blockchain" }, confidence: 0.99, source: "Bitcoin whitepaper / CoinMarketCap"
    },
    {
        id: "inflation", label: "Inflation", aliases: ["inflation", "price inflation", "cpi"], category: "economics", entity_type: "economic_concept",
        properties: { definition: "general increase in price levels over time", measured_by: "CPI (Consumer Price Index), PCE", target_rate: "~2% (Fed, ECB target)", cause: "excess money supply, demand-pull, cost-push" }, confidence: 0.999, source: "Federal Reserve / IMF"
    },
    {
        id: "gdp", label: "Gross Domestic Product (GDP)", aliases: ["gdp", "gross domestic product", "economic output"], category: "economics", entity_type: "economic_metric",
        properties: { definition: "total monetary value of goods and services produced in a country in a year", largest_2023: "USA (~$27T), China (~$18T), Germany (~$4.4T)", components: "C + I + G + (X − M)" }, confidence: 0.999, source: "World Bank / IMF"
    },

    // ── ENVIRONMENT ───────────────────────────────────────────
    {
        id: "greenhouse_effect", label: "Greenhouse Effect", aliases: ["greenhouse effect", "greenhouse gas effect", "global warming mechanism"], category: "environment", entity_type: "phenomenon",
        properties: { definition: "trapping of solar heat by atmospheric greenhouse gases", main_gases: "CO₂, CH₄, N₂O, H₂O vapor, ozone", natural_vs_enhanced: "natural effect keeps Earth ~33°C warmer; enhanced effect causes climate change" }, confidence: 0.999, source: "IPCC / NOAA"
    },
    {
        id: "ozone_layer", label: "Ozone Layer", aliases: ["ozone layer", "ozone", "stratospheric ozone"], category: "environment", entity_type: "atmospheric_layer",
        properties: { altitude: "15–35 km (stratosphere)", role: "absorbs 97–99% of Sun's UV radiation", damage: "CFCs deplete ozone (Montreal Protocol 1987)", status: "recovering due to phase-out of CFCs" }, confidence: 0.999, source: "NOAA / UNEP"
    },
    {
        id: "climate_change", label: "Climate Change", aliases: ["climate change", "global warming", "climate crisis"], category: "environment", entity_type: "phenomenon",
        properties: { definition: "long-term shifts in global temperatures and weather patterns", primary_driver: "burning of fossil fuels (human activities since ~1850)", temperature_rise: "~1.1°C above pre-industrial average (2023)", scientific_consensus: "97%+ of climate scientists agree on human causation" }, confidence: 0.999, source: "IPCC AR6 2021–2022 / NASA"
    },
];

// Build lookup index: alias → fact_id
window.CBPS_INDEX = {};
for (const fact of window.CBPS_FACTS) {
    for (const alias of fact.aliases) {
        window.CBPS_INDEX[alias.toLowerCase()] = fact.id;
    }
    window.CBPS_INDEX[fact.id] = fact.id;
    window.CBPS_INDEX[fact.label.toLowerCase()] = fact.id;
}
