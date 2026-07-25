import { db } from './src/lib/db';

const categories = [
  { name: 'Pain Relief', slug: 'pain-relief', description: 'Painkillers, anti-inflammatories and fever reducers', icon: 'Pill', sortOrder: 1, image: '/hero-pharmacy.png' },
  { name: 'Antibiotics & Antivirals', slug: 'antibiotics-antivirals', description: 'Prescription antibiotics and antiviral medications', icon: 'Shield', sortOrder: 2, image: null },
  { name: 'Vitamins & Supplements', slug: 'vitamins-supplements', description: 'Essential vitamins, minerals and dietary supplements', icon: 'Apple', sortOrder: 3, image: null },
  { name: 'Diabetes Care', slug: 'diabetes-care', description: 'Glucose monitors, test strips and diabetes medications', icon: 'Heart', sortOrder: 4, image: null },
  { name: 'First Aid', slug: 'first-aid', description: 'Bandages, antiseptics and emergency medical supplies', icon: 'Cross', sortOrder: 5, image: null },
  { name: 'Skin Care', slug: 'skin-care', description: 'Dermatological products, creams and lotions', icon: 'Sparkles', sortOrder: 6, image: null },
  { name: 'Baby & Mother', slug: 'baby-mother', description: 'Baby care products, prenatal vitamins and maternal health', icon: 'Baby', sortOrder: 7, image: null },
  { name: 'Sexual Health', slug: 'sexual-health', description: 'Family planning, reproductive health and wellness products', icon: 'HeartPulse', sortOrder: 8, image: null },
  { name: 'Cough & Cold', slug: 'cough-cold', description: 'Cough syrups, decongestants and cold remedies', icon: 'Wind', sortOrder: 9, image: null },
  { name: 'Digestive Health', slug: 'digestive-health', description: 'Antacids, probiotics and digestive aids', icon: 'CircleDot', sortOrder: 10, image: null },
  { name: 'Eye & Ear Care', slug: 'eye-ear-care', description: 'Eye drops, ear drops and optical care products', icon: 'Eye', sortOrder: 11, image: null },
  { name: 'Medical Devices', slug: 'medical-devices', description: 'Blood pressure monitors, thermometers and health devices', icon: 'Stethoscope', sortOrder: 12, image: null },
];

const products = [
  // Pain Relief
  { name: 'Panadol Extra 500mg', slug: 'panadol-extra-500mg', shortDescription: 'Fast-acting pain and fever relief', description: 'Panadol Extra provides effective relief from headache, migraine, backache, rheumatic and muscle pain, toothache and period pain. Contains paracetamol 500mg and caffeine 65mg for enhanced pain relief. Suitable for adults and children over 12 years.', price: 150, originalPrice: 180, categoryId: 'pain-relief', manufacturer: 'GSK', brand: 'Panadol', dosageForm: 'Tablets', packSize: '24 tablets', activeIngredients: 'Paracetamol 500mg, Caffeine 65mg', requiresPrescription: false, rating: 4.7, reviewCount: 234, isFeatured: true, isBestseller: true, tags: 'headache,fever,pain,paracetamol' },
  { name: 'Ibuprofen 400mg', slug: 'ibuprofen-400mg', shortDescription: 'Anti-inflammatory pain relief tablets', description: 'Ibuprofen 400mg tablets provide effective relief from pain, inflammation and fever. Ideal for headaches, dental pain, menstrual cramps, muscle aches and arthritis. Fast-acting formula for when you need relief most.', price: 280, originalPrice: 350, categoryId: 'pain-relief', manufacturer: 'Laborex', brand: 'Ibuprofen', dosageForm: 'Tablets', packSize: '30 tablets', activeIngredients: 'Ibuprofen 400mg', requiresPrescription: false, rating: 4.5, reviewCount: 189, isBestseller: true, tags: 'inflammation,pain,ibuprofen,arthritis' },
  { name: 'Diclofenac Gel 1%', slug: 'diclofenac-gel-1', shortDescription: 'Topical anti-inflammatory gel for muscle and joint pain', description: 'Diclofenac Gel 1% provides targeted relief from muscle and joint pain. Easy-to-apply topical formula that penetrates deep to reduce inflammation. Ideal for sports injuries, back pain and arthritis.', price: 450, originalPrice: 520, categoryId: 'pain-relief', manufacturer: 'Novartis', brand: 'Voltaren', dosageForm: 'Gel', packSize: '50g tube', activeIngredients: 'Diclofenac Diethylammonium 1%', requiresPrescription: false, rating: 4.3, reviewCount: 98, tags: 'muscle pain,joint pain,gel,topical' },
  { name: 'Aspirin 300mg', slug: 'aspirin-300mg', shortDescription: 'Trusted pain relief and blood thinner', description: 'Aspirin 300mg tablets for relief of mild to moderate pain, fever and inflammation. Also used as a blood thinner for heart health. One of the most trusted medications worldwide.', price: 85, categoryId: 'pain-relief', manufacturer: 'Bayer', brand: 'Aspirin', dosageForm: 'Tablets', packSize: '30 tablets', activeIngredients: 'Aspirin 300mg', requiresPrescription: false, rating: 4.4, reviewCount: 156, tags: 'aspirin,pain,fever,blood thinner' },

  // Antibiotics
  { name: 'Amoxicillin 500mg Capsules', slug: 'amoxicillin-500mg', shortDescription: 'Broad-spectrum antibiotic capsules', description: 'Amoxicillin 500mg capsules for the treatment of bacterial infections including ear infections, urinary tract infections, skin infections and respiratory tract infections. Requires valid prescription from a licensed medical practitioner.', price: 650, originalPrice: 780, categoryId: 'antibiotics-antivirals', manufacturer: 'Cosmos', brand: 'Amoxil', dosageForm: 'Capsules', packSize: '21 capsules', activeIngredients: 'Amoxicillin Trihydrate 500mg', requiresPrescription: true, rating: 4.6, reviewCount: 87, isFeatured: true, tags: 'antibiotic,infection,bacterial,amoxicillin' },
  { name: 'Azithromycin 500mg', slug: 'azithromycin-500mg', shortDescription: 'Powerful antibiotic for respiratory infections', description: 'Azithromycin 500mg tablets for the treatment of various bacterial infections including pneumonia, sinusitis, and skin infections. Convenient once-daily dosing for 3 days. Prescription required.', price: 850, originalPrice: 1000, categoryId: 'antibiotics-antivirals', manufacturer: 'Pfizer', brand: 'Zithromax', dosageForm: 'Tablets', packSize: '3 tablets', activeIngredients: 'Azithromycin 500mg', requiresPrescription: true, rating: 4.5, reviewCount: 65, tags: 'antibiotic,respiratory,azithromycin' },
  { name: 'Metronidazole 400mg', slug: 'metronidazole-400mg', shortDescription: 'Antibiotic for bacterial and protozoal infections', description: 'Metronidazole 400mg tablets effective against various bacterial and protozoal infections. Used for dental infections, gynecological infections and gastrointestinal infections. Prescription required.', price: 320, categoryId: 'antibiotics-antivirals', manufacturer: 'Laborate', brand: 'Flagyl', dosageForm: 'Tablets', packSize: '30 tablets', activeIngredients: 'Metronidazole 400mg', requiresPrescription: true, rating: 4.3, reviewCount: 45, tags: 'antibiotic,protozoal,metronidazole' },

  // Vitamins
  { name: 'Vitamin C 1000mg', slug: 'vitamin-c-1000mg', shortDescription: 'High-potency immune system support', description: 'Vitamin C 1000mg effervescent tablets for immune system support. Helps protect against oxidative stress and supports collagen formation. Delicious orange flavor. One tablet daily dissolved in water.', price: 1200, originalPrice: 1500, categoryId: 'vitamins-supplements', manufacturer: 'Biopharma', brand: 'VitC+', dosageForm: 'Effervescent Tablets', packSize: '20 tablets', activeIngredients: 'Vitamin C (Ascorbic Acid) 1000mg', requiresPrescription: false, rating: 4.8, reviewCount: 312, isFeatured: true, isBestseller: true, isNewArrival: true, tags: 'vitamin c,immune,antioxidant,effervescent' },
  { name: 'Multivitamin for Adults', slug: 'multivitamin-adults', shortDescription: 'Complete daily nutrition in one tablet', description: 'Comprehensive multivitamin formulated for adults. Contains 23 essential vitamins and minerals including A, B-complex, C, D, E, zinc and iron. Supports energy, immunity and overall well-being.', price: 1800, originalPrice: 2200, categoryId: 'vitamins-supplements', manufacturer: 'Centrum', brand: 'Centrum', dosageForm: 'Tablets', packSize: '60 tablets', activeIngredients: 'Multiple Vitamins & Minerals', requiresPrescription: false, rating: 4.7, reviewCount: 278, isBestseller: true, tags: 'multivitamin,daily,energy,wellness' },
  { name: 'Omega-3 Fish Oil 1000mg', slug: 'omega-3-fish-oil', shortDescription: 'Heart and brain health support', description: 'Premium Omega-3 Fish Oil capsules rich in EPA and DHA. Supports cardiovascular health, brain function and joint mobility. Molecularly distilled for purity. No fishy aftertaste.', price: 1500, originalPrice: 1800, categoryId: 'vitamins-supplements', manufacturer: 'Nature\'s Bounty', brand: 'Omega-3', dosageForm: 'Softgel Capsules', packSize: '90 capsules', activeIngredients: 'EPA 360mg, DHA 240mg', requiresPrescription: false, rating: 4.6, reviewCount: 198, isFeatured: true, tags: 'omega-3,fish oil,heart,brain,EPA,DHA' },
  { name: 'Calcium + Vitamin D3', slug: 'calcium-vitamin-d3', shortDescription: 'Strong bones and teeth support', description: 'Calcium 600mg with Vitamin D3 400IU for optimal bone health. Helps prevent osteoporosis and supports strong teeth. Essential for women, elderly and growing children.', price: 950, categoryId: 'vitamins-supplements', manufacturer: 'Caltrate', brand: 'Caltrate', dosageForm: 'Tablets', packSize: '60 tablets', activeIngredients: 'Calcium Carbonate 600mg, Vitamin D3 400IU', requiresPrescription: false, rating: 4.5, reviewCount: 145, tags: 'calcium,vitamin d,bones,osteoporosis' },
  { name: 'Zinc + Vitamin C Tablets', slug: 'zinc-vitamin-c', shortDescription: 'Dual-action immune defense formula', description: 'Zinc 15mg combined with Vitamin C 250mg for powerful immune system support. Helps reduce duration and severity of cold symptoms. Suitable for daily use during cold season.', price: 680, originalPrice: 850, categoryId: 'vitamins-supplements', manufacturer: 'Biopharma', brand: 'ZincPlus', dosageForm: 'Chewable Tablets', packSize: '60 tablets', activeIngredients: 'Zinc 15mg, Vitamin C 250mg', requiresPrescription: false, rating: 4.4, reviewCount: 167, isNewArrival: true, tags: 'zinc,vitamin c,immune,cold' },

  // Diabetes Care
  { name: 'Glucometer + 25 Strips', slug: 'glucometer-strips', shortDescription: 'Accurate blood glucose monitoring kit', description: 'Digital glucometer kit with 25 test strips for accurate blood glucose monitoring. Features easy-to-read display, memory for 500 readings and fast 5-second results. Includes lancing device and lancets.', price: 3500, originalPrice: 4200, categoryId: 'diabetes-care', manufacturer: 'Accu-Chek', brand: 'Accu-Chek', dosageForm: 'Device', packSize: '1 meter + 25 strips', activeIngredients: null, requiresPrescription: false, rating: 4.6, reviewCount: 89, isFeatured: true, tags: 'glucometer,blood sugar,diabetes,monitoring' },
  { name: 'Metformin 500mg', slug: 'metformin-500mg', shortDescription: 'First-line diabetes medication', description: 'Metformin 500mg tablets for the management of type 2 diabetes. Helps control blood sugar levels when combined with diet and exercise. Most commonly prescribed diabetes medication worldwide. Prescription required.', price: 180, categoryId: 'diabetes-care', manufacturer: 'Merck', brand: 'Glucophage', dosageForm: 'Tablets', packSize: '60 tablets', activeIngredients: 'Metformin Hydrochloride 500mg', requiresPrescription: true, rating: 4.4, reviewCount: 56, isBestseller: true, tags: 'diabetes,metformin,blood sugar,type 2' },

  // First Aid
  { name: 'First Aid Kit Premium', slug: 'first-aid-kit-premium', shortDescription: 'Complete emergency first aid kit', description: 'Comprehensive first aid kit for home, office and travel. Contains 120 essential items including bandages, antiseptic wipes, gauze, scissors, gloves, tweezers and more. Durable carrying case.', price: 2800, originalPrice: 3500, categoryId: 'first-aid', manufacturer: 'First Aid Only', brand: 'Premium', dosageForm: 'Kit', packSize: '120 pieces', activeIngredients: null, requiresPrescription: false, rating: 4.7, reviewCount: 76, isFeatured: true, tags: 'first aid,emergency,bandages,kit' },
  { name: 'Dettol Antiseptic 500ml', slug: 'dettol-antiseptic-500ml', shortDescription: 'Trusted antiseptic disinfectant', description: 'Dettol Antiseptic Disinfectant Liquid for wound care and household hygiene. Kills 99.9% of germs. Can be used for wound cleaning, bathing and surface disinfection. Trusted protection for the whole family.', price: 520, originalPrice: 600, categoryId: 'first-aid', manufacturer: 'Reckitt', brand: 'Dettol', dosageForm: 'Liquid', packSize: '500ml', activeIngredients: 'Chloroxylenol 4.8% w/v', requiresPrescription: false, rating: 4.8, reviewCount: 234, isBestseller: true, tags: 'antiseptic,dettol,disinfectant,germs' },

  // Skin Care
  { name: 'Hydrocortisone Cream 1%', slug: 'hydrocortisone-cream-1', shortDescription: 'Anti-itch and anti-inflammatory cream', description: 'Hydrocortisone cream 1% for the relief of itching, redness and inflammation associated with skin conditions such as eczema, dermatitis and insect bites. Mild strength suitable for sensitive skin.', price: 350, categoryId: 'skin-care', manufacturer: 'Teva', brand: 'Hydrocortisone', dosageForm: 'Cream', packSize: '30g tube', activeIngredients: 'Hydrocortisone 1%', requiresPrescription: false, rating: 4.3, reviewCount: 67, tags: 'itch,eczema,dermatitis,cream,skin' },
  { name: 'Sunscreen SPF 50+', slug: 'sunscreen-spf-50', shortDescription: 'Ultra-protection broad spectrum sunscreen', description: 'Advanced SPF 50+ broad spectrum sunscreen with UVA and UVB protection. Water-resistant formula suitable for all skin types. Lightweight, non-greasy texture. Protects against sunburn and premature aging.', price: 1800, originalPrice: 2200, categoryId: 'skin-care', manufacturer: 'La Roche-Posay', brand: 'Anthelios', dosageForm: 'Cream', packSize: '200ml', activeIngredients: 'Avobenzone, Homosalate, Octisalate', requiresPrescription: false, rating: 4.6, reviewCount: 123, isFeatured: true, isNewArrival: true, tags: 'sunscreen,SPF,UV protection,skin' },
  { name: 'Sorbolene Moisturizer 500ml', slug: 'sorbelene-moisturizer', shortDescription: 'Gentle hydrating moisturizer for dry skin', description: 'Sorbelene cream with glycerin for deep hydration. Fragrance-free formula suitable for sensitive skin and babies. Helps restore skin barrier and prevent moisture loss. Dermatologist recommended.', price: 750, categoryId: 'skin-care', manufacturer: 'DermaVeen', brand: 'Sorbelene', dosageForm: 'Cream', packSize: '500ml', activeIngredients: 'Sorbelene, Glycerin', requiresPrescription: false, rating: 4.5, reviewCount: 89, tags: 'moisturizer,dry skin,hydration,sensitive' },

  // Baby & Mother
  { name: 'Prenatal Vitamins', slug: 'prenatal-vitamins', shortDescription: 'Complete nutrition for expectant mothers', description: 'Specially formulated prenatal multivitamin with folic acid 800mcg, iron, calcium and DHA. Supports healthy fetal development and maternal health during pregnancy and breastfeeding. One daily softgel.', price: 2200, originalPrice: 2600, categoryId: 'baby-mother', manufacturer: 'Elevit', brand: 'Elevit', dosageForm: 'Softgel Capsules', packSize: '60 capsules', activeIngredients: 'Folic Acid 800mcg, Iron 60mg, DHA 200mg', requiresPrescription: false, rating: 4.8, reviewCount: 156, isFeatured: true, isBestseller: true, tags: 'prenatal,pregnancy,folic acid,mother,baby' },
  { name: 'Baby Diaper Rash Cream', slug: 'diaper-rash-cream', shortDescription: 'Gentle protection for baby\'s delicate skin', description: 'Zinc oxide diaper rash cream that creates a protective barrier against wetness. Clinically proven to reduce diaper rash within 3 days. Fragrance-free, pediatrician tested. Suitable from birth.', price: 480, categoryId: 'baby-mother', manufacturer: 'Sudocrem', brand: 'Sudocrem', dosageForm: 'Cream', packSize: '125g', activeIngredients: 'Zinc Oxide 15.25%', requiresPrescription: false, rating: 4.7, reviewCount: 198, isBestseller: true, tags: 'baby,diaper,rash,zinc oxide,pediatric' },

  // Sexual Health
  { name: 'Male Condoms Premium (12 Pack)', slug: 'condoms-premium-12', shortDescription: 'Ultra-thin premium condoms for safety and pleasure', description: 'Premium quality ultra-thin latex condoms for dual protection against pregnancy and STIs. Electronically tested for safety. Lubricated with silicone-based lubricant. Natural feel.', price: 550, originalPrice: 700, categoryId: 'sexual-health', manufacturer: 'Durex', brand: 'Durex', dosageForm: 'Device', packSize: '12 pieces', activeIngredients: null, requiresPrescription: false, rating: 4.4, reviewCount: 87, tags: 'condoms,protection,family planning,safe sex' },
  { name: 'Emergency Contraceptive Pill', slug: 'emergency-contraceptive', shortDescription: 'Morning-after pill for emergency contraception', description: 'Levonorgestrel emergency contraceptive pill. Effective when taken within 72 hours of unprotected intercourse. Most effective when taken as soon as possible. Single dose tablet.', price: 500, categoryId: 'sexual-health', manufacturer: 'GynFamily', brand: 'Postinor-2', dosageForm: 'Tablets', packSize: '2 tablets', activeIngredients: 'Levonorgestrel 0.75mg', requiresPrescription: false, rating: 4.2, reviewCount: 342, isBestseller: true, tags: 'contraception,emergency,morning after,levonorgestrel' },

  // Cough & Cold
  { name: 'Cough Syrup Expectorant', slug: 'cough-syrup-expectorant', shortDescription: 'Effective relief from chesty coughs', description: 'Expectorant cough syrup for the relief of chesty coughs. Helps loosen and expel mucus from the chest. Contains guaifenesin for effective mucus clearance. Pleasant honey and lemon flavor. Suitable for adults and children over 6.', price: 380, originalPrice: 450, categoryId: 'cough-cold', manufacturer: 'Benylin', brand: 'Benylin', dosageForm: 'Syrup', packSize: '200ml', activeIngredients: 'Guaifenesin 100mg/5ml', requiresPrescription: false, rating: 4.5, reviewCount: 134, isBestseller: true, tags: 'cough,chesty,expectorant,mucus,cold' },
  { name: 'Antihistamine Tablets 10mg', slug: 'antihistamine-10mg', shortDescription: 'Non-drowsy allergy and hayfever relief', description: 'Cetirizine 10mg tablets for relief from allergy symptoms including sneezing, runny nose, itchy eyes and skin rash. Once-daily non-drowsy formula. Fast-acting relief within 20 minutes.', price: 250, categoryId: 'cough-cold', manufacturer: 'UCB', brand: 'Zyrtec', dosageForm: 'Tablets', packSize: '30 tablets', activeIngredients: 'Cetirizine Hydrochloride 10mg', requiresPrescription: false, rating: 4.6, reviewCount: 203, tags: 'allergy,antihistamine,hayfever,sneezing,itchy' },

  // Digestive Health
  { name: 'Omeprazole 20mg', slug: 'omeprazole-20mg', shortDescription: 'Acid reflux and heartburn relief', description: 'Omeprazole 20mg capsules for the treatment of acid reflux, heartburn and stomach ulcers. Reduces stomach acid production for lasting relief. Take once daily before breakfast for best results.', price: 420, originalPrice: 500, categoryId: 'digestive-health', manufacturer: 'AstraZeneca', brand: 'Losec', dosageForm: 'Capsules', packSize: '28 capsules', activeIngredients: 'Omeprazole 20mg', requiresPrescription: false, rating: 4.5, reviewCount: 167, isBestseller: true, isFeatured: true, tags: 'acid reflux,heartburn,ulcer,stomach,omeprazole' },
  { name: 'Probiotics 10 Billion CFU', slug: 'probiotics-10b', shortDescription: 'Advanced gut health probiotic supplement', description: 'Multi-strain probiotic with 10 billion CFU per capsule for optimal digestive health. Contains 8 probiotic strains including Lactobacillus and Bifidobacterium. Supports gut flora balance and immune function.', price: 1600, categoryId: 'digestive-health', manufacturer: 'Align', brand: 'Align', dosageForm: 'Capsules', packSize: '28 capsules', activeIngredients: '10 Billion CFU Multi-Strain Probiotics', requiresPrescription: false, rating: 4.4, reviewCount: 89, isNewArrival: true, tags: 'probiotics,gut health,digestion,CFU' },

  // Eye & Ear Care
  { name: 'Lubricating Eye Drops', slug: 'lubricating-eye-drops', shortDescription: 'Relief from dry, tired eyes', description: 'Preservative-free lubricating eye drops for instant relief from dry, tired and irritated eyes. Safe for contact lens wearers. Provides long-lasting hydration. Sterile single-dose vials.', price: 650, originalPrice: 800, categoryId: 'eye-ear-care', manufacturer: 'Alcon', brand: 'Systane', dosageForm: 'Eye Drops', packSize: '30 x 0.4ml vials', activeIngredients: 'Polyethylene Glycol 400, Propylene Glycol', requiresPrescription: false, rating: 4.6, reviewCount: 112, isFeatured: true, tags: 'eye drops,dry eyes,lubricant,contact lenses' },

  // Medical Devices
  { name: 'Digital Blood Pressure Monitor', slug: 'blood-pressure-monitor', shortDescription: 'Automatic upper arm BP monitor', description: 'Fully automatic digital blood pressure monitor with wide-range cuff. Features irregular heartbeat detection, memory for 120 readings and WHO classification indicator. Clinically validated accuracy. Includes batteries and carrying case.', price: 4500, originalPrice: 5500, categoryId: 'medical-devices', manufacturer: 'Omron', brand: 'Omron', dosageForm: 'Device', packSize: '1 monitor + cuff', activeIngredients: null, requiresPrescription: false, rating: 4.7, reviewCount: 98, isFeatured: true, isBestseller: true, tags: 'blood pressure,monitor,hypertension,Omron,medical device' },
  { name: 'Infrared Thermometer', slug: 'infrared-thermometer', shortDescription: 'Non-contact digital thermometer', description: 'Infrared non-contact forehead thermometer for accurate temperature reading in 1 second. Large backlit LCD display, fever alert, memory for 32 readings. Safe and hygienic for the whole family. Suitable for all ages.', price: 2500, originalPrice: 3000, categoryId: 'medical-devices', manufacturer: 'Braun', brand: 'Braun', dosageForm: 'Device', packSize: '1 thermometer', activeIngredients: null, requiresPrescription: false, rating: 4.5, reviewCount: 76, isNewArrival: true, tags: 'thermometer,temperature,fever,infrared,non-contact' },
  { name: 'Pulse Oximeter', slug: 'pulse-oximeter', shortDescription: 'Fingertip blood oxygen and pulse monitor', description: 'Compact fingertip pulse oximeter for measuring blood oxygen saturation (SpO2) and pulse rate. OLED display, auto power-off, suitable for sports and aviation use. Lightweight and portable.', price: 1800, categoryId: 'medical-devices', manufacturer: 'Beurer', brand: 'Beurer', dosageForm: 'Device', packSize: '1 oximeter', activeIngredients: null, requiresPrescription: false, rating: 4.4, reviewCount: 54, tags: 'oximeter,oxygen,pulse,SpO2,medical device' },
];

async function seed() {
  console.log('🌱 Seeding Afya Pharmacy database...');

  // Create categories
  const createdCategories: Record<string, string> = {};
  for (const cat of categories) {
    const created = await db.category.create({ data: cat });
    createdCategories[cat.slug] = created.id;
    console.log(`  ✓ Category: ${cat.name}`);
  }

  // Create products
  for (const prod of products) {
    const categoryId = createdCategories[prod.categoryId];
    if (!categoryId) {
      console.error(`  ✗ Category not found for: ${prod.name} (${prod.categoryId})`);
      continue;
    }

    const discount = prod.originalPrice
      ? Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100)
      : undefined;

    await db.product.create({
      data: {
        name: prod.name,
        slug: prod.slug,
        shortDescription: prod.shortDescription,
        description: prod.description,
        price: prod.price,
        originalPrice: prod.originalPrice,
        categoryId,
        manufacturer: prod.manufacturer,
        brand: prod.brand,
        dosageForm: prod.dosageForm,
        packSize: prod.packSize,
        activeIngredients: prod.activeIngredients,
        requiresPrescription: prod.requiresPrescription,
        inStock: true,
        stockCount: Math.floor(Math.random() * 200) + 10,
        rating: prod.rating,
        reviewCount: prod.reviewCount,
        isFeatured: prod.isFeatured || false,
        isBestseller: prod.isBestseller || false,
        isNewArrival: prod.isNewArrival || false,
        discount,
        tags: prod.tags,
      },
    });
    console.log(`  ✓ Product: ${prod.name}`);
  }

  console.log('\n✅ Seeding complete!');
  console.log(`  Categories: ${categories.length}`);
  console.log(`  Products: ${products.length}`);
}

seed()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });