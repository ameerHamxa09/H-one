/* ==========================================================================
   HONE — content data
   All copy below is original placeholder content written for this build.
   Swap image URLs / text freely — the rest of the site reads from here.
   ========================================================================== */

const IMAGES = {
  allServices: "https://images.pexels.com/photos/30158142/pexels-photo-30158142.jpeg?auto=compress&cs=tinysrgb&w=1200",
  skinCare: "https://images.pexels.com/photos/16433530/pexels-photo-16433530.jpeg?auto=compress&cs=tinysrgb&w=1200",
  bodyRituals: "https://images.pexels.com/photos/7031704/pexels-photo-7031704.jpeg?auto=compress&cs=tinysrgb&w=1200",
  hairTreatments: "https://images.pexels.com/photos/3738359/pexels-photo-3738359.jpeg?auto=compress&cs=tinysrgb&w=1200",
  facialDetail: "https://images.pexels.com/photos/5912194/pexels-photo-5912194.jpeg?auto=compress&cs=tinysrgb&w=1200",
  modalSecondary: "https://images.pexels.com/photos/33738484/pexels-photo-33738484.jpeg?auto=compress&cs=tinysrgb&w=1200"
};

const STUDIO = {
  address: "14 Aurora Lane, Lahore, Punjab",
  phone: "+92 300 000 0000",
  phoneHref: "tel:+923000000000",
  email: "hello@hone-studio.com",
  hours: "Tue–Sun, 10:00 – 20:00",
  whatsappNumber: "923000000000" // digits only, no + — used to build wa.me links
};

const BLOG_POSTS = [
  {
    tag: "Skin Care",
    title: "The Skinimalism Guide: Fewer Products, Better Results",
    excerpt: "Why a shorter routine, done consistently, tends to outperform a crowded shelf of products — and how to figure out your essential four.",
    readTime: "5 min read",
    img: IMAGES.facialDetail
  },
  {
    tag: "Body Rituals",
    title: "What Your Massage Therapist Wishes You Knew",
    excerpt: "From how much pressure is too much to why you feel sore the next day — a few honest notes before your next appointment.",
    readTime: "4 min read",
    img: IMAGES.bodyRituals
  },
  {
    tag: "Hair Treatments",
    title: "Keratin vs. Silk Press: Which Smoothing Treatment Fits You?",
    excerpt: "Both leave hair sleek, but they work differently and last differently. Here's how to pick between them.",
    readTime: "6 min read",
    img: IMAGES.hairTreatments
  },
  {
    tag: "Skin Care",
    title: "Inside Our PureLift Microcurrent Facial",
    excerpt: "A closer look at the technology behind our most-booked lifting treatment, and who tends to see the best results.",
    readTime: "3 min read",
    img: IMAGES.skinCare
  },
  {
    tag: "Studio",
    title: "A Day at Hone: Behind the Studio Doors",
    excerpt: "From morning prep to closing rituals — a look at how the team keeps every room quiet, warm, and ready.",
    readTime: "4 min read",
    img: IMAGES.allServices
  },
  {
    tag: "Skin Care",
    title: "Building a Simple At-Home Aftercare Routine",
    excerpt: "What to do (and skip) in the 48 hours after a facial, so the results actually last.",
    readTime: "5 min read",
    img: IMAGES.modalSecondary
  }
];

const CATEGORIES = [
  {
    key: "all",
    label: "All",
    img: IMAGES.allServices,
    title: "All Services",
    copy: "<p>Every treatment at Hone in one place — skin, body, and hair, curated by our specialists and updated as new rituals join the menu.</p><p>Not sure where to start? Book a free consultation and we'll build a plan around your goals.</p>"
  },
  {
    key: "skin-care",
    label: "Skin Care",
    img: IMAGES.skinCare,
    title: "Skin Care",
    copy: "<p>Inspired by nature, light, and the soft rhythm of self-care, our skin treatments are designed to restore balance, nourish deeply, and reveal your natural radiance.</p><p>Whether you seek a glow before a big event or long-term skin health, each treatment is performed with intention and care.</p>"
  },
  {
    key: "body-rituals",
    label: "Body Rituals",
    img: IMAGES.bodyRituals,
    title: "Body Rituals",
    copy: "<p>Slow down. Our body rituals combine warmth, pressure, and texture to release tension held in the muscles and the mind.</p><p>Every session is shaped around how your body feels that day — not a fixed routine.</p>"
  },
  {
    key: "hair-treatments",
    label: "Hair Treatments",
    img: IMAGES.hairTreatments,
    title: "Hair Treatments",
    copy: "<p>From scalp health to shine, our hair rituals repair what daily styling and weather wear down.</p><p>Each service is paired with an at-home care plan so results last well beyond your appointment.</p>"
  }
];

const SERVICES = [
  // ---------------- SKIN CARE ----------------
  {
    id: "really-good-facial",
    category: "skin-care",
    name: "The Really Good Facial",
    price: "$140",
    duration: "60min",
    rating: "4.9",
    short: "The 60-minute personalized facial that transforms your skin and renews your confidence.",
    idealFor: "Monthly maintenance and promoting overall skin health.",
    involved: [
      { title: "Double Cleanse", text: "Removes makeup, sweat, and dirt, leaving your skin fresh and ready for treatment." },
      { title: "Skin Analysis", text: "A close read of your skin's current needs, used to tailor every step that follows." },
      { title: "Customized Treatment", text: "The most effective products and techniques are used to address your unique skin concerns." }
    ],
    featured: true,
    img1: IMAGES.facialDetail,
    img2: IMAGES.modalSecondary
  },
  {
    id: "dermaplaning",
    category: "skin-care",
    name: "Dermaplaning",
    price: "$120",
    duration: "60min",
    rating: "4.8",
    short: "Removes dead skin and peach fuzz for a soft, smooth, radiant finish.",
    idealFor: "Anyone wanting an instantly smoother base for makeup or skincare.",
    involved: [
      { title: "Surface Exfoliation", text: "A fine blade gently lifts away dead skin cells and fine vellus hair." },
      { title: "Calming Finish", text: "A soothing serum is applied to reduce redness immediately after." }
    ],
    img1: IMAGES.facialDetail,
    img2: IMAGES.modalSecondary
  },
  {
    id: "enzyme-exfoliation",
    category: "skin-care",
    name: "Enzyme Exfoliation",
    price: "$110",
    duration: "45min",
    rating: "4.7",
    short: "Manual pore cleansing to remove blackheads, congestion, and impurities.",
    idealFor: "Congested or acne-prone skin needing a deep, gentle reset.",
    involved: [
      { title: "Enzyme Mask", text: "Fruit enzymes soften debris trapped in the pores without harsh scrubbing." },
      { title: "Manual Extraction", text: "Congestion is cleared by hand, carefully and only where needed." }
    ],
    img1: IMAGES.facialDetail,
    img2: IMAGES.modalSecondary
  },
  {
    id: "high-frequency",
    category: "skin-care",
    name: "High Frequency",
    price: "$90",
    duration: "30min",
    rating: "4.6",
    short: "Calms acne, boosts healing, and improves circulation using gentle electrical currents.",
    idealFor: "Active breakouts and slow-healing blemishes.",
    involved: [
      { title: "Oxygenating Current", text: "A mild electrical current increases circulation and helps kill acne-causing bacteria." },
      { title: "Targeted Pass", text: "Extra time spent over active breakouts to speed up healing." }
    ],
    img1: IMAGES.facialDetail,
    img2: IMAGES.modalSecondary
  },
  {
    id: "purelift-technology",
    category: "skin-care",
    name: "PureLift Technology",
    price: "$160",
    duration: "60min",
    rating: "4.9",
    short: "Microcurrent lifts and tones facial muscles for firmer, younger-looking skin.",
    idealFor: "Clients wanting a visible lift with zero downtime.",
    involved: [
      { title: "Microcurrent Pass", text: "Low-level current re-educates facial muscles for a lifted contour." },
      { title: "Sculpting Massage", text: "Hands-on technique to define the jawline and cheekbones." }
    ],
    img1: IMAGES.facialDetail,
    img2: IMAGES.modalSecondary
  },
  {
    id: "cryo-globe-massage",
    category: "skin-care",
    name: "Cryo Globe Massage",
    price: "$95",
    duration: "40min",
    rating: "4.7",
    short: "Cooling globes reduce puffiness, soothe inflammation, and boost circulation.",
    idealFor: "Tired, puffy skin in need of an instant reset.",
    involved: [
      { title: "Cold Contouring", text: "Chilled globes glide along the face to de-puff and tighten." },
      { title: "Lymphatic Pass", text: "Light drainage strokes help move excess fluid away from the face." }
    ],
    img1: IMAGES.facialDetail,
    img2: IMAGES.modalSecondary
  },
  {
    id: "muscle-tension-relief",
    category: "skin-care",
    name: "Muscle Tension Relief",
    price: "$160",
    duration: "60min",
    rating: "4.8",
    short: "Deep facial massage releases muscle tension and supports skin elasticity.",
    idealFor: "Jaw clenching, tension headaches, and tight facial muscles.",
    involved: [
      { title: "Deep Facial Massage", text: "Focused pressure releases tension held in the jaw, temples, and forehead." },
      { title: "Elasticity Boost", text: "Finishing serum supports firmness in newly relaxed tissue." }
    ],
    img1: IMAGES.facialDetail,
    img2: IMAGES.modalSecondary
  },
  {
    id: "led-light-therapy",
    category: "skin-care",
    name: "LED Light Therapy",
    price: "$100",
    duration: "30min",
    rating: "4.6",
    short: "Red and blue light wavelengths calm inflammation and support collagen renewal.",
    idealFor: "A low-effort add-on to any facial for extra glow.",
    involved: [
      { title: "Wavelength Selection", text: "Red, blue, or a blend is chosen based on your skin's current needs." },
      { title: "Full-Face Exposure", text: "10–15 minutes under the panel, fully relaxed." }
    ],
    img1: IMAGES.facialDetail,
    img2: IMAGES.modalSecondary
  },

  // ---------------- BODY RITUALS ----------------
  {
    id: "hot-stone-massage",
    category: "body-rituals",
    name: "Hot Stone Massage",
    price: "$150",
    duration: "75min",
    rating: "4.9",
    short: "Heated basalt stones melt away deep tension through slow, grounding strokes.",
    idealFor: "Chronic tightness in the back, shoulders, and neck.",
    involved: [
      { title: "Stone Warm-Up", text: "Basalt stones are heated to a precise, skin-safe temperature." },
      { title: "Guided Strokes", text: "Stones are used as an extension of the therapist's hands to reach deeper muscle layers." }
    ],
    featured: true,
    img1: IMAGES.bodyRituals,
    img2: IMAGES.modalSecondary
  },
  {
    id: "detox-body-wrap",
    category: "body-rituals",
    name: "Detox Body Wrap",
    price: "$130",
    duration: "60min",
    rating: "4.7",
    short: "A mineral-rich wrap draws out impurities while you rest in gentle warmth.",
    idealFor: "Post-travel puffiness or a reset after an indulgent week.",
    involved: [
      { title: "Mineral Application", text: "A clay and algae blend is applied from neck to feet." },
      { title: "Rest & Warm Wrap", text: "You're wrapped and left to relax as the formula draws out impurities." }
    ],
    img1: IMAGES.bodyRituals,
    img2: IMAGES.modalSecondary
  },
  {
    id: "himalayan-salt-scrub",
    category: "body-rituals",
    name: "Himalayan Salt Scrub",
    price: "$105",
    duration: "45min",
    rating: "4.6",
    short: "Coarse mineral salt buffs away dullness, leaving skin soft and lightly scented.",
    idealFor: "Rough, dry skin in need of a fresh start.",
    involved: [
      { title: "Full-Body Buff", text: "Warmed oil and mineral salt are massaged in firm, circular strokes." },
      { title: "Hydrating Rinse", text: "A warm rinse and lightweight lotion seal in softness." }
    ],
    img1: IMAGES.bodyRituals,
    img2: IMAGES.modalSecondary
  },
  {
    id: "deep-tissue-massage",
    category: "body-rituals",
    name: "Deep Tissue Massage",
    price: "$140",
    duration: "60min",
    rating: "4.8",
    short: "Firm, focused pressure works through chronic tension layer by layer.",
    idealFor: "Athletes and anyone carrying tension in specific problem areas.",
    involved: [
      { title: "Pressure Mapping", text: "Your therapist checks in on pressure throughout to keep it in your comfort zone." },
      { title: "Targeted Release", text: "Slow, deliberate strokes work into the muscle rather than over it." }
    ],
    img1: IMAGES.bodyRituals,
    img2: IMAGES.modalSecondary
  },
  {
    id: "aromatherapy-ritual",
    category: "body-rituals",
    name: "Aromatherapy Ritual",
    price: "$120",
    duration: "60min",
    rating: "4.9",
    short: "A custom essential oil blend paired with a full-body relaxation massage.",
    idealFor: "Stress relief and a full nervous-system reset.",
    involved: [
      { title: "Scent Consultation", text: "You choose a blend suited to how you want to feel afterward." },
      { title: "Flowing Massage", text: "Long, rhythmic strokes designed purely for relaxation." }
    ],
    img1: IMAGES.bodyRituals,
    img2: IMAGES.modalSecondary
  },
  {
    id: "contouring-massage",
    category: "body-rituals",
    name: "Contouring Massage",
    price: "$135",
    duration: "50min",
    rating: "4.6",
    short: "Firm, sculpting strokes support lymphatic flow and skin tone.",
    idealFor: "Clients wanting a smoother, more sculpted appearance over time.",
    involved: [
      { title: "Lymphatic Priming", text: "Light strokes prepare the tissue and encourage drainage." },
      { title: "Sculpting Pass", text: "Firmer, directional strokes target areas of concern." }
    ],
    img1: IMAGES.bodyRituals,
    img2: IMAGES.modalSecondary
  },

  // ---------------- HAIR TREATMENTS ----------------
  {
    id: "keratin-smoothing",
    category: "hair-treatments",
    name: "Keratin Smoothing",
    price: "$220",
    duration: "120min",
    rating: "4.9",
    short: "A frizz-taming treatment that leaves hair sleek, soft, and manageable for months.",
    idealFor: "Frizzy, unruly, or hard-to-style hair.",
    involved: [
      { title: "Keratin Application", text: "A protein-rich formula is applied strand by strand." },
      { title: "Heat Seal", text: "Flat-iron heat locks the treatment into the hair shaft." }
    ],
    featured: true,
    img1: IMAGES.hairTreatments,
    img2: IMAGES.modalSecondary
  },
  {
    id: "scalp-detox-ritual",
    category: "hair-treatments",
    name: "Scalp Detox Ritual",
    price: "$85",
    duration: "40min",
    rating: "4.7",
    short: "A deep-cleansing scalp treatment that clears buildup and stimulates growth.",
    idealFor: "Product buildup, itchiness, or slow-growing hair.",
    involved: [
      { title: "Exfoliating Scrub", text: "A gentle scalp scrub lifts away buildup at the root." },
      { title: "Stimulating Massage", text: "Circulation-boosting massage supports healthier growth." }
    ],
    img1: IMAGES.hairTreatments,
    img2: IMAGES.modalSecondary
  },
  {
    id: "deep-conditioning-mask",
    category: "hair-treatments",
    name: "Deep Conditioning Mask",
    price: "$70",
    duration: "35min",
    rating: "4.6",
    short: "An intensive mask restores moisture to dry, damaged, or color-treated hair.",
    idealFor: "Dry ends and hair that's lost its bounce.",
    involved: [
      { title: "Mask Application", text: "A rich, protein-and-moisture blend is worked through mid-lengths to ends." },
      { title: "Heat Activation", text: "Gentle heat helps the mask penetrate deeper into the hair shaft." }
    ],
    img1: IMAGES.hairTreatments,
    img2: IMAGES.modalSecondary
  },
  {
    id: "hair-gloss-treatment",
    category: "hair-treatments",
    name: "Hair Gloss Treatment",
    price: "$95",
    duration: "45min",
    rating: "4.8",
    short: "A clear or tinted gloss that seals the cuticle for high shine and richer color.",
    idealFor: "Dull color or a boost of shine before an event.",
    involved: [
      { title: "Gloss Application", text: "An even coat is applied from root to tip." },
      { title: "Cuticle Seal", text: "Cool rinse seals the cuticle, locking in shine." }
    ],
    img1: IMAGES.hairTreatments,
    img2: IMAGES.modalSecondary
  },
  {
    id: "split-end-repair",
    category: "hair-treatments",
    name: "Split End Repair",
    price: "$60",
    duration: "30min",
    rating: "4.5",
    short: "A bonding treatment that seals split ends and prevents further breakage.",
    idealFor: "Hair that's due for a trim but you want to hold onto length.",
    involved: [
      { title: "Bond Application", text: "A sealing serum is worked into damaged ends." },
      { title: "Heat Lock", text: "Light heat fuses the treatment for a smoother finish." }
    ],
    img1: IMAGES.hairTreatments,
    img2: IMAGES.modalSecondary
  },
  {
    id: "silk-press-styling",
    category: "hair-treatments",
    name: "Silk Press Styling",
    price: "$110",
    duration: "60min",
    rating: "4.7",
    short: "A silky, straight finish achieved with heat-protectant styling, no chemicals.",
    idealFor: "A temporary sleek style that washes out.",
    involved: [
      { title: "Blow-Dry Prep", text: "Hair is stretched and dried with a heat-protectant base." },
      { title: "Flat-Iron Finish", text: "Sectioned styling for a smooth, mirror-like finish." }
    ],
    img1: IMAGES.hairTreatments,
    img2: IMAGES.modalSecondary
  }
];
