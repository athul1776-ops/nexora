// NEXORA Marketplace Product Database
// Fully localized for India (INR prices, GST-HSN codes) with market-accurate color variants.

const PHOTO_POOLS = {
  'Sneakers': [
    'photo-1542291026-7eec264c27ff', 'photo-1606107557195-0e29a4b5b4aa',
    'photo-1595950653106-6c9ebd614d3a', 'photo-1608231387042-66d1773070a5',
    'photo-1549298916-b41d501d3772', 'photo-1525966222134-fcfa99b8ae77',
    'photo-1584735935682-2f2b69dff9d2', 'photo-1600185365483-26d7a4cc7519',
    'photo-1491553895911-0055eca6402d', 'photo-1560769629-975ec94e6a86'
  ],
  'Sunglasses': [
    'photo-1572635196237-14b3f281503f', 'photo-1511499767150-a48a237f0083',
    'photo-1577803645773-f96470509666', 'photo-1473496169904-658ba7c44d8a',
    'photo-1508296695146-257a814070b4', 'photo-1509695507497-903c140c43b0',
    'photo-1511556532299-8f662fc26c06', 'photo-1582142306909-195724d33ab5',
    'photo-1591047139829-d91aecb6caea', 'photo-1502680390469-be75c86b636f'
  ],
  'Watches': [
    'photo-1523275335684-37898b6baf30', 'photo-1524592094714-0f0654e20314',
    'photo-1547996160-81dfa63595aa', 'photo-1539874754764-5a96559165b0',
    'photo-1522312346375-d1a52e2b99b3', 'photo-1614162692292-7ac56d7f7f1e',
    'photo-1508685096489-7aacd43bd3b1', 'photo-1509048191080-d2984bad6ae5',
    'photo-1612817288484-6f916006741a', 'photo-1542496658-e33a6d0d50f6'
  ],
  'Oversized Tees': [
    'photo-1521572267360-ee0c2909d518', 'photo-1583743814966-8936f5b7be1a',
    'photo-1503342217505-b0a15ec3261c', 'photo-1562157873-818bc0726f68',
    'photo-1576566588028-4147f3842f27', 'photo-1556821840-3a63f95609a7',
    'photo-1529139574466-a303027c1d8b', 'photo-1554568218-0f1715e72254',
    'photo-1562157873-818bc0726f68', 'photo-1521572267360-ee0c2909d518'
  ],
  'Jackets': [
    'photo-1551028719-00167b16eac5', 'photo-1576995853123-5a10305d93c0',
    'photo-1548883354-7622d03aca27', 'photo-1539571696357-5a69c17a67c6',
    'photo-1591047139829-d91aecb6caea', 'photo-1544022613-e87ca75a784a',
    'photo-1601924994987-69e26d50dc26', 'photo-1608063615781-e5ef77d3d4f4',
    'photo-1551028719-00167b16eac5', 'photo-1576995853123-5a10305d93c0'
  ],
  'Cargo Pants': [
    'photo-1517423568366-8b83523034fd', 'photo-1506152983158-b4a74a01c721',
    'photo-1624378439575-d8705ad7ae80', 'photo-1594633312681-425c7b97ccd1',
    'photo-1541099649105-f69ad21f3246', 'photo-1479064555552-3ef4979f8908',
    'photo-1516257984-b1b4d707412e', 'photo-1517423568366-8b83523034fd',
    'photo-1506152983158-b4a74a01c721', 'photo-1624378439575-d8705ad7ae80'
  ],
  'Bags': [
    'photo-1553062407-98eeb64c6a62', 'photo-1622560480605-d83c853bc5c3',
    'photo-1581605405669-fcdf81165afa', 'photo-1544816155-12df9643f363',
    'photo-1548036328-c9fa89d128fa', 'photo-1575844810972-c2e36b8e3089',
    'photo-1590874103328-eac38a683ce7', 'photo-1553062407-98eeb64c6a62',
    'photo-1622560480605-d83c853bc5c3', 'photo-1581605405669-fcdf81165afa'
  ]
};

const COLOR_POOLS = {
  'Sneakers': [
    { name: 'White', hex: '#FFFFFF' }, { name: 'Triple Black', hex: '#000000' },
    { name: 'Black / White', hex: '#222222' }, { name: 'Grey', hex: '#808080' },
    { name: 'Navy', hex: '#1B365D' }, { name: 'University Blue', hex: '#4B9CD3' },
    { name: 'Forest Green', hex: '#228B22' }, { name: 'Mocha', hex: '#4A3B32' },
    { name: 'Sail', hex: '#F5F5F0' }, { name: 'Light Bone', hex: '#E1DCD6' }
  ],
  'Sunglasses': [
    { name: 'Matte Black', hex: '#1C1C1C' }, { name: 'Gloss Black', hex: '#0D0D0D' },
    { name: 'Silver', hex: '#C0C0C0' }, { name: 'Gold', hex: '#D4AF37' },
    { name: 'Gunmetal', hex: '#53565A' }, { name: 'Tortoise Shell', hex: '#543D2B' },
    { name: 'Havana Brown', hex: '#6F4E37' }, { name: 'Transparent Crystal', hex: '#F0F8FF' }
  ],
  'Watches': [
    { name: 'Silver Stainless Steel', hex: '#E3E4E5' }, { name: 'Black Dial', hex: '#1A1A1A' },
    { name: 'Blue Dial', hex: '#0E2A47' }, { name: 'Green Dial', hex: '#1A3D2A' },
    { name: 'Gold', hex: '#E6C280' }, { name: 'Champagne', hex: '#F0E6D2' },
    { name: 'Brown Leather Strap', hex: '#6F4E37' }, { name: 'Black Leather Strap', hex: '#111111' }
  ],
  'Oversized Tees': [
    { name: 'Black', hex: '#000000' }, { name: 'White', hex: '#FFFFFF' },
    { name: 'Off White', hex: '#FAF9F6' }, { name: 'Cream', hex: '#FFFDD0' },
    { name: 'Charcoal', hex: '#36454F' }, { name: 'Navy', hex: '#1B263B' },
    { name: 'Olive', hex: '#556B2F' }, { name: 'Sage Green', hex: '#87A96B' }
  ],
  'Jackets': [
    { name: 'Black', hex: '#111111' }, { name: 'Navy', hex: '#1F3A52' },
    { name: 'Olive', hex: '#3B4E38' }, { name: 'Burgundy', hex: '#800020' },
    { name: 'Grey', hex: '#7F8C8D' }, { name: 'Sand', hex: '#E5D9C4' },
    { name: 'Beige', hex: '#FAF9F6' }
  ],
  'Cargo Pants': [
    { name: 'Black', hex: '#121212' }, { name: 'Charcoal', hex: '#2C3E50' },
    { name: 'Army Green', hex: '#4B5320' }, { name: 'Khaki', hex: '#C6A982' },
    { name: 'Sand', hex: '#DECBA4' }, { name: 'Beige', hex: '#E5D9C4' },
    { name: 'Olive', hex: '#40513B' }
  ],
  'Bags': [
    { name: 'Black', hex: '#151515' }, { name: 'Navy', hex: '#1A252C' },
    { name: 'Olive', hex: '#445D48' }, { name: 'Grey', hex: '#95A5A6' },
    { name: 'Sand', hex: '#D2B48C' }, { name: 'Beige', hex: '#F5F5DC' }
  ]
};

const BASE_PRODUCTS = [
  // SNEAKERS
  { id: "nxr-001", brand: "Nike", name: "Air Force 1 '07 Classic", category: "Sneakers", price: 8995, originalPrice: 9995, material: "Full-Grain Leather", specs: { "Sole Material": "Rubber Outsole", "Closure": "Lace-up", "Style Code": "CW2288-111" } },
  { id: "nxr-002", brand: "Adidas", name: "Ultraboost Light Shoes", category: "Sneakers", price: 18999, originalPrice: 21999, material: "Primeknit Textile", specs: { "Midsole": "Light BOOST", "Outsole": "Continental Rubber", "Closure": "Lace-up" } },
  { id: "nxr-003", brand: "Puma", name: "RS-X Reinvent Retro", category: "Sneakers", price: 7999, originalPrice: 9999, material: "Mesh upper with Suede overlays", specs: { "Cushioning": "Running System", "Outsole": "Grippy Rubber", "Style": "Chunk Lifestyle" } },
  { id: "nxr-004", brand: "New Balance", name: "550 Retro Low Tops", category: "Sneakers", price: 11999, originalPrice: 14999, material: "Premium Leather upper", specs: { "Closure": "Lace-up", "Outsole": "Non-marking Rubber", "Arch Support": "Premium Ortholite" } },
  { id: "nxr-005", brand: "Converse", name: "Chuck 70 Vintage High Top", category: "Sneakers", price: 5999, originalPrice: 6999, material: "Organic Canvas upper", specs: { "Sole": "Vulcanised Rubber", "Insole": "OrthoLite Cushioning", "Style": "High Top Classic" } },
  { id: "nxr-006", brand: "Vans", name: "Old Skool Skate Classic", category: "Sneakers", price: 4999, originalPrice: 5999, material: "Canvas & Suede upper", specs: { "Sole": "Waffle Signature Rubber", "Closure": "Lace-up", "Style": "Low Top Skate" } },
  { id: "nxr-007", brand: "Nike", name: "Air Max 90 Premium", category: "Sneakers", price: 11995, originalPrice: 12995, material: "Leather and Synthetic upper", specs: { "Midsole": "Visible Max Air cushioning", "Sole": "Waffle Rubber Outsole", "Collar": "Padded low-cut" } },
  { id: "nxr-008", brand: "Adidas", name: "Superstar Shell Toe Classic", category: "Sneakers", price: 8999, originalPrice: 9999, material: "Smooth Coated Leather", specs: { "Toe Box": "Classic Shell Toe", "Outsole": "Herringbone Rubber", "Lining": "Textile lining" } },
  { id: "nxr-009", brand: "Reebok", name: "Club C 85 Vintage Sneakers", category: "Sneakers", price: 6999, originalPrice: 7999, material: "Soft Garment Leather upper", specs: { "Midsole": "EVA Midsole cushioning", "Outsole": "High-abrasion Rubber", "Insole": "Removable EVA" } },
  { id: "nxr-010", brand: "Puma", name: "Suede Classic Heritage Sneaker", category: "Sneakers", price: 6999, originalPrice: 7999, material: "Premium Suede leather", specs: { "Midsole": "Rubber Midsole", "Outsole": "Traction Rubber", "Branding": "Formstrip side graphic" } },

  // SUNGLASSES
  { id: "nxr-011", brand: "Ray-Ban", name: "Wayfarer Classic Acetate", category: "Sunglasses", price: 9990, originalPrice: 10990, material: "Premium Acetate", specs: { "Lens Technology": "G-15 Polarized", "Bridge Width": "22mm", "UV Protection": "100% UV400 Protection" } },
  { id: "nxr-012", brand: "Oakley", name: "Holbrook Sport Performance", category: "Sunglasses", price: 12490, originalPrice: 13990, material: "O Matter lightweight material", specs: { "Lens Tech": "Prizm Sapphire Polarized", "Frame Fit": "Standard", "Impact Resistance": "ANSI Z87.1 Approved" } },
  { id: "nxr-013", brand: "Ray-Ban", name: "Clubmaster Acetate Browline", category: "Sunglasses", price: 11490, originalPrice: 12990, material: "Acetate and Polished Metal", specs: { "Lens Tech": "Green Classic G-15", "Hinge Type": "Standard Pin Hinge", "UV Blocks": "100% UV Protection" } },
  { id: "nxr-014", brand: "Oakley", name: "Frogskins Lite Retro Wayfarer", category: "Sunglasses", price: 10490, originalPrice: 11990, material: "O Matter O-Frame", specs: { "Lens Tech": "Prizm Black Iridium", "Weight": "24g lightweight design", "Bridge Type": "Keyhole bridge" } },
  { id: "nxr-015", brand: "Ray-Ban", name: "Aviator Metal Pilot Classic", category: "Sunglasses", price: 10990, originalPrice: 12490, material: "High-grade Polished Steel", specs: { "Lens Tech": "Crystal Polarized Brown", "Frame Shape": "Pilot teardrop", "Nose Pads": "Adjustable Silicone Pads" } },
  { id: "nxr-016", brand: "Ray-Ban", name: "Round Gaze Minimalist Frame", category: "Sunglasses", price: 12990, originalPrice: 14490, material: "Slim Profile Alloy Metal", specs: { "Lens Tech": "Polarized Blue Gradient", "Frame Shape": "Perfect Round", "Temple Length": "145mm" } },
  { id: "nxr-017", brand: "Ray-Ban", name: "Hexagonal Flat Lens Shades", category: "Sunglasses", price: 11990, originalPrice: 13490, material: "Thin Profile Metal Rim", specs: { "Lens Tech": "Flat Crystal Lenses G-15", "Bridge Width": "21mm", "Frame Fit": "Unisex Standard" } },
  { id: "nxr-018", brand: "Ray-Ban", name: "Erika Velvet Soft Frame", category: "Sunglasses", price: 8990, originalPrice: 9990, material: "Nylon Frame with Velvet coating", specs: { "Lens Tech": "Grey Gradient Lenses", "UV Blocker": "100% UVA/UVB Blocks", "Temple Length": "145mm" } },
  { id: "nxr-019", brand: "Ray-Ban", name: "Justin Matte Finish Wayfarer", category: "Sunglasses", price: 7990, originalPrice: 8990, material: "Rubberized Durable Acetate", specs: { "Lens Tech": "Silver Mirror Polarized", "Bridge Width": "16mm", "Frame Weight": "28g" } },
  { id: "nxr-020", brand: "Oakley", name: "Radar EV Path Cycling Shield", category: "Sunglasses", price: 16990, originalPrice: 18990, material: "Lightweight O Matter Frame", specs: { "Lens Tech": "Prizm Road Shield", "Grip Tech": "Unobtainium Earsocks & Nosepads", "Field of View": "Expanded Upper Field" } },

  // WATCHES
  { id: "nxr-021", brand: "Casio", name: "Vintage Digital Metal Chrono", category: "Watches", price: 1695, originalPrice: 1995, material: "Stainless Steel Band & Resin Case", specs: { "Water Resistance": "Splash Resistant", "Features": "Alarm, Stopwatch, LED light", "Battery Life": "Approx 7 years" } },
  { id: "nxr-022", brand: "Fossil", name: "Minimalist Chronograph Watch", category: "Watches", price: 9995, originalPrice: 11995, material: "Stainless Steel Case & Strap", specs: { "Case Size": "44mm diameter", "Movement": "Quartz Chronograph", "Water Resistance": "5 ATM (50 meters)" } },
  { id: "nxr-023", brand: "Tommy Hilfiger", name: "Casual Sport Chrono Watch", category: "Watches", price: 12500, originalPrice: 14900, material: "Gold Plated Solid Steel Case", specs: { "Strap": "Comfort Fit Silicone band", "Case Size": "46mm diameter", "Water Resistance": "5 ATM" } },
  { id: "nxr-024", brand: "Casio", name: "G-Shock Utility Classic Rugged", category: "Watches", price: 8495, originalPrice: 9995, material: "Shock Resistant Resin", specs: { "Water Resistance": "200 meters (20 ATM)", "Battery": "Quartz 2 year battery", "Functions": "Countdown timer, Multi-alarm" } },
  { id: "nxr-025", brand: "Casio", name: "G-Shock Oak Octagonal Bezel", category: "Watches", price: 9995, originalPrice: 11995, material: "Carbon Core Guard & Resin case", specs: { "Style": "CasiOak Slim profile", "Water Resistance": "200 meters", "LED Dial": "Super Illuminator Double LED" } },
  { id: "nxr-026", brand: "Seiko", name: "Presage Cocktail Automatic Watch", category: "Watches", price: 38000, originalPrice: 42000, material: "Stainless Steel & Hardlex Crystal", specs: { "Movement": "4R35 Automatic Caliber", "Power Reserve": "41 hours", "Case Back": "See-through Exhibition caseback" } },
  { id: "nxr-027", brand: "Seiko", name: "Chronograph Stainless Metal", category: "Watches", price: 18500, originalPrice: 21000, material: "Solid Stainless Steel case", specs: { "Movement": "Quartz Chrono (1/20th sec)", "Crystal": "Hardlex Mineral Crystal", "Water Resistance": "100 meters (10 ATM)" } },
  { id: "nxr-028", brand: "Fossil", name: "Townsman Automatic Open Heart", category: "Watches", price: 14995, originalPrice: 17995, material: "Stainless Steel Case & Leather Strap", specs: { "Dial": "Skeletal Open-Heart display", "Movement": "Mechanical Automatic", "Case Diameter": "44mm" } },
  { id: "nxr-029", brand: "Tommy Hilfiger", name: "Classic Leather Dress Watch", category: "Watches", price: 8500, originalPrice: 9900, material: "Stainless Steel & Italian Leather", specs: { "Dial": "Sunray Dial with numeral marks", "Movement": "Quartz 3-hand subdial", "Water Resistance": "3 ATM" } },
  { id: "nxr-030", brand: "Seiko", name: "Seiko 5 Sports Automatic Sport", category: "Watches", price: 24000, originalPrice: 27000, material: "Stainless Steel with LumiBrite", specs: { "Movement": "4R36 Automatic 24 jewels", "Bezel": "Uni-directional rotating bezel", "Water Resistance": "100 meters" } },

  // OVERSIZED TEES
  { id: "nxr-031", brand: "Zara", name: "Graphic Streetwear Oversized Tee", category: "Oversized Tees", price: 1990, originalPrice: 2490, material: "100% Organic Heavy Cotton", specs: { "Fabric Weight": "240 GSM heavy knit", "Fit": "Dropped Shoulder Boxy Fit", "Wash Care": "Cold machine wash inside out" } },
  { id: "nxr-032", brand: "H&M", name: "Heavyweight Blank Boxy Tee", category: "Oversized Tees", price: 1299, originalPrice: 1499, material: "100% Combed Premium Cotton", specs: { "Fabric Weight": "260 GSM", "Neckline": "Ribbed thick crewneck collar", "Fit": "Boxy comfort cut" } },
  { id: "nxr-033", brand: "Nike", name: "Air Oversized Heavy Swoosh Tee", category: "Oversized Tees", price: 2495, originalPrice: 2995, material: "90% Cotton, 10% Spandex blend", specs: { "Fabric Weight": "220 GSM", "Sleeve Length": "Half elbow length sleeves", "Details": "Embroidered Nike Swoosh chest logo" } },
  { id: "nxr-034", brand: "Adidas", name: "Originals Boxy Trefoil Tee", category: "Oversized Tees", price: 2299, originalPrice: 2799, material: "100% Cotton French Terry", specs: { "Fabric Weight": "240 GSM", "Collar": "Durable flat-knit crewneck", "Fit": "Loose street fit" } },
  { id: "nxr-035", brand: "H&M", name: "Graphic Printed Editorial Tee", category: "Oversized Tees", price: 1499, originalPrice: 1799, material: "100% Organic Ring-spun Cotton", specs: { "Fabric Weight": "210 GSM", "Graphics": "Screen-printed high-density typography", "Neck": "Standard crewneck" } },
  { id: "nxr-036", brand: "Zara", name: "Premium Heavy Drop-Shoulder Tee", category: "Oversized Tees", price: 2290, originalPrice: 2990, material: "100% Long-Staple Luxury Cotton", specs: { "Fabric Weight": "280 GSM ultra-heavy", "Details": "Split hem side details", "Feel": "Peach-finish soft touch" } },
  { id: "nxr-037", brand: "Levi's", name: "Red Tab Graphic Street Tee", category: "Oversized Tees", price: 1999, originalPrice: 2499, material: "100% Supima Luxury Cotton", specs: { "Fabric Weight": "200 GSM", "Fit": "Relaxed slouchy streetwear fit", "Branding": "Classic Levi's Red Tab chest tag" } },
  { id: "nxr-038", brand: "Tommy Hilfiger", name: "Script Logo Chest Signature Tee", category: "Oversized Tees", price: 3499, originalPrice: 3999, material: "100% Premium Cotton Knit", specs: { "Fabric Weight": "220 GSM", "Graphics": "Signature TH script embroidery", "Neck": "Heavy ribbed crewneck" } },
  { id: "nxr-039", brand: "Zara", name: "Relaxed Fit Ribbed Structure Tee", category: "Oversized Tees", price: 1790, originalPrice: 1990, material: "Textured Waffle Knit Cotton", specs: { "Fabric Weight": "230 GSM", "Fit": "Relaxed shoulder cut", "Texture": "Waffle knit structure" } },
  { id: "nxr-040", brand: "H&M", name: "Vintage Wash Distressed Edge Tee", category: "Oversized Tees", price: 1299, originalPrice: 1499, material: "100% Distressed Cotton", specs: { "Wash": "Acid wash mineral treatment", "Details": "Frayed seam finish", "Weight": "220 GSM" } },

  // JACKETS
  { id: "nxr-041", brand: "Levi's", name: "Trucker Denim Rider Jacket", category: "Jackets", price: 4999, originalPrice: 5999, material: "100% Heavy Selvedge Denim", specs: { "Pockets": "Dual chest button pockets", "Fit": "Ranch fit standard length", "Hardware": "Branded brass buttons" } },
  { id: "nxr-042", brand: "Nike", name: "Windrunner Hooded Windbreaker", category: "Jackets", price: 5495, originalPrice: 5995, material: "100% Water-repellent Recycled Polyester", specs: { "Lining": "Breathable mesh panels", "Closure": "Dual slider YKK zippers", "Style": "Classic 26-degree chevron design" } },
  { id: "nxr-043", brand: "Nike", name: "Tech Fleece Shield Full-Zip", category: "Jackets", price: 7995, originalPrice: 8995, material: "66% Cotton, 34% Polyester Tech Fleece", specs: { "Pocket": "Zippered sleeve media pocket", "Details": "Bonded tape details at zippers", "Hood": "Ergonomic multi-panel hood" } },
  { id: "nxr-044", brand: "Zara", name: "Bomber Nylon Flight Jacket", category: "Jackets", price: 3990, originalPrice: 4990, material: "Satin-finish heavy Nylon shell", specs: { "Sleeve": "MA-1 utility sleeve zip pocket", "Cuffs": "Ribbed elastic wrist cuffs", "Lining": "Bright orange safety lining" } },
  { id: "nxr-045", brand: "Adidas", name: "Essentials Track Jacket Classic", category: "Jackets", price: 3499, originalPrice: 3999, material: "Polyester Primeblue Tricot", specs: { "Details": "Signature 3-Stripes down sleeves", "Closure": "Stand-up collar YKK full zip", "Pockets": "Two side hand pockets" } },
  { id: "nxr-046", brand: "Patagonia", name: "Sherpa Fleece Snap-T Pullover", category: "Jackets", price: 12500, originalPrice: 14900, material: "100% Synchilla Recycled Sherpa Fleece", specs: { "Collar": "Snap-button nylon placket", "Pockets": "Nylon flap chest pocket", "Weight": "Heavy thermal heat retention" } },
  { id: "nxr-047", brand: "Zara", name: "Classic Denim Sherpa Collar Jacket", category: "Jackets", price: 3290, originalPrice: 3990, material: "Durable Raw Denim & Faux Sherpa lining", specs: { "Collar": "Plush Sherpa collar", "Lining": "Insulated quilted sleeve lining", "Fit": "Relaxed winter trucker" } },
  { id: "nxr-048", brand: "H&M", name: "Padded Coach Utility Jacket", category: "Jackets", price: 2999, originalPrice: 3499, material: "Water-resistant Polyester Shell", specs: { "Closure": "Snap button front placket", "Hem": "Drawstring adjustable waist hem", "Lining": "Lightweight poly fill padding" } },
  { id: "nxr-049", brand: "Zara", name: "Varsity Wool Contrast Bomber", category: "Jackets", price: 5990, originalPrice: 6990, material: "Heavy Wool Blend shell & Leather sleeves", specs: { "Details": "Ribbed elastic collar & striped hems", "Collar": "Rib-knit varsity collar", "Pocket": "Inside chest slip pocket" } },
  { id: "nxr-050", brand: "Tommy Hilfiger", name: "Puffer Down Packable Jacket", category: "Jackets", price: 14999, originalPrice: 16999, material: "Nylon Shell with 700-fill Down padding", specs: { "Insulation": "Premium Duck Down filling", "Hood": "Removable zip hood", "Details": "Flag logo chest embroidery" } },

  // CARGO PANTS
  { id: "nxr-051", brand: "Dickies", name: "874 Work Cargo Pants Straight", category: "Cargo Pants", price: 3999, originalPrice: 4999, material: "Heavyweight Poly-Cotton Twill", specs: { "Fit": "Straight Leg standard fit", "Closure": "Zip fly with metal hook closure", "Pockets": "Dual buttoned side utility pockets" } },
  { id: "nxr-052", brand: "Zara", name: "Multi-Pocket Cargo Pant Slouchy", category: "Cargo Pants", price: 3990, originalPrice: 4990, material: "100% Rigid Heavy Cotton Canvas", specs: { "Pockets": "6-pocket modular cargo configuration", "Hem": "Adjustable tab bottom cuffs", "Fit": "Slouchy relaxed taper leg" } },
  { id: "nxr-053", brand: "Zara", name: "Single Pleated Cargo Utility Pant", category: "Cargo Pants", price: 2990, originalPrice: 3990, material: "Medium weight Cotton Twill", specs: { "Details": "Single front pleat details", "Fit": "Relaxed straight silhouette", "Waist": "Belt-looped standard waist" } },
  { id: "nxr-054", brand: "Levi's", name: "Classic Relaxed Taper Cargo", category: "Cargo Pants", price: 3499, originalPrice: 3999, material: "100% Cotton Ripstop fabric", specs: { "Pockets": "Ergonomic pleated cargo pockets", "Fit": "Relaxed fit tapering at ankle", "Waist": "Internal drawstring waist adjuster" } },
  { id: "nxr-055", brand: "Nike", name: "Tech Woven Utility Cargo Pant", category: "Cargo Pants", price: 4995, originalPrice: 5995, material: "Water-repellent Woven Nylon Blend", specs: { "Belt": "Integrated webbing belt with buckle", "Pockets": "Zippered secure cargo pockets", "Articulated": "Panelled knees for joint articulation" } },
  { id: "nxr-056", brand: "Adidas", name: "Track Cargo Drawstring Jogger", category: "Cargo Pants", price: 3999, originalPrice: 4499, material: "Recycled Polyester Interlock", specs: { "Details": "Classic 3-stripes trim on side flaps", "Hem": "Elasticated jogger style ankle cuffs", "Waist": "Ribbed elastic waist with drawstring" } },
  { id: "nxr-057", brand: "Carhartt", name: "Ripstop Cargo Work Pant Relaxed", category: "Cargo Pants", price: 7999, originalPrice: 8999, material: "10.25 oz heavy Cotton Ripstop", specs: { "Seat": "Double-front knee and seat reinforcement", "Pockets": "Cordura-lined utility pockets", "Seams": "Triple-stitched main seams" } },
  { id: "nxr-058", brand: "H&M", name: "Lightweight Twill Tapered Cargo", category: "Cargo Pants", price: 2299, originalPrice: 2699, material: "Durable Lightweight Cotton Twill", specs: { "Fit": "Slim tapered fit leg profile", "Waist": "Button closure zip fly", "Pockets": "Flap-closed snap cargo side pockets" } },
  { id: "nxr-059", brand: "Zara", name: "Regular Fit Cargo Combat Pant", category: "Cargo Pants", price: 3490, originalPrice: 3990, material: "100% Sandwashed Cotton", specs: { "Feel": "Soft vintage sandwashed feel", "Pockets": "Angled thigh combat pockets", "Bottoms": "Toggle-adjustable leg bottoms" } },
  { id: "nxr-060", brand: "Dickies", name: "Utility Cargo Twill Pant Loose", category: "Cargo Pants", price: 4299, originalPrice: 4999, material: "Flex fabric Cotton-Elastane Blend", specs: { "Flex": "Dickies Flex fabric for movement", "Pockets": "Dual cell phone utility pockets", "Fit": "Loose straight leg" } },

  // BAGS
  { id: "nxr-061", brand: "Herschel", name: "Heritage Classic Canvas Backpack", category: "Bags", price: 6999, originalPrice: 7999, material: "600D Heavy Eco-friendly Canvas", specs: { "Volume": "21.5 Liters capacity", "Lining": "Signature red-striped fabric liner", "Laptop Sleeve": "15 inch padded laptop sleeve" } },
  { id: "nxr-062", brand: "Patagonia", name: "Black Hole Heavy Duffel Bag", category: "Bags", price: 11500, originalPrice: 13900, material: "900D TPU laminated Ripstop Nylon", specs: { "Volume": "40 Liters travel size", "Waterproof": "Highly weather-resistant TPU laminate", "Straps": "Removable padded backpack straps" } },
  { id: "nxr-063", brand: "Nike", name: "Classic Utility Sports Backpack", category: "Bags", price: 1995, originalPrice: 2495, material: "100% Densely woven Polyester", specs: { "Volume": "25 Liters capacity", "Laptop": "Internal slip laptop divider", "Pockets": "Dual mesh water bottle side pockets" } },
  { id: "nxr-064", brand: "Adidas", name: "Adicolor Classic Trefoil Backpack", category: "Bags", price: 2299, originalPrice: 2799, material: "100% Recycled Polyester plain weave", specs: { "Pocket": "Front utility zip pocket", "Branding": "Bold Trefoil front screen print", "Volume": "24 Liters" } },
  { id: "nxr-065", brand: "Fossil", name: "Leather Messenger Office Bag", category: "Bags", price: 14995, originalPrice: 17995, material: "100% Premium Saffiano Leather", specs: { "Laptop": "Padded sleeve fits 15 inch Macbook", "Hardware": "Brush brass locks and loops", "Strap": "Adjustable webbing shoulder strap" } },
  { id: "nxr-066", brand: "Tommy Hilfiger", name: "Modern Tote Everyday Shopper Bag", category: "Bags", price: 5999, originalPrice: 6999, material: "Heavy Duty Structured Canvas & Leather", specs: { "Strap": "Dual shoulder carry handles", "Closure": "Metal zip top closure", "Details": "Iconic TH stripe metal tag logo" } },
  { id: "nxr-067", brand: "Herschel", name: "Retreat Backpack Cylinder Bag", category: "Bags", price: 7999, originalPrice: 8999, material: "Heavy Canvas & Synthetic leather straps", specs: { "Closure": "Drawcord cinch closure under flap", "Straps": "Magnetic strap closures with pin clips", "Volume": "19.5 Liters" } },
  { id: "nxr-068", brand: "Zara", name: "Technical Commute Backpack", category: "Bags", price: 4990, originalPrice: 5990, material: "Waterproof Coated Cordura Nylon", specs: { "Hardware": "Quick-release fidlock buckles", "Pocket": "Water-resistant tech device zip pockets", "Back Panel": "Breathable padded air-mesh back panel" } },
  { id: "nxr-069", brand: "H&M", name: "Commuter Canvas Tote Convertible", category: "Bags", price: 2499, originalPrice: 2999, material: "12oz Organic Cotton Duck Canvas", specs: { "Versatility": "Converts from backpack to tote bag", "Laptop": "Fits up to 14 inch notebook", "Inside Pocket": "Internal zip key divider pocket" } },
  { id: "nxr-070", brand: "Fossil", name: "Leather Weekend Duffle Travel Bag", category: "Bags", price: 18995, originalPrice: 21995, material: "100% Full-grain Pull-up Leather", specs: { "Volume": "38 Liters travel duffle", "Lining": "High-durability Herringbone cotton lining", "Pocket": "Bottom protective metal feet studs" } }
];

// Helper to generate a deterministic list of 5 views from one photo ID
function generateFiveViews(photoId) {
  const base = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&h=800&q=80`;
  return [
    base,
    `${base}&rect=50,0,700,700`,
    `${base}&rect=0,50,700,700`,
    `${base}&rect=150,150,500,500`,
    `${base}&rect=0,0,600,600`
  ];
}

// Generate the color way configurations and stock sizes dynamically
const HSN_CODES = {
  'Sneakers': '6403', 'Sunglasses': '9004', 'Watches': '9102',
  'Oversized Tees': '6109', 'Jackets': '6101', 'Cargo Pants': '6203', 'Bags': '4202'
};

const SIZES_MAP = {
  'Sneakers': ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
  'Sunglasses': ['One Size'],
  'Watches': ['One Size'],
  'Oversized Tees': ['S', 'M', 'L', 'XL', 'XXL'],
  'Jackets': ['S', 'M', 'L', 'XL'],
  'Cargo Pants': ['30', '32', '34', '36', '38'],
  'Bags': ['One Size']
};

let seed = 42;
function getDeterministicStock() {
  const r = Math.sin(seed++) * 10000;
  const val = Math.abs(r - Math.floor(r));
  if (val < 0.1) return 0;
  if (val < 0.25) return Math.floor(val * 3) + 1;
  return Math.floor(val * 25) + 5;
}

const PRODUCTS = BASE_PRODUCTS.map((p, pIdx) => {
  const photoPool = PHOTO_POOLS[p.category] || PHOTO_POOLS['Oversized Tees'];
  const colorPool = COLOR_POOLS[p.category] || COLOR_POOLS['Oversized Tees'];

  // 3 to 8 color ways
  const numColors = Math.min(colorPool.length, 3 + (pIdx % 6));

  // Shuffle colors list deterministically
  const shuffledColors = [...colorPool].sort((a, b) => {
    const hashA = a.name.charCodeAt(0) + (pIdx % 7);
    const hashB = b.name.charCodeAt(0) + (pIdx % 7);
    return hashA - hashB;
  });

  const selectedColors = shuffledColors.slice(0, numColors);

  // Generate color details with images and stock
  const colors = selectedColors.map((col, cIdx) => {
    const photoIdx = (pIdx * 5 + cIdx) % photoPool.length;
    const photoId = photoPool[photoIdx];

    return {
      name: col.name,
      hex: col.hex,
      stock: getDeterministicStock(),
      images: generateFiveViews(photoId)
    };
  });

  return {
    id: p.id,
    brand: p.brand,
    name: p.name,
    slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: p.category,
    price: p.price,
    originalPrice: p.originalPrice,
    description: `A premium fashion-forward ${p.name.toLowerCase()} by ${p.brand}, meticulously crafted from ${p.material.toLowerCase()} and optimized for contemporary streetwear collections.`,
    images: colors[0].images,
    colors: colors,
    sizes: SIZES_MAP[p.category] || ['One Size'],
    rating: parseFloat((4.2 + (pIdx % 9) * 0.1).toFixed(1)),
    reviewCount: 35 + (pIdx * 12) % 400,
    stock: colors.reduce((sum, c) => sum + c.stock, 0),
    tags: pIdx % 3 === 0 ? ['featured', 'new'] : (pIdx % 2 === 0 ? ['featured'] : ['new']),
    material: p.material,
    features: [
      `Premium ${p.material} construction ensures elite durability and comfort.`,
      `Signature editorial aesthetics designed by ${p.brand} for the launch in India.`,
      `Integrated specifications engineered to exceed standard streetwear requirements.`
    ],
    specifications: p.specs,
    sku: `${p.brand.substring(0, 2).toUpperCase()}-${p.id.toUpperCase()}`,
    shippingInfo: 'Dispatched in 24 hours. Free delivery across India in 3-5 days.',
    returnPolicy: 'Free returns and exchanges within 30 days of delivery.',
    hsn: HSN_CODES[p.category] || '6109'
  };
});

const CATEGORIES = ["Sneakers", "Sunglasses", "Watches", "Oversized Tees", "Jackets", "Cargo Pants", "Bags"];

const COLLECTIONS = {
  "footwear": ["Sneakers"],
  "accessories": ["Sunglasses", "Watches", "Bags"],
  "apparel": ["Oversized Tees", "Jackets", "Cargo Pants"]
};

// Helper functions for retrieval and search
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getProductsByCategory(category) {
  if (!category) return PRODUCTS;
  return PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

function getProductsByCollection(collectionName) {
  const mapping = COLLECTIONS[collectionName.toLowerCase()];
  if (!mapping) return [];
  return PRODUCTS.filter(p => mapping.includes(p.category));
}

function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.material.toLowerCase().includes(q)
  );
}

function getRelatedProducts(productId, limit = 4) {
  const current = getProductById(productId);
  if (!current) return [];
  return PRODUCTS
    .filter(p => p.id !== productId && p.category === current.category)
    .slice(0, limit);
}
