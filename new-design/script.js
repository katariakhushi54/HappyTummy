/**
 * Happy Tummy — Interactive Engine, Motion Choreography & Clean UI State
 * Wholesome, High-Protein & Gut-Friendly Kitchen Menu
 */

let FREE_DELIVERY_THRESHOLD = 399;
let DELIVERY_FEE_AMOUNT = 39;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const THEME_PRESETS_CLIENT = {
    'theme-falafel': {
        gradientId: 'blob-gradient-falafel',
        leafColor: '#d9f99d',
        blobPath: 'M 0,46 C 310,24 526.3,93.1 556,224 C 594.5,393.8 577.0,626.5 542,798 C 518.4,913.6 365,982 0,962 Z'
    },
    'theme-mexican': {
        gradientId: 'blob-gradient-mexican',
        leafColor: '#d9f99d',
        blobPath: 'M 0,42 C 310,20 533.0,101.7 560,234 C 595.0,405.5 578.5,618.5 540,790 C 514.0,905.6 365,978 0,958 Z'
    },
    'theme-paneer': {
        gradientId: 'blob-gradient-paneer',
        leafColor: '#fde68a',
        blobPath: 'M 0,50 C 310,28 523.0,87.1 554,218 C 594.2,387.8 577.5,632.5 546,804 C 524.8,919.6 365,984 0,964 Z'
    },
    'theme-dhokla': {
        gradientId: 'blob-gradient-dhokla',
        leafColor: '#fef08a',
        blobPath: 'M 0,44 C 310,22 529.6,97.1 558,228 C 594.8,397.8 578.8,622.5 542,794 C 517.2,909.6 365,980 0,960 Z'
    },
    'theme-paratha': {
        gradientId: 'blob-gradient-paratha',
        leafColor: '#fed7aa',
        blobPath: 'M 0,48 C 310,26 524.3,89.1 554,220 C 592.5,389.8 577.2,628.5 544,800 C 521.6,915.6 365,984 0,964 Z'
    },
    'theme-chocolate': {
        gradientId: 'blob-gradient-chocolate',
        leafColor: '#fde68a',
        blobPath: 'M 0,42 C 310,20 535.0,99.7 562,232 C 597.0,403.5 576.5,620.5 538,792 C 512.0,907.6 365,978 0,958 Z'
    },
    'theme-chilla': {
        gradientId: 'blob-gradient-chilla',
        leafColor: '#bef264',
        blobPath: 'M 0,46 C 310,24 529.6,95.1 558,226 C 594.8,395.8 577.0,626.5 542,798 C 518.4,913.6 365,982 0,962 Z'
    },
    'theme-ragi': {
        gradientId: 'blob-gradient-ragi',
        leafColor: '#fecdd3',
        blobPath: 'M 0,44 C 310,22 526.3,95.1 556,226 C 594.5,395.8 579.0,624.5 544,796 C 520.4,911.6 365,982 0,962 Z'
    }
};

function escapeHtml(val) {
    return String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function sanitizePublicUrl(url, fallback = 'assets/menu/falafel_salad.png') {
    if (typeof url !== 'string') return fallback;
    const trimmed = url.trim();
    const lower = trimmed.toLowerCase();
    if (!trimmed || lower.startsWith('javascript:') || lower.startsWith('vbscript:') || lower.startsWith('data:')) {
        return fallback;
    }
    if (
        trimmed.startsWith('https://') ||
        trimmed.startsWith('http://') ||
        trimmed.startsWith('/cms-uploads/') ||
        trimmed.startsWith('/new-design/assets/') ||
        trimmed.startsWith('assets/') ||
        trimmed.startsWith('#')
    ) {
        return trimmed;
    }
    return fallback;
}

const MENU_ITEMS = [
    {
        id: 'falafel-salad',
        name: 'Falafel Salad',
        category: 'bowls',
        prefix: 'MEDITERRANEAN BOWL',
        tag: 'CRISPY HERB • HIGH FIBER',
        badge: 'High Fiber',
        price: '₹229',
        priceNum: 229,
        calories: '360 kcal',
        protein: '14g Protein',
        proteinNum: '14g',
        fatsNum: '11g',
        fiberNum: '9g',
        shortDesc: 'Herb-crusted falafels, crisp cucumbers, pickled red cabbage & tahini.',
        desc: 'Golden herb-crusted falafels nestled on Mediterranean mixed greens, Persian cucumbers, pickled red cabbage, cherry tomatoes & velvety tahini drizzle.',
        themeClass: 'theme-falafel',
        gradientId: 'blob-gradient-falafel',
        leafColor: '#d9f99d',
        blobPath: 'M 0,46 C 310,24 526.3,93.1 556,224 C 594.5,393.8 577.0,626.5 542,798 C 518.4,913.6 365,982 0,962 Z',
        bowlImage: 'assets/menu/falafel_salad.png',
        thumbImage: 'assets/menu/thumb_falafel_salad.png',
        garnishes: [
            { src: 'assets/menu/floating/photo_cucumber.png?v=hd2', style: 'width: 58px; top: -3%; right: 5%; transform: rotate(15deg);', anim: 'float-anim-2', factor: 1.2 },
            { src: 'assets/menu/floating/photo_basil.png?v=hd2', style: 'width: 56px; top: 22%; left: -14%; transform: rotate(-18deg);', anim: 'float-anim-1', factor: 1.45 },
            { src: 'assets/menu/floating/photo_tomato_half.png?v=hd2', style: 'width: 50px; bottom: 5%; left: 15%; transform: rotate(10deg);', anim: 'float-anim-3', factor: 1.05 },
            { src: 'assets/menu/floating/photo_onion_ring.png?v=hd2', style: 'width: 52px; bottom: 18%; right: -6%; transform: rotate(-22deg);', anim: 'float-anim-2', factor: 1.25 }
        ]
    },
    {
        id: 'mexican-salad',
        name: 'Mexican Salad',
        category: 'bowls',
        prefix: 'SIGNATURE BOWL',
        tag: 'FRESH • ZESTY • HIGH FIBER',
        badge: 'Bestseller',
        price: '₹249',
        priceNum: 249,
        calories: '320 kcal',
        protein: '12g Protein',
        proteinNum: '12g',
        fatsNum: '9g',
        fiberNum: '8g',
        shortDesc: 'Crisp greens, avocado, charred corn, black beans & zesty lime dressing.',
        desc: 'Crisp garden greens loaded with buttery avocado, crunchy sweet corn, black beans, pico de gallo, artisanal tortilla crisps & zesty lime-cilantro vinaigrette.',
        themeClass: 'theme-mexican',
        gradientId: 'blob-gradient-mexican',
        leafColor: '#d9f99d',
        blobPath: 'M 0,42 C 310,20 533.0,101.7 560,234 C 595.0,405.5 578.5,618.5 540,790 C 514.0,905.6 365,978 0,958 Z',
        bowlImage: 'assets/menu/mexican_salad.png',
        thumbImage: 'assets/menu/thumb_mexican_salad.png',
        garnishes: [
            { src: 'assets/menu/floating/photo_lime.png', style: 'width: 60px; top: -4%; left: 7%; transform: rotate(-14deg);', anim: 'float-anim-1', factor: 1.25 },
            { src: 'assets/menu/floating/photo_tomato_half.png?v=hd2', style: 'width: 50px; top: 2%; right: 2%; transform: rotate(18deg);', anim: 'float-anim-3', factor: 1.1 },
            { src: 'assets/menu/floating/photo_jalapeno.png', style: 'width: 66px; bottom: 14%; left: -12%; transform: rotate(-20deg);', anim: 'float-anim-2', factor: 1.4 },
            { src: 'assets/menu/floating/photo_onion_ring.png?v=hd2', style: 'width: 54px; bottom: 2%; left: 16%; transform: rotate(12deg);', anim: 'float-anim-1', factor: 0.95 }
        ]
    },
    {
        id: 'paneer-bowl',
        name: '25gm Paneer Bowl',
        category: 'bowls',
        prefix: 'GUT-FRIENDLY CURRY',
        tag: '25g Protein • Prebiotic Ferments',
        badge: 'Chef’s Pick • 25g',
        price: '₹269',
        priceNum: 269,
        calories: '440 kcal',
        protein: '25g Protein',
        proteinNum: '25g',
        fatsNum: '14g',
        fiberNum: '6g',
        shortDesc: 'Slow-simmered turmeric paneer, aromatic rice & fermented slaw.',
        desc: '25 grams of slow-simmered farm-fresh paneer in digestive turmeric-spiced gravy, served with aromatic steamed rice, fermented rainbow salad & fresh lemon wedge.',
        themeClass: 'theme-paneer',
        gradientId: 'blob-gradient-paneer',
        leafColor: '#fde68a',
        blobPath: 'M 0,50 C 310,28 523.0,87.1 554,218 C 594.2,387.8 577.5,632.5 546,804 C 524.8,919.6 365,984 0,964 Z',
        bowlImage: 'assets/menu/paneer_bowl.png',
        thumbImage: 'assets/menu/thumb_paneer_bowl.png',
        garnishes: [
            { src: 'assets/menu/floating/photo_paneer.png', style: 'width: 58px; top: -3%; left: 8%; transform: rotate(-10deg);', anim: 'float-anim-1', factor: 1.35 },
            { src: 'assets/menu/floating/photo_tomato_half.png?v=hd2', style: 'width: 48px; top: 24%; left: -14%; transform: rotate(-15deg);', anim: 'float-anim-2', factor: 1.2 },
            { src: 'assets/menu/floating/photo_lemon.png?v=hd2', style: 'width: 58px; top: 4%; right: 2%; transform: rotate(18deg);', anim: 'float-anim-3', factor: 1.15 },
            { src: 'assets/menu/floating/photo_basil.png?v=hd2', style: 'width: 48px; bottom: 4%; left: 16%;', anim: 'float-anim-1', factor: 0.95 }
        ]
    },
    {
        id: 'protein-dhokla',
        name: 'Protein Dhokla',
        category: 'desi',
        prefix: 'STEAMED DELIGHT',
        tag: '16g Protein • Low Calorie',
        badge: 'Light & Probiotic',
        price: '₹159',
        priceNum: 159,
        calories: '220 kcal',
        protein: '16g Protein',
        proteinNum: '16g',
        fatsNum: '4g',
        fiberNum: '5g',
        shortDesc: 'Steamed lentil cakes, grated coconut, mustard temper & mint chutney.',
        desc: 'Cloud-soft steamed fermented lentil cakes showered with grated fresh coconut & paneer, tempered with mustard seeds and paired with tangy coriander-mint chutney.',
        themeClass: 'theme-dhokla',
        gradientId: 'blob-gradient-dhokla',
        leafColor: '#fef08a',
        blobPath: 'M 0,44 C 310,22 529.6,97.1 558,228 C 594.8,397.8 578.8,622.5 542,794 C 517.2,909.6 365,980 0,960 Z',
        bowlImage: 'assets/menu/protein_dhokla.png',
        thumbImage: 'assets/menu/thumb_protein_dhokla.png',
        garnishes: [
            { src: 'assets/menu/floating/photo_dhokla.png', style: 'width: 60px; top: 0%; left: 6%; transform: rotate(-12deg);', anim: 'float-anim-1', factor: 1.35 },
            { src: 'assets/menu/floating/photo_basil.png?v=hd2', style: 'width: 52px; top: 3%; right: 6%; transform: rotate(15deg);', anim: 'float-anim-2', factor: 1.2 },
            { src: 'assets/menu/floating/photo_jalapeno.png', style: 'width: 58px; top: 24%; left: -14%; transform: rotate(-18deg);', anim: 'float-anim-1', factor: 1.4 },
            { src: 'assets/menu/floating/photo_lemon.png?v=hd2', style: 'width: 54px; bottom: 4%; left: 15%;', anim: 'float-anim-3', factor: 1.0 }
        ]
    },
    {
        id: 'protein-paratha',
        name: 'Protein Paratha',
        category: 'desi',
        prefix: 'WHOLESOME DESI CLASSIC',
        tag: '20g Protein • Whole Wheat',
        badge: '20g Protein',
        price: '₹189',
        priceNum: 189,
        calories: '380 kcal',
        protein: '20g Protein',
        proteinNum: '20g',
        fatsNum: '10g',
        fiberNum: '7g',
        shortDesc: 'Multigrain paneer-stuffed paratha served with cool probiotic herb raita.',
        desc: 'Golden crisp multigrain whole-wheat flatbread stuffed to the brim with seasoned high-protein paneer, accompanied by a bowl of cool probiotic herb raita.',
        themeClass: 'theme-paratha',
        gradientId: 'blob-gradient-paratha',
        leafColor: '#fed7aa',
        blobPath: 'M 0,48 C 310,26 524.3,89.1 554,220 C 592.5,389.8 577.2,628.5 544,800 C 521.6,915.6 365,984 0,964 Z',
        bowlImage: 'assets/menu/protein_paratha.png',
        thumbImage: 'assets/menu/thumb_protein_paratha.png',
        garnishes: [
            { src: 'assets/menu/floating/photo_paneer.png', style: 'width: 58px; top: -3%; left: 9%; transform: rotate(-12deg);', anim: 'float-anim-1', factor: 1.3 },
            { src: 'assets/menu/floating/photo_cucumber.png?v=hd2', style: 'width: 52px; top: 21%; left: -14%; transform: rotate(-15deg);', anim: 'float-anim-2', factor: 1.4 },
            { src: 'assets/menu/floating/photo_basil.png?v=hd2', style: 'width: 48px; top: 4%; right: 4%; transform: rotate(22deg);', anim: 'float-anim-3', factor: 1.05 },
            { src: 'assets/menu/floating/photo_onion_ring.png?v=hd2', style: 'width: 52px; bottom: 4%; left: 16%;', anim: 'float-anim-3', factor: 0.95 }
        ]
    },
    {
        id: 'chocolate-smoothie-bowl',
        name: 'Choco Smoothie Bowl',
        category: 'bowls',
        prefix: 'ANTIOXIDANT BOWL',
        tag: 'Raw Cacao • Zero White Sugar',
        badge: 'Zero Sugar Sweet',
        price: '₹249',
        priceNum: 249,
        calories: '390 kcal',
        protein: '15g Protein',
        proteinNum: '15g',
        fatsNum: '7g',
        fiberNum: '9g',
        shortDesc: 'Dutch dark cacao blend, ripe banana coins, toasted granola & nibs.',
        desc: 'Thick, decadent Dutch dark chocolate and banana smoothie topped with ripe banana coins, artisan roasted oat granola, raw cacao nibs and shredded coconut.',
        themeClass: 'theme-chocolate',
        gradientId: 'blob-gradient-chocolate',
        leafColor: '#fde68a',
        blobPath: 'M 0,42 C 310,20 535.0,99.7 562,232 C 597.0,403.5 576.5,620.5 538,792 C 512.0,907.6 365,978 0,958 Z',
        bowlImage: 'assets/menu/chocolate_smoothie_bowl.png',
        thumbImage: 'assets/menu/thumb_chocolate_smoothie_bowl.png',
        garnishes: [
            { src: 'assets/clean_banana_coin_1.png', style: 'width: 56px; top: -2%; left: 8%; transform: rotate(14deg);', anim: 'float-anim-1', factor: 1.3 },
            { src: 'assets/menu/floating/photo_chocolate.png', style: 'width: 58px; top: 2%; right: 4%; transform: rotate(18deg);', anim: 'float-anim-3', factor: 1.2 },
            { src: 'assets/clean_banana_coin_2.png', style: 'width: 54px; bottom: 4%; left: 14%; transform: rotate(-10deg);', anim: 'float-anim-2', factor: 1.0 },
            { src: 'assets/menu/floating/photo_chocolate.png', style: 'width: 50px; top: 24%; left: -14%; transform: rotate(-15deg);', anim: 'float-anim-1', factor: 1.4 }
        ]
    },
    {
        id: 'chilla-wrap',
        name: 'Chilla Wrap',
        category: 'wraps',
        prefix: 'MOONG DAL PROTEIN',
        tag: '18g Protein • Gluten-Free',
        badge: 'Gluten-Free',
        price: '₹179',
        priceNum: 179,
        calories: '290 kcal',
        protein: '18g Protein',
        proteinNum: '18g',
        fatsNum: '6g',
        fiberNum: '6g',
        shortDesc: 'Savory moong dal crepes, crumbled cottage cheese & whipped curd dip.',
        desc: 'Golden savory moong bean crepes filled with crumbled cottage cheese and fresh herbs, served alongside pumpkin-seed garnished whipped curd dip.',
        themeClass: 'theme-chilla',
        gradientId: 'blob-gradient-chilla',
        leafColor: '#bef264',
        blobPath: 'M 0,46 C 310,24 529.6,95.1 558,226 C 594.8,395.8 577.0,626.5 542,798 C 518.4,913.6 365,982 0,962 Z',
        bowlImage: 'assets/menu/chilla_wrap.png',
        thumbImage: 'assets/menu/thumb_chilla_wrap.png',
        garnishes: [
            { src: 'assets/menu/floating/photo_paneer.png', style: 'width: 56px; top: -2%; right: 5%; transform: rotate(16deg);', anim: 'float-anim-2', factor: 1.2 },
            { src: 'assets/menu/floating/photo_basil.png?v=hd2', style: 'width: 54px; top: 20%; left: -14%; transform: rotate(-20deg);', anim: 'float-anim-1', factor: 1.4 },
            { src: 'assets/menu/floating/photo_tomato_half.png?v=hd2', style: 'width: 48px; bottom: 5%; left: 15%;', anim: 'float-anim-3', factor: 1.0 },
            { src: 'assets/menu/floating/photo_cucumber.png?v=hd2', style: 'width: 50px; top: -2%; left: 12%; transform: rotate(-14deg);', anim: 'float-anim-1', factor: 1.2 }
        ]
    },
    {
        id: 'ragi-frankie',
        name: 'Ragi Frankie',
        category: 'wraps',
        prefix: 'MILLET HARVEST',
        tag: 'Iron & Calcium Rich • Slow Carbs',
        badge: 'Millet Craft',
        price: '₹169',
        priceNum: 169,
        calories: '310 kcal',
        protein: '16g Protein',
        proteinNum: '16g',
        fatsNum: '7g',
        fiberNum: '8g',
        shortDesc: 'Finger millet wrap, tandoori paneer ribbons & gut-friendly mint sauce.',
        desc: 'Handcrafted finger millet (ragi) roll packed with tandoori-grilled paneer ribbons, caramelized bell peppers, onions, and house gut-friendly mint reduction.',
        themeClass: 'theme-ragi',
        gradientId: 'blob-gradient-ragi',
        leafColor: '#fecdd3',
        blobPath: 'M 0,44 C 310,22 526.3,95.1 556,226 C 594.5,395.8 579.0,624.5 544,796 C 520.4,911.6 365,982 0,962 Z',
        bowlImage: 'assets/menu/ragi_frankie.png',
        thumbImage: 'assets/menu/thumb_ragi_frankie.png',
        garnishes: [
            { src: 'assets/menu/floating/photo_jalapeno.png', style: 'width: 62px; top: -2%; left: 8%; transform: rotate(-15deg);', anim: 'float-anim-1', factor: 1.3 },
            { src: 'assets/menu/floating/photo_paneer.png', style: 'width: 54px; top: 22%; left: -14%; transform: rotate(18deg);', anim: 'float-anim-2', factor: 1.4 },
            { src: 'assets/menu/floating/photo_onion_ring.png?v=hd2', style: 'width: 52px; top: 3%; right: 4%; transform: rotate(-10deg);', anim: 'float-anim-1', factor: 1.15 },
            { src: 'assets/menu/floating/photo_basil.png?v=hd2', style: 'width: 48px; bottom: 4%; left: 16%;', anim: 'float-anim-3', factor: 1.0 }
        ]
    }
];

// App State + Cross-Page Cart Persistence
const CART_STORAGE_KEY = 'happy_tummy_cart_v1';
let FEATURED_MENU_LIMIT = 5;

function loadPersistedCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        if (raw !== null) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                return parsed
                    .map(e => {
                        const found = MENU_ITEMS.find(m => m.id === e.id);
                        return found && e.qty > 0 ? { item: found, qty: e.qty } : null;
                    })
                    .filter(Boolean);
            }
        }
    } catch (_) {
        // Ignore storage errors in sandboxed/private browsing
    }
    return [{ item: MENU_ITEMS[0], qty: 1 }];
}

function savePersistedCart() {
    try {
        const compact = cart.map(e => ({ id: e.item.id, qty: e.qty }));
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch (_) {
        // Ignore storage errors
    }
}

let currentIndex = 0;
let cart = loadPersistedCart();
let activeCategory = 'all';
let fullMenuCategory = 'all';
let menuSearchQuery = '';
let mobileExpandedIndex = 0;
let activeModalDish = null;
let toastTimer = null;
let orderConfirmedReceipt = null;

// DOM References
const showcaseSection = document.getElementById('showcase');
const fullMenuGrid = document.getElementById('full-menu-grid');
const fullMenuFilterBtns = document.querySelectorAll('.full-menu-filter-btn');
const fullMenuToolbar = document.getElementById('full-menu-toolbar');
const fullMenuSentinel = document.getElementById('full-menu-sentinel');
const menuPageHeader = document.getElementById('menu-page-header');
const menuSearchInput = document.getElementById('menu-search-input');
const menuSearchClear = document.getElementById('menu-search-clear');
const menuSearchStatus = document.getElementById('menu-search-status');
const stickyHeader = document.getElementById('sticky-header');
const blobPath = document.getElementById('organic-blob-path');
const mainBowlImg = document.getElementById('main-bowl-img');
const bowlPriceEl = document.getElementById('bowl-price');
const bowlWrapper = document.getElementById('bowl-wrapper');
const floatingContainer = document.getElementById('floating-fruits-container');
const stageDishNameEl = document.getElementById('stage-dish-name');
const stageDishMacrosEl = document.getElementById('stage-dish-macros');
const stageDishPriceEl = document.getElementById('stage-dish-price');
const stagePrevBtn = document.getElementById('stage-prev-dish');
const stageNextBtn = document.getElementById('stage-next-dish');
const mobileStageAddBtn = document.getElementById('mobile-stage-add-btn');
const mobileStageAddLabel = document.getElementById('mobile-stage-add-label');
const mobileStageMacrosBtn = document.getElementById('mobile-stage-macros-btn');

const mobileMenuCards = document.getElementById('mobile-menu-cards');
const mergedMenuList = document.getElementById('merged-menu-list');
const filterBtns = document.querySelectorAll('.menu-filter-btn');

const cartDrawer = document.getElementById('cart-drawer');
const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
const heroCartBtn = document.getElementById('hero-cart-btn');
const stickyCartBtn = document.getElementById('sticky-cart-btn');
const dockCartBtn = document.getElementById('dock-cart-btn');
const closeCartDrawer = document.getElementById('close-cart-drawer');
const cartItemsList = document.getElementById('cart-items-list');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartDeliveryEl = document.getElementById('cart-delivery');
const cartTotalEl = document.getElementById('cart-total');
const cartDrawerBadge = document.getElementById('cart-drawer-badge');
const cartBadges = document.querySelectorAll('.cart-badge-count');
const freeDeliveryTextEl = document.getElementById('free-delivery-text');
const freeDeliveryStatusEl = document.getElementById('free-delivery-status');
const freeDeliveryProgressEl = document.getElementById('free-delivery-progress');

const mobileNavOpenBtn = document.getElementById('mobile-nav-open');
const stickyMobileNavOpenBtn = document.getElementById('sticky-mobile-nav-open');
const mobileNavCloseBtn = document.getElementById('mobile-nav-close');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

const menuModal = document.getElementById('menu-modal');
const menuModalContainer = document.getElementById('menu-modal-container');
const closeMenuModal = document.getElementById('close-menu-modal');
const modalItemTag = document.getElementById('modal-item-tag');
const modalItemName = document.getElementById('modal-item-name');
const modalItemImg = document.getElementById('modal-item-img');
const modalItemDesc = document.getElementById('modal-item-desc');
const modalCalories = document.getElementById('modal-calories');
const modalProtein = document.getElementById('modal-protein');
const modalFats = document.getElementById('modal-fats');
const modalFiber = document.getElementById('modal-fiber');
const modalPrice = document.getElementById('modal-price');
const modalAddBtn = document.getElementById('modal-add-btn');

const toastEl = document.getElementById('cart-toast');
const toastFlavorEl = document.getElementById('toast-flavor');
const toastViewCartBtn = document.getElementById('toast-view-cart');


// ============================================================================
// 1. SHOWCASE DISH SWITCHER (Interruptible Turntable Spin & Ingredient Orbit)
// ============================================================================

function updateShowcaseStage(item) {
    if (bowlPriceEl) bowlPriceEl.textContent = item.price;
    if (stageDishNameEl) stageDishNameEl.textContent = item.name;
    if (stageDishMacrosEl) stageDishMacrosEl.textContent = `${item.protein} · ${item.calories}`;
    if (stageDishPriceEl) stageDishPriceEl.textContent = item.price;
    if (mobileStageAddLabel) mobileStageAddLabel.textContent = `Add ${item.name} — ${item.price}`;
    if (blobPath) blobPath.setAttribute('fill', `url(#${item.gradientId})`);
}

function stepShowcaseDish(delta) {
    const visibleIndices = MENU_ITEMS
        .map((item, idx) => ({ item, idx }))
        .filter(({ item }) => activeCategory === 'all' || item.category === activeCategory)
        .map(v => v.idx);
    if (visibleIndices.length === 0) return;

    const pos = visibleIndices.indexOf(currentIndex);
    const nextPos = pos === -1 ? 0 : (pos + delta + visibleIndices.length) % visibleIndices.length;
    switchDish(visibleIndices[nextPos]);
}

function renderFloatingGarnishes(garnishes, animate = true) {
    if (!floatingContainer) return;
    const oldChildren = Array.from(floatingContainer.children);

    const mountNew = () => {
        floatingContainer.innerHTML = '';
        const newWraps = [];

        garnishes.forEach((item) => {
            const wrap = document.createElement('div');
            wrap.className = 'floating-fruit-wrap';
            wrap.setAttribute('style', item.style);
            wrap.dataset.factor = String(item.factor);

            const img = document.createElement('img');
            img.src = item.src;
            img.alt = '';
            img.loading = 'lazy';
            img.className = `floating-fruit ${item.anim}`;

            wrap.appendChild(img);
            floatingContainer.appendChild(wrap);
            newWraps.push(wrap);
        });

        if (animate && !prefersReducedMotion && typeof gsap !== 'undefined') {
            gsap.killTweensOf(floatingContainer);
            gsap.fromTo(
                floatingContainer,
                { rotation: -68 },
                { rotation: 0, duration: 0.56, ease: 'power3.out', overwrite: 'auto' }
            );
            gsap.fromTo(
                newWraps,
                { scale: 0.78, rotation: -45, opacity: 0 },
                {
                    scale: 1,
                    rotation: 0,
                    opacity: 1,
                    duration: 0.46,
                    stagger: 0.035,
                    ease: 'power3.out',
                    overwrite: 'auto'
                }
            );
        } else if (typeof gsap !== 'undefined') {
            gsap.set(floatingContainer, { rotation: 0 });
        }
    };

    if (animate && oldChildren.length > 0 && !prefersReducedMotion && typeof gsap !== 'undefined') {
        gsap.killTweensOf([floatingContainer, ...oldChildren]);
        gsap.to(floatingContainer, {
            rotation: 65,
            duration: 0.24,
            ease: 'power2.out',
            overwrite: 'auto'
        });
        gsap.to(oldChildren, {
            scale: 0.8,
            rotation: 45,
            opacity: 0,
            duration: 0.22,
            ease: 'power2.out',
            overwrite: 'auto',
            onComplete: mountNew
        });
    } else {
        if (typeof gsap !== 'undefined') {
            gsap.killTweensOf([floatingContainer, ...oldChildren]);
        }
        mountNew();
    }
}

function syncActiveAccordionItem(activeIdx) {
    if (!mergedMenuList) return;
    mergedMenuList.querySelectorAll('.menu-accordion-item').forEach(card => {
        const idx = parseInt(card.getAttribute('data-index'), 10);
        const isActive = idx === activeIdx;
        card.classList.toggle('is-active', isActive);
        const trigger = card.querySelector('.menu-accordion-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });
}

function syncMobileCardExpanded(targetIdx, animateFlip = true) {
    if (!mobileMenuCards) return;
    const cards = Array.from(mobileMenuCards.querySelectorAll('.mobile-menu-card'));
    if (cards.length === 0) {
        mobileExpandedIndex = targetIdx;
        return;
    }

    const stickyTop = (stickyHeader && stickyHeader.offsetHeight) ? stickyHeader.offsetHeight + 12 : 70;
    const cardsReady = cards.filter(c => c.offsetParent !== null);
    const shouldAnimate = animateFlip && !prefersReducedMotion && typeof gsap !== 'undefined' && cardsReady.length > 0;

    // Reset any in-flight container height tweens before taking clean measurements
    cards.forEach(c => {
        if (typeof gsap !== 'undefined') gsap.killTweensOf(c);
        c.style.height = '';
        c.style.overflow = '';
    });

    const beforeRects = new Map();
    cards.forEach(card => {
        const img = card.querySelector('.mobile-card-dish-img');
        if (img && typeof gsap !== 'undefined') gsap.killTweensOf(img);
        if (shouldAnimate) {
            beforeRects.set(card, {
                img: img ? img.getBoundingClientRect() : null,
                card: card.getBoundingClientRect()
            });
        }
    });

    mobileExpandedIndex = targetIdx;
    cards.forEach(card => {
        const idx = parseInt(card.getAttribute('data-index'), 10);
        const isExpanded = idx === targetIdx;
        card.classList.toggle('is-expanded', isExpanded);
        card.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    });

    if (shouldAnimate) {
        // Measure settled expanded heights & card-local image targets BEFORE height animation starts
        const afterData = new Map();
        cards.forEach(card => {
            const img = card.querySelector('.mobile-card-dish-img');
            afterData.set(card, {
                img: img ? img.getBoundingClientRect() : null,
                card: card.getBoundingClientRect()
            });
        });

        const targetCard = targetIdx !== null
            ? cards.find(c => parseInt(c.getAttribute('data-index'), 10) === targetIdx)
            : null;
        const firstTarget = targetCard ? beforeRects.get(targetCard) : null;
        const afterTarget = targetCard ? afterData.get(targetCard) : null;

        // 1. Scroll-Anchored Directional Container Expand (In-place downward if room below; bottom-anchored upward if lower down)
        if (targetCard && firstTarget && afterTarget && afterTarget.card.height > firstTarget.card.height + 4) {
            const firstR = firstTarget.card;
            const lastH = afterTarget.card.height;
            const safeBottomLimit = window.innerHeight - 16;
            const fitsBelowCleanly = (Math.max(stickyTop, firstR.top) + lastH) <= safeBottomLimit;

            if (fitsBelowCleanly) {
                // Anchor top edge cleanly in place and grow downward from card's bottom line
                const anchorTop = Math.max(stickyTop, firstR.top);
                gsap.set(targetCard, { height: firstR.height, overflow: 'hidden' });
                const curTop = targetCard.getBoundingClientRect().top;
                if (Math.abs(curTop - anchorTop) > 0.5) {
                    window.scrollBy({ top: curTop - anchorTop, left: 0, behavior: 'instant' });
                }
                gsap.to(targetCard, {
                    height: lastH,
                    duration: 0.42,
                    ease: 'power3.out',
                    clearProps: 'height,overflow'
                });
            } else {
                // Anchor bottom edge cleanly where tapped and grow upward into screen center
                const anchorBottom = Math.min(safeBottomLimit, Math.max(firstR.bottom, stickyTop + lastH));
                gsap.set(targetCard, { height: firstR.height, overflow: 'hidden' });
                const curBottom = targetCard.getBoundingClientRect().bottom;
                if (Math.abs(curBottom - anchorBottom) > 0.5) {
                    window.scrollBy({ top: curBottom - anchorBottom, left: 0, behavior: 'instant' });
                }
                gsap.to(targetCard, {
                    height: lastH,
                    duration: 0.42,
                    ease: 'power3.out',
                    onUpdate: () => {
                        const drift = targetCard.getBoundingClientRect().bottom - anchorBottom;
                        if (Math.abs(drift) > 0.5) {
                            window.scrollBy({ top: drift, left: 0, behavior: 'instant' });
                        }
                    },
                    onComplete: () => {
                        const drift = targetCard.getBoundingClientRect().bottom - anchorBottom;
                        if (Math.abs(drift) > 0.5) {
                            window.scrollBy({ top: drift, left: 0, behavior: 'instant' });
                        }
                    },
                    clearProps: 'height,overflow'
                });
            }
        } else if (targetIdx === null) {
            // Single card collapsed in place: keep its top anchored smoothly while shrinking height
            cards.forEach(card => {
                const first = beforeRects.get(card);
                const after = afterData.get(card);
                if (first && after && first.card.height > after.card.height + 4) {
                    const anchorTop = first.card.top;
                    gsap.set(card, { height: first.card.height, overflow: 'hidden' });
                    const curTop = card.getBoundingClientRect().top;
                    if (Math.abs(curTop - anchorTop) > 0.5) {
                        window.scrollBy({ top: curTop - anchorTop, left: 0, behavior: 'instant' });
                    }
                    gsap.to(card, {
                        height: after.card.height,
                        duration: 0.34,
                        ease: 'power2.out',
                        clearProps: 'height,overflow'
                    });
                }
            });
        }

        // 2. Card-Local Photo FLIP Glide + Decelerating Turntable Spin Coast
        cards.forEach(card => {
            const img = card.querySelector('.mobile-card-dish-img');
            const first = beforeRects.get(card);
            const after = afterData.get(card);
            if (!img || !first || !after || !first.img || !after.img || first.img.width === 0 || after.img.width === 0) return;

            const dx = ((first.img.left - first.card.left) + first.img.width / 2) - ((after.img.left - after.card.left) + after.img.width / 2);
            const dy = ((first.img.top - first.card.top) + first.img.height / 2) - ((after.img.top - after.card.top) + after.img.height / 2);
            const scale = first.img.width / after.img.width;

            if (Math.abs(dx) > 2 || Math.abs(dy) > 2 || Math.abs(1 - scale) > 0.04) {
                const isNowExpanded = card.classList.contains('is-expanded');
                if (isNowExpanded) {
                    gsap.fromTo(
                        img,
                        { x: dx, y: dy, scale, force3D: true },
                        { x: 0, y: 0, scale: 1, force3D: true, duration: 0.44, ease: 'power3.out', overwrite: false }
                    );
                    gsap.fromTo(
                        img,
                        { rotation: -180, force3D: true },
                        { rotation: 360, force3D: true, duration: 1, ease: 'power3.out', overwrite: false, clearProps: 'transform' }
                    );
                } else {
                    gsap.fromTo(
                        img,
                        { x: dx, y: dy, scale, rotation: 140, force3D: true },
                        { x: 0, y: 0, scale: 1, rotation: 0, force3D: true, duration: 0.4, ease: 'power2.out', clearProps: 'transform' }
                    );
                }
            }
        });
    }
}

function renderMobileMenuCards(filterCategory = 'all', ensureActiveSync = false) {
    if (!mobileMenuCards) return;
    mobileMenuCards.innerHTML = '';

    const visibleItems = MENU_ITEMS
        .map((item, idx) => ({ item, idx }))
        .filter(({ item }) => filterCategory === 'all' || item.category === filterCategory)
        .slice(0, FEATURED_MENU_LIMIT);

    if (ensureActiveSync && visibleItems.length > 0 && !visibleItems.some(v => v.idx === mobileExpandedIndex)) {
        mobileExpandedIndex = visibleItems[0].idx;
    }

    visibleItems.forEach(({ item, idx }) => {
        const isExpanded = idx === mobileExpandedIndex;
        const card = document.createElement('article');
        card.className = `mobile-menu-card cursor-pointer select-none ${isExpanded ? 'is-expanded' : ''}`;
        card.setAttribute('data-index', String(idx));
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
        card.setAttribute('aria-label', `${item.name}, ${item.price}`);

        const safeName = escapeHtml(item.name);
        const safePrice = escapeHtml(item.price);
        const safeCalories = escapeHtml(item.calories);
        const safeProtein = escapeHtml(item.protein);
        const safeDesc = escapeHtml(item.desc);
        const safeImg = escapeHtml(sanitizePublicUrl(item.bowlImage));
        const safeId = escapeHtml(item.id);

        card.innerHTML = `
            <div class="mobile-card-layout">
                <div class="mobile-card-media">
                    <span class="mobile-card-pill items-center px-3 py-1 rounded-full bg-white/95 text-[#132117] text-[11px] font-semibold shadow-sm tabular-nums">
                        ${safeProtein} · ${safeCalories}
                    </span>
                    <img src="${safeImg}" alt="${safeName}" class="mobile-card-dish-img">
                </div>

                <div class="flex-1 min-w-0">
                    <div class="mobile-card-collapsed-meta">
                        <h3 class="font-serif font-bold text-[18px] text-[#132117] leading-tight truncate">${safeName}</h3>
                        <span class="block text-[11.5px] text-[#556358] tabular-nums mt-0.5">${safeProtein} · ${safeCalories}</span>
                        <div class="flex items-center justify-between gap-2 mt-2">
                            <span class="font-sans font-extrabold text-[17px] text-[#132117] tabular-nums">${safePrice}</span>
                            <button type="button"
                                    class="mobile-card-add-btn px-4 min-h-[34px] rounded-full theme-brand-btn font-bold text-xs shadow-sm inline-flex items-center gap-1 active:scale-95 tabular-nums"
                                    data-id="${safeId}"
                                    data-label="Add">
                                <i class="ph-bold ph-plus text-[11px]" aria-hidden="true"></i>
                                <span>Add</span>
                            </button>
                        </div>
                    </div>

                    <div class="mobile-card-expanded-meta">
                        <div class="mobile-card-expanded-inner">
                            <div class="flex items-baseline justify-between gap-3 mb-1.5">
                                <h3 class="font-serif font-bold text-[20px] text-[#132117] leading-tight">${safeName}</h3>
                                <span class="font-sans font-extrabold text-[19px] text-[#132117] tabular-nums shrink-0">${safePrice}</span>
                            </div>
                            <p class="text-[12.5px] text-[#132117]/75 leading-relaxed mb-3 font-body">
                                ${safeDesc}
                            </p>
                            <div class="grid grid-cols-4 gap-1.5 text-center tabular-nums mb-3.5">
                                <div class="bg-[#F7F9F4] rounded-xl py-2 px-1 border border-[#132117]/8">
                                    <span class="block text-[10px] text-[#556358] font-medium">Calories</span>
                                    <span class="font-mono font-bold text-[11.5px] text-[#132117]">${safeCalories}</span>
                                </div>
                                <div class="bg-[#F7F9F4] rounded-xl py-2 px-1 border border-[#132117]/8">
                                    <span class="block text-[10px] text-[#556358] font-medium">Protein</span>
                                    <span class="font-mono font-bold text-[11.5px] text-[#0E6233]">${escapeHtml(item.proteinNum)}</span>
                                </div>
                                <div class="bg-[#F7F9F4] rounded-xl py-2 px-1 border border-[#132117]/8">
                                    <span class="block text-[10px] text-[#556358] font-medium">Fats</span>
                                    <span class="font-mono font-bold text-[11.5px] text-[#132117]">${escapeHtml(item.fatsNum)}</span>
                                </div>
                                <div class="bg-[#F7F9F4] rounded-xl py-2 px-1 border border-[#132117]/8">
                                    <span class="block text-[10px] text-[#556358] font-medium">Fiber</span>
                                    <span class="font-mono font-bold text-[11.5px] text-[#132117]">${escapeHtml(item.fiberNum)}</span>
                                </div>
                            </div>
                            <button type="button"
                                    class="mobile-card-add-btn w-full min-h-[44px] rounded-full theme-brand-btn font-bold text-[13px] shadow-md active:scale-[0.98] flex items-center justify-center gap-1.5 tabular-nums"
                                    data-id="${safeId}"
                                    data-label="Add to Order — ${safePrice}">
                                <i class="ph-bold ph-plus text-xs" aria-hidden="true"></i>
                                <span>Add to Order — ${item.price}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        mobileMenuCards.appendChild(card);
    });

    const toggleCard = (dishIdx) => {
        if (mobileExpandedIndex === dishIdx) {
            syncMobileCardExpanded(null, true);
        } else {
            const wasAllCollapsed = mobileExpandedIndex === null;
            switchDish(dishIdx, wasAllCollapsed);
        }
    };

    mobileMenuCards.querySelectorAll('.mobile-menu-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.mobile-card-add-btn')) return;
            const dishIdx = parseInt(card.getAttribute('data-index'), 10);
            if (!isNaN(dishIdx)) toggleCard(dishIdx);
        });
        card.addEventListener('keydown', (e) => {
            if (e.target !== card) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const dishIdx = parseInt(card.getAttribute('data-index'), 10);
                if (!isNaN(dishIdx)) toggleCard(dishIdx);
            }
        });
    });

    mobileMenuCards.querySelectorAll('.mobile-card-add-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const dishId = btn.getAttribute('data-id');
            addToCart(dishId);

            if (!btn.dataset.originalHtml) {
                btn.dataset.originalHtml = btn.innerHTML;
            }
            btn.innerHTML = '<i class="ph-bold ph-check text-xs text-[#D9F99D]" aria-hidden="true"></i><span>Added</span>';
            clearTimeout(btn._confirmTimer);
            btn._confirmTimer = setTimeout(() => {
                btn.innerHTML = btn.dataset.originalHtml;
            }, 950);
        });
    });
}

function switchDish(index, forceUpdate = false) {
    if (index < 0 || index >= MENU_ITEMS.length) return;
    if (!forceUpdate && index === currentIndex) return;
    currentIndex = index;
    const item = MENU_ITEMS[index];

    if (showcaseSection) {
        showcaseSection.className = showcaseSection.className.replace(/\btheme-\S+/g, '').trim();
        showcaseSection.classList.add(item.themeClass);
    }
    document.documentElement.className = document.documentElement.className.replace(/\btheme-\S+/g, '').trim();
    document.documentElement.classList.add(item.themeClass);

    syncActiveAccordionItem(index);
    syncMobileCardExpanded(index, true);
    renderFloatingGarnishes(item.garnishes, true);

    if (prefersReducedMotion || typeof gsap === 'undefined') {
        updateShowcaseStage(item, index);
        if (blobPath) blobPath.setAttribute('d', item.blobPath);
        if (mainBowlImg) {
            mainBowlImg.src = item.bowlImage;
            mainBowlImg.alt = item.name;
        }
        return;
    }

    if (mainBowlImg) gsap.killTweensOf(mainBowlImg);
    if (blobPath) gsap.killTweensOf(blobPath);

    if (blobPath) {
        blobPath.setAttribute('fill', `url(#${item.gradientId})`);
        gsap.to(blobPath, {
            attr: { d: item.blobPath },
            duration: 0.56,
            ease: 'power2.inOut',
            overwrite: 'auto'
        });
    }

    updateShowcaseStage(item, index);

    if (mainBowlImg) {
        gsap.to(mainBowlImg, {
            scale: 0.84,
            rotation: 165,
            opacity: 0,
            duration: 0.24,
            ease: 'power2.out',
            overwrite: 'auto',
            onComplete: () => {
                const activeItem = MENU_ITEMS[currentIndex];
                mainBowlImg.src = activeItem.bowlImage;
                mainBowlImg.alt = activeItem.name;
                gsap.fromTo(
                    mainBowlImg,
                    { scale: 0.84, rotation: -180, opacity: 0 },
                    { scale: 1, rotation: 0, opacity: 1, duration: 0.54, ease: 'power3.out', overwrite: 'auto' }
                );
            }
        });
    }
}


// ============================================================================
// 2. MERGED INTERACTIVE MENU ACCORDION (Vertical Stacked List + Expandable Details)
// ============================================================================

function renderMergedMenuList(filterCategory = 'all', ensureActiveSync = false) {
    if (!mergedMenuList) return;
    activeCategory = filterCategory;
    mergedMenuList.innerHTML = '';

    const visibleItems = MENU_ITEMS
        .map((item, idx) => ({ item, idx }))
        .filter(({ item }) => filterCategory === 'all' || item.category === filterCategory)
        .slice(0, FEATURED_MENU_LIMIT);

    if (ensureActiveSync && visibleItems.length > 0 && !visibleItems.some(v => v.idx === currentIndex)) {
        switchDish(visibleItems[0].idx, true);
    }

    visibleItems.forEach(({ item, idx }) => {
        const isActive = idx === currentIndex;
        const card = document.createElement('article');
        card.className = `menu-accordion-item ${isActive ? 'is-active' : ''}`;
        card.setAttribute('data-index', String(idx));

        const dSafeId = escapeHtml(item.id);
        const dSafeName = escapeHtml(item.name);
        const dSafePrice = escapeHtml(item.price);
        const dSafeImg = escapeHtml(sanitizePublicUrl(item.bowlImage));

        card.innerHTML = `
            <div class="menu-accordion-row flex items-center justify-between gap-2.5 px-3.5 py-2">
                <button type="button"
                        class="menu-accordion-trigger flex-1 min-w-0 flex items-center justify-between gap-3 text-left min-h-[42px] cursor-pointer"
                        aria-expanded="${isActive ? 'true' : 'false'}"
                        aria-controls="dish-panel-${dSafeId}">
                    <div class="flex items-center gap-3 min-w-0">
                        <div class="desktop-card-thumb shrink-0 flex items-center justify-center">
                            <img src="${dSafeImg}" alt="" class="w-full h-full object-contain filter drop-shadow-sm">
                        </div>
                        <div class="min-w-0">
                            <h3 class="menu-accordion-title font-serif font-bold text-[17px] leading-tight truncate">${dSafeName}</h3>
                            <span class="menu-accordion-sub block text-[11px] font-mono tabular-nums mt-0.5">${escapeHtml(item.protein)} · ${escapeHtml(item.calories)}</span>
                        </div>
                    </div>
                    <span class="menu-accordion-price font-sans font-extrabold text-[16px] shrink-0 tabular-nums">${dSafePrice}</span>
                </button>
                <div class="flex items-center gap-2 shrink-0">
                    <button type="button"
                            class="desktop-collapsed-add-btn quick-add-btn px-3 min-h-[28px] rounded-full text-[11px] font-bold inline-flex items-center gap-1 active:scale-95 tabular-nums"
                            data-id="${dSafeId}"
                            data-compact-add="true"
                            aria-label="Add ${dSafeName} to order">
                        <i class="ph-bold ph-plus text-[10px]" aria-hidden="true"></i>
                        <span>Add</span>
                    </button>
                    <i class="ph-bold ph-caret-down menu-accordion-chevron text-xs pointer-events-none" aria-hidden="true"></i>
                </div>
            </div>

            <div id="dish-panel-${dSafeId}" class="menu-accordion-panel">
                <div class="menu-accordion-inner">
                    <div class="px-3.5 pb-3.5 pt-0.5 space-y-2.5">
                        <p class="text-[12.5px] sm:text-[13px] text-[#132117]/80 leading-relaxed font-body max-w-[48ch]">
                            ${escapeHtml(item.desc)}
                        </p>
                        <div class="flex flex-wrap items-center justify-between gap-2.5">
                            <span class="theme-brand-tint-pill px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tabular-nums">
                                ${escapeHtml(item.fiberNum)} Fiber
                            </span>
                            <button type="button"
                                    class="quick-add-btn px-5 min-h-[36px] rounded-full theme-brand-btn font-bold text-xs shadow-md active:scale-95 inline-flex items-center gap-1.5 tabular-nums"
                                    data-id="${dSafeId}">
                                <i class="ph-bold ph-plus text-xs theme-highlight-icon" aria-hidden="true"></i>
                                <span>Add to Order — ${dSafePrice}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        mergedMenuList.appendChild(card);
    });

    mergedMenuList.querySelectorAll('.menu-accordion-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const card = trigger.closest('.menu-accordion-item');
            const dishIdx = parseInt(card.getAttribute('data-index'), 10);
            if (!isNaN(dishIdx)) {
                switchDish(dishIdx);
            }
        });
    });

    mergedMenuList.querySelectorAll('.quick-add-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const dishId = btn.getAttribute('data-id');
            addToCart(dishId);

            if (!btn.dataset.originalHtml) {
                btn.dataset.originalHtml = btn.innerHTML;
            }
            const isCompactAdd = btn.hasAttribute('data-compact-add');
            btn.innerHTML = isCompactAdd
                ? '<i class="ph-bold ph-check text-[10px]" aria-hidden="true"></i><span>Added</span>'
                : '<i class="ph-bold ph-check text-xs text-[#D9F99D]" aria-hidden="true"></i><span>Added to Bag</span>';
            clearTimeout(btn._confirmTimer);
            btn._confirmTimer = setTimeout(() => {
                btn.innerHTML = btn.dataset.originalHtml;
            }, 950);
        });
    });
}

const homeFilterBar = document.getElementById('home-filter-bar');
if (homeFilterBar) {
    homeFilterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.menu-filter-btn');
        if (!btn) return;
        homeFilterBar.querySelectorAll('.menu-filter-btn').forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        renderMergedMenuList(btn.getAttribute('data-category'), true);
        renderMobileMenuCards(btn.getAttribute('data-category'), true);
    });
}


// =========================================================================
// SMART NON-LITERAL MENU SEARCH & STICKY FILTER ENGINE (menu.html)
// =========================================================================
const DISH_CONCEPT_MAP = {
    'falafel-salad': [
        'mediterranean', 'middle eastern', 'chickpea', 'crispy', 'herb', 'tahini', 'sesame',
        'cabbage', 'cucumber', 'tomato', 'vegan', 'plant based', 'vegetarian', 'gluten free',
        'high fiber', 'gut friendly', 'probiotic', 'prebiotic', 'fresh', 'green', 'salad',
        'bowl', 'detox', 'light', 'savory', 'crunchy'
    ],
    'mexican-salad': [
        'mexico', 'avocado', 'guacamole', 'corn', 'black bean', 'beans', 'nachos', 'tortilla',
        'chips', 'zesty', 'lime', 'cilantro', 'coriander', 'spicy', 'tangy', 'vegan',
        'plant based', 'vegetarian', 'gluten free', 'high fiber', 'fresh', 'green', 'salad',
        'bowl', 'crunchy', 'salsa', 'pico'
    ],
    'paneer-bowl': [
        'paneer', 'cottage cheese', 'cheese', 'curry', 'turmeric', 'haldi', 'rice', 'indian',
        'desi', 'high protein', 'muscle', 'gym', 'workout', 'post workout', 'heavy', 'filling',
        'warm', 'comfort', 'fermented', 'gut', 'gluten free', 'vegetarian', 'meal', 'lunch',
        'dinner', 'richest protein'
    ],
    'protein-dhokla': [
        'dhokla', 'gujarati', 'steamed', 'soft', 'light', 'low calorie', 'low cal', 'diet',
        'weight loss', 'fat loss', 'lentil', 'dal', 'fermented', 'probiotic', 'prebiotic',
        'gut', 'coconut', 'mustard', 'mint', 'chutney', 'indian', 'desi', 'snack', 'nashta',
        'breakfast', 'tiffin', 'gluten free', 'cheap', 'budget', 'affordable', 'vegetarian'
    ],
    'protein-paratha': [
        'paratha', 'roti', 'flatbread', 'wheat', 'multigrain', 'paneer', 'cottage cheese',
        'cheese', 'raita', 'curd', 'yogurt', 'dahi', 'probiotic', 'indian', 'desi',
        'breakfast', 'lunch', 'comfort', 'filling', 'high protein', 'gym', 'workout',
        'budget', 'affordable', 'vegetarian'
    ],
    'chocolate-smoothie-bowl': [
        'choco', 'chocolate', 'cacao', 'cocoa', 'smoothie', 'shake', 'sweet', 'dessert',
        'sugar free', 'no sugar', 'healthy sweet', 'fruit', 'banana', 'granola', 'oats',
        'oatmeal', 'honey', 'dates', 'medjool', 'coconut', 'breakfast', 'antioxidant', 'kids',
        'cold', 'creamy', 'gluten free', 'vegan', 'high fiber', 'craving', 'guilt free'
    ],
    'chilla-wrap': [
        'chilla', 'cheela', 'moong', 'lentil', 'dal', 'crepe', 'dosa', 'pancake', 'savory',
        'roll', 'wrap', 'paneer', 'cottage cheese', 'cheese', 'curd', 'yogurt', 'dahi',
        'pumpkin seed', 'gluten free', 'no wheat', 'high protein', 'light', 'low calorie',
        'low cal', 'lunch', 'snack', 'budget', 'affordable', 'vegetarian'
    ],
    'ragi-frankie': [
        'ragi', 'millet', 'nachni', 'frankie', 'roll', 'wrap', 'roti', 'tandoori', 'paneer',
        'cottage cheese', 'cheese', 'bell pepper', 'capsicum', 'onion', 'mint', 'chutney',
        'indian', 'street food', 'kathi', 'iron', 'calcium', 'slow carb', 'diabetic friendly',
        'low gi', 'high fiber', 'budget', 'affordable', 'cheap', 'vegetarian'
    ]
};

const SEARCH_STOP_WORDS = new Set([
    'i', 'want', 'craving', 'find', 'show', 'give', 'me', 'some', 'something', 'anything',
    'a', 'an', 'the', 'with', 'without', 'for', 'and', 'or', 'of', 'in', 'to', 'dish',
    'dishes', 'food', 'meal', 'please', 'rupees', 'rs', 'inr'
]);

function collapseRepeats(str) {
    return str.replace(/([a-z])\1+/g, '$1');
}

function damerauDistance(a, b) {
    const la = a.length;
    const lb = b.length;
    if (la === 0) return lb;
    if (lb === 0) return la;

    const dp = Array.from({ length: la + 1 }, () => new Array(lb + 1).fill(0));
    for (let i = 0; i <= la; i++) dp[i][0] = i;
    for (let j = 0; j <= lb; j++) dp[0][j] = j;

    for (let i = 1; i <= la; i++) {
        for (let j = 1; j <= lb; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            let best = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + cost
            );
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                best = Math.min(best, dp[i - 2][j - 2] + 1);
            }
            dp[i][j] = best;
        }
    }
    return dp[la][lb];
}

function fuzzyWordMatch(token, word) {
    if (!token || !word) return 0;
    if (word === token) return 1.0;
    if (word.startsWith(token) && token.length >= 2) return 0.90;
    if (word.includes(token) && token.length >= 3) return 0.78;

    const tc = collapseRepeats(token);
    const wc = collapseRepeats(word);
    if (wc === tc) return 0.94;
    if (wc.startsWith(tc) && tc.length >= 3) return 0.82;

    if (token.length < 3 || Math.abs(tc.length - wc.length) > 2) return 0;
    const maxDist = tc.length >= 6 ? 2 : 1;
    const dist = damerauDistance(tc, wc);
    if (dist <= maxDist) {
        return dist === 1 ? 0.72 : 0.58;
    }
    return 0;
}

function parseNaturalConstraints(normalizedQuery) {
    const c = {
        maxPrice: null,
        minProtein: null,
        maxKcal: null,
        preferHighProtein: false,
        preferLowCal: false,
        preferHighFiber: false,
        consumedPhrases: []
    };

    const priceMatch = normalizedQuery.match(/(?:under|below|less than|within|max|upto|up to|<|<=)\s*₹?\s*(\d{2,4})(?!\s*(?:g|gm|kcal|cal))\b/);
    if (priceMatch) {
        c.maxPrice = parseInt(priceMatch[1], 10);
        c.consumedPhrases.push(priceMatch[0]);
    } else if (/\b(cheap|budget|affordable|inexpensive)\b/.test(normalizedQuery)) {
        c.maxPrice = 195;
    }

    const kcalMatch = normalizedQuery.match(/(?:under|below|less than|<|<=)\s*(\d{2,4})\s*(?:kcal|cal|calories?)\b/);
    if (kcalMatch) {
        c.maxKcal = parseInt(kcalMatch[1], 10);
        c.consumedPhrases.push(kcalMatch[0]);
    }

    const protMatch = normalizedQuery.match(/(?:over|above|min|minimum|atleast|at least|>|>=)?\s*(\d{2})\s*(?:g|gm|grams?)\s*(?:protein)?\b/);
    if (protMatch && (!priceMatch || protMatch[1] !== priceMatch[1])) {
        c.minProtein = parseInt(protMatch[1], 10);
        c.consumedPhrases.push(protMatch[0]);
    }

    if (/\b(high protein|rich protein|more protein|gym|muscle|workout|post workout|bodybuild)\b/.test(normalizedQuery)) {
        c.preferHighProtein = true;
    }
    if (/\b(low cal|low calorie|light|diet|weight loss|fat loss|slim)\b/.test(normalizedQuery)) {
        c.preferLowCal = true;
    }
    if (/\b(high fiber|fiber|digestion|gut|prebiotic|probiotic)\b/.test(normalizedQuery)) {
        c.preferHighFiber = true;
    }
    return c;
}

function getDishSearchCorpus(item) {
    if (item._searchCorpus) return item._searchCorpus;
    const concepts = DISH_CONCEPT_MAP[item.id] || [];
    const nameWords = item.name.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
    const metaWords = `${item.category} ${item.prefix} ${item.tag} ${item.badge} ${item.shortDesc} ${item.desc}`
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(Boolean);
    const conceptPhrases = concepts.map((p) => p.toLowerCase());
    const conceptWords = conceptPhrases.join(' ').split(/\s+/).filter(Boolean);

    item._searchCorpus = {
        nameLower: item.name.toLowerCase(),
        fullText: `${item.name} ${item.prefix} ${item.tag} ${item.badge} ${item.desc} ${concepts.join(' ')}`.toLowerCase(),
        nameWords,
        metaWords: Array.from(new Set([...metaWords, ...conceptWords])),
        conceptPhrases,
        proteinVal: parseInt(item.proteinNum, 10) || 0,
        kcalVal: parseInt(item.calories, 10) || 0,
        fiberVal: parseInt(item.fiberNum, 10) || 0
    };
    return item._searchCorpus;
}

function scoreDishSmartSearch(item, rawQuery) {
    const qNorm = rawQuery.toLowerCase().replace(/₹/g, ' ').replace(/[^a-z0-9<>=.\s-]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!qNorm) return { matched: true, score: 1, reason: null };

    const corpus = getDishSearchCorpus(item);
    const constraints = parseNaturalConstraints(qNorm);

    // Strip numeric constraint phrases cleanly before tokenizing qualitative descriptors
    let residual = qNorm;
    constraints.consumedPhrases.forEach((p) => {
        residual = residual.replace(p, ' ');
    });
    const tokens = residual
        .replace(/[<>=]/g, ' ')
        .split(/\s+/)
        .map((t) => t.trim())
        .filter((t) => t.length > 0 && !SEARCH_STOP_WORDS.has(t));

    // Check strict numeric thresholds if explicitly specified
    if (constraints.maxPrice !== null && item.priceNum > constraints.maxPrice) {
        return { matched: false, score: 0, reason: null };
    }
    if (constraints.maxKcal !== null && corpus.kcalVal > constraints.maxKcal) {
        return { matched: false, score: 0, reason: null };
    }
    if (constraints.minProtein !== null && corpus.proteinVal < constraints.minProtein) {
        return { matched: false, score: 0, reason: null };
    }

    let score = 0;
    const reasons = [];

    if (constraints.maxPrice !== null) {
        score += 48 + Math.max(0, (constraints.maxPrice - item.priceNum) * 0.15);
        reasons.push(`Under ₹${constraints.maxPrice}`);
    }
    if (constraints.maxKcal !== null) {
        score += 45 + Math.max(0, (constraints.maxKcal - corpus.kcalVal) * 0.1);
        reasons.push(`${corpus.kcalVal} kcal`);
    }
    if (constraints.minProtein !== null) {
        score += 48 + (corpus.proteinVal - constraints.minProtein) * 1.5;
        reasons.push(`${corpus.proteinVal}g protein`);
    }

    // Phrase-level intent boost (e.g. "cottage cheese", "no sugar", "street food", "zero sugar")
    if (residual.trim().length >= 3) {
        if (corpus.nameLower.includes(residual.trim())) {
            score += 90;
        } else if (corpus.fullText.includes(residual.trim())) {
            score += 55;
        }
        corpus.conceptPhrases.forEach((phrase) => {
            if (phrase.includes(' ') && qNorm.includes(phrase)) {
                score += 60;
                reasons.push(phrase);
            }
        });
    }

    // Qualitative token-by-token evaluation (supports partial, typo/Damerau, and concept synonyms)
    let matchedTokenCount = 0;
    tokens.forEach((tok) => {
        let bestTokenScore = 0;

        for (const w of corpus.nameWords) {
            const sim = fuzzyWordMatch(tok, w);
            if (sim > 0) bestTokenScore = Math.max(bestTokenScore, sim * 85);
        }
        for (const w of corpus.metaWords) {
            const sim = fuzzyWordMatch(tok, w);
            if (sim > 0) bestTokenScore = Math.max(bestTokenScore, sim * 48);
        }

        if (bestTokenScore > 0) {
            matchedTokenCount++;
            score += bestTokenScore;
        }
    });

    // Require qualitative tokens to match either >= 50% (multi-word conversational queries) or all single-word queries
    if (tokens.length > 0) {
        const minNeeded = tokens.length <= 2 ? tokens.length : Math.ceil(tokens.length * 0.55);
        if (matchedTokenCount < minNeeded) {
            return { matched: false, score: 0, reason: null };
        }
    } else if (
        constraints.maxPrice === null &&
        constraints.maxKcal === null &&
        constraints.minProtein === null &&
        !constraints.preferHighProtein &&
        !constraints.preferLowCal &&
        !constraints.preferHighFiber
    ) {
        return { matched: true, score: 1, reason: null };
    }

    // Dietary ranking boosts
    if (constraints.preferHighProtein) {
        score += corpus.proteinVal * 8;
    }
    if (constraints.preferLowCal) {
        score += Math.max(0, (460 - corpus.kcalVal) * 0.18);
    }
    if (constraints.preferHighFiber) {
        score += corpus.fiberVal * 2.8;
    }

    const reasonLabel = reasons[0] || (matchedTokenCount > 0 ? 'Smart match' : null);
    return { matched: score > 0, score, reason: reasonLabel };
}

function updateMenuToolbarStickyOffset() {
    if (!menuPageHeader || !fullMenuToolbar) return;
    const h = Math.round(menuPageHeader.getBoundingClientRect().height);
    if (h > 0) {
        fullMenuToolbar.style.setProperty('--menu-header-h', `${h}px`);
    }
}

function initFullMenuStickyAndSearch() {
    if (!fullMenuGrid) return;

    updateMenuToolbarStickyOffset();
    window.addEventListener('resize', updateMenuToolbarStickyOffset, { passive: true });
    if (typeof ResizeObserver !== 'undefined' && menuPageHeader) {
        new ResizeObserver(updateMenuToolbarStickyOffset).observe(menuPageHeader);
    }

    if (fullMenuSentinel && fullMenuToolbar) {
        const syncStuckState = () => {
            const headerH = menuPageHeader ? menuPageHeader.getBoundingClientRect().height : 61;
            const sentinelTop = fullMenuSentinel.getBoundingClientRect().top;
            fullMenuToolbar.classList.toggle('is-stuck', sentinelTop <= headerH + 1);
        };
        window.addEventListener('scroll', syncStuckState, { passive: true });
        syncStuckState();
    }

    if (menuSearchInput) {
        const syncClearVisibility = () => {
            if (menuSearchClear) {
                menuSearchClear.classList.toggle('hidden', menuSearchInput.value.trim().length === 0);
            }
        };

        menuSearchInput.addEventListener('input', () => {
            menuSearchQuery = menuSearchInput.value;
            syncClearVisibility();
            renderFullMenuPageGrid(fullMenuCategory, null, menuSearchQuery);
        });

        menuSearchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menuSearchInput.value) {
                e.preventDefault();
                menuSearchInput.value = '';
                menuSearchQuery = '';
                syncClearVisibility();
                renderFullMenuPageGrid(fullMenuCategory, null, '');
            }
        });

        if (menuSearchClear) {
            menuSearchClear.addEventListener('click', () => {
                menuSearchInput.value = '';
                menuSearchQuery = '';
                syncClearVisibility();
                renderFullMenuPageGrid(fullMenuCategory, null, '');
                menuSearchInput.focus();
            });
        }
    }
}

function renderFullMenuPageGrid(filterCategory = 'all', highlightDishIdx = null, searchQuery = menuSearchQuery) {
    if (!fullMenuGrid) return;
    fullMenuCategory = filterCategory;
    fullMenuGrid.innerHTML = '';

    const trimmedQuery = (searchQuery || '').trim();
    const isSearching = trimmedQuery.length > 0;

    let ranked = MENU_ITEMS
        .map((item, idx) => {
            const evalRes = isSearching ? scoreDishSmartSearch(item, trimmedQuery) : { matched: true, score: 1, reason: null };
            return { item, idx, ...evalRes };
        })
        .filter(({ item, matched }) => matched && (filterCategory === 'all' || item.category === filterCategory));

    if (isSearching) {
        ranked.sort((a, b) => b.score - a.score || a.idx - b.idx);
    }

    if (menuSearchStatus) {
        if (isSearching || filterCategory !== 'all') {
            menuSearchStatus.classList.remove('hidden');
            const scopeLabel = filterCategory === 'all' ? 'full menu' : `${filterCategory} category`;
            const countText = ranked.length === 1 ? '1 dish matched' : `${ranked.length} dishes matched`;
            menuSearchStatus.innerHTML = `
                <div class="flex flex-wrap items-center gap-2">
                    <span class="font-mono font-bold text-[#0E6233]">${countText}</span>
                    <span>in ${scopeLabel}${isSearching ? ` for &ldquo;<strong class="text-[#132117]">${trimmedQuery.replace(/[<>&"]/g, '')}</strong>&rdquo;` : ''}</span>
                </div>
                <button type="button" id="menu-reset-all-btn" class="font-semibold text-[#0E6233] hover:underline underline-offset-2">
                    Reset filters
                </button>
            `;
            const resetBtn = document.getElementById('menu-reset-all-btn');
            if (resetBtn) {
                resetBtn.addEventListener('click', () => {
                    menuSearchQuery = '';
                    if (menuSearchInput) menuSearchInput.value = '';
                    if (menuSearchClear) menuSearchClear.classList.add('hidden');
                    setFullMenuCategory('all');
                });
            }
        } else {
            menuSearchStatus.classList.add('hidden');
            menuSearchStatus.innerHTML = '';
        }
    }

    if (ranked.length === 0) {
        const emptyBox = document.createElement('div');
        emptyBox.className = 'col-span-full bg-white rounded-[24px] border border-[#132117]/10 p-7 sm:p-10 text-center shadow-sm';
        const hasCrossCategoryMatches = filterCategory !== 'all' && MENU_ITEMS.some((item) => scoreDishSmartSearch(item, trimmedQuery).matched);

        emptyBox.innerHTML = `
            <div class="w-12 h-12 rounded-full bg-[#EAF3EB] text-[#0E6233] flex items-center justify-center mx-auto mb-3.5">
                <i class="ph-bold ph-magnifying-glass text-xl" aria-hidden="true"></i>
            </div>
            <h2 class="font-serif font-bold text-xl text-[#132117] mb-1.5">No exact match in ${filterCategory === 'all' ? 'this view' : filterCategory}</h2>
            <p class="text-xs sm:text-sm text-[#556358] max-w-md mx-auto mb-5">
                ${hasCrossCategoryMatches
                    ? `Your search matches dishes in other categories.`
                    : `Try natural cravings like &ldquo;high protein&rdquo;, &ldquo;cottage cheese&rdquo;, &ldquo;under 200&rdquo;, or &ldquo;sweet&rdquo;.`}
            </p>
            <div class="flex flex-wrap items-center justify-center gap-2">
                ${hasCrossCategoryMatches ? `<button type="button" id="empty-switch-all-btn" class="px-4 py-2 rounded-full bg-[#0E6233] text-white text-xs font-bold hover:bg-[#094524] transition-colors">Search across All (${MENU_ITEMS.length})</button>` : ''}
                <button type="button" class="smart-suggest-chip px-3.5 py-2 rounded-full bg-[#EAF3EB] text-[#0E6233] text-xs font-semibold hover:bg-[#c6dfcb] transition-colors" data-query="high protein">High Protein</button>
                <button type="button" class="smart-suggest-chip px-3.5 py-2 rounded-full bg-[#EAF3EB] text-[#0E6233] text-xs font-semibold hover:bg-[#c6dfcb] transition-colors" data-query="under 200">Under ₹200</button>
                <button type="button" class="smart-suggest-chip px-3.5 py-2 rounded-full bg-[#EAF3EB] text-[#0E6233] text-xs font-semibold hover:bg-[#c6dfcb] transition-colors" data-query="sweet cacao">Sweet &amp; Zero Sugar</button>
                <button type="button" class="smart-suggest-chip px-3.5 py-2 rounded-full bg-[#EAF3EB] text-[#0E6233] text-xs font-semibold hover:bg-[#c6dfcb] transition-colors" data-query="cottage cheese">Paneer / Cheese</button>
            </div>
        `;
        fullMenuGrid.appendChild(emptyBox);

        const switchAll = document.getElementById('empty-switch-all-btn');
        if (switchAll) {
            switchAll.addEventListener('click', () => setFullMenuCategory('all'));
        }
        emptyBox.querySelectorAll('.smart-suggest-chip').forEach((chip) => {
            chip.addEventListener('click', () => {
                const q = chip.getAttribute('data-query') || '';
                menuSearchQuery = q;
                if (menuSearchInput) menuSearchInput.value = q;
                if (menuSearchClear) menuSearchClear.classList.remove('hidden');
                setFullMenuCategory('all');
            });
        });
        return;
    }

    ranked.forEach(({ item, idx }) => {
        const isHighlighted = highlightDishIdx === idx;
        const card = document.createElement('article');
        card.id = `full-dish-${idx}`;
        card.className = `group bg-white rounded-[24px] p-4 sm:p-5 border transition-[transform,box-shadow,border-color] duration-200 flex flex-col justify-between ${isHighlighted ? 'border-[#0E6233] ring-2 ring-[#0E6233]/25 shadow-xl' : 'border-[#132117]/8 shadow-[0_4px_18px_-6px_rgba(19,33,23,0.08)] hover:shadow-[0_14px_30px_-8px_rgba(14,98,51,0.16)]'}`;

        const fSafeId = escapeHtml(item.id);
        const fSafeName = escapeHtml(item.name);
        const fSafePrice = escapeHtml(item.price);
        const fSafeImg = escapeHtml(sanitizePublicUrl(item.bowlImage));

        card.innerHTML = `
            <div>
                <div class="relative h-48 rounded-[18px] bg-[#EAF3EB]/75 flex items-center justify-center p-4 mb-4 overflow-hidden">
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#132117] text-[10.5px] font-mono font-bold shadow-sm tabular-nums">
                        ${escapeHtml(item.protein)} · ${escapeHtml(item.calories)}
                    </span>
                    <span class="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#0E6233]/10 text-[#0E6233] text-[10px] font-mono font-bold uppercase tracking-wider">
                        ${escapeHtml(item.category)}
                    </span>
                    <img src="${fSafeImg}" alt="${fSafeName}" loading="lazy"
                         class="w-36 h-36 object-contain filter drop-shadow-[0_14px_22px_rgba(19,33,23,0.18)] group-hover:scale-105 group-hover:rotate-6 transition-transform duration-300">
                </div>

                <div class="flex items-baseline justify-between gap-2 mb-1.5">
                    <h2 class="font-serif font-bold text-xl text-[#132117] leading-tight">${fSafeName}</h2>
                    <span class="font-sans font-extrabold text-lg text-[#0E6233] shrink-0 tabular-nums">${fSafePrice}</span>
                </div>

                <p class="text-[12.5px] text-[#132117]/75 leading-relaxed mb-4 font-body">
                    ${escapeHtml(item.desc)}
                </p>
            </div>

            <div>
                <div class="grid grid-cols-4 gap-1.5 text-center tabular-nums mb-4">
                    <div class="bg-[#F7F9F4] rounded-xl py-1.5 px-1 border border-[#132117]/8">
                        <span class="block text-[9.5px] text-[#556358] font-medium">Calories</span>
                        <span class="font-mono font-bold text-[10px] sm:text-[10.5px] text-[#132117] whitespace-nowrap">${escapeHtml(item.calories)}</span>
                    </div>
                    <div class="bg-[#F7F9F4] rounded-xl py-1.5 px-1 border border-[#132117]/8">
                        <span class="block text-[9.5px] text-[#556358] font-medium">Protein</span>
                        <span class="font-mono font-bold text-[10px] sm:text-[10.5px] text-[#0E6233] whitespace-nowrap">${escapeHtml(item.proteinNum)}</span>
                    </div>
                    <div class="bg-[#F7F9F4] rounded-xl py-1.5 px-1 border border-[#132117]/8">
                        <span class="block text-[9.5px] text-[#556358] font-medium">Fats</span>
                        <span class="font-mono font-bold text-[10px] sm:text-[10.5px] text-[#132117] whitespace-nowrap">${escapeHtml(item.fatsNum)}</span>
                    </div>
                    <div class="bg-[#F7F9F4] rounded-xl py-1.5 px-1 border border-[#132117]/8">
                        <span class="block text-[9.5px] text-[#556358] font-medium">Fiber</span>
                        <span class="font-mono font-bold text-[10px] sm:text-[10.5px] text-[#132117] whitespace-nowrap">${escapeHtml(item.fiberNum)}</span>
                    </div>
                </div>

                <button type="button"
                        class="full-menu-add-btn w-full min-h-[44px] rounded-full bg-[#0E6233] hover:bg-[#094524] text-white font-bold text-xs sm:text-[13px] shadow-md active:scale-[0.98] transition-[background-color,transform] duration-150 flex items-center justify-center gap-1.5 tabular-nums"
                        data-id="${fSafeId}">
                    <i class="ph-bold ph-plus text-xs" aria-hidden="true"></i>
                    <span>Add to Order — ${fSafePrice}</span>
                </button>
            </div>
        `;

        fullMenuGrid.appendChild(card);
    });

    fullMenuGrid.querySelectorAll('.full-menu-add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const dishId = btn.getAttribute('data-id');
            addToCart(dishId);
            if (!btn.dataset.originalHtml) {
                btn.dataset.originalHtml = btn.innerHTML;
            }
            btn.innerHTML = '<i class="ph-bold ph-check text-xs text-[#D9F99D]" aria-hidden="true"></i><span>Added to Bag</span>';
            clearTimeout(btn._confirmTimer);
            btn._confirmTimer = setTimeout(() => {
                btn.innerHTML = btn.dataset.originalHtml;
            }, 950);
        });
    });
}

function setFullMenuCategory(category = 'all', highlightDishIdx = null) {
    const bar = document.getElementById('full-menu-filter-bar') || document;
    bar.querySelectorAll('.full-menu-filter-btn').forEach(b => {
        const match = b.getAttribute('data-category') === category;
        b.classList.toggle('active', match);
        b.setAttribute('aria-pressed', match ? 'true' : 'false');
    });
    renderFullMenuPageGrid(category, highlightDishIdx, menuSearchQuery);
}

const fullMenuFilterBar = document.getElementById('full-menu-filter-bar');
if (fullMenuFilterBar) {
    fullMenuFilterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.full-menu-filter-btn');
        if (!btn) return;
        setFullMenuCategory(btn.getAttribute('data-category'));
    });
} else {
    fullMenuFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setFullMenuCategory(btn.getAttribute('data-category'));
        });
    });
}

// ============================================================================
// 3. CART MANAGEMENT ENGINE (Consistent Delivery Math & In-Drawer Checkout)
// ============================================================================

function computeCartTotals() {
    let subtotal = 0;
    let totalItems = 0;
    cart.forEach(entry => {
        subtotal += entry.item.priceNum * entry.qty;
        totalItems += entry.qty;
    });
    const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
    const deliveryFee = cart.length === 0 ? 0 : (isFreeDelivery ? 0 : DELIVERY_FEE_AMOUNT);
    const total = subtotal + deliveryFee;
    return { subtotal, totalItems, deliveryFee, total, isFreeDelivery };
}

function updateCartUI() {
    savePersistedCart();
    const { subtotal, totalItems, deliveryFee, total, isFreeDelivery } = computeCartTotals();

    cartBadges.forEach(badge => {
        badge.textContent = totalItems;
        badge.classList.remove('cart-badge-bump');
        void badge.offsetWidth;
        badge.classList.add('cart-badge-bump');
    });
    if (cartDrawerBadge) cartDrawerBadge.textContent = totalItems;

    if (cartSubtotalEl) cartSubtotalEl.textContent = `₹${subtotal}`;
    if (cartDeliveryEl) {
        if (cart.length === 0) {
            cartDeliveryEl.textContent = '₹0';
            cartDeliveryEl.className = 'font-semibold text-[#556358]';
        } else if (isFreeDelivery) {
            cartDeliveryEl.textContent = 'FREE';
            cartDeliveryEl.className = 'font-bold text-[#0E6233]';
        } else {
            cartDeliveryEl.textContent = `₹${deliveryFee}`;
            cartDeliveryEl.className = 'font-semibold text-[#132117]';
        }
    }
    if (cartTotalEl) cartTotalEl.textContent = `₹${total}`;

    const pct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
    if (freeDeliveryProgressEl) freeDeliveryProgressEl.style.width = `${pct}%`;
    if (freeDeliveryStatusEl) freeDeliveryStatusEl.textContent = `${pct}%`;

    if (freeDeliveryTextEl) {
        if (cart.length === 0 && orderConfirmedReceipt) {
            freeDeliveryTextEl.innerHTML = '<i class="ph-fill ph-check-circle text-[#0E6233]"></i> Kitchen prep started — rider assigned soon';
        } else if (isFreeDelivery) {
            freeDeliveryTextEl.innerHTML = '<i class="ph-fill ph-check-circle text-[#0E6233]"></i> Unlocked FREE Express Delivery!';
        } else {
            const rem = FREE_DELIVERY_THRESHOLD - subtotal;
            freeDeliveryTextEl.innerHTML = `<i class="ph-bold ph-truck"></i> Add ₹${rem} more for FREE Delivery`;
        }
    }

    if (!cartItemsList) return;

    if (cart.length === 0) {
        if (orderConfirmedReceipt) {
            const { orderId, itemCount, paidTotal } = orderConfirmedReceipt;
            cartItemsList.innerHTML = `
                <div class="my-4 p-6 rounded-[24px] bg-[#EAF3EB] border border-[#c6dfcb] text-center space-y-4">
                    <div class="w-14 h-14 mx-auto rounded-full bg-[#0E6233] text-white flex items-center justify-center shadow-md">
                        <i class="ph-bold ph-check text-2xl"></i>
                    </div>
                    <div>
                        <span class="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0E6233] font-bold block mb-1">Order Confirmed • ${orderId}</span>
                        <h4 class="font-serif font-bold text-2xl text-[#132117]">Kitchen Is Prepping Fresh!</h4>
                        <p class="text-xs sm:text-sm text-[#132117]/80 mt-2 leading-relaxed">
                            Your ${itemCount} chef-crafted meal${itemCount > 1 ? 's' : ''} (Total ₹${paidTotal}) will arrive fresh in <strong class="text-[#0E6233]">~35 minutes</strong>.
                        </p>
                    </div>
                    <button id="order-done-explore" class="w-full min-h-[42px] rounded-full bg-[#0E6233] hover:bg-[#094524] text-white font-bold text-xs transition-colors duration-150">
                        Back to Signature Menu
                    </button>
                </div>
            `;
            const exploreBtn = document.getElementById('order-done-explore');
            if (exploreBtn) {
                exploreBtn.addEventListener('click', () => {
                    orderConfirmedReceipt = null;
                    closeCartDrawerFunc();
                });
            }
            return;
        }

        cartItemsList.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                <div class="w-16 h-16 rounded-full bg-[#EAF3EB] text-[#0E6233] flex items-center justify-center text-2xl mb-4">
                    <i class="ph-bold ph-shopping-bag"></i>
                </div>
                <h4 class="font-serif font-bold text-xl text-[#132117] mb-1">Your order bag is empty</h4>
                <p class="text-xs text-[#556358] max-w-[26ch] mb-6 leading-relaxed">Add freshly tossed salads, 25g paneer bowls, or clean millet wraps.</p>
                <button id="empty-browse-btn" class="px-6 min-h-[42px] rounded-full bg-[#0E6233] hover:bg-[#094524] text-white font-bold text-xs shadow-sm transition-colors duration-150">
                    Browse Full Menu
                </button>
            </div>
        `;
        const browseBtn = document.getElementById('empty-browse-btn');
        if (browseBtn) {
            browseBtn.addEventListener('click', () => {
                closeCartDrawerFunc();
                const targetEl = document.getElementById('showcase');
                if (targetEl) targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            });
        }
        return;
    }

    cartItemsList.innerHTML = '';
    cart.forEach(entry => {
        const row = document.createElement('div');
        row.className = 'flex items-center gap-2.5 sm:gap-3.5 bg-white p-3 sm:p-3.5 rounded-2xl border border-[#132117]/10 shadow-sm';
        row.innerHTML = `
            <div class="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-[#F7F9F4] flex items-center justify-center shrink-0 p-1 sm:p-1.5 border border-[#132117]/5">
                <img src="${entry.item.bowlImage}" alt="${entry.item.name}" class="w-full h-full object-contain filter drop-shadow">
            </div>
            <div class="flex-1 min-w-0">
                <h4 class="font-bold text-[13px] sm:text-sm text-[#132117] leading-snug">${entry.item.name}</h4>
                <span class="text-[10.5px] sm:text-[11px] font-mono font-semibold text-[#556358] block tabular-nums">${entry.item.protein} • ${entry.item.calories}</span>
                <span class="font-extrabold text-sm text-[#0E6233] mt-0.5 block tabular-nums">₹${entry.item.priceNum * entry.qty}</span>
            </div>
            <div class="flex items-center gap-1 sm:gap-1.5 bg-[#F2F6EE] p-1 rounded-full border border-[#132117]/10 shrink-0 tabular-nums">
                <button class="cart-qty-btn w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-[#EAF3EB] text-[#132117] flex items-center justify-center text-xs font-bold shadow-sm transition-colors duration-150" aria-label="Decrease quantity" data-id="${entry.item.id}" data-delta="-1">−</button>
                <span class="text-xs font-mono font-bold text-[#132117] w-4 sm:w-5 text-center">${entry.qty}</span>
                <button class="cart-qty-btn w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-[#EAF3EB] text-[#132117] flex items-center justify-center text-xs font-bold shadow-sm transition-colors duration-150" aria-label="Increase quantity" data-id="${entry.item.id}" data-delta="1">+</button>
            </div>
        `;
        cartItemsList.appendChild(row);
    });

    cartItemsList.querySelectorAll('.cart-qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const delta = parseInt(btn.getAttribute('data-delta'), 10);
            updateQty(id, delta);
        });
    });
}

function addToCart(dishId) {
    const item = MENU_ITEMS.find(i => i.id === dishId);
    if (!item) return;

    orderConfirmedReceipt = null;
    const existing = cart.find(e => e.item.id === dishId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ item, qty: 1 });
    }

    updateCartUI();
    showToast(item.name);
}

function updateQty(dishId, delta) {
    const idx = cart.findIndex(e => e.item.id === dishId);
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
    }
    updateCartUI();
}

let overlayIgnorePopCount = 0;

function isCartOpen() {
    return Boolean(cartDrawer && cartDrawer.classList.contains('open'));
}

function isMobileNavOpen() {
    return Boolean(mobileNavDrawer && mobileNavDrawer.classList.contains('translate-x-0'));
}

function isDishModalOpen() {
    return Boolean(menuModal && menuModal.classList.contains('opacity-100'));
}

function syncBodyScrollLock() {
    const anyOverlayOpen = isCartOpen() || isMobileNavOpen() || isDishModalOpen();
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
}

function pushOverlayHistoryState(overlayName, extraState = {}) {
    try {
        const curState = (history.state && typeof history.state === 'object') ? history.state : {};
        if (curState.__htOverlay === overlayName && (!extraState.__htModalDishId || curState.__htModalDishId === extraState.__htModalDishId)) {
            return;
        }
        const nextState = { ...curState, ...extraState, __htOverlay: overlayName };
        if (curState.__htOverlay) {
            history.replaceState(nextState, '');
        } else {
            history.pushState(nextState, '');
        }
    } catch {
        // Ignore in sandboxed/file contexts
    }
}

function popOverlayHistoryState(overlayName) {
    try {
        if (history.state && history.state.__htOverlay === overlayName) {
            overlayIgnorePopCount += 1;
            setTimeout(() => {
                if (overlayIgnorePopCount > 0) overlayIgnorePopCount -= 1;
            }, 250);
            history.back();
        }
    } catch {
        // Ignore in sandboxed/file contexts
    }
}

function clearOverlayHistoryState() {
    try {
        if (history.state && history.state.__htOverlay) {
            const nextState = { ...history.state };
            delete nextState.__htOverlay;
            delete nextState.__htModalDishId;
            history.replaceState(nextState, '');
        }
    } catch {
        // Ignore in sandboxed/file contexts
    }
}

function openCartDrawer(immediate = false, options = {}) {
    const { skipHistory = false } = options;
    closeMobileNav({ skipHistory: true });
    if (cartDrawer && cartDrawerOverlay) {
        if (immediate === true) {
            cartDrawer.style.transition = 'none';
            cartDrawerOverlay.style.transition = 'none';
        }
        cartDrawer.classList.add('open');
        cartDrawerOverlay.classList.add('open');
        if (heroCartBtn) heroCartBtn.setAttribute('aria-expanded', 'true');
        if (stickyCartBtn) stickyCartBtn.setAttribute('aria-expanded', 'true');
        if (dockCartBtn) dockCartBtn.setAttribute('aria-expanded', 'true');
        syncBodyScrollLock();
        if (!skipHistory) {
            pushOverlayHistoryState('cart');
        }
        if (immediate === true) {
            void cartDrawer.offsetWidth;
            requestAnimationFrame(() => {
                cartDrawer.style.transition = '';
                cartDrawerOverlay.style.transition = '';
            });
        }
    }
}

function closeCartDrawerFunc(options = {}) {
    if (!isCartOpen()) return;
    const { fromPopstate = false, skipHistory = false } = options;
    if (cartDrawer && cartDrawerOverlay) {
        cartDrawer.classList.remove('open');
        cartDrawerOverlay.classList.remove('open');
        if (heroCartBtn) heroCartBtn.setAttribute('aria-expanded', 'false');
        if (stickyCartBtn) stickyCartBtn.setAttribute('aria-expanded', 'false');
        if (dockCartBtn) dockCartBtn.setAttribute('aria-expanded', 'false');
        syncBodyScrollLock();
        if (!fromPopstate && !skipHistory) {
            popOverlayHistoryState('cart');
        }
    }
}

if (heroCartBtn) heroCartBtn.addEventListener('click', () => openCartDrawer(false));
if (stickyCartBtn) stickyCartBtn.addEventListener('click', () => openCartDrawer(false));
if (dockCartBtn) dockCartBtn.addEventListener('click', () => openCartDrawer(false));
if (closeCartDrawer) closeCartDrawer.addEventListener('click', () => closeCartDrawerFunc());
if (cartDrawerOverlay) cartDrawerOverlay.addEventListener('click', () => closeCartDrawerFunc());

function showToast(dishName) {
    if (!toastEl || !toastFlavorEl) return;
    toastFlavorEl.textContent = dishName;
    toastEl.classList.remove('opacity-0', 'translate-y-16', 'pointer-events-none');
    toastEl.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.add('opacity-0', 'translate-y-16', 'pointer-events-none');
        toastEl.classList.remove('opacity-100', 'translate-y-0');
    }, 3200);
}

if (toastViewCartBtn) {
    toastViewCartBtn.addEventListener('click', () => {
        clearTimeout(toastTimer);
        if (toastEl) {
            toastEl.classList.add('opacity-0', 'translate-y-16', 'pointer-events-none');
            toastEl.classList.remove('opacity-100', 'translate-y-0');
        }
        openCartDrawer();
    });
}


// ============================================================================
// 4. DISH DETAIL MODAL & VIP ACCOUNT MODAL + MOBILE NAV DRAWER
// ============================================================================

function openDishModal(dishId, options = {}) {
    const { skipHistory = false } = options;
    const item = MENU_ITEMS.find(i => i.id === dishId);
    if (!item || !menuModal) return;

    activeModalDish = item;
    if (modalItemTag) modalItemTag.textContent = item.prefix;
    if (modalItemName) modalItemName.textContent = item.name;
    if (modalItemImg) {
        modalItemImg.src = item.bowlImage;
        modalItemImg.alt = item.name;
    }
    if (modalItemDesc) modalItemDesc.textContent = item.desc;
    if (modalCalories) modalCalories.textContent = item.calories;
    if (modalProtein) modalProtein.textContent = item.proteinNum;
    if (modalFats) modalFats.textContent = item.fatsNum;
    if (modalFiber) modalFiber.textContent = item.fiberNum;
    if (modalPrice) modalPrice.textContent = item.price;

    menuModal.classList.remove('opacity-0', 'pointer-events-none');
    menuModal.classList.add('opacity-100');
    if (menuModalContainer) {
        menuModalContainer.classList.remove('scale-95');
        menuModalContainer.classList.add('scale-100');
    }
    syncBodyScrollLock();
    if (!skipHistory) {
        pushOverlayHistoryState('modal', { __htModalDishId: item.id });
    }
}

function closeDishModalFunc(options = {}) {
    if (!menuModal || !isDishModalOpen()) return;
    const { fromPopstate = false, skipHistory = false } = options;
    menuModal.classList.add('opacity-0', 'pointer-events-none');
    menuModal.classList.remove('opacity-100');
    if (menuModalContainer) {
        menuModalContainer.classList.add('scale-95');
        menuModalContainer.classList.remove('scale-100');
    }
    syncBodyScrollLock();
    if (!fromPopstate && !skipHistory) {
        popOverlayHistoryState('modal');
    }
}

if (closeMenuModal) closeMenuModal.addEventListener('click', () => closeDishModalFunc());
if (menuModal) {
    menuModal.addEventListener('click', (e) => {
        if (e.target === menuModal) closeDishModalFunc();
    });
}
if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
        if (activeModalDish) {
            addToCart(activeModalDish.id);
            closeDishModalFunc();
        }
    });
}

function openMobileNav(options = {}) {
    const { skipHistory = false } = options;
    if (!mobileNavDrawer || !mobileNavOverlay) return;
    closeCartDrawerFunc({ skipHistory: true });
    mobileNavDrawer.classList.remove('translate-x-full');
    mobileNavDrawer.classList.add('translate-x-0');
    mobileNavOverlay.classList.remove('opacity-0', 'pointer-events-none');
    mobileNavOverlay.classList.add('opacity-100', 'pointer-events-auto');
    if (mobileNavOpenBtn) mobileNavOpenBtn.setAttribute('aria-expanded', 'true');
    if (stickyMobileNavOpenBtn) stickyMobileNavOpenBtn.setAttribute('aria-expanded', 'true');
    syncBodyScrollLock();
    if (!skipHistory) {
        pushOverlayHistoryState('nav');
    }
}

function closeMobileNav(options = {}) {
    if (!mobileNavDrawer || !mobileNavOverlay || !isMobileNavOpen()) return;
    const { fromPopstate = false, skipHistory = false } = options;
    mobileNavDrawer.classList.add('translate-x-full');
    mobileNavDrawer.classList.remove('translate-x-0');
    mobileNavOverlay.classList.add('opacity-0', 'pointer-events-none');
    mobileNavOverlay.classList.remove('opacity-100', 'pointer-events-auto');
    if (mobileNavOpenBtn) mobileNavOpenBtn.setAttribute('aria-expanded', 'false');
    if (stickyMobileNavOpenBtn) stickyMobileNavOpenBtn.setAttribute('aria-expanded', 'false');
    syncBodyScrollLock();
    if (!fromPopstate && !skipHistory) {
        popOverlayHistoryState('nav');
    }
}

if (mobileNavOpenBtn) mobileNavOpenBtn.addEventListener('click', () => openMobileNav());
if (stickyMobileNavOpenBtn) stickyMobileNavOpenBtn.addEventListener('click', () => openMobileNav());
if (mobileNavCloseBtn) mobileNavCloseBtn.addEventListener('click', () => closeMobileNav());
if (mobileNavOverlay) mobileNavOverlay.addEventListener('click', () => closeMobileNav());
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        clearOverlayHistoryState();
        closeMobileNav({ skipHistory: true });
    });
});

// Sync open drawers & modals cleanly with browser Back / Forward gestures
window.addEventListener('popstate', (e) => {
    if (overlayIgnorePopCount > 0) {
        overlayIgnorePopCount -= 1;
        return;
    }
    const targetOverlay = (e.state && e.state.__htOverlay) || null;
    if (targetOverlay === 'cart') {
        closeMobileNav({ skipHistory: true });
        closeDishModalFunc({ skipHistory: true });
        openCartDrawer(false, { skipHistory: true });
    } else if (targetOverlay === 'nav') {
        closeCartDrawerFunc({ skipHistory: true });
        closeDishModalFunc({ skipHistory: true });
        openMobileNav({ skipHistory: true });
    } else if (targetOverlay === 'modal' && e.state.__htModalDishId) {
        closeCartDrawerFunc({ skipHistory: true });
        closeMobileNav({ skipHistory: true });
        openDishModal(e.state.__htModalDishId, { skipHistory: true });
    } else {
        closeDishModalFunc({ fromPopstate: true });
        closeCartDrawerFunc({ fromPopstate: true });
        closeMobileNav({ fromPopstate: true });
    }
});

// Unified Escape Key Dismiss
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeDishModalFunc();
        closeCartDrawerFunc();
        closeMobileNav();
    }
});


// ============================================================================
// 5. HERO HOTSPOTS, SCROLL TRIGGERS & POINTER PARALLAX (Hover & Reduced-Motion Gated)
// ============================================================================

function syncStickyHeaderVisibility() {
    if (!stickyHeader) return;
    if (window.scrollY > window.innerHeight * 0.65) {
        stickyHeader.classList.add('visible');
    } else {
        stickyHeader.classList.remove('visible');
    }
}

window.addEventListener('scroll', syncStickyHeaderVisibility, { passive: true });

// Hero floating garnishes drift purely via independent CSS keyframe phases (not linked to cursor).

// Showcase Mouse Parallax (targets outer .floating-fruit-wrap)
if (showcaseSection && floatingContainer && canHover && !prefersReducedMotion && typeof gsap !== 'undefined') {
    showcaseSection.addEventListener('mousemove', (e) => {
        const rect = showcaseSection.getBoundingClientRect();
        const xNorm = (e.clientX - rect.left) / rect.width - 0.5;
        const yNorm = (e.clientY - rect.top) / rect.height - 0.5;

        Array.from(floatingContainer.children).forEach(el => {
            const factor = parseFloat(el.dataset.factor) || 1;
            gsap.to(el, {
                x: xNorm * 26 * factor,
                y: yNorm * 22 * factor,
                duration: 0.55,
                ease: 'power2.out',
                overwrite: 'auto'
            });
        });
    });
}

// Bowl Hotspots on Hero Section
document.querySelectorAll('.bowl-hotspot').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const dishIndex = parseInt(btn.getAttribute('data-dish-index'), 10);
        if (!isNaN(dishIndex)) {
            if (dishIndex >= FEATURED_MENU_LIMIT) {
                window.location.href = `menu.html?dish=${dishIndex}`;
                return;
            }
            switchDish(dishIndex);
            if (showcaseSection && window.innerWidth >= 1024) {
                showcaseSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
        }
    });
});

// Click Main Bowl in Showcase to Add to Cart (+ Horizontal Touch Swipe to Switch Dishes)
if (bowlWrapper) {
    let swipeStartX = 0;
    let swipeStartY = 0;
    let suppressNextBowlClick = false;

    bowlWrapper.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
            swipeStartX = e.touches[0].clientX;
            swipeStartY = e.touches[0].clientY;
            suppressNextBowlClick = false;
        }
    }, { passive: true });

    bowlWrapper.addEventListener('touchend', (e) => {
        if (e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - swipeStartX;
        const dy = e.changedTouches[0].clientY - swipeStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
            suppressNextBowlClick = true;
            stepShowcaseDish(dx < 0 ? 1 : -1);
        }
    }, { passive: true });

    bowlWrapper.addEventListener('click', () => {
        if (suppressNextBowlClick) {
            suppressNextBowlClick = false;
            return;
        }
        addToCart(MENU_ITEMS[currentIndex].id);
        if (!prefersReducedMotion && typeof gsap !== 'undefined' && mainBowlImg) {
            gsap.to(mainBowlImg, {
                scale: 0.94,
                duration: 0.14,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut',
                overwrite: 'auto'
            });
        }
    });
}

if (stagePrevBtn) {
    stagePrevBtn.addEventListener('click', () => stepShowcaseDish(-1));
}
if (stageNextBtn) {
    stageNextBtn.addEventListener('click', () => stepShowcaseDish(1));
}
if (mobileStageAddBtn) {
    mobileStageAddBtn.addEventListener('click', () => {
        const active = MENU_ITEMS[currentIndex];
        addToCart(active.id);
    });
}
if (mobileStageMacrosBtn) {
    mobileStageMacrosBtn.addEventListener('click', () => {
        const active = MENU_ITEMS[currentIndex];
        openDishModal(active.id);
    });
}

// Checkout Button (Clean In-Drawer Confirmation State)
const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your order bag is empty');
            return;
        }
        const { totalItems, total } = computeCartTotals();
        const orderCode = `#HT-${Math.floor(1000 + Math.random() * 8999)}`;
        orderConfirmedReceipt = {
            orderId: orderCode,
            itemCount: totalItems,
            paidTotal: total
        };
        cart = [];
        updateCartUI();
    });
}


// ============================================================================
// 6. INITIALIZATION & GUARDED SCROLLTRIGGER ENTRANCES
// ============================================================================

document.addEventListener('DOMContentLoaded', async () => {
    const cmsHydrated = await hydrateFromCmsApi();
    if (!cmsHydrated) {
        syncDynamicMenuCounts(null);
    }

    const urlParams = new URLSearchParams(window.location.search);
    const dishParam = urlParams.get('dish');
    const viewTarget = urlParams.get('view');
    const scrollTarget = urlParams.get('scroll') || viewTarget;

    let initialDishIdx = 0;
    if (dishParam !== null) {
        const parsed = parseInt(dishParam, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed < MENU_ITEMS.length) {
            initialDishIdx = parsed;
        }
    }

    currentIndex = initialDishIdx;
    const initialItem = MENU_ITEMS[initialDishIdx];
    document.documentElement.className = document.documentElement.className.replace(/\btheme-\S+/g, '').trim();
    document.documentElement.classList.add(initialItem.themeClass);
    if (initialDishIdx !== 0 && showcaseSection) {
        document.documentElement.classList.add('no-theme-transition');
        showcaseSection.className = showcaseSection.className.replace(/\btheme-\S+/g, '').trim();
        showcaseSection.classList.add(initialItem.themeClass);
        updateShowcaseStage(initialItem, initialDishIdx);
        if (blobPath) blobPath.setAttribute('d', initialItem.blobPath);
        if (mainBowlImg) {
            mainBowlImg.src = initialItem.bowlImage;
            mainBowlImg.alt = initialItem.name;
        }
        void document.documentElement.offsetWidth;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.documentElement.classList.remove('no-theme-transition');
            });
        });
    } else {
        updateShowcaseStage(initialItem, initialDishIdx);
    }

    // 1. Initialise Landing Showcase (featured dishes up to limit) OR Full Menu Page (all live dishes)
    if (fullMenuGrid) {
        const catParam = urlParams.get('cat') || 'all';
        const highlightIdx = dishParam !== null && !isNaN(parseInt(dishParam, 10)) ? parseInt(dishParam, 10) : null;
        initFullMenuStickyAndSearch();
        setFullMenuCategory(catParam, highlightIdx);
        if (highlightIdx !== null) {
            const hlEl = document.getElementById(`full-dish-${highlightIdx}`);
            if (hlEl) {
                requestAnimationFrame(() => {
                    hlEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                });
            }
        }
    } else {
        mobileExpandedIndex = initialDishIdx < FEATURED_MENU_LIMIT ? initialDishIdx : 0;
        renderMergedMenuList('all', false);
        renderMobileMenuCards('all', false);
        renderFloatingGarnishes(initialItem.garnishes, false);
    }

    // Re-sync cart and overlay state on browser Back/Forward cache restore
    window.addEventListener('pageshow', (e) => {
        cart = loadPersistedCart();
        updateCartUI();
        if (e.persisted && !(history.state && history.state.__htOverlay)) {
            closeCartDrawerFunc({ skipHistory: true });
            closeMobileNav({ skipHistory: true });
            closeDishModalFunc({ skipHistory: true });
        }
    });

    // 2. Initialise Cart UI
    updateCartUI();

    // 3. GSAP Hero Lime Stroke-Draw & ScrollTrigger Pillar Entrances
    if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        const swoosh = document.getElementById('hero-lime-swoosh');
        if (swoosh && typeof swoosh.getTotalLength === 'function') {
            const len = Math.ceil(swoosh.getTotalLength());
            gsap.set(swoosh, { strokeDasharray: len, strokeDashoffset: len });
            gsap.to(swoosh, { strokeDashoffset: 0, duration: 0.72, delay: 0.15, ease: 'power2.out' });
        }

    }

    initPromiseTimelines();
    initPolicyPageInteractions();

    // 4. URL Deep Linking & Drawer Triggers
    if (urlParams.get('cart') === 'open') {
        openCartDrawer(true);
    }
    const modalTarget = urlParams.get('modal');
    if (modalTarget) {
        openDishModal(modalTarget);
    }
    if (scrollTarget) {
        const targetId = (scrollTarget === 'menu' || scrollTarget === 'menu-grid') ? 'showcase' : scrollTarget;
        const el = document.getElementById(targetId);
        if (el) {
            el.scrollIntoView({ behavior: 'auto' });
        }
    }
    syncStickyHeaderVisibility();
});

// =========================================================================
// UNIFIED SCROLL-TRACED PROMISE TIMELINES (Desktop Horizontal + Mobile Vertical)
// =========================================================================
function initPromiseTimelines() {
    createPromiseWaveTracer({
        timelineId: 'promise-timeline',
        trackId: 'promise-wave-track',
        progressId: 'promise-wave-progress',
        tipId: 'promise-trace-tip',
        haloId: 'promise-trace-halo',
        maskSelector: '#promise-wave-mask circle[data-mask-node]',
        axis: 'x',
        endRatio: 0.50,
        isActiveViewport: () => window.innerWidth >= 1024
    });

    createPromiseWaveTracer({
        timelineId: 'promise-mobile-timeline',
        trackId: 'promise-mobile-wave-track',
        progressId: 'promise-mobile-wave-progress',
        tipId: 'promise-mobile-trace-tip',
        haloId: 'promise-mobile-trace-halo',
        maskSelector: '#promise-mobile-wave-mask circle[data-mobile-mask-node]',
        axis: 'y',
        endRatio: 0.27,
        isActiveViewport: () => window.innerWidth < 1024
    });
}

function createPromiseWaveTracer(cfg) {
    const timeline = document.getElementById(cfg.timelineId);
    const trackPath = document.getElementById(cfg.trackId);
    const progressPath = document.getElementById(cfg.progressId);
    const tipDot = document.getElementById(cfg.tipId);
    const tipHalo = document.getElementById(cfg.haloId);
    if (!timeline || !trackPath || !progressPath) return;

    const steps = Array.from(timeline.querySelectorAll('.promise-step'));
    const nodes = steps.map((step) => step.querySelector('.promise-node')).filter(Boolean);
    const maskCircles = Array.from(document.querySelectorAll(cfg.maskSelector));
    if (steps.length < 4 || nodes.length < 4) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isHorizontal = cfg.axis === 'x';

    let totalLength = 0;
    let nodeArcLengths = [0, 0, 0, 0];
    let currentProgress = 0;
    let targetProgress = 0;
    let rafId = null;

    function buildWaveGeometry() {
        if (!cfg.isActiveViewport()) return;

        const tlRect = timeline.getBoundingClientRect();
        if (tlRect.width < 100 || tlRect.height < 40) return;

        const centers = nodes.map((node) => {
            const r = node.getBoundingClientRect();
            return {
                x: r.left - tlRect.left + r.width / 2,
                y: r.top - tlRect.top + r.height / 2
            };
        });

        centers.forEach((pt, idx) => {
            if (maskCircles[idx]) {
                maskCircles[idx].setAttribute('cx', pt.x.toFixed(1));
                maskCircles[idx].setAttribute('cy', pt.y.toFixed(1));
            }
        });

        let d = `M ${centers[0].x.toFixed(1)} ${centers[0].y.toFixed(1)}`;
        if (isHorizontal) {
            const spanAvg = (centers[3].x - centers[0].x) / 3;
            const tailPoint = {
                x: Math.min(tlRect.width - 8, centers[3].x + spanAvg * 0.90),
                y: centers[3].y - 11
            };
            const anchors = [...centers, tailPoint];
            const slopes = [-0.04, -0.105, 0.105, -0.095, -0.045];

            for (let i = 0; i < anchors.length - 1; i++) {
                const pA = anchors[i];
                const pB = anchors[i + 1];
                const handle = (pB.x - pA.x) * 0.42;
                const cp1x = pA.x + handle;
                const cp1y = pA.y + slopes[i] * handle;
                const cp2x = pB.x - handle;
                const cp2y = pB.y - slopes[i + 1] * handle;
                d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${pB.x.toFixed(1)} ${pB.y.toFixed(1)}`;
            }
        } else {
            // Vertical organic swaying botanical spine (gentle S-curves between stacked mobile circles)
            const spanAvgY = (centers[3].y - centers[0].y) / 3;
            const tailPoint = {
                x: centers[3].x + 5,
                y: Math.min(tlRect.height - 4, centers[3].y + Math.min(48, spanAvgY * 0.42))
            };
            const anchors = [...centers, tailPoint];
            const swaySlopes = [0.095, -0.115, 0.115, -0.105, 0.065];

            for (let i = 0; i < anchors.length - 1; i++) {
                const pA = anchors[i];
                const pB = anchors[i + 1];
                const handle = (pB.y - pA.y) * 0.44;
                const cp1x = pA.x + swaySlopes[i] * handle;
                const cp1y = pA.y + handle;
                const cp2x = pB.x - swaySlopes[i + 1] * handle;
                const cp2y = pB.y - handle;
                d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${pB.x.toFixed(1)} ${pB.y.toFixed(1)}`;
            }
        }

        trackPath.setAttribute('d', d);
        progressPath.setAttribute('d', d);

        totalLength = progressPath.getTotalLength();
        progressPath.style.strokeDasharray = `${totalLength}`;

        nodeArcLengths = centers.map((pt, idx) => {
            if (idx === 0) return 0;
            let lo = 0;
            let hi = totalLength;
            const targetCoord = isHorizontal ? pt.x : pt.y;
            for (let iter = 0; iter < 22; iter++) {
                const mid = (lo + hi) * 0.5;
                const sample = progressPath.getPointAtLength(mid);
                const coord = isHorizontal ? sample.x : sample.y;
                if (coord < targetCoord) {
                    lo = mid;
                } else {
                    hi = mid;
                }
            }
            return (lo + hi) * 0.5;
        });

        applyProgress(currentProgress);
    }

    function computeScrollProgress() {
        if (reducedMotion) return 1;
        const rect = timeline.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const startY = vh * 0.90;
        const endY = vh * cfg.endRatio;
        const raw = (startY - rect.top) / Math.max(120, startY - endY);
        return Math.max(0, Math.min(1, raw));
    }

    function applyProgress(p) {
        if (!totalLength || !cfg.isActiveViewport()) return;

        const tracedLen = totalLength * p;
        progressPath.style.strokeDashoffset = `${Math.max(0, totalLength - tracedLen)}`;

        if (tipDot && tipHalo) {
            if (p > 0.008 && p < 0.992) {
                const pt = progressPath.getPointAtLength(tracedLen);
                const gapCheck = isHorizontal ? 23 : 20;
                const nearNode = nodeArcLengths.some((nl) => Math.abs(tracedLen - nl) < gapCheck);
                const tipOpacity = nearNode ? '0' : '1';
                tipDot.setAttribute('cx', pt.x.toFixed(1));
                tipDot.setAttribute('cy', pt.y.toFixed(1));
                tipHalo.setAttribute('cx', pt.x.toFixed(1));
                tipHalo.setAttribute('cy', pt.y.toFixed(1));
                tipDot.setAttribute('opacity', tipOpacity);
                tipHalo.setAttribute('opacity', tipOpacity);
            } else {
                tipDot.setAttribute('opacity', '0');
                tipHalo.setAttribute('opacity', '0');
            }
        }

        const revealOffset = isHorizontal ? 24 : 21;
        steps.forEach((step, idx) => {
            const thresholdLen = idx === 0
                ? totalLength * 0.025
                : Math.max(0, nodeArcLengths[idx] - revealOffset);
            step.classList.toggle('is-revealed', tracedLen >= thresholdLen);
        });
    }

    function tick() {
        rafId = null;
        if (!cfg.isActiveViewport()) return;

        targetProgress = computeScrollProgress();
        const delta = targetProgress - currentProgress;

        if (Math.abs(delta) <= 0.0015 || reducedMotion) {
            currentProgress = targetProgress;
            applyProgress(currentProgress);
            return;
        }

        currentProgress += delta * 0.16;
        applyProgress(currentProgress);
        rafId = window.requestAnimationFrame(tick);
    }

    function scheduleUpdate() {
        if (!cfg.isActiveViewport()) return;
        if (!rafId) {
            rafId = window.requestAnimationFrame(tick);
        }
    }

    buildWaveGeometry();
    currentProgress = computeScrollProgress();
    targetProgress = currentProgress;
    applyProgress(currentProgress);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', () => {
        buildWaveGeometry();
        scheduleUpdate();
    }, { passive: true });

    if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => {
            buildWaveGeometry();
            scheduleUpdate();
        });
        ro.observe(timeline);
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            buildWaveGeometry();
            scheduleUpdate();
        });
    }
}

// =========================================================================
// POLICIES, FAQs ACCORDION & STICKY JUMP BAR (policies.html)
// =========================================================================
function initPolicyPageInteractions() {
    const faqList = document.getElementById('policy-faq-list');
    const policySentinel = document.getElementById('policy-sentinel');

    if (policySentinel && fullMenuToolbar) {
        updateMenuToolbarStickyOffset();
        window.addEventListener('resize', updateMenuToolbarStickyOffset, { passive: true });
        if (typeof ResizeObserver !== 'undefined' && menuPageHeader) {
            new ResizeObserver(updateMenuToolbarStickyOffset).observe(menuPageHeader);
        }

        const syncPolicyStuck = () => {
            const headerH = menuPageHeader ? menuPageHeader.getBoundingClientRect().height : 61;
            const sentinelTop = policySentinel.getBoundingClientRect().top;
            fullMenuToolbar.classList.toggle('is-stuck', sentinelTop <= headerH + 1);
        };
        window.addEventListener('scroll', syncPolicyStuck, { passive: true });
        syncPolicyStuck();

        const policyNavPills = Array.from(fullMenuToolbar.querySelectorAll('a[href^="#"]'));
        const sectionTargets = policyNavPills
            .map((pill) => document.querySelector(pill.getAttribute('href')))
            .filter(Boolean);

        const syncActivePillByHash = (hash) => {
            if (!hash) return;
            policyNavPills.forEach((pill) => {
                const match = pill.getAttribute('href') === hash;
                pill.classList.toggle('active', match);
            });
        };

        policyNavPills.forEach((pill) => {
            pill.addEventListener('click', () => {
                syncActivePillByHash(pill.getAttribute('href'));
            });
        });

        if (window.location.hash) {
            syncActivePillByHash(window.location.hash);
        }

        window.addEventListener('scroll', () => {
            const headerH = menuPageHeader ? menuPageHeader.getBoundingClientRect().height : 61;
            const threshold = headerH + 110;
            let activeId = null;
            for (const sec of sectionTargets) {
                if (sec.getBoundingClientRect().top <= threshold) {
                    activeId = `#${sec.id}`;
                }
            }
            if (activeId) syncActivePillByHash(activeId);
        }, { passive: true });
    }

    if (faqList) {
        faqList.addEventListener('click', (e) => {
            const btn = e.target.closest('.policy-faq-trigger');
            if (!btn) return;
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            const panel = btn.nextElementSibling;
            const icon = btn.querySelector('i');
            btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
            if (panel) panel.classList.toggle('hidden', expanded);
            if (icon) icon.classList.toggle('rotate-180', !expanded);
        });
    }
}

// =========================================================================
// LIVE SANITY / OWNER CMS HYDRATION (XSS-Safe via textContent + escapeHtml)
// =========================================================================
function getByDotPath(obj, dotPath) {
    if (!obj || typeof dotPath !== 'string') return undefined;
    return dotPath.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function syncDynamicMenuCounts(cms = null) {
    const totalCount = MENU_ITEMS.length;
    const featuredCount = Math.min(FEATURED_MENU_LIMIT, totalCount);
    const dishWord = totalCount === 1 ? 'Dish' : 'Dishes';

    document.querySelectorAll('[data-menu-count-label="menu"]').forEach((el) => {
        el.textContent = `Menu (${totalCount})`;
    });
    document.querySelectorAll('[data-menu-count-label="full-nav"]').forEach((el) => {
        el.textContent = `Full Menu (${totalCount})`;
    });
    document.querySelectorAll('[data-menu-count-label="full-footer"]').forEach((el) => {
        el.textContent = `Full Signature Menu (${totalCount} ${dishWord})`;
    });

    const fullBtnBadge = document.getElementById('full-menu-count-badge');
    if (fullBtnBadge) fullBtnBadge.textContent = `${totalCount} ${dishWord}`;

    const fullPageEyebrow = document.getElementById('full-page-eyebrow');
    if (fullPageEyebrow) {
        const eyebrowBase = (cms && cms.menuCopy && cms.menuCopy.fullPageEyebrow)
            ? cms.menuCopy.fullPageEyebrow
            : 'THE COMPLETE KITCHEN LINEUP';
        fullPageEyebrow.textContent = `${eyebrowBase} · ${totalCount} ${dishWord.toUpperCase()}`;
    }

    const fallbackCategories = [
        { id: 'bowls', label: 'Bowls' },
        { id: 'desi', label: 'Desi' },
        { id: 'wraps', label: 'Wraps' }
    ];
    const categories = (cms && Array.isArray(cms.categories) && cms.categories.length > 0)
        ? cms.categories
        : fallbackCategories;

    const hBar = document.getElementById('home-filter-bar');
    if (hBar) {
        hBar.innerHTML = `<button type="button" class="menu-filter-btn active px-3 min-h-[34px] sm:min-h-[30px] rounded-full text-[11px] font-mono shrink-0" data-category="all" aria-pressed="true">Top Picks (${featuredCount})</button>` +
            categories.map((cat) => `<button type="button" class="menu-filter-btn px-3 min-h-[34px] sm:min-h-[30px] rounded-full text-[11px] font-mono shrink-0" data-category="${escapeHtml(cat.id)}" aria-pressed="false">${escapeHtml(cat.label)}</button>`).join('');
    }

    const fBar = document.getElementById('full-menu-filter-bar');
    if (fBar) {
        fBar.innerHTML = `<button type="button" class="full-menu-filter-btn active px-3.5 sm:px-4 min-h-[36px] sm:min-h-[38px] rounded-full text-[11.5px] sm:text-xs font-mono shrink-0" data-category="all" aria-pressed="true">All (${totalCount})</button>` +
            categories.map((cat) => {
                const count = MENU_ITEMS.filter((m) => m.category === cat.id).length;
                return `<button type="button" class="full-menu-filter-btn px-3.5 sm:px-4 min-h-[36px] sm:min-h-[38px] rounded-full text-[11.5px] sm:text-xs font-mono shrink-0" data-category="${escapeHtml(cat.id)}" aria-pressed="false">${escapeHtml(cat.label)} (${count})</button>`;
            }).join('');
    }
}

async function hydrateFromCmsApi() {
    let cms;
    try {
        const res = await fetch('/api/cms', { cache: 'no-cache' });
        if (!res.ok) return false;
        const json = await res.json();
        cms = json && json.content;
        if (!cms || !Array.isArray(cms.dishes) || cms.dishes.length === 0) return false;
    } catch {
        return false;
    }

    // 1. Update runtime pricing & homepage cap globals
    if (cms.timingsAndDelivery) {
        FREE_DELIVERY_THRESHOLD = Number(cms.timingsAndDelivery.freeDeliveryThreshold) || FREE_DELIVERY_THRESHOLD;
        DELIVERY_FEE_AMOUNT = Number(cms.timingsAndDelivery.deliveryFeeAmount) ?? DELIVERY_FEE_AMOUNT;
    }
    if (cms.site && typeof cms.site.homepageFeaturedLimit === 'number') {
        FEATURED_MENU_LIMIT = Math.max(1, Math.min(12, cms.site.homepageFeaturedLimit));
    }

    // 2. Rebuild MENU_ITEMS dynamically (preserving featured items first for homepage showcase)
    const fallbackItemsMap = new Map(MENU_ITEMS.map((m) => [m.id, m]));
    const orderedDishes = [
        ...cms.dishes.filter((d) => d.featured !== false),
        ...cms.dishes.filter((d) => d.featured === false)
    ];

    const transformedDishes = orderedDishes.map((d) => {
        const prev = fallbackItemsMap.get(d.id);
        const preset = THEME_PRESETS_CLIENT[d.themeClass] || THEME_PRESETS_CLIENT['theme-falafel'];
        const bowlImg = sanitizePublicUrl(d.bowlImage, prev?.bowlImage || 'assets/menu/falafel_salad.png');
        const thumbImg = sanitizePublicUrl(d.thumbImage || d.bowlImage, prev?.thumbImage || bowlImg);
        return {
            id: d.id,
            name: d.name,
            category: d.category,
            prefix: d.prefix || 'FRESH KITCHEN',
            tag: d.tag || '',
            badge: d.badge || '',
            price: `₹${d.priceNum}`,
            priceNum: d.priceNum,
            calories: `${d.caloriesNum} kcal`,
            protein: `${d.proteinGrams}g Protein`,
            proteinNum: `${d.proteinGrams}g`,
            fatsNum: `${d.fatsGrams}g`,
            fiberNum: `${d.fiberGrams}g`,
            shortDesc: d.shortDesc,
            desc: d.desc,
            themeClass: d.themeClass || 'theme-falafel',
            gradientId: preset.gradientId,
            leafColor: preset.leafColor,
            blobPath: preset.blobPath,
            bowlImage: bowlImg,
            thumbImage: thumbImg,
            garnishes: Array.isArray(d.garnishes) && d.garnishes.length > 0
                ? d.garnishes.map((g) => ({ ...g, src: sanitizePublicUrl(g.src) }))
                : (prev?.garnishes || [])
        };
    });

    if (transformedDishes.length > 0) {
        MENU_ITEMS.splice(0, MENU_ITEMS.length, ...transformedDishes);
        cart = loadPersistedCart();
    }

    // 3. Hydrate all [data-cms] declarative text nodes safely
    document.querySelectorAll('[data-cms]').forEach((node) => {
        const val = getByDotPath(cms, node.getAttribute('data-cms'));
        if (typeof val === 'string' || typeof val === 'number') {
            node.textContent = String(val);
        }
    });

    // Update dynamic dish counts, nav/footer labels & filter bars from live data
    syncDynamicMenuCounts(cms);

    // Update hero cluster images if synced
    document.querySelectorAll('.bowl-hotspot[data-dish-index]').forEach((btn) => {
        const idx = parseInt(btn.getAttribute('data-dish-index'), 10);
        const targetItem = MENU_ITEMS[idx];
        const img = btn.querySelector('img');
        if (targetItem && img) {
            img.src = sanitizePublicUrl(targetItem.bowlImage);
            img.alt = targetItem.name;
        }
    });

    // 4. Hydrate Promise / Clean Standards steps (both desktop & mobile timelines)
    if (cms.promise && Array.isArray(cms.promise.steps)) {
        ['promise-timeline', 'promise-mobile-timeline'].forEach((tlId) => {
            const tl = document.getElementById(tlId);
            if (!tl) return;
            tl.querySelectorAll('.promise-step').forEach((stepEl, i) => {
                const st = cms.promise.steps[i];
                if (!st) return;
                const badgeEl = stepEl.querySelector('.promise-node');
                const titleEl = stepEl.querySelector('.promise-copy-title');
                const descEl = stepEl.querySelector('.promise-copy-desc');
                if (badgeEl) badgeEl.textContent = st.code;
                if (titleEl) titleEl.textContent = st.title;
                if (descEl) descEl.textContent = st.description;
            });
        });
    }

    // 5. Filter bars already synced via syncDynamicMenuCounts(cms)

    // 6. Hydrate Reviews grid
    const reviewsGrid = document.getElementById('reviews-grid');
    if (reviewsGrid && cms.reviews && Array.isArray(cms.reviews.items)) {
        reviewsGrid.innerHTML = cms.reviews.items.map((rev) => `
            <div class="review-card rounded-[24px] p-6 sm:p-8 border flex flex-col justify-between">
                <div>
                    <div class="review-stars flex gap-1 text-sm mb-4" aria-label="5 out of 5 stars">
                        <i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i>
                    </div>
                    <p class="text-[#132117]/80 text-sm sm:text-[15px] leading-relaxed mb-6">${escapeHtml(rev.quote)}</p>
                </div>
                <div class="review-divider flex items-center gap-3 pt-4 border-t">
                    <div class="review-avatar w-10 h-10 rounded-full font-extrabold text-sm flex items-center justify-center shrink-0">${escapeHtml(rev.initials)}</div>
                    <div>
                        <p class="text-xs font-bold text-[#132117]">${escapeHtml(rev.author)}</p>
                        <p class="text-[11px] text-[#556358]">${escapeHtml(rev.role)}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // 7. Hydrate Contact & Social URLs
    if (cms.contact) {
        const emailLink = document.getElementById('contact-email-link');
        const phoneLink = document.getElementById('contact-phone-link');
        if (emailLink) emailLink.setAttribute('href', `mailto:${encodeURIComponent(cms.contact.supportEmail)}`);
        if (phoneLink) phoneLink.setAttribute('href', `tel:${cms.contact.supportPhoneHref.replace(/[^+\d]/g, '')}`);

        const socialMap = {
            'social-instagram': cms.contact.instagramUrl,
            'social-twitter': cms.contact.twitterUrl,
            'social-whatsapp': cms.contact.whatsappUrl
        };
        Object.entries(socialMap).forEach(([id, href]) => {
            const el = document.getElementById(id);
            if (el) el.setAttribute('href', sanitizePublicUrl(href, '#footer'));
        });
    }

    // 8. Hydrate Policies FAQs & Refund Cards
    const faqList = document.getElementById('policy-faq-list');
    if (faqList && cms.docs && Array.isArray(cms.docs.faqs)) {
        faqList.innerHTML = cms.docs.faqs.map((faq, idx) => `
            <article class="policy-faq-item bg-white rounded-2xl border border-[#132117]/10 overflow-hidden shadow-sm">
                <button type="button" class="policy-faq-trigger w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#132117]" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                    <span>${escapeHtml(faq.question)}</span>
                    <i class="ph-bold ph-caret-down text-[#0E6233] transition-transform duration-200 ${idx === 0 ? 'rotate-180' : ''} shrink-0" aria-hidden="true"></i>
                </button>
                <div class="policy-faq-panel ${idx === 0 ? '' : 'hidden '}px-5 pb-4 text-xs sm:text-sm text-[#556358] leading-relaxed">${escapeHtml(faq.answer)}</div>
            </article>
        `).join('');
    }

    const refundsGrid = document.getElementById('refunds-cards-grid');
    if (refundsGrid && cms.docs && Array.isArray(cms.docs.refundsCards)) {
        refundsGrid.innerHTML = cms.docs.refundsCards.map((rc) => {
            const safeIcon = /^ph-[a-z0-9-]+$/.test(rc.icon || '') ? rc.icon : 'ph-check-circle';
            return `
                <div class="bg-[#F7F9F4] rounded-2xl p-4 sm:p-5 border border-[#132117]/8">
                    <h3 class="font-serif font-bold text-base sm:text-lg text-[#132117] mb-1.5 flex items-center gap-2">
                        <i class="ph-bold ${safeIcon} text-[#0E6233]" aria-hidden="true"></i>
                        <span>${escapeHtml(rc.title)}</span>
                    </h3>
                    <p>${escapeHtml(rc.body)}</p>
                </div>
            `;
        }).join('');
    }
    return true;
}
