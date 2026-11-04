/**
 * NOBLE QUALITY STORE - Modern Single-Page E-Commerce Application
 * Vanilla JavaScript (ES6+) Architecture
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. Curated Product Catalog Dataset
     ========================================================================== */
  const PRODUCTS_DATA = [
    {
      id: 1,
      name: "Noble Apex Studio ANC Wireless",
      category: "Audio",
      subtitle: "Bespoke acoustic transducers with active hybrid noise cancellation.",
      price: 349.00,
      originalPrice: 420.00,
      rating: 4.9,
      reviewsCount: 142,
      badge: "BESTSELLER",
      badgeType: "amber",
      inStock: true,
      stockCount: 8,
      isNew: true,
      colors: [
        { name: "Matte Black", hex: "#0F172A" },
        { name: "Anodized Silver", hex: "#CBD5E1" },
        { name: "Solar Amber", hex: "#F59E0B" }
      ],
      sizes: ["Standard", "Audiophile Pro"],
      images: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Crafted for uncompromising audiophiles, the Noble Apex Studio features 45mm custom beryllium drivers engineered in Munich. Delivering a wide dynamic range, surgical acoustic precision, and 48 hours of battery life with ultra-fast Type-C charging.",
      specs: [
        "Driver: 45mm custom Beryllium vapor-deposited diaphragms",
        "Frequency Response: 10Hz – 42,000Hz (Hi-Res Audio Certified)",
        "Battery Life: Up to 48 hours playback (ANC active)",
        "Connectivity: Bluetooth 5.3 with LDAC, aptX Adaptive & 3.5mm passive",
        "Materials: CNC-milled aerospace aluminum, memory foam, vegetable-tanned leather"
      ]
    },
    {
      id: 2,
      name: "Solstice Precision Mechanical Keyboard",
      category: "Workspace",
      subtitle: "Gasket-mounted aluminum chassis with hot-swappable switches.",
      price: 189.00,
      originalPrice: 229.00,
      rating: 4.8,
      reviewsCount: 96,
      badge: "SAVE 17%",
      badgeType: "sale",
      inStock: true,
      stockCount: 12,
      isNew: false,
      colors: [
        { name: "Midnight Navy", hex: "#1E3A8A" },
        { name: "Matte Black", hex: "#0F172A" },
        { name: "Anodized Silver", hex: "#CBD5E1" }
      ],
      sizes: ["75% Layout", "TKL (80%)"],
      images: [
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&auto=format&fit=crop&q=80"
      ],
      description: "An acoustic marvel on any desktop. Solstice features dual-layer poron acoustic foam, factory-lubed linear switches, and a solid CNC 6063 aluminum case with a solid brass internal weight for an ultra-satisfying tactile keystroke.",
      specs: [
        "Chassis: CNC 6063 Anodized Aluminum with polished chamfers",
        "Mounting: Multi-zone silicone gasket structure",
        "Switches: Custom Noble Linear (45g actuation, pre-lubed Krytox 205g0)",
        "Keycaps: PBT Double-shot Cherry Profile with dye-sub legends",
        "Connectivity: Tri-mode (USB-C braided, 2.4Ghz ultra-low latency, Bluetooth 5.2)"
      ]
    },
    {
      id: 3,
      name: "Aeris Merino Wool Technical Overshirt",
      category: "Apparel",
      subtitle: "100% Australian Merino with water-repellent DWR nanocoating.",
      price: 165.00,
      originalPrice: 195.00,
      rating: 4.7,
      reviewsCount: 68,
      badge: "NEW",
      badgeType: "sky",
      inStock: true,
      stockCount: 15,
      isNew: true,
      colors: [
        { name: "Sage Green", hex: "#64748B" },
        { name: "Matte Black", hex: "#0F172A" },
        { name: "Camel / Saddle Tan", hex: "#B45309" }
      ],
      sizes: ["S", "M", "L", "XL"],
      images: [
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Woven from superfine 18.5-micron merino wool, the Aeris overshirt balances natural thermo-regulation with weather resistance. Designed with hidden zip utility pockets and reinforced magnetic closure snaps for seamless layering.",
      specs: [
        "Fabric: 280gsm 100% Ethical Australian Merino Wool",
        "Finish: Fluorocarbon-free bio-based DWR water resistance",
        "Hardware: German Cobrax metal snaps & YKK Excella zippers",
        "Features: Odor-resistant, temperature-regulating, machine washable delicate"
      ]
    },
    {
      id: 4,
      name: "Vanguard 28L Ballistic Commuter Pack",
      category: "Travel",
      subtitle: "Cordura 1680D ballistic nylon with Fidlock magnetic latches.",
      price: 220.00,
      originalPrice: 260.00,
      rating: 4.9,
      reviewsCount: 185,
      badge: "LIMITED",
      badgeType: "dark",
      inStock: true,
      stockCount: 5,
      isNew: false,
      colors: [
        { name: "Matte Black", hex: "#0F172A" },
        { name: "Midnight Navy", hex: "#1E3A8A" },
        { name: "Sage Green", hex: "#64748B" }
      ],
      sizes: ["24L Standard", "28L Extended"],
      images: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1546938576-6e6a64f317cc?w=800&auto=format&fit=crop&q=80"
      ],
      description: "The definitive companion for urban transits and global expeditions. Features a dedicated suspended 16-inch laptop vault, weather-sealed Aquaguard zippers, and ergonomic load-lifter shoulder straps for effortless carrying.",
      specs: [
        "Outer Shell: 1680D Invista Cordura Ballistic Nylon with PU coating",
        "Laptop Protection: Suspended EVA foam compartment fits up to 16-inch MacBook Pro",
        "Hardware: German engineered Fidlock V-buckles",
        "Capacity: 28 Liters | Weight: 1.15 kg | TSA Carry-on compliant"
      ]
    },
    {
      id: 5,
      name: "Aura Soundbar Minimalist Desktop System",
      category: "Audio",
      subtitle: "Compact high-fidelity desktop soundbar with dual passive bass radiators.",
      price: 275.00,
      originalPrice: 320.00,
      rating: 4.8,
      reviewsCount: 74,
      badge: "BESTSELLER",
      badgeType: "amber",
      inStock: true,
      stockCount: 10,
      isNew: false,
      colors: [
        { name: "Anodized Silver", hex: "#CBD5E1" },
        { name: "Matte Black", hex: "#0F172A" }
      ],
      sizes: ["Desktop (50cm)", "Studio (75cm)"],
      images: [
        "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1543512214-318c7553f230?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Transform your acoustic horizon. Packed into an ultra-low profile extruded aluminum enclosure, Aura outputs 60W of pristine stereo definition with punchy sub-bass that punches well above its form factor.",
      specs: [
        "Power Output: 60W RMS (Peak 110W) Class-D Digital Amplification",
        "Acoustics: Dual 2.25\" silk dome full-range drivers + 2 passive racetrack radiators",
        "Inputs: USB-C DAC (24bit/96kHz), Optical, Bluetooth 5.3, 3.5mm Aux",
        "Profile: Under 5cm height to fit gracefully beneath monitor risers"
      ]
    },
    {
      id: 6,
      name: "Zenith Solid Walnut Desk Shelf & Riser",
      category: "Workspace",
      subtitle: "Hand-finished American walnut with integrated matte black steel tray.",
      price: 145.00,
      originalPrice: 175.00,
      rating: 4.9,
      reviewsCount: 112,
      badge: "POPULAR",
      badgeType: "sky",
      inStock: true,
      stockCount: 14,
      isNew: false,
      colors: [
        { name: "Camel / Saddle Tan", hex: "#B45309" },
        { name: "Matte Black", hex: "#0F172A" }
      ],
      sizes: ["Medium (90cm)", "Large (115cm)"],
      images: [
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Elevate your ergonomics and reclaim desktop surface real estate. Sculpted from FSC-certified solid American walnut timber, finished with natural organic oils that deepen in patina over years of daily productivity.",
      specs: [
        "Wood: Solid American Black Walnut (FSC-Certified harvest)",
        "Legs & Tray: 12-gauge laser cut cold-rolled steel with satin powdercoat",
        "Weight Capacity: 50 kg (holds up to 2 x 32-inch displays comfortably)",
        "Includes: Natural merino wool felt lining for device protection"
      ]
    },
    {
      id: 7,
      name: "Kanso Minimalist Cashmere Hoodie",
      category: "Apparel",
      subtitle: "Pure Mongolian grade-A cashmere blended with fine organic pima cotton.",
      price: 210.00,
      originalPrice: 260.00,
      rating: 4.8,
      reviewsCount: 54,
      badge: "SAVE 19%",
      badgeType: "sale",
      inStock: true,
      stockCount: 9,
      isNew: false,
      colors: [
        { name: "Matte Black", hex: "#0F172A" },
        { name: "Anodized Silver", hex: "#CBD5E1" },
        { name: "Midnight Navy", hex: "#1E3A8A" }
      ],
      sizes: ["S", "M", "L", "XL"],
      images: [
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Effortless casual luxury. Kanso blends 70% long-staple organic pima cotton with 30% sustainable Mongolian cashmere to produce a relaxed drape that feels exceptionally soft without pilling over repeated washings.",
      specs: [
        "Composition: 70% Organic Pima Cotton, 30% Grade-A Mongolian Cashmere",
        "Knit: 12-gauge interlock knit structure with double-layered hood",
        "Details: Raglan sleeve construction, ribbed cuffs, no visible exterior logos",
        "Ethical: Certified OEKO-TEX Standard 100"
      ]
    },
    {
      id: 8,
      name: "Chronos Titanium Grade 5 Field Watch",
      category: "Travel",
      subtitle: "Swiss automatic movement enclosed in an ultra-light sandblasted titanium casing.",
      price: 480.00,
      originalPrice: 550.00,
      rating: 5.0,
      reviewsCount: 42,
      badge: "LIMITED",
      badgeType: "amber",
      inStock: true,
      stockCount: 4,
      isNew: true,
      colors: [
        { name: "Matte Black", hex: "#0F172A" },
        { name: "Anodized Silver", hex: "#CBD5E1" }
      ],
      sizes: ["39mm Case", "42mm Case"],
      images: [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Designed for modern pioneers. The Chronos features a high-beat Swiss mechanical caliber, scratch-proof sapphire crystal with triple anti-reflective coating, and 100m water resistance in an indestructible Grade 5 titanium body.",
      specs: [
        "Movement: Sellita SW200-1 Automatic (28,800 vph, 38h power reserve)",
        "Case: 39mm Aerospace Grade 5 Titanium (Micro-sandblasted satin finish)",
        "Crystal: Flat Sapphire with dual-sided anti-reflective coating",
        "Lume: Super-LumiNova BGW9 (vibrant blue glow in low light)",
        "Strap: Includes ballistic nylon pass-through & Italian Horween leather strap"
      ]
    },
    {
      id: 9,
      name: "Orbit MagSafe Wireless Charging Hub",
      category: "Workspace",
      subtitle: "3-in-1 weighted aluminum charging dock for Phone, Watch, and Earbuds.",
      price: 119.00,
      originalPrice: 140.00,
      rating: 4.6,
      reviewsCount: 88,
      badge: "NEW",
      badgeType: "sky",
      inStock: true,
      stockCount: 16,
      isNew: true,
      colors: [
        { name: "Matte Black", hex: "#0F172A" },
        { name: "Anodized Silver", hex: "#CBD5E1" },
        { name: "Solar Amber", hex: "#F59E0B" }
      ],
      sizes: ["Standard 3-in-1"],
      images: [
        "https://images.unsplash.com/photo-1622445262464-84b1456045b6?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Declutter your nightstand and executive workstation. The Orbit Hub delivers simultaneous fast Qi2/MagSafe charging to your essential everyday devices from a single minimalist braided USB-C cable.",
      specs: [
        "Charging Standard: Official Qi2 15W Fast Magnetic Wireless",
        "Outputs: 15W Phone Pad, 5W Apple Watch Fast Charger, 5W AirPods Pad",
        "Weight: 420g solid cast zinc base (allows 1-hand detachment without sliding)",
        "Includes: 65W GaN Power Adapter with 2m braided silicone cable"
      ]
    },
    {
      id: 10,
      name: "Strata Waterproof Modular Tech Pouch",
      category: "Travel",
      subtitle: "Weatherproof X-Pac RX30 fabric with accordion organizational bays.",
      price: 68.00,
      originalPrice: 85.00,
      rating: 4.9,
      reviewsCount: 129,
      badge: "BESTSELLER",
      badgeType: "amber",
      inStock: true,
      stockCount: 22,
      isNew: false,
      colors: [
        { name: "Matte Black", hex: "#0F172A" },
        { name: "Sage Green", hex: "#64748B" },
        { name: "Solar Amber", hex: "#F59E0B" }
      ],
      sizes: ["2.0L Compact", "3.2L Max"],
      images: [
        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1546938576-6e6a64f317cc?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Engineered for cables, chargers, hard drives, pens, and passports. The Strata pouch unfolds like an origami desk organizer so every accessory remains immediately accessible and safe from outdoor rain showers.",
      specs: [
        "Material: Dimension-Polyant X-Pac RX30 recycled laminate sailcloth",
        "Zippers: YKK AquaGuard reverse water-repellent zippers",
        "Interior: 14 dedicated stretch elastic loops and fleece-lined phone bay",
        "External: Dual anchor points compatible with cross-body shoulder straps"
      ]
    },
    {
      id: 11,
      name: "Vesper Planar Magnetic IEM Earphones",
      category: "Audio",
      subtitle: "Ultra-thin sub-micron planar diaphragm with precision machined resin shells.",
      price: 289.00,
      originalPrice: 340.00,
      rating: 4.9,
      reviewsCount: 63,
      badge: "SAVE 15%",
      badgeType: "sale",
      inStock: true,
      stockCount: 6,
      isNew: false,
      colors: [
        { name: "Matte Black", hex: "#0F172A" },
        { name: "Anodized Silver", hex: "#CBD5E1" }
      ],
      sizes: ["3.5mm Single-End", "4.4mm Balanced"],
      images: [
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Experience planar magnetic speed, micro-detail resolution, and zero distortion inside an in-ear monitor. Tuned to the prestigious Harman 2024 target curve for immaculate vocal reproduction and tight sub-bass slam.",
      specs: [
        "Driver: 14.5mm Nanometer planar magnetic driver with N52 neodymium magnets",
        "Cable: 8-core silver-plated monocrystalline copper with interchangeable modular plug",
        "Impedance: 16 Ohms | Sensitivity: 104dB/mW",
        "Includes: 6 pairs silicone tips, 3 pairs memory foam tips, hard leather carry case"
      ]
    },
    {
      id: 12,
      name: "Equinox Technical Trench Coat",
      category: "Apparel",
      subtitle: "3-layer stormproof breathable membrane tailored with modern architectural lines.",
      price: 360.00,
      originalPrice: 420.00,
      rating: 4.8,
      reviewsCount: 38,
      badge: "LIMITED",
      badgeType: "dark",
      inStock: true,
      stockCount: 3,
      isNew: true,
      colors: [
        { name: "Midnight Navy", hex: "#1E3A8A" },
        { name: "Matte Black", hex: "#0F172A" }
      ],
      sizes: ["S", "M", "L", "XL"],
      images: [
        "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Engineered for torrential city downpours and boardroom meetings alike. Constructed with a 20,000mm hydrostatic head waterproof rating while remaining astonishingly light, breathable, and silent during movement.",
      specs: [
        "Membrane: 3-Layer GORE-grade ePTFE breathable microporous structure",
        "Waterproof Rating: 20,000mm | Breathability: 20,000g/m²/24h",
        "Seams: Fully taped 13mm micro-seam tape construction",
        "Features: Magnetic storm flap, articulated storm hood, internal passport harness"
      ]
    }
  ];

  /* ==========================================================================
     2. Currency Rates and Formatter
     ========================================================================== */
  const CURRENCIES = {
    INR: { symbol: '₹', rate: 84.50, label: 'INR' },
    USD: { symbol: '$', rate: 1.00, label: 'USD' },
    EUR: { symbol: '€', rate: 0.92, label: 'EUR' },
    GBP: { symbol: '£', rate: 0.79, label: 'GBP' },
    JPY: { symbol: '¥', rate: 152.0, label: 'JPY' }
  };

  /* ==========================================================================
     3. Application State
     ========================================================================== */
  const state = {
    products: PRODUCTS_DATA,
    currency: localStorage.getItem('noble_currency') || localStorage.getItem('aurora_currency') || 'INR',
    cart: JSON.parse(localStorage.getItem('noble_cart') || localStorage.getItem('aurora_cart') || '[]'),
    wishlist: JSON.parse(localStorage.getItem('noble_wishlist') || localStorage.getItem('aurora_wishlist') || '[]'),
    appliedPromo: localStorage.getItem('noble_promo') || localStorage.getItem('aurora_promo') || null,
    filtersVisible: false,
    
    // Filters & Sorting
    filters: {
      search: '',
      categories: ['Audio', 'Workspace', 'Apparel', 'Travel'],
      maxPrice: 500,
      color: 'all',
      minRating: 0,
      inStockOnly: false,
      sortBy: 'featured',
      viewMode: 'grid'
    },

    // Active QuickView Product details
    quickView: {
      product: null,
      selectedColor: null,
      selectedSize: null,
      quantity: 1,
      activeImageIndex: 0
    }
  };

  /* ==========================================================================
     4. Helper Utilities
     ========================================================================== */
  function formatMoney(amountInUSD) {
    const cur = CURRENCIES[state.currency] || CURRENCIES.INR;
    const converted = amountInUSD * cur.rate;
    if (state.currency === 'INR') {
      return `${cur.symbol}${Math.round(converted).toLocaleString('en-IN')}`;
    }
    if (state.currency === 'JPY') {
      return `${cur.symbol}${Math.round(converted).toLocaleString()}`;
    }
    return `${cur.symbol}${converted.toFixed(2)}`;
  }

  function saveCart() {
    localStorage.setItem('noble_cart', JSON.stringify(state.cart));
  }

  function saveWishlist() {
    localStorage.setItem('noble_wishlist', JSON.stringify(state.wishlist));
  }

  function saveCurrency() {
    localStorage.setItem('noble_currency', state.currency);
  }

  function savePromo() {
    if (state.appliedPromo) {
      localStorage.setItem('noble_promo', state.appliedPromo);
    } else {
      localStorage.removeItem('noble_promo');
    }
  }

  /* ==========================================================================
     5. Toast Notification System
     ========================================================================== */
  function showToast(title, message, type = 'amber') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconSvg = '';
    if (type === 'amber') {
      iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else if (type === 'sky') {
      iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    } else if (type === 'rose') {
      iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
    } else {
      iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    }

    toast.innerHTML = `
      <div class="toast-icon">${iconSvg}</div>
      <div class="toast-message">
        <strong>${title}</strong>
        ${message ? `<span>${message}</span>` : ''}
      </div>
      <button class="toast-close-btn" aria-label="Dismiss notification">&times;</button>
    `;

    container.appendChild(toast);

    const closeBtn = toast.querySelector('.toast-close-btn');
    closeBtn.addEventListener('click', () => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(60px)';
      setTimeout(() => toast.remove(), 200);
    });

    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(60px)';
        setTimeout(() => toast.remove(), 200);
      }
    }, 3800);
  }

  /* ==========================================================================
     6. Product Rendering & Filtering Engine
     ========================================================================== */
  function getFilteredProducts() {
    return state.products.filter(item => {
      // Search filter
      if (state.filters.search.trim()) {
        const query = state.filters.search.toLowerCase().trim();
        const matchTitle = item.name.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchCategory = item.category.toLowerCase().includes(query);
        if (!matchTitle && !matchDesc && !matchCategory) return false;
      }

      // Category filter
      if (state.filters.categories.length > 0 && !state.filters.categories.includes(item.category)) {
        return false;
      }

      // Max Price filter
      if (item.price > state.filters.maxPrice) {
        return false;
      }

      // Color filter
      if (state.filters.color !== 'all') {
        const hasColor = item.colors.some(c => c.name.toLowerCase().includes(state.filters.color.toLowerCase()));
        if (!hasColor) return false;
      }

      // Rating filter
      if (item.rating < state.filters.minRating) {
        return false;
      }

      // In Stock filter
      if (state.filters.inStockOnly && !item.inStock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (state.filters.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        case 'featured':
        default:
          return a.id - b.id;
      }
    });
  }

  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const countText = document.getElementById('catalogCountText');
    if (!grid) return;

    const filtered = getFilteredProducts();

    if (countText) {
      countText.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${state.products.length}</strong> items`;
    }

    renderActiveFilterTags();

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="catalog-empty-state">
          <div class="empty-state-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <h3 class="empty-state-title">No matching products found</h3>
          <p class="empty-state-desc">Try loosening your filter criteria, resetting price ranges, or searching for broader terms.</p>
          <button class="btn btn-primary-amber" onclick="app.resetAllFilters()">Reset All Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const isWishlisted = state.wishlist.includes(item.id);
      const discountPercent = item.originalPrice 
        ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
        : 0;

      const primaryImg = item.images[0];
      const secondaryImg = item.images[1] || item.images[0];

      return `
        <article class="product-card" data-id="${item.id}">
          <!-- Media Showcase -->
          <div class="product-card-media">
            <img src="${primaryImg}" alt="${item.name}" class="product-card-img-primary" loading="lazy">
            <img src="${secondaryImg}" alt="${item.name} alternate view" class="product-card-img-secondary" loading="lazy">
            
            <div class="product-card-badges">
              ${item.badge ? `<span class="badge badge-${item.badgeType || 'amber'}">${item.badge}</span>` : ''}
              ${discountPercent > 0 ? `<span class="badge badge-sale">-${discountPercent}%</span>` : ''}
            </div>

            <button class="product-card-wishlist-btn ${isWishlisted ? 'active' : ''}" 
                    aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
                    onclick="app.toggleWishlist(${item.id})">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>

            <button class="product-card-quickview-btn" onclick="app.openQuickView(${item.id})">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              Quick View
            </button>
          </div>

          <!-- Card Body -->
          <div class="product-card-body">
            <div class="product-card-meta">
              <span class="product-card-category">${item.category}</span>
              <div class="product-card-rating">
                <svg width="14" height="14" viewBox="0 0 24 24" class="star-icon">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span>${item.rating}</span>
                <span style="color: var(--text-muted); font-weight: normal;">(${item.reviewsCount})</span>
              </div>
            </div>

            <h3 class="product-card-title" onclick="app.openQuickView(${item.id})">${item.name}</h3>
            <p class="product-card-subtitle">${item.subtitle}</p>

            <div class="product-card-colors">
              ${item.colors.map(c => `
                <span class="card-color-dot" style="background-color: ${c.hex};" title="${c.name}"></span>
              `).join('')}
            </div>

            <div class="product-card-footer">
              <div class="product-card-price-box">
                <span class="product-card-price-current">${formatMoney(item.price)}</span>
                ${item.originalPrice ? `<span class="product-card-price-original">${formatMoney(item.originalPrice)}</span>` : ''}
              </div>
              <button class="product-card-add-btn" onclick="app.addToCart(${item.id})" aria-label="Add ${item.name} to Cart">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                </svg>
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderActiveFilterTags() {
    const bar = document.getElementById('activeFiltersBar');
    if (!bar) return;

    const tags = [];

    if (state.filters.search.trim()) {
      tags.push({ label: `Search: "${state.filters.search}"`, reset: () => { state.filters.search = ''; } });
    }
    if (state.filters.categories.length < 4) {
      tags.push({ label: `Categories (${state.filters.categories.length})`, reset: () => { state.filters.categories = ['Audio', 'Workspace', 'Apparel', 'Travel']; syncCategoryCheckboxes(); } });
    }
    if (state.filters.maxPrice < 500) {
      tags.push({ label: `Max ${formatMoney(state.filters.maxPrice)}`, reset: () => { state.filters.maxPrice = 500; syncPriceSlider(); } });
    }
    if (state.filters.color !== 'all') {
      tags.push({ label: `Color: ${state.filters.color}`, reset: () => { state.filters.color = 'all'; syncColorSwatches(); } });
    }
    if (state.filters.minRating > 0) {
      tags.push({ label: `Rating: ${state.filters.minRating}+ ★`, reset: () => { state.filters.minRating = 0; syncRatingRadios(); } });
    }
    if (state.filters.inStockOnly) {
      tags.push({ label: `In Stock Only`, reset: () => { state.filters.inStockOnly = false; syncInStockToggle(); } });
    }

    if (tags.length === 0) {
      bar.innerHTML = '';
      bar.style.display = 'none';
      return;
    }

    bar.style.display = 'flex';
    bar.innerHTML = tags.map((t, idx) => `
      <span class="active-filter-tag">
        ${t.label}
        <button onclick="app.removeFilterTag(${idx})" aria-label="Remove filter">&times;</button>
      </span>
    `).join('') + `<button class="filter-reset-btn" onclick="app.resetAllFilters()" style="margin-left: 0.5rem;">Clear All</button>`;

    // Store callbacks on window for easy access
    window.__filterTagCallbacks = tags.map(t => t.reset);
  }

  /* ==========================================================================
     7. Cart State Management & Drawer Rendering
     ========================================================================= */
  function addToCart(productId, qty = 1, colorName = null, sizeName = null) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const chosenColor = colorName || (product.colors[0] ? product.colors[0].name : 'Default');
    const chosenSize = sizeName || (product.sizes[0] || 'Standard');

    const existingIndex = state.cart.findIndex(
      item => item.productId === productId && item.color === chosenColor && item.size === chosenSize
    );

    if (existingIndex > -1) {
      state.cart[existingIndex].quantity += qty;
    } else {
      state.cart.push({
        productId,
        quantity: qty,
        color: chosenColor,
        size: chosenSize,
        price: product.price
      });
    }

    saveCart();
    renderCart();
    openCartDrawer();
    showToast(
      'Added to Bag',
      `${product.name} (${chosenColor}) is in your shopping bag.`,
      'amber'
    );
  }

  function updateCartQuantity(index, delta) {
    if (!state.cart[index]) return;
    const newQty = state.cart[index].quantity + delta;
    if (newQty <= 0) {
      removeFromCart(index);
    } else {
      state.cart[index].quantity = newQty;
      saveCart();
      renderCart();
    }
  }

  function removeFromCart(index) {
    if (!state.cart[index]) return;
    const removed = state.cart.splice(index, 1)[0];
    const product = state.products.find(p => p.id === removed.productId);
    saveCart();
    renderCart();
    showToast('Item Removed', `${product ? product.name : 'Product'} was removed from your bag.`, 'sky');
  }

  function calculateCartTotals() {
    let subtotalUSD = 0;
    let totalItems = 0;

    state.cart.forEach(item => {
      const p = state.products.find(prod => prod.id === item.productId);
      if (p) {
        subtotalUSD += p.price * item.quantity;
        totalItems += item.quantity;
      }
    });

    let discountUSD = 0;
    if (state.appliedPromo === 'NOBLE20' || state.appliedPromo === 'AURORA20') {
      discountUSD = subtotalUSD * 0.20;
    } else if (state.appliedPromo === 'WELCOME10') {
      discountUSD = subtotalUSD * 0.10;
    }

    const freeShippingThresholdUSD = 99.00;
    const shippingUSD = (subtotalUSD >= freeShippingThresholdUSD || subtotalUSD === 0) ? 0 : 15.00;
    const taxableAmount = Math.max(0, subtotalUSD - discountUSD);
    const taxUSD = taxableAmount * 0.08;
    const totalUSD = taxableAmount + shippingUSD + taxUSD;

    return {
      subtotalUSD,
      discountUSD,
      shippingUSD,
      taxUSD,
      totalUSD,
      totalItems,
      freeShippingThresholdUSD
    };
  }

  function renderCart() {
    const cartItemsContainer = document.getElementById('cartDrawerItems');
    const cartBadgeCount = document.getElementById('cartBadgeCount');
    const cartHeaderTotal = document.getElementById('cartHeaderTotal');
    const cartDrawerCount = document.getElementById('cartDrawerCount');
    const cartSubtotalEl = document.getElementById('cartSummarySubtotal');
    const cartDiscountEl = document.getElementById('cartSummaryDiscount');
    const cartDiscountRow = document.getElementById('cartSummaryDiscountRow');
    const cartShippingEl = document.getElementById('cartSummaryShipping');
    const cartTaxEl = document.getElementById('cartSummaryTax');
    const cartTotalEl = document.getElementById('cartSummaryTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    // Free shipping meter elements
    const shippingProgressText = document.getElementById('shippingMeterMessage');
    const shippingProgressBar = document.getElementById('shippingProgressBarFill');

    // Promo tags
    const promoCodeBox = document.getElementById('promoCodeBox');
    const promoAppliedTag = document.getElementById('promoAppliedTag');
    const appliedPromoCodeName = document.getElementById('appliedPromoCodeName');

    const totals = calculateCartTotals();

    // Update Header Badges
    if (cartBadgeCount) cartBadgeCount.textContent = totals.totalItems;
    const mobileCartBadge = document.getElementById('mobileCartBadgeCount');
    if (mobileCartBadge) mobileCartBadge.textContent = totals.totalItems;
    if (cartDrawerCount) cartDrawerCount.textContent = totals.totalItems;
    if (cartHeaderTotal) cartHeaderTotal.textContent = formatMoney(totals.totalUSD);

    // Free shipping meter calculation
    if (shippingProgressText && shippingProgressBar) {
      if (totals.subtotalUSD === 0) {
        shippingProgressText.textContent = `Add ${formatMoney(totals.freeShippingThresholdUSD)} for Free Worldwide Shipping`;
        shippingProgressBar.style.width = '0%';
      } else if (totals.subtotalUSD >= totals.freeShippingThresholdUSD) {
        shippingProgressText.innerHTML = `🎉 <strong>Congratulations! You have unlocked Free Worldwide Shipping!</strong>`;
        shippingProgressBar.style.width = '100%';
      } else {
        const remaining = totals.freeShippingThresholdUSD - totals.subtotalUSD;
        const percent = Math.min(100, Math.round((totals.subtotalUSD / totals.freeShippingThresholdUSD) * 100));
        shippingProgressText.textContent = `Add ${formatMoney(remaining)} more for Free Worldwide Shipping`;
        shippingProgressBar.style.width = `${percent}%`;
      }
    }

    // Promo code applied badge
    if (state.appliedPromo) {
      if (promoCodeBox) promoCodeBox.style.display = 'none';
      if (promoAppliedTag) {
        promoAppliedTag.style.display = 'flex';
        appliedPromoCodeName.textContent = (state.appliedPromo === 'NOBLE20' || state.appliedPromo === 'AURORA20') ? 'NOBLE20 (20% OFF)' : 'WELCOME10 (10% OFF)';
      }
    } else {
      if (promoCodeBox) promoCodeBox.style.display = 'flex';
      if (promoAppliedTag) promoAppliedTag.style.display = 'none';
    }

    // Price breakdowns
    if (cartSubtotalEl) cartSubtotalEl.textContent = formatMoney(totals.subtotalUSD);
    if (cartDiscountRow && cartDiscountEl) {
      if (totals.discountUSD > 0) {
        cartDiscountRow.style.display = 'flex';
        cartDiscountEl.textContent = `-${formatMoney(totals.discountUSD)}`;
      } else {
        cartDiscountRow.style.display = 'none';
      }
    }
    if (cartShippingEl) {
      cartShippingEl.textContent = totals.shippingUSD === 0 ? 'FREE' : formatMoney(totals.shippingUSD);
      cartShippingEl.style.color = totals.shippingUSD === 0 ? 'var(--emerald-600)' : 'inherit';
      cartShippingEl.style.fontWeight = totals.shippingUSD === 0 ? '700' : 'normal';
    }
    if (cartTaxEl) cartTaxEl.textContent = formatMoney(totals.taxUSD);
    if (cartTotalEl) cartTotalEl.textContent = formatMoney(totals.totalUSD);

    if (checkoutBtn) {
      checkoutBtn.disabled = state.cart.length === 0;
      checkoutBtn.style.opacity = state.cart.length === 0 ? '0.5' : '1';
      checkoutBtn.style.pointerEvents = state.cart.length === 0 ? 'none' : 'auto';
    }

    // Empty State Check
    if (state.cart.length === 0) {
      if (cartItemsContainer) {
        cartItemsContainer.innerHTML = `
          <div class="cart-empty-box">
            <div class="cart-empty-icon">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
            </div>
            <h3 style="font-size: 1.15rem; font-weight: 800; margin-bottom: 0.35rem;">Your shopping bag is empty</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">Explore our curated collection and treat yourself to exceptional gear.</p>
            <button class="btn btn-primary-amber" onclick="app.closeCartDrawer(); window.location.hash = '#catalog';">
              Explore Catalog
            </button>
          </div>
        `;
      }
      return;
    }

    // Render items list
    if (cartItemsContainer) {
      cartItemsContainer.innerHTML = state.cart.map((item, index) => {
        const prod = state.products.find(p => p.id === item.productId);
        if (!prod) return '';

        const itemSubtotal = prod.price * item.quantity;
        return `
          <div class="cart-item">
            <img src="${prod.images[0]}" alt="${prod.name}" class="cart-item-img" loading="lazy">
            <div class="cart-item-details">
              <h4 class="cart-item-title" title="${prod.name}">${prod.name}</h4>
              <div class="cart-item-variant">${item.color} &bull; ${item.size}</div>
              <div class="cart-item-actions">
                <div class="quantity-stepper">
                  <button class="stepper-btn" onclick="app.updateCartQuantity(${index}, -1)" aria-label="Decrease quantity">&minus;</button>
                  <span class="stepper-count">${item.quantity}</span>
                  <button class="stepper-btn" onclick="app.updateCartQuantity(${index}, 1)" aria-label="Increase quantity">&plus;</button>
                </div>
                <div class="cart-item-price-group">
                  <span class="cart-item-price">${formatMoney(itemSubtotal)}</span>
                  <button class="cart-item-remove-btn" onclick="app.removeFromCart(${index})" aria-label="Remove item" title="Remove item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  function applyPromoCode(code) {
    const cleanCode = (code || '').toUpperCase().trim();
    if (!cleanCode) {
      showToast('Error', 'Please enter a valid coupon or promo code.', 'rose');
      return;
    }

    if (cleanCode === 'NOBLE20' || cleanCode === 'AURORA20') {
      state.appliedPromo = 'NOBLE20';
      savePromo();
      renderCart();
      showToast('Promo Code Applied', '20% discount successfully applied to your order!', 'amber');
    } else if (cleanCode === 'WELCOME10') {
      state.appliedPromo = 'WELCOME10';
      savePromo();
      renderCart();
      showToast('Promo Code Applied', '10% welcome discount applied!', 'sky');
    } else {
      showToast('Invalid Code', 'The code you entered is invalid or expired. Try "NOBLE20".', 'rose');
    }
  }

  function removePromoCode() {
    state.appliedPromo = null;
    savePromo();
    renderCart();
    showToast('Promo Removed', 'Discount code removed from your bag.', 'sky');
  }

  /* ==========================================================================
     8. Wishlist Management & Drawer Rendering
     ========================================================================== */
  function toggleWishlist(productId) {
    const index = state.wishlist.indexOf(productId);
    const prod = state.products.find(p => p.id === productId);

    if (index > -1) {
      state.wishlist.splice(index, 1);
      showToast('Wishlist Updated', `${prod ? prod.name : 'Product'} removed from saved items.`, 'sky');
    } else {
      state.wishlist.push(productId);
      showToast('Saved to Wishlist', `${prod ? prod.name : 'Product'} added to your wishlist.`, 'rose');
    }

    saveWishlist();
    renderWishlist();
    renderProducts();
    updateModalWishlistBtn();
  }

  function renderWishlist() {
    const badge = document.getElementById('wishlistBadgeCount');
    const drawerCount = document.getElementById('wishlistDrawerCount');
    const container = document.getElementById('wishlistDrawerItems');

    if (badge) badge.textContent = state.wishlist.length;
    if (drawerCount) drawerCount.textContent = state.wishlist.length;
    const mobileDrawerCount = document.getElementById('mobileDrawerWishlistCount');
    if (mobileDrawerCount) mobileDrawerCount.textContent = state.wishlist.length;

    if (!container) return;

    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-box">
          <div class="cart-empty-icon" style="color: var(--rose-500); background: #FFF1F2;">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </div>
          <h3 style="font-size: 1.15rem; font-weight: 800; margin-bottom: 0.35rem;">Your wishlist is empty</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">Save your favorite pieces by tapping the heart icon on any product.</p>
          <button class="btn btn-primary-amber" onclick="app.closeWishlistDrawer(); window.location.hash = '#catalog';">
            Browse Collection
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = state.wishlist.map(id => {
      const prod = state.products.find(p => p.id === id);
      if (!prod) return '';

      return `
        <div class="wishlist-item">
          <img src="${prod.images[0]}" alt="${prod.name}" class="wishlist-item-img" loading="lazy">
          <div class="wishlist-item-info">
            <h4 class="wishlist-item-title">${prod.name}</h4>
            <div class="wishlist-item-price">${formatMoney(prod.price)}</div>
          </div>
          <div class="wishlist-item-actions">
            <button class="wishlist-move-btn" onclick="app.moveWishlistToCart(${prod.id})">Move to Bag</button>
            <button class="cart-item-remove-btn" onclick="app.toggleWishlist(${prod.id})" aria-label="Remove from wishlist">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function moveWishlistToCart(productId) {
    addToCart(productId, 1);
    const index = state.wishlist.indexOf(productId);
    if (index > -1) {
      state.wishlist.splice(index, 1);
      saveWishlist();
      renderWishlist();
      renderProducts();
    }
  }

  /* ==========================================================================
     9. Product Quick View Modal System
     ========================================================================== */
  function openQuickView(productId) {
    const prod = state.products.find(p => p.id === productId);
    if (!prod) return;

    state.quickView.product = prod;
    state.quickView.selectedColor = prod.colors[0] ? prod.colors[0].name : 'Default';
    state.quickView.selectedSize = prod.sizes[0] || 'Standard';
    state.quickView.quantity = 1;
    state.quickView.activeImageIndex = 0;

    const modal = document.getElementById('quickViewModalOverlay');
    const mainImg = document.getElementById('quickViewMainImg');
    const thumbsContainer = document.getElementById('quickViewThumbs');
    const categoryBadge = document.getElementById('quickViewCategory');
    const titleEl = document.getElementById('quickViewTitle');
    const ratingStarsEl = document.getElementById('quickViewStars');
    const reviewCountEl = document.getElementById('quickViewReviewCount');
    const priceCurrentEl = document.getElementById('quickViewPriceCurrent');
    const priceOriginalEl = document.getElementById('quickViewPriceOriginal');
    const discountTagEl = document.getElementById('quickViewDiscountTag');
    const colorLabel = document.getElementById('quickViewSelectedColorName');
    const colorsContainer = document.getElementById('quickViewColors');
    const sizeLabel = document.getElementById('quickViewSelectedSizeName');
    const sizesContainer = document.getElementById('quickViewSizes');
    const qtyValueEl = document.getElementById('modalQtyValue');
    const descEl = document.getElementById('quickViewDescription');
    const specsList = document.getElementById('quickViewSpecsList');

    // Populate data
    if (mainImg) {
      mainImg.src = prod.images[0];
      mainImg.alt = prod.name;
    }

    if (thumbsContainer) {
      thumbsContainer.innerHTML = prod.images.map((imgUrl, i) => `
        <div class="modal-thumb ${i === 0 ? 'active' : ''}" onclick="app.setQuickViewImage(${i})">
          <img src="${imgUrl}" alt="${prod.name} thumbnail ${i + 1}" loading="lazy">
        </div>
      `).join('');
    }

    if (categoryBadge) categoryBadge.textContent = prod.category;
    if (titleEl) titleEl.textContent = prod.name;
    if (ratingStarsEl) ratingStarsEl.textContent = '★'.repeat(Math.round(prod.rating));
    if (reviewCountEl) reviewCountEl.textContent = `(${prod.reviewsCount} verified reviews)`;
    if (priceCurrentEl) priceCurrentEl.textContent = formatMoney(prod.price);
    
    if (priceOriginalEl) {
      if (prod.originalPrice) {
        priceOriginalEl.style.display = 'inline';
        priceOriginalEl.textContent = formatMoney(prod.originalPrice);
      } else {
        priceOriginalEl.style.display = 'none';
      }
    }

    if (discountTagEl) {
      if (prod.originalPrice) {
        const disc = Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100);
        discountTagEl.style.display = 'inline-block';
        discountTagEl.textContent = `SAVE ${disc}%`;
      } else {
        discountTagEl.style.display = 'none';
      }
    }

    if (colorLabel) colorLabel.textContent = state.quickView.selectedColor;
    if (colorsContainer) {
      colorsContainer.innerHTML = prod.colors.map((c, i) => `
        <button class="variant-color-dot ${i === 0 ? 'active' : ''}" 
                style="background-color: ${c.hex};" 
                title="${c.name}" 
                onclick="app.setQuickViewColor('${c.name}', this)"></button>
      `).join('');
    }

    if (sizeLabel) sizeLabel.textContent = state.quickView.selectedSize;
    if (sizesContainer) {
      sizesContainer.innerHTML = prod.sizes.map((s, i) => `
        <button class="size-pill ${i === 0 ? 'active' : ''}" 
                onclick="app.setQuickViewSize('${s}', this)">${s}</button>
      `).join('');
    }

    if (qtyValueEl) qtyValueEl.textContent = '1';
    if (descEl) descEl.textContent = prod.description;
    if (specsList) {
      specsList.innerHTML = prod.specs.map(spec => `<li>${spec}</li>`).join('');
    }

    updateModalWishlistBtn();

    if (modal) {
      modal.classList.add('open');
      document.body.classList.add('modal-open');
    }
  }

  function closeQuickView() {
    const modal = document.getElementById('quickViewModalOverlay');
    if (modal) {
      modal.classList.remove('open');
      document.body.classList.remove('modal-open');
    }
  }

  function setQuickViewImage(index) {
    if (!state.quickView.product) return;
    const mainImg = document.getElementById('quickViewMainImg');
    const thumbs = document.querySelectorAll('.modal-thumb');

    state.quickView.activeImageIndex = index;
    if (mainImg) mainImg.src = state.quickView.product.images[index];
    
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === index);
    });
  }

  function setQuickViewColor(colorName, btnEl) {
    state.quickView.selectedColor = colorName;
    const label = document.getElementById('quickViewSelectedColorName');
    if (label) label.textContent = colorName;

    document.querySelectorAll('.variant-color-dot').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
  }

  function setQuickViewSize(sizeName, btnEl) {
    state.quickView.selectedSize = sizeName;
    const label = document.getElementById('quickViewSelectedSizeName');
    if (label) label.textContent = sizeName;

    document.querySelectorAll('.size-pill').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
  }

  function adjustQuickViewQty(delta) {
    const qtyVal = document.getElementById('modalQtyValue');
    let current = state.quickView.quantity + delta;
    if (current < 1) current = 1;
    if (current > 15) current = 15;
    state.quickView.quantity = current;
    if (qtyVal) qtyVal.textContent = current;
  }

  function addQuickViewToCart() {
    if (!state.quickView.product) return;
    addToCart(
      state.quickView.product.id,
      state.quickView.quantity,
      state.quickView.selectedColor,
      state.quickView.selectedSize
    );
    closeQuickView();
  }

  function updateModalWishlistBtn() {
    const btn = document.getElementById('modalWishlistToggleBtn');
    if (!btn || !state.quickView.product) return;
    const isWishlisted = state.wishlist.includes(state.quickView.product.id);
    btn.classList.toggle('active', isWishlisted);
  }

  /* ==========================================================================
     10. Drawer Open / Close Triggers
     ========================================================================== */
  function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartDrawerBackdrop');
    if (drawer) drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartDrawerBackdrop');
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  function openWishlistDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    const backdrop = document.getElementById('wishlistDrawerBackdrop');
    if (drawer) drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeWishlistDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    const backdrop = document.getElementById('wishlistDrawerBackdrop');
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  function openMobileNav() {
    const drawer = document.getElementById('mobileNavDrawer');
    const backdrop = document.getElementById('mobileNavBackdrop');
    if (drawer) drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeMobileNav() {
    const drawer = document.getElementById('mobileNavDrawer');
    const backdrop = document.getElementById('mobileNavBackdrop');
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  /* ==========================================================================
     11. Live Autocomplete Search System (Desktop & Mobile with Category Filter)
     ========================================================================== */
  function setupLiveSearch() {
    function initSearchInstance(inputId, dropdownId, clearBtnId, categorySelectId, submitBtnId) {
      const input = document.getElementById(inputId);
      const dropdown = document.getElementById(dropdownId);
      const clearBtn = document.getElementById(clearBtnId);
      const catSelect = document.getElementById(categorySelectId);
      const submitBtn = document.getElementById(submitBtnId);

      if (!input || !dropdown) return;

      function performLiveSearch() {
        const query = input.value.toLowerCase().trim();
        const catFilter = catSelect ? catSelect.value : 'all';

        if (clearBtn) {
          clearBtn.classList.toggle('active', query.length > 0);
        }

        if (query.length < 2) {
          dropdown.classList.remove('open');
          dropdown.innerHTML = '';
          return;
        }

        const matches = state.products.filter(p => {
          const matchesCat = catFilter === 'all' || p.category === catFilter;
          const matchesQuery = p.name.toLowerCase().includes(query) ||
                               p.category.toLowerCase().includes(query) ||
                               p.description.toLowerCase().includes(query);
          return matchesCat && matchesQuery;
        }).slice(0, 5);

        if (matches.length === 0) {
          dropdown.innerHTML = `<div class="search-no-results">No curated pieces match "<strong>${query}</strong>" ${catFilter !== 'all' ? `in ${catFilter}` : ''}</div>`;
          dropdown.classList.add('open');
          return;
        }

        dropdown.innerHTML = matches.map(p => `
          <div class="search-result-item" onclick="app.handleSearchResultClick(${p.id})">
            <img src="${p.images[0]}" alt="${p.name}" class="search-result-img" loading="lazy">
            <div class="search-result-info">
              <div class="search-result-title">${p.name}</div>
              <div class="search-result-meta">
                <span>${p.category}</span>
                <span>&bull;</span>
                <span class="search-result-price">${formatMoney(p.price)}</span>
              </div>
            </div>
          </div>
        `).join('');

        dropdown.classList.add('open');
      }

      function executeSearch() {
        const query = input.value.trim();
        const catFilter = catSelect ? catSelect.value : 'all';

        state.filters.search = query;
        if (catFilter !== 'all') {
          state.filters.categories = [catFilter];
          syncCategoryCheckboxes();
        }
        renderProducts();
        dropdown.classList.remove('open');

        const mobileExpandable = document.getElementById('mobileExpandableSearch');
        if (mobileExpandable) mobileExpandable.classList.remove('open');

        const catalogEl = document.getElementById('catalog');
        if (catalogEl) {
          catalogEl.scrollIntoView({ behavior: 'smooth' });
        }
      }

      input.addEventListener('input', performLiveSearch);

      if (catSelect) {
        catSelect.addEventListener('change', performLiveSearch);
      }

      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          input.value = '';
          clearBtn.classList.remove('active');
          dropdown.classList.remove('open');
          input.focus();
        });
      }

      if (submitBtn) {
        submitBtn.addEventListener('click', executeSearch);
      }

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          executeSearch();
        }
      });

      // Close autocomplete when clicking outside
      document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !dropdown.contains(e.target) && !(submitBtn && submitBtn.contains(e.target))) {
          dropdown.classList.remove('open');
        }
      });
    }

    // Initialize Desktop Search
    initSearchInstance('globalSearchInput', 'searchAutocompleteDropdown', 'searchClearBtn', 'searchCategorySelect', 'searchSubmitBtn');

    // Initialize Mobile Expandable Search
    initSearchInstance('mobileSearchInput', 'mobileSearchAutocompleteDropdown', 'mobileSearchClearBtn', 'mobileSearchCategorySelect', 'mobileSearchSubmitBtn');
  }

  function handleSearchResultClick(productId) {
    document.querySelectorAll('.search-autocomplete-dropdown').forEach(d => d.classList.remove('open'));
    const desktopInput = document.getElementById('globalSearchInput');
    const mobileInput = document.getElementById('mobileSearchInput');
    if (desktopInput) desktopInput.value = '';
    if (mobileInput) mobileInput.value = '';
    document.querySelectorAll('.search-clear-btn').forEach(b => b.classList.remove('active'));

    const mobileExpandable = document.getElementById('mobileExpandableSearch');
    if (mobileExpandable) mobileExpandable.classList.remove('open');

    openQuickView(productId);
  }

  /* ==========================================================================
     12. Filter Controls Synchronization
     ========================================================================== */
  function syncCategoryCheckboxes() {
    const checkboxes = document.querySelectorAll('.category-filter-checkbox');
    checkboxes.forEach(cb => {
      cb.checked = state.filters.categories.includes(cb.value);
    });
    // Sync top quick category pills
    const pills = document.querySelectorAll('.category-pill');
    pills.forEach(p => {
      const cat = p.dataset.category;
      if (cat === 'all') {
        p.classList.toggle('active', state.filters.categories.length === 4);
      } else {
        p.classList.toggle('active', state.filters.categories.length === 1 && state.filters.categories[0] === cat);
      }
    });
  }

  function syncPriceSlider() {
    const slider = document.getElementById('priceRangeSlider');
    const display = document.getElementById('priceCurrentDisplay');
    const minDisplay = document.getElementById('priceMinDisplay');
    const maxDisplay = document.getElementById('priceMaxDisplay');
    const heroSpotlightPrice = document.getElementById('heroSpotlightPrice');
    const trustShippingDesc = document.getElementById('trustShippingDesc');

    if (slider) slider.value = state.filters.maxPrice;
    if (display) display.textContent = formatMoney(state.filters.maxPrice);
    if (minDisplay) minDisplay.textContent = formatMoney(20);
    if (maxDisplay) maxDisplay.textContent = formatMoney(500);
    if (heroSpotlightPrice) heroSpotlightPrice.textContent = formatMoney(349.00);
    if (trustShippingDesc) trustShippingDesc.textContent = `Complimentary express shipping over ${formatMoney(99.00)}`;
  }

  function syncColorSwatches() {
    const swatches = document.querySelectorAll('.color-swatch-btn');
    swatches.forEach(sw => {
      sw.classList.toggle('active', sw.dataset.color === state.filters.color);
    });
  }

  function syncRatingRadios() {
    const radios = document.querySelectorAll('input[name="ratingFilter"]');
    radios.forEach(r => {
      r.checked = parseFloat(r.value) === state.filters.minRating;
    });
  }

  function syncInStockToggle() {
    const toggle = document.getElementById('inStockToggle');
    if (toggle) toggle.checked = state.filters.inStockOnly;
  }

  function resetAllFilters() {
    state.filters.search = '';
    state.filters.categories = ['Audio', 'Workspace', 'Apparel', 'Travel'];
    state.filters.maxPrice = 500;
    state.filters.color = 'all';
    state.filters.minRating = 0;
    state.filters.inStockOnly = false;
    state.filters.sortBy = 'featured';

    const catalogSearch = document.getElementById('catalogSearchInput');
    if (catalogSearch) catalogSearch.value = '';

    const sortSelect = document.getElementById('catalogSortSelect');
    if (sortSelect) sortSelect.value = 'featured';

    syncCategoryCheckboxes();
    syncPriceSlider();
    syncColorSwatches();
    syncRatingRadios();
    syncInStockToggle();
    renderProducts();

    showToast('Filters Reset', 'Showing all available collection pieces.', 'sky');
  }

  function removeFilterTag(index) {
    if (window.__filterTagCallbacks && window.__filterTagCallbacks[index]) {
      window.__filterTagCallbacks[index]();
      renderProducts();
    }
  }

  /* ==========================================================================
     12b. Filter Section Visibility Controls (Navbar Toggle & Hide Arrow)
     ========================================================================== */
  let isFilterToggling = false;

  function toggleFilterSection(forceState) {
    if (isFilterToggling) return;

    const catalogLayout = document.getElementById('catalogLayout');
    const filterSidebar = document.getElementById('filterSidebar');
    const navFilterBtn = document.getElementById('navFilterBtn');

    const shouldShow = (forceState !== undefined) ? forceState : !state.filtersVisible;

    if (shouldShow === state.filtersVisible && forceState !== undefined) return;

    if (!shouldShow) {
      // Hiding: trigger smooth slide to left
      isFilterToggling = true;
      if (filterSidebar) {
        filterSidebar.classList.add('sliding-out');
        filterSidebar.classList.remove('mobile-open');
      }
      if (navFilterBtn) {
        navFilterBtn.classList.remove('active');
      }

      setTimeout(() => {
        state.filtersVisible = false;
        if (filterSidebar) {
          filterSidebar.classList.remove('sliding-out');
        }
        if (catalogLayout) {
          catalogLayout.classList.remove('show-filters');
        }
        isFilterToggling = false;
      }, 360);
    } else {
      // Opening
      state.filtersVisible = true;
      if (catalogLayout) {
        catalogLayout.classList.add('show-filters');
      }
      if (navFilterBtn) {
        navFilterBtn.classList.add('active');
      }
      if (filterSidebar) {
        filterSidebar.classList.remove('sliding-out');
        filterSidebar.classList.add('mobile-open');
      }

      // If opening filters, scroll to catalog if it's currently out of viewport
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) {
        const rect = catalogEl.getBoundingClientRect();
        if (rect.top < -50 || rect.top > window.innerHeight) {
          catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  }

  function hideFilterSection() {
    toggleFilterSection(false);
  }

  /* ==========================================================================
     13. Checkout Simulation
     ========================================================================== */
  function handleCheckout() {
    if (state.cart.length === 0) return;
    const totals = calculateCartTotals();
    const modal = document.getElementById('checkoutModalOverlay');
    const totalPaidEl = document.getElementById('checkoutModalTotalPaid');

    if (totalPaidEl) totalPaidEl.textContent = formatMoney(totals.totalUSD);

    closeCartDrawer();
    if (modal) {
      modal.classList.add('open');
      document.body.classList.add('modal-open');
    }

    // Reset Cart
    state.cart = [];
    state.appliedPromo = null;
    saveCart();
    savePromo();
    renderCart();

    showToast('Order Confirmed!', 'Receipt and courier tracking dispatched.', 'amber');
  }

  function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModalOverlay');
    if (modal) {
      modal.classList.remove('open');
      document.body.classList.remove('modal-open');
    }
  }

  /* ==========================================================================
     14. Event Listeners & Bootstrapping
     ========================================================================== */
  function initEventListeners() {
    // =========================================================================
    // Mobile Touch Viewport & Zoom Lock Engine
    // Strictly locks touch pinch-to-zoom and double-tap zoom on mobile devices
    // while preserving standard desktop window responsiveness.
    // =========================================================================
    (function lockViewportAndZoom() {
      // 1. Block Apple Safari iOS Gesture Events (Pinch-to-zoom on mobile)
      ['gesturestart', 'gesturechange', 'gestureend'].forEach(evt => {
        document.addEventListener(evt, (e) => {
          e.preventDefault();
          e.stopPropagation();
        }, { passive: false });
      });

      // 2. Block Multi-Touch Pinch Zoom on touchscreens (2 or more fingers)
      document.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length > 1) {
          e.preventDefault();
        }
      }, { passive: false });

      document.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches.length > 1) {
          e.preventDefault();
        }
      }, { passive: false });

      // 3. Block Double-Tap Zoom on mobile touch devices
      let lastTouchEndTime = 0;
      document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEndTime <= 300) {
          // If not an interactive button or input, prevent double-tap zoom
          if (!e.target.closest('button, a, input, select, textarea, .category-pill, .stepper-btn')) {
            e.preventDefault();
          }
        }
        lastTouchEndTime = now;
      }, { passive: false });
    })();

    // Currency Selector Synchronization (Desktop Flyout & Mobile Drawer)
    function handleCurrencyChange(newCurrency) {
      state.currency = newCurrency;
      saveCurrency();
      const currDesktop = document.getElementById('currencySelect');
      const currMobile = document.getElementById('mobileCurrencySelect');
      if (currDesktop) currDesktop.value = newCurrency;
      if (currMobile) currMobile.value = newCurrency;
      renderProducts();
      renderCart();
      renderWishlist();
      syncPriceSlider();
      if (state.quickView.product) {
        openQuickView(state.quickView.product.id);
      }
      showToast('Currency Updated', `Displaying all pricing in ${state.currency}.`, 'sky');
    }

    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
      currencySelect.value = state.currency;
      currencySelect.addEventListener('change', (e) => handleCurrencyChange(e.target.value));
    }

    const mobileCurrencySelect = document.getElementById('mobileCurrencySelect');
    if (mobileCurrencySelect) {
      mobileCurrencySelect.value = state.currency;
      mobileCurrencySelect.addEventListener('change', (e) => handleCurrencyChange(e.target.value));
    }

    // Sticky Header Scroll Shadow
    const header = document.getElementById('siteHeader');
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (header) {
        header.classList.toggle('scrolled', scrollY > 20);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', scrollY > 500);
      }
    }, { passive: true });

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Mobile Expandable Search Bar Toggle
    const mobileSearchToggleBtn = document.getElementById('mobileSearchToggleBtn');
    const mobileExpandableSearch = document.getElementById('mobileExpandableSearch');
    const mobileSearchInput = document.getElementById('mobileSearchInput');

    if (mobileSearchToggleBtn && mobileExpandableSearch) {
      mobileSearchToggleBtn.addEventListener('click', () => {
        const isOpen = mobileExpandableSearch.classList.toggle('open');
        if (isOpen && mobileSearchInput) {
          setTimeout(() => mobileSearchInput.focus(), 150);
        }
      });
    }

    // Cart Drawer triggers (Desktop & Mobile)
    const cartTrigger = document.getElementById('cartTriggerBtn');
    const mobileCartTrigger = document.getElementById('mobileCartTriggerBtn');
    const cartClose = document.getElementById('cartDrawerCloseBtn');
    const cartBackdrop = document.getElementById('cartDrawerBackdrop');

    if (cartTrigger) cartTrigger.addEventListener('click', openCartDrawer);
    if (mobileCartTrigger) mobileCartTrigger.addEventListener('click', openCartDrawer);
    if (cartClose) cartClose.addEventListener('click', closeCartDrawer);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);

    // Wishlist Drawer triggers (Desktop, Drawer, Header)
    const wishlistTrigger = document.getElementById('wishlistTriggerBtn');
    const mobileDrawerSaved = document.getElementById('mobileDrawerWishlistBtn');
    const wishlistClose = document.getElementById('wishlistDrawerCloseBtn');
    const wishlistBackdrop = document.getElementById('wishlistDrawerBackdrop');

    if (wishlistTrigger) wishlistTrigger.addEventListener('click', openWishlistDrawer);
    if (mobileDrawerSaved) {
      mobileDrawerSaved.addEventListener('click', () => {
        closeMobileNav();
        openWishlistDrawer();
      });
    }
    if (wishlistClose) wishlistClose.addEventListener('click', closeWishlistDrawer);
    if (wishlistBackdrop) wishlistBackdrop.addEventListener('click', closeWishlistDrawer);

    // Mobile nav drawer triggers
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const mobileNavClose = document.getElementById('mobileNavCloseBtn');
    const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');

    if (mobileNavToggle) mobileNavToggle.addEventListener('click', openMobileNav);
    if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
    if (mobileNavBackdrop) mobileNavBackdrop.addEventListener('click', closeMobileNav);

    // Mobile Drawer Accordions
    document.querySelectorAll('.mobile-accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const parentGroup = trigger.closest('.mobile-accordion-group');
        if (parentGroup) {
          const isCurrentlyOpen = parentGroup.classList.contains('open');
          // Close other accordion groups for clean UX
          document.querySelectorAll('.mobile-accordion-group').forEach(g => {
            if (g !== parentGroup) g.classList.remove('open');
          });
          parentGroup.classList.toggle('open', !isCurrentlyOpen);
          trigger.setAttribute('aria-expanded', String(!isCurrentlyOpen));
        }
      });
    });

    // Mobile links & sublinks click to filter category
    document.querySelectorAll('.mobile-nav-link, .mobile-sublink, .desktop-cat-link, .dropdown-link, .promo-card-action, .footer-chip-pill').forEach(link => {
      link.addEventListener('click', (e) => {
        const cat = link.dataset.category;
        if (cat) {
          if (cat === 'all') {
            state.filters.categories = ['Audio', 'Workspace', 'Apparel', 'Travel'];
          } else {
            state.filters.categories = [cat];
          }
          syncCategoryCheckboxes();
          renderProducts();
          closeMobileNav();
          const catalogEl = document.getElementById('catalog');
          if (catalogEl) {
            catalogEl.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });

    // Mobile Footer Accordion Rows
    document.querySelectorAll('.footer-accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
          const parentCol = header.closest('.footer-col-accordion');
          if (parentCol) {
            const isOpen = parentCol.classList.contains('open');
            parentCol.classList.toggle('open', !isOpen);
            header.setAttribute('aria-expanded', String(!isOpen));
          }
        }
      });
    });

    // Persistent Floating Live Concierge Button
    const floatingConciergeBtn = document.getElementById('floatingConciergeBtn');
    if (floatingConciergeBtn) {
      floatingConciergeBtn.addEventListener('click', () => {
        showToast(
          'Live Concierge Connected',
          'Acoustic & gear specialists available 24/7. Live line: +1 (800) 662-5367 or email vip@noblequalitystore.io',
          'sky'
        );
      });
    }

    // Quick categories pills
    const pills = document.querySelectorAll('.category-pill');
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        const cat = pill.dataset.category;
        if (cat === 'all') {
          state.filters.categories = ['Audio', 'Workspace', 'Apparel', 'Travel'];
        } else {
          state.filters.categories = [cat];
        }
        syncCategoryCheckboxes();
        renderProducts();
      });
    });

    // Sidebar Category Checkboxes
    const categoryCheckboxes = document.querySelectorAll('.category-filter-checkbox');
    categoryCheckboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        const selected = Array.from(document.querySelectorAll('.category-filter-checkbox:checked')).map(c => c.value);
        state.filters.categories = selected;
        syncCategoryCheckboxes();
        renderProducts();
      });
    });

    // Catalog Keyword Search
    const catalogSearch = document.getElementById('catalogSearchInput');
    if (catalogSearch) {
      catalogSearch.addEventListener('input', (e) => {
        state.filters.search = e.target.value;
        renderProducts();
      });
    }

    // Price Slider
    const priceSlider = document.getElementById('priceRangeSlider');
    const priceDisplay = document.getElementById('priceCurrentDisplay');
    if (priceSlider) {
      priceSlider.addEventListener('input', (e) => {
        state.filters.maxPrice = parseFloat(e.target.value);
        if (priceDisplay) priceDisplay.textContent = formatMoney(state.filters.maxPrice);
        renderProducts();
      });
    }

    // Color Swatches
    const colorSwatches = document.querySelectorAll('.color-swatch-btn');
    colorSwatches.forEach(sw => {
      sw.addEventListener('click', () => {
        state.filters.color = sw.dataset.color;
        syncColorSwatches();
        renderProducts();
      });
    });

    // Rating Filter Radios
    const ratingRadios = document.querySelectorAll('input[name="ratingFilter"]');
    ratingRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        state.filters.minRating = parseFloat(e.target.value);
        renderProducts();
      });
    });

    // In Stock Toggle
    const inStockToggle = document.getElementById('inStockToggle');
    if (inStockToggle) {
      inStockToggle.addEventListener('change', (e) => {
        state.filters.inStockOnly = e.target.checked;
        renderProducts();
      });
    }

    // Sort Dropdown
    const sortSelect = document.getElementById('catalogSortSelect');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.filters.sortBy = e.target.value;
        renderProducts();
      });
    }

    // Grid vs List View toggle
    const viewGridBtn = document.getElementById('viewGridBtn');
    const viewListBtn = document.getElementById('viewListBtn');
    const productsGrid = document.getElementById('productsGrid');

    if (viewGridBtn && viewListBtn && productsGrid) {
      viewGridBtn.addEventListener('click', () => {
        viewGridBtn.classList.add('active');
        viewListBtn.classList.remove('active');
        productsGrid.classList.remove('view-list');
      });
      viewListBtn.addEventListener('click', () => {
        viewListBtn.classList.add('active');
        viewGridBtn.classList.remove('active');
        productsGrid.classList.add('view-list');
      });
    }

    // Reset filters button
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', resetAllFilters);
    }

    // Hide Filter Arrow Button in sidebar
    const hideFilterBtn = document.getElementById('hideFilterBtn');
    if (hideFilterBtn) {
      hideFilterBtn.addEventListener('click', hideFilterSection);
    }

    // Navigation Bar Filter Button
    const navFilterBtn = document.getElementById('navFilterBtn');
    if (navFilterBtn) {
      navFilterBtn.addEventListener('click', () => toggleFilterSection());
    }

    // Mobile Navigation Filter Link
    const mobileFilterNavLink = document.getElementById('mobileFilterNavLink');
    if (mobileFilterNavLink) {
      mobileFilterNavLink.addEventListener('click', (e) => {
        e.preventDefault();
        closeMobileNav();
        toggleFilterSection(true);
      });
    }

    // Mobile Filter Trigger (in catalog toolbar)
    const mobileFilterTrigger = document.getElementById('mobileFilterTrigger');
    if (mobileFilterTrigger) {
      mobileFilterTrigger.addEventListener('click', () => toggleFilterSection());
    }

    // Modal Close buttons & overlay dismiss
    const quickViewCloseBtn = document.getElementById('quickViewCloseBtn');
    const quickViewOverlay = document.getElementById('quickViewModalOverlay');

    if (quickViewCloseBtn) quickViewCloseBtn.addEventListener('click', closeQuickView);
    if (quickViewOverlay) {
      quickViewOverlay.addEventListener('click', (e) => {
        if (e.target === quickViewOverlay) closeQuickView();
      });
    }

    // Modal Qty buttons
    const modalMinus = document.getElementById('modalQtyMinus');
    const modalPlus = document.getElementById('modalQtyPlus');
    if (modalMinus) modalMinus.addEventListener('click', () => adjustQuickViewQty(-1));
    if (modalPlus) modalPlus.addEventListener('click', () => adjustQuickViewQty(1));

    // Modal Add To Cart
    const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');
    if (modalAddToCartBtn) modalAddToCartBtn.addEventListener('click', addQuickViewToCart);

    // Modal Wishlist Toggle
    const modalWishlistBtn = document.getElementById('modalWishlistToggleBtn');
    if (modalWishlistBtn) {
      modalWishlistBtn.addEventListener('click', () => {
        if (state.quickView.product) {
          toggleWishlist(state.quickView.product.id);
        }
      });
    }

    // Modal Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const panel = document.getElementById(btn.dataset.tab);
        if (panel) panel.classList.add('active');
      });
    });

    // Promo Apply in Cart
    const promoApplyBtn = document.getElementById('promoApplyBtn');
    const promoInput = document.getElementById('promoCodeInput');
    const removePromoBtn = document.getElementById('removePromoBtn');

    if (promoApplyBtn && promoInput) {
      promoApplyBtn.addEventListener('click', () => {
        applyPromoCode(promoInput.value);
        promoInput.value = '';
      });
      promoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyPromoCode(promoInput.value);
          promoInput.value = '';
        }
      });
    }
    if (removePromoBtn) {
      removePromoBtn.addEventListener('click', removePromoCode);
    }

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', handleCheckout);

    const checkoutCloseBtn = document.getElementById('checkoutModalCloseBtn');
    const checkoutOverlay = document.getElementById('checkoutModalOverlay');
    if (checkoutCloseBtn) checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
    if (checkoutOverlay) {
      checkoutOverlay.addEventListener('click', (e) => {
        if (e.target === checkoutOverlay) closeCheckoutModal();
      });
    }

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmailInput = document.getElementById('newsletterEmail');

    if (newsletterEmailInput) {
      // Ensure browser autofill selection displays immediately
      const syncEmailValue = () => {
        if (newsletterEmailInput.value) {
          newsletterEmailInput.style.color = '#FFFFFF';
        }
      };
      newsletterEmailInput.addEventListener('input', syncEmailValue);
      newsletterEmailInput.addEventListener('change', syncEmailValue);
      newsletterEmailInput.addEventListener('blur', syncEmailValue);
    }

    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('newsletterEmail');
        const email = input ? input.value.trim() : '';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email || !emailRegex.test(email)) {
          showToast('Invalid Email', 'Please enter a valid email address.', 'rose');
          return;
        }

        showToast('Welcome to the Collective!', `Thank you for subscribing (${email}). Check your inbox for your 15% welcome code!`, 'amber');
        newsletterForm.reset();
      });
    }

    // Hero CTAs
    const heroLearnMoreBtn = document.getElementById('heroLearnMoreBtn');
    if (heroLearnMoreBtn) {
      heroLearnMoreBtn.addEventListener('click', () => openQuickView(1));
    }

    // Global Keyboard ESC listener to close open drawers/modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeQuickView();
        closeCartDrawer();
        closeWishlistDrawer();
        closeMobileNav();
        closeCheckoutModal();
        hideFilterSection();
      }
    });

    // Initialize Live Search
    setupLiveSearch();
  }

  /* ==========================================================================
     15. Application Boot Initialization
     ========================================================================== */
  function init() {
    renderProducts();
    renderCart();
    renderWishlist();
    syncPriceSlider();
    initEventListeners();
    console.log("NOBLE QUALITY STORE initialized successfully.");
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ==========================================================================
     16. Expose Clean Public API for Inline Handlers
     ========================================================================== */
  window.app = {
    addToCart,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    moveWishlistToCart,
    openQuickView,
    closeQuickView,
    setQuickViewImage,
    setQuickViewColor,
    setQuickViewSize,
    openCartDrawer,
    closeCartDrawer,
    openWishlistDrawer,
    closeWishlistDrawer,
    resetAllFilters,
    removeFilterTag,
    handleSearchResultClick,
    showToast,
    toggleFilterSection,
    hideFilterSection
  };

})();
