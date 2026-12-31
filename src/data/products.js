export const products = [
    {
        id: 1,
        slug: 'free-flow-fine-salt',
        name: 'Free Flow Fine Salt',
        metaDescription: 'Free flow fine salt from Ramesh Salt, Thoothukudi. 99.2% NaCl, 0.2% moisture. Bulk supply for food processing, textile, tanning and chemical buyers.',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_in_a_bowl.jpg',
        desc: 'A staple in standard food processing and chemical manufacturing, triple-refined for flow consistency. Extracted from pure free flow salt, it is a key raw material for tanning, pottery, bleaching, soap, and the chemical industry.',
        specs: { nacl: '99.2%', moisture: '0.2%', whiteness: '96', texture: 'Fine Flow' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis',
            'Tanning & Bleaching',
            'Detergents & Soap'
        ],
        useCases: [
            {
                title: 'Food Industry - Automated Processing',
                description: 'Simplifies bulk handling with automated systems for precise dispensing.',
                metrics: '15-20% reduction in salt wastage • 10% increase in processing speed'
            },
            {
                title: 'Chemical & Industrial Applications',
                description: 'Ideal as raw material in electrolysis, tanning, pottery, bleaching, and soap manufacturing.',
                metrics: 'Certified PPM-Limit Tolerances • Heavy Metal Free'
            }
        ]
    },
    {
        id: 2,
        slug: 'powder-salt',
        name: 'Powder Salt',
        metaDescription: 'Powder salt (200 mesh, 99.0% NaCl) from Ramesh Salt, Thoothukudi. Bulk supply for food processing, soap, dye and industrial buyers.',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Agarose_powder.jpg',
        desc: 'Micro-fine crystal powder salt, customized for rapid dissolution and uniform mixing. The fine texture of crystal powder salt makes it a staple in food processing, soap making, and modern industrial chemistry.',
        specs: { nacl: '99.0%', moisture: '0.15%', whiteness: '98', mesh: '200' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis',
            'Tanning & Bleaching',
            'Detergents & Soap',
            'Pigments & Dyes',
            'Demineralization of Water',
            'Deicing & Industrial Thawing'
        ]
    },
    {
        id: 3,
        slug: 'celtic-sea-salt',
        name: 'Celtic Sea Salt',
        metaDescription: 'Non-iodised, solar-crystallised Celtic sea salt from Ramesh Salt, Thoothukudi (Tuticorin). Bulk supply for culinary and food brands.',
        category: 'Premium Edible',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sea_salt_large_grain_V1.jpg',
        desc: 'Artisanal organic sea salt harvested using low-temperature solar crystallization. Rich in electrolytes like sodium, potassium, and magnesium to maintain fluid balance, nerve function, and proper hydration.',
        specs: { electrolytes: 'Rich', size: 'Small & Lightweight', iodine: 'Non-Iodized', quality: 'Tuticorin Source' },
        applications: [
            'Premium Culinary Seasoning',
            'Organic Health & Wellness',
            'Fluid Balance & Hydration',
            'Nerve & Muscle Support',
            'Dietary Electrolyte Blends'
        ],
        useCases: [
            {
                title: 'Nerve & Muscle Function',
                description: 'Essential minerals play critical roles in supporting nerve signal transduction and muscle activity.',
                metrics: 'Naturally balanced magnesium and potassium traces'
            },
            {
                title: 'Hydration & Fluid Balance',
                description: 'Contributes to maintaining proper hydration levels when consumed in moderation.',
                metrics: 'Typically non-iodized organic crystalline structure'
            }
        ]
    },
    {
        id: 4,
        slug: 'non-iodised-sea-salt',
        name: 'Non-Iodised Sea Salt',
        metaDescription: 'Non-iodised sea salt with no additives (98.5% NaCl) from Ramesh Salt, Thoothukudi. Bulk supply for food, feed, textile and water treatment.',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/San_diego_bay_salt_pile.jpg',
        desc: 'Minimally processed natural sea salt produced by evaporating seawater without any added iodine or artificial anti-caking agents.',
        specs: { nacl: '98.5%', processing: 'Minimal', additives: 'None', iodine: 'Non-Iodized' },
        applications: [
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis & Chlorination',
            'Tanning & Curing',
            'Detergents & Soap',
            'Pigments & Fine Chemicals',
            'Demineralization of Water',
            'Deicing & Industrial Thawing'
        ]
    },
    {
        id: 5,
        slug: 'non-iodised-crystal-salt',
        name: 'Non-Iodised Crystal Salt',
        metaDescription: 'Non-iodised crystal salt (98.5% NaCl, large crystals) from Ramesh Salt, Thoothukudi. Bulk supply for preservation, feed and industrial use.',
        category: 'Edible & Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rock_salt_(halitite)_7.jpg?width=800',
        desc: 'Large cubic crystal mineral-rich salt valued for its large structure, gradual dissolution properties, and lack of intensive processing. Its uses span culinary arts, preservation, and chemical industries.',
        specs: { nacl: '98.5%', structure: 'Large Crystal', processing: 'Artisanal', iodine: 'Non-Iodized' },
        applications: [
            'Culinary Arts & Preservation',
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Textile Dyeing',
            'Electrolysis & Chlorination',
            'Tanning & Soap',
            'Pigments & Demineralization',
            'Deicing & Industrial Thawing'
        ]
    },
    {
        id: 6,
        slug: 'non-iodised-free-flow-salt',
        name: 'Non-Iodised Free Flow Salt',
        metaDescription: 'Low-PPM non-iodised free flow salt (99.0% NaCl) made in Thoothukudi by Ramesh Salt for textile dyeing, soap and industrial buyers.',
        category: 'Textile Industrial',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_Farmers_-_Pak_Thale-edit1.jpg',
        desc: 'Specialized low-PPM free flow salt produced in our Tuticorin factory from high-purity crystal salt. Optimized as an electrolyte driver for fabric dye fixation, soap-making, and industrial chemistry.',
        specs: { nacl: '99.0%', ppm: 'Low Limits', source: 'Crystals', iodine: 'Non-Iodized' },
        applications: [
            'Low PPM Textile Dyeing',
            'Food Processing',
            'Poultry Feed Manufacturing',
            'Cattle Feed Manufacturing',
            'Water-Softening',
            'Pharmaceuticals',
            'Electrolysis',
            'Tanning & Pottery',
            'Detergents & Bleaching',
            'Pigments & Soap',
            'Demineralization of Water'
        ]
    },
    {
        id: 7,
        slug: 'aquaculture-salt',
        name: 'Aquaculture Salt',
        metaDescription: 'Aquaculture salt from Ramesh Salt, Thoothukudi, for shrimp hatcheries, fish farms and ponds. Supplied in 50 kg packs and in bulk.',
        category: 'Marine Specialized',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sea_salt_large_grain_V1.jpg',
        desc: 'Produced specifically for aquaculture cultivation, in which the magnesium, calcium, and all other mineral components are of superior quality to optimize hatchery survival rates.',
        specs: { magnesium: 'Superior', calcium: 'Superior', purity: 'Premium', purpose: 'Aquaculture' },
        applications: [
            'Aquaculture Ponds',
            'Shrimp Hatcheries',
            'Fish Cultivation Farms',
            'Marine Life Habitats',
            'Water Quality Control'
        ]
    },
    {
        id: 8,
        slug: 'pickling-salt',
        name: 'Pickling Salt',
        metaDescription: 'Pickling salt in crystal and free flow grades from Ramesh Salt, Thoothukudi. Low moisture, 50 kg packs, for pickle makers, snack brands and kitchens.',
        category: 'Preservation Edible',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salt_shaker_on_white_background.jpg',
        desc: 'Manufactured specifically for pickles and snack preservation. We supply two premium types: superior quality crystal salt and superior quality free flow salt, with low moisture and zero insolubles.',
        specs: { moisture: 'Low (<0.15%)', insolubles: 'Minimal', grade: 'Superior', variants: 'Crystal & Free Flow' },
        applications: [
            'Commercial Pickle Production',
            'Uniform Snack Seasoning (Chips, Popcorn)',
            'Blending & Dry Seasoning Mixes',
            'Hotel & Restaurant Kitchens',
            'Cured Meat Preservative',
            'Bakery Product Blending'
        ],
        useCases: [
            {
                title: 'Uniform Seasoning & Taste',
                description: 'Used in automated snack lines to ensure consistent taste profiles on chips and popcorn.',
                metrics: 'Fine granules dissolve and blend instantly'
            },
            {
                title: 'Professional Kitchens & Hospitality',
                description: 'Preferred by hotels and restaurant chains for accurate measurement and ease of handling in fast-paced kitchens.',
                metrics: 'Accurate dry measuring, low moisture flow'
            }
        ]
    }
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
