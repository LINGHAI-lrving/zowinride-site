/**
 * products.js — 站点唯一数据源
 * 来源：用户提供的在售产品表（6 个类目 / 19 款产品）
 * 说明：英文品名、卖点与规格为便于海外采购商浏览而补充的展示文案（非官方参数），
 *      上线前请替换为实际产品规格。photo 指向 assets/img/products/ 固定文件名，
 *      拿到高清原图后同名覆盖即可，无需改动代码。
 */
'use strict';

const CATEGORIES = [
  {
    key: 'pumps',
    label: 'Inflators & Pumps',
    cn: 'INFLATION',
    icon: 'pump',
    catPhoto: 'assets/img/products/01.jpg',
    count: 3,
    desc: 'Digital electric inflators and high-pressure hand pumps for roadside, workshop and home use'
  },
  {
    key: 'tools',
    label: 'Repair Tools',
    cn: 'MAINTENANCE',
    icon: 'tool',
    catPhoto: 'assets/img/products/04.jpg',
    count: 1,
    desc: 'Professional wrench and socket kits built for bicycle maintenance and field repairs'
  },
  {
    key: 'racks',
    label: 'Parking Racks',
    cn: 'STORAGE',
    icon: 'rack',
    catPhoto: 'assets/img/products/12.jpg',
    count: 4,
    desc: 'Wall mounts, floor stands and telescopic storage poles that keep bikes secure and spaces tidy'
  },
  {
    key: 'bags',
    label: 'Panniers & Bags',
    cn: 'CARRYING',
    icon: 'bag',
    catPhoto: 'assets/img/products/17.jpg',
    count: 5,
    desc: 'Waterproof panniers, hard-shell cases and frame bags built for commuting and touring'
  },
  {
    key: 'care',
    label: 'Care & Cleaning',
    cn: 'CLEANING',
    icon: 'spray',
    catPhoto: 'assets/img/products/05.jpg',
    count: 1,
    desc: 'pH-neutral foam cleaners that lift grime from frames and drivetrains without harming finishes'
  },
  {
    key: 'cages',
    label: 'Bottle Cages',
    cn: 'HYDRATION',
    icon: 'cage',
    catPhoto: 'assets/img/products/07.jpg',
    count: 5,
    desc: 'Side-entry cages, foldable cup holders and extendable bottle mounts for every ride'
  }
];

const PRODUCTS = [
  // ---- pumps ----
  {
    id: 1, category: 'pumps', no: '01',
    photo: 'assets/img/products/01.jpg',
    name: 'Digital Display Electric Pump',
    cn: 'DIGITAL DISPLAY',
    tagline: 'Digital display · preset tyre pressure',
    specs: ['Digital pressure display', 'Preset auto-stop inflation', 'Rechargeable electric pump', 'Presta & Schrader compatible']
  },
  {
    id: 2, category: 'pumps', no: '02',
    photo: 'assets/img/products/02.jpg',
    name: 'Portable Electric Inflator',
    cn: 'CORDLESS / PORTABLE',
    tagline: 'Cordless · compact body with full accessory set',
    specs: ['Cordless compact body', 'Rechargeable battery', 'Full nozzle & adapter set', 'Fast roadside top-up']
  },
  {
    id: 3, category: 'pumps', no: '03',
    photo: 'assets/img/products/03.jpg',
    name: 'Stainless High-Pressure Hand Pump',
    cn: 'HIGH-PRESSURE MANUAL',
    tagline: 'Stainless steel · high-pressure manual',
    specs: ['Stainless steel barrel', 'High-pressure output', 'Portable manual operation', 'No battery required']
  },
  // ---- tools ----
  {
    id: 4, category: 'tools', no: '04',
    photo: 'assets/img/products/04.jpg',
    name: 'Wrench & Repair Tool Kit',
    cn: 'WRENCH KIT',
    tagline: 'Complete wrench set · field & workshop',
    specs: ['Multi-size wrench selection', 'Home workshop & roadside use', 'Organised storage case', 'Durable hardened steel']
  },
  // ---- care ----
  {
    id: 5, category: 'care', no: '05',
    photo: 'assets/img/products/05.jpg',
    name: 'Neutral Foam Bike Cleaner',
    cn: 'FOAM SPRAY',
    tagline: 'pH-neutral foam · frame-safe cleaning',
    specs: ['pH-neutral formula', 'Clinging foam action', 'Safe on paint & carbon', 'Drivetrain & frame use']
  },
  // ---- cages ----
  {
    id: 6, category: 'cages', no: '06',
    photo: 'assets/img/products/06.jpg',
    name: 'Foldable Handlebar Cup Holder',
    cn: 'FOLDABLE CUP HOLDER',
    tagline: 'Fold-away design · anti-shake clamp',
    specs: ['Fold-away space-saving design', 'Anti-shake secure clamp', 'Handlebar mount, no drilling', 'Fits cups & bottles']
  },
  {
    id: 7, category: 'cages', no: '07',
    photo: 'assets/img/products/07.jpg',
    name: 'Side-Entry Bottle Cage',
    cn: 'SIDE-ENTRY',
    tagline: 'Six colour options · PC construction',
    specs: ['PC material', 'Side-entry / reverse mount', 'Rounded corner design', 'Six colour options']
  },
  {
    id: 8, category: 'cages', no: '08',
    photo: 'assets/img/products/08.jpg',
    name: 'Gradient Alloy Bottle Cage',
    cn: 'GRADIENT FINISH',
    tagline: 'Five anodised gradient colours',
    specs: ['Lightweight alloy frame', 'Five gradient colourways', 'Secure bottle retention', 'Standard frame mounting']
  },
  {
    id: 9, category: 'cages', no: '09',
    photo: 'assets/img/products/09.jpg',
    name: 'No-Drill Folding Bike Drink Holder',
    cn: 'NO-DRILL MOUNT',
    tagline: 'Tool-free clamp for coffee & tea cups',
    specs: ['No-drill clamp mount', 'Tool-free installation', 'Fits coffee / milk-tea cups', 'Folding-bike friendly']
  },
  {
    id: 10, category: 'cages', no: '10',
    photo: 'assets/img/products/10.jpg',
    name: 'Dual / Single Bottle Cage Extender',
    cn: 'DUAL MODE',
    tagline: 'Extendable mount · one or two bottles',
    specs: ['Single / dual bottle modes', 'Extendable adapter mount', 'Long-distance hydration', 'Switchable configuration']
  },
  // ---- racks ----
  {
    id: 11, category: 'racks', no: '11',
    photo: 'assets/img/products/11.jpg',
    name: 'Minimalist Wooden Wall Mount',
    cn: 'WALL MOUNT',
    tagline: '3D-printed bracket · natural wood bar',
    specs: ['Wall-mounted space saving', 'Natural wood crossbar', '3D-printed bracket', 'Road-bike compatible']
  },
  {
    id: 12, category: 'racks', no: '12',
    photo: 'assets/img/products/12.jpg',
    name: 'U-Frame Floor Parking Stand',
    cn: 'FLOOR STAND',
    tagline: 'Freestanding steel U-frame with rubber feet',
    specs: ['Freestanding U-frame', 'Powder-coated steel', 'Rubber-capped feet', 'Fits most wheel sizes']
  },
  {
    id: 13, category: 'racks', no: '13',
    photo: 'assets/img/products/13.jpg',
    name: 'Plywood Cradle Bike Stand',
    cn: 'PLYWOOD CRADLE',
    tagline: 'Layered plywood wheel cradle',
    specs: ['Layered plywood cradle', 'Freestanding floor design', 'Gentle wheel support', 'Indoor display friendly']
  },
  {
    id: 14, category: 'racks', no: '14',
    photo: 'assets/img/products/14.jpg',
    name: 'Telescopic Two-Bike Storage Pole',
    cn: 'TELESCOPIC POLE',
    tagline: 'Floor-to-ceiling pole · dual hanging arms',
    specs: ['Floor-to-ceiling tension pole', 'Two adjustable hanging arms', 'No wall drilling', 'Holds two bicycles']
  },
  // ---- bags ----
  {
    id: 15, category: 'bags', no: '15',
    photo: 'assets/img/products/15.jpg',
    name: 'Waterproof Rear Rack Pannier',
    cn: 'WATERPROOF PANNIER',
    tagline: 'Full waterproof · high capacity',
    specs: ['Fully waterproof fabric', 'Large capacity', 'Wear-resistant shell', 'Multi-panel reflective design']
  },
  {
    id: 16, category: 'bags', no: '16',
    photo: 'assets/img/products/16.jpg',
    name: 'Hard-Shell Triangle Frame Bag',
    cn: 'HARD-SHELL',
    tagline: 'Tool-free mount · three-point fixation',
    specs: ['Hard-shell EVA construction', 'Tool-free installation', 'Three-point stable fixation', 'Water-repellent finish']
  },
  {
    id: 17, category: 'bags', no: '17',
    photo: 'assets/img/products/17.jpg',
    name: 'Roll-Top Waterproof Pannier',
    cn: 'ROLL-TOP',
    tagline: 'Welded seams · bungee cord deck',
    specs: ['Roll-top closure', 'Welded waterproof seams', 'Elastic bungee deck', 'Rear-rack compatible']
  },
  {
    id: 18, category: 'bags', no: '18',
    photo: 'assets/img/products/18.jpg',
    name: 'Top-Tube Aero Frame Bag',
    cn: 'TOP-TUBE BAG',
    tagline: 'Slim aero profile · zip access',
    specs: ['Slim aerodynamic profile', 'Full-length zip access', 'Secure strap mounting', 'Fits road & gravel frames']
  },
  {
    id: 19, category: 'bags', no: '19',
    photo: 'assets/img/products/19.jpg',
    name: 'Triangle Crossbar Frame Bag',
    cn: 'CROSSBAR BAG',
    tagline: 'Three-point strap mount on the frame',
    specs: ['Triangle frame fit', 'Three-point strap fixation', 'Water-resistant fabric', 'Zippered main compartment']
  }
];
