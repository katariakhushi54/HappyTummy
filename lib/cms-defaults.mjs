import { z } from 'zod';

export const THEME_PRESETS = {
    'theme-falafel': {
        label: 'Botanical Emerald',
        gradientId: 'blob-gradient-falafel',
        leafColor: '#d9f99d',
        blobPath: 'M 0,46 C 310,24 526.3,93.1 556,224 C 594.5,393.8 577.0,626.5 542,798 C 518.4,913.6 365,982 0,962 Z'
    },
    'theme-mexican': {
        label: 'Smoked Jalapeno Olive',
        gradientId: 'blob-gradient-mexican',
        leafColor: '#d9f99d',
        blobPath: 'M 0,42 C 310,20 533.0,101.7 560,234 C 595.0,405.5 578.5,618.5 540,790 C 514.0,905.6 365,978 0,958 Z'
    },
    'theme-paneer': {
        label: 'Cardamom Turmeric Moss',
        gradientId: 'blob-gradient-paneer',
        leafColor: '#fde68a',
        blobPath: 'M 0,50 C 310,28 523.0,87.1 554,218 C 594.2,387.8 577.5,632.5 546,804 C 524.8,919.6 365,984 0,964 Z'
    },
    'theme-dhokla': {
        label: 'Coriander Mustard Herb',
        gradientId: 'blob-gradient-dhokla',
        leafColor: '#fef08a',
        blobPath: 'M 0,44 C 310,22 529.6,97.1 558,228 C 594.8,397.8 578.8,622.5 542,794 C 517.2,909.6 365,980 0,960 Z'
    },
    'theme-paratha': {
        label: 'Roasted Methi Olive',
        gradientId: 'blob-gradient-paratha',
        leafColor: '#fed7aa',
        blobPath: 'M 0,48 C 310,26 524.3,89.1 554,220 C 592.5,389.8 577.2,628.5 544,800 C 521.6,915.6 365,984 0,964 Z'
    },
    'theme-chocolate': {
        label: 'Deep Forest Cacao',
        gradientId: 'blob-gradient-chocolate',
        leafColor: '#fde68a',
        blobPath: 'M 0,42 C 310,20 535.0,99.7 562,232 C 597.0,403.5 576.5,620.5 538,792 C 512.0,907.6 365,978 0,958 Z'
    },
    'theme-chilla': {
        label: 'Fresh Curry-Leaf Emerald',
        gradientId: 'blob-gradient-chilla',
        leafColor: '#bef264',
        blobPath: 'M 0,46 C 310,24 529.6,95.1 558,226 C 594.8,395.8 577.0,626.5 542,798 C 518.4,913.6 365,982 0,962 Z'
    },
    'theme-ragi': {
        label: 'Mulberry Thyme Spruce',
        gradientId: 'blob-gradient-ragi',
        leafColor: '#fecdd3',
        blobPath: 'M 0,44 C 310,22 526.3,95.1 556,226 C 594.5,395.8 579.0,624.5 544,796 C 520.4,911.6 365,982 0,962 Z'
    }
};

const safeString = (maxLen = 600) => z.string().trim().max(maxLen);
const safeNonEmpty = (maxLen = 600) => z.string().trim().min(1).max(maxLen);

const safeUrlSchema = z.string().trim().max(500).refine((val) => {
    if (!val) return false;
    const lower = val.toLowerCase();
    if (lower.startsWith('javascript:') || lower.startsWith('vbscript:') || lower.startsWith('data:')) {
        return false;
    }
    return (
        val.startsWith('https://') ||
        val.startsWith('http://') ||
        val.startsWith('/cms-uploads/') ||
        val.startsWith('/new-design/assets/') ||
        val.startsWith('assets/') ||
        val.startsWith('#')
    );
}, { message: 'URL must use https, http, #hash, or a safe local kitchen path' });

const CategorySchema = z.object({
    id: z.string().trim().toLowerCase().regex(/^[a-z0-9-]{2,24}$/),
    label: safeNonEmpty(32)
});

const GarnishSchema = z.object({
    src: safeUrlSchema,
    style: safeString(200),
    anim: safeString(40),
    factor: z.number().min(0.2).max(4)
});

const DishSchema = z.object({
    id: z.string().trim().toLowerCase().regex(/^[a-z0-9-]{2,48}$/),
    name: safeNonEmpty(80),
    category: z.string().trim().toLowerCase().min(2).max(24),
    featured: z.boolean().default(true),
    prefix: safeString(80),
    tag: safeString(100),
    badge: safeString(60),
    priceNum: z.number().int().min(1).max(99999),
    caloriesNum: z.number().int().min(0).max(5000),
    proteinGrams: z.number().min(0).max(500),
    fatsGrams: z.number().min(0).max(500),
    fiberGrams: z.number().min(0).max(500),
    shortDesc: safeNonEmpty(220),
    desc: safeNonEmpty(500),
    themeClass: z.enum([
        'theme-falafel',
        'theme-mexican',
        'theme-paneer',
        'theme-dhokla',
        'theme-paratha',
        'theme-chocolate',
        'theme-chilla',
        'theme-ragi'
    ]).default('theme-falafel'),
    bowlImage: safeUrlSchema,
    thumbImage: safeUrlSchema.optional(),
    garnishes: z.array(GarnishSchema).max(6).optional()
});

const PromiseStepSchema = z.object({
    code: safeNonEmpty(12),
    title: safeNonEmpty(60),
    description: safeNonEmpty(240)
});

const ReviewSchema = z.object({
    quote: safeNonEmpty(360),
    author: safeNonEmpty(80),
    role: safeNonEmpty(100),
    initials: safeNonEmpty(4)
});

const FaqSchema = z.object({
    question: safeNonEmpty(200),
    answer: safeNonEmpty(800)
});

const RefundCardSchema = z.object({
    icon: safeString(60).default('ph-check-circle'),
    title: safeNonEmpty(90),
    body: safeNonEmpty(450)
});

export const CmsContentSchema = z.object({
    updatedAt: z.string().optional(),
    site: z.object({
        brandName: safeNonEmpty(50),
        brandSubtext: safeNonEmpty(60),
        tagline: safeNonEmpty(120),
        footerDescription: safeNonEmpty(320),
        copyrightText: safeNonEmpty(120),
        homepageFeaturedLimit: z.number().int().min(1).max(12).default(5)
    }),
    timingsAndDelivery: z.object({
        weekdayLabel: safeNonEmpty(60),
        weekdayHours: safeNonEmpty(60),
        weekendLabel: safeNonEmpty(60),
        weekendHours: safeNonEmpty(60),
        expressBannerText: safeNonEmpty(100),
        expressShortText: safeNonEmpty(60),
        freeDeliveryThreshold: z.number().int().min(0).max(10000),
        deliveryFeeAmount: z.number().int().min(0).max(1000),
        deliveryZoneNote: safeNonEmpty(200)
    }),
    contact: z.object({
        supportEmail: z.string().trim().email().max(120),
        supportPhoneDisplay: safeNonEmpty(40),
        supportPhoneHref: safeNonEmpty(40),
        instagramUrl: safeUrlSchema,
        twitterUrl: safeUrlSchema,
        whatsappUrl: safeUrlSchema,
        contactEyebrow: safeNonEmpty(80),
        contactHeading: safeNonEmpty(120),
        contactBody: safeNonEmpty(320),
        scheduleTitle: safeNonEmpty(80),
        scheduleNote: safeNonEmpty(220)
    }),
    hero: z.object({
        pillText: safeNonEmpty(80),
        titleLine1: safeNonEmpty(60),
        titleLine2: safeNonEmpty(60),
        feature1: safeNonEmpty(50),
        feature2: safeNonEmpty(50),
        feature3: safeNonEmpty(50),
        ctaLabel: safeNonEmpty(40)
    }),
    promise: z.object({
        eyebrow: safeNonEmpty(80),
        headingLine1: safeNonEmpty(80),
        headingLine2Lead: safeNonEmpty(60),
        headingLine2Accent: safeNonEmpty(60),
        steps: z.array(PromiseStepSchema).length(4)
    }),
    menuCopy: z.object({
        homeEyebrow: safeNonEmpty(60),
        homeHeading: safeNonEmpty(100),
        showFullMenuLabel: safeNonEmpty(50),
        fullPageEyebrow: safeNonEmpty(80),
        fullPageHeading: safeNonEmpty(100),
        fullPageSubtitle: safeNonEmpty(320)
    }),
    reviews: z.object({
        badge: safeNonEmpty(50),
        heading: safeNonEmpty(100),
        subheading: safeNonEmpty(220),
        items: z.array(ReviewSchema).min(1).max(9)
    }),
    categories: z.array(CategorySchema).min(1).max(10),
    dishes: z.array(DishSchema).min(1).max(40),
    docs: z.object({
        pageEyebrow: safeNonEmpty(80),
        pageHeading: safeNonEmpty(120),
        pageSubtitle: safeNonEmpty(320),
        faqsEyebrow: safeNonEmpty(80),
        faqsHeading: safeNonEmpty(120),
        faqs: z.array(FaqSchema).min(1).max(25),
        refundsEyebrow: safeNonEmpty(80),
        refundsHeading: safeNonEmpty(120),
        refundsCards: z.array(RefundCardSchema).min(1).max(8),
        termsEyebrow: safeNonEmpty(80),
        termsHeading: safeNonEmpty(120),
        termsPricingText: safeNonEmpty(900),
        allergenHeading: safeNonEmpty(120),
        allergenText: safeNonEmpty(900),
        termsLiabilityText: safeNonEmpty(600),
        privacyEyebrow: safeNonEmpty(80),
        privacyHeading: safeNonEmpty(120),
        privacyCollectText: safeNonEmpty(900),
        privacySharingText: safeNonEmpty(900),
        privacyRightsText: safeNonEmpty(900)
    })
});

export const DEFAULT_CMS_CONTENT = {
    updatedAt: '2026-12-06T00:00:00.000Z',
    site: {
        brandName: 'Happy Tummy',
        brandSubtext: 'HEALTHY BITES & BOWLS',
        tagline: 'Honest ingredients. Happy tummies.',
        footerDescription:
            'Fresh, clean nutrition delivered warm from our cloud kitchen. 100% Cold-Pressed Oils, Prebiotic Ferments, Zero Refined Sugars.',
        copyrightText: '© 2026 Happy Tummy Inc. All culinary rights reserved.',
        homepageFeaturedLimit: 5
    },
    timingsAndDelivery: {
        weekdayLabel: 'Monday – Friday',
        weekdayHours: '8:00 AM – 10:30 PM',
        weekendLabel: 'Saturday – Sunday',
        weekendHours: '8:30 AM – 11:00 PM',
        expressBannerText: 'Express 35-min delivery active',
        expressShortText: '35-min express · Free above ₹399',
        freeDeliveryThreshold: 399,
        deliveryFeeAmount: 39,
        deliveryZoneNote: 'Operated fresh daily by Happy Tummy Cloud Kitchens. Free express dispatch unlocked automatically above ₹399.'
    },
    contact: {
        supportEmail: 'hello@happytummykitchen.in',
        supportPhoneDisplay: '+91 98250 44110',
        supportPhoneHref: '+919825044110',
        instagramUrl: '#footer',
        twitterUrl: '#footer',
        whatsappUrl: '#footer',
        contactEyebrow: '05 · DIRECT KITCHEN HELPLINE',
        contactHeading: 'Need Help With an Order?',
        contactBody:
            'Our kitchen support desk replies directly during prep hours for live dispatch tracking, allergen questions, or 2-hour quality replacements.',
        scheduleTitle: 'Cloud Kitchen Schedule',
        scheduleNote: 'Operated fresh daily by Happy Tummy Cloud Kitchens. Free express dispatch unlocked automatically above ₹399.'
    },
    hero: {
        pillText: 'CLEAN • HIGH PROTEIN • DELICIOUS',
        titleLine1: 'Wholesome Meals,',
        titleLine2: 'Delivered to You',
        feature1: 'Balanced Nutrition',
        feature2: 'Up to 25g Protein',
        feature3: 'Chef Crafted',
        ctaLabel: 'Order Now'
    },
    promise: {
        eyebrow: 'THE HAPPY TUMMY PROMISE',
        headingLine1: 'Clean Food Architecture.',
        headingLine2Lead: 'Zero Shortcuts,',
        headingLine2Accent: 'pure vitality.',
        steps: [
            {
                code: '01',
                title: 'Cold-Pressed Oils',
                description:
                    'Strictly wood-pressed mustard, sesame, and extra virgin olive oil — zero palm or refined seed oils enter our prep line.'
            },
            {
                code: '02',
                title: 'Prebiotic & Fermented',
                description:
                    'Slow-fermented lentil batters, pickled red cabbage, and cool probiotic herb raitas formulated to keep digestion light.'
            },
            {
                code: '03',
                title: 'Up to 25g Protein',
                description:
                    'Balanced macro nutrition (12g–25g protein per bowl) crafted from fresh paneer, moong dal, ragi & sprouts.'
            },
            {
                code: '04',
                title: 'Zero Refined Sugar',
                description:
                    'Natural sweetness sourced purely from ripe bananas, raw dark cacao, Medjool dates & cold-dripped honey.'
            }
        ]
    },
    menuCopy: {
        homeEyebrow: 'Signature Menu',
        homeHeading: 'Taste & Explore Every Bowl',
        showFullMenuLabel: 'Show Full Menu',
        fullPageEyebrow: 'THE COMPLETE KITCHEN LINEUP',
        fullPageHeading: 'Full Signature Menu',
        fullPageSubtitle:
            '100% cold-pressed oils, slow-fermented condiments, zero refined sugar — browse or search by flavor, protein goal, or budget.'
    },
    reviews: {
        badge: 'COMMUNITY LOVE',
        heading: 'Loved by 12,000+ Clean Eaters',
        subheading: 'Daily reviews from sports nutritionists, endurance runners, and busy professionals.',
        items: [
            {
                quote: '"The 25gm Gut Friendly Paneer Bowl and Mexican Salad completely transformed my afternoon energy — zero bloating and actual whole-food nutrition."',
                author: 'Dr. Ananya Sharma',
                role: 'Sports Nutritionist & Triathlete',
                initials: 'AS'
            },
            {
                quote: '"Finding takeaway cooked strictly without refined seed oils used to be impossible. Their Ragi Frankie and Protein Dhokla are genuinely artisan level."',
                author: 'Vikram Malhotra',
                role: 'Marathon Runner, Mumbai',
                initials: 'VM'
            },
            {
                quote: '"The Choco Smoothie Bowl tastes like dark chocolate dessert while packing 15g protein and potassium. My favorite post-practice ritual."',
                author: 'Priya Nair',
                role: 'Yoga Instructor, Bangalore',
                initials: 'PN'
            }
        ]
    },
    categories: [
        { id: 'bowls', label: 'Bowls' },
        { id: 'desi', label: 'Desi' },
        { id: 'wraps', label: 'Wraps' }
    ],
    dishes: [
        {
            id: 'falafel-salad',
            name: 'Falafel Salad',
            category: 'bowls',
            featured: true,
            prefix: 'MEDITERRANEAN BOWL',
            tag: 'CRISPY HERB • HIGH FIBER',
            badge: 'High Fiber',
            priceNum: 229,
            caloriesNum: 360,
            proteinGrams: 14,
            fatsGrams: 11,
            fiberGrams: 9,
            shortDesc: 'Herb-crusted falafels, crisp cucumbers, pickled red cabbage & tahini.',
            desc: 'Golden herb-crusted falafels nestled on Mediterranean mixed greens, Persian cucumbers, pickled red cabbage, cherry tomatoes & velvety tahini drizzle.',
            themeClass: 'theme-falafel',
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
            featured: true,
            prefix: 'SIGNATURE BOWL',
            tag: 'FRESH • ZESTY • HIGH FIBER',
            badge: 'Bestseller',
            priceNum: 249,
            caloriesNum: 320,
            proteinGrams: 12,
            fatsGrams: 9,
            fiberGrams: 8,
            shortDesc: 'Crisp greens, avocado, charred corn, black beans & zesty lime dressing.',
            desc: 'Crisp garden greens loaded with buttery avocado, crunchy sweet corn, black beans, pico de gallo, artisanal tortilla crisps & zesty lime-cilantro vinaigrette.',
            themeClass: 'theme-mexican',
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
            featured: true,
            prefix: 'GUT-FRIENDLY CURRY',
            tag: '25g Protein • Prebiotic Ferments',
            badge: 'Chef’s Pick • 25g',
            priceNum: 269,
            caloriesNum: 440,
            proteinGrams: 25,
            fatsGrams: 14,
            fiberGrams: 6,
            shortDesc: 'Slow-simmered turmeric paneer, aromatic rice & fermented slaw.',
            desc: '25 grams of slow-simmered farm-fresh paneer in digestive turmeric-spiced gravy, served with aromatic steamed rice, fermented rainbow salad & fresh lemon wedge.',
            themeClass: 'theme-paneer',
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
            featured: true,
            prefix: 'STEAMED DELIGHT',
            tag: '16g Protein • Low Calorie',
            badge: 'Light & Probiotic',
            priceNum: 159,
            caloriesNum: 220,
            proteinGrams: 16,
            fatsGrams: 4,
            fiberGrams: 5,
            shortDesc: 'Steamed lentil cakes, grated coconut, mustard temper & mint chutney.',
            desc: 'Cloud-soft steamed fermented lentil cakes showered with grated fresh coconut & paneer, tempered with mustard seeds and paired with tangy coriander-mint chutney.',
            themeClass: 'theme-dhokla',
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
            featured: true,
            prefix: 'WHOLESOME DESI CLASSIC',
            tag: '20g Protein • Whole Wheat',
            badge: '20g Protein',
            priceNum: 189,
            caloriesNum: 380,
            proteinGrams: 20,
            fatsGrams: 10,
            fiberGrams: 7,
            shortDesc: 'Multigrain paneer-stuffed paratha served with cool probiotic herb raita.',
            desc: 'Golden crisp multigrain whole-wheat flatbread stuffed to the brim with seasoned high-protein paneer, accompanied by a bowl of cool probiotic herb raita.',
            themeClass: 'theme-paratha',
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
            featured: false,
            prefix: 'ANTIOXIDANT BOWL',
            tag: 'Raw Cacao • Zero White Sugar',
            badge: 'Zero Sugar Sweet',
            priceNum: 249,
            caloriesNum: 390,
            proteinGrams: 15,
            fatsGrams: 7,
            fiberGrams: 9,
            shortDesc: 'Dutch dark cacao blend, ripe banana coins, toasted granola & nibs.',
            desc: 'Thick, decadent Dutch dark chocolate and banana smoothie topped with ripe banana coins, artisan roasted oat granola, raw cacao nibs and shredded coconut.',
            themeClass: 'theme-chocolate',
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
            featured: false,
            prefix: 'MOONG DAL PROTEIN',
            tag: '18g Protein • Gluten-Free',
            badge: 'Gluten-Free',
            priceNum: 179,
            caloriesNum: 290,
            proteinGrams: 18,
            fatsGrams: 6,
            fiberGrams: 6,
            shortDesc: 'Savory moong dal crepes, crumbled cottage cheese & whipped curd dip.',
            desc: 'Golden savory moong bean crepes filled with crumbled cottage cheese and fresh herbs, served alongside pumpkin-seed garnished whipped curd dip.',
            themeClass: 'theme-chilla',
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
            featured: false,
            prefix: 'MILLET HARVEST',
            tag: 'Iron & Calcium Rich • Slow Carbs',
            badge: 'Millet Craft',
            priceNum: 169,
            caloriesNum: 310,
            proteinGrams: 16,
            fatsGrams: 7,
            fiberGrams: 8,
            shortDesc: 'Finger millet wrap, tandoori paneer ribbons & gut-friendly mint sauce.',
            desc: 'Handcrafted finger millet (ragi) roll packed with tandoori-grilled paneer ribbons, caramelized bell peppers, onions, and house gut-friendly mint reduction.',
            themeClass: 'theme-ragi',
            bowlImage: 'assets/menu/ragi_frankie.png',
            thumbImage: 'assets/menu/thumb_ragi_frankie.png',
            garnishes: [
                { src: 'assets/menu/floating/photo_jalapeno.png', style: 'width: 62px; top: -2%; left: 8%; transform: rotate(-15deg);', anim: 'float-anim-1', factor: 1.3 },
                { src: 'assets/menu/floating/photo_paneer.png', style: 'width: 54px; top: 22%; left: -14%; transform: rotate(18deg);', anim: 'float-anim-2', factor: 1.4 },
                { src: 'assets/menu/floating/photo_onion_ring.png?v=hd2', style: 'width: 52px; top: 3%; right: 4%; transform: rotate(-10deg);', anim: 'float-anim-1', factor: 1.15 },
                { src: 'assets/menu/floating/photo_basil.png?v=hd2', style: 'width: 48px; bottom: 4%; left: 16%;', anim: 'float-anim-3', factor: 1.0 }
            ]
        }
    ],
    docs: {
        pageEyebrow: 'TRANSPARENT CLOUD KITCHEN POLICIES & SUPPORT',
        pageHeading: 'FAQs, Refunds & Kitchen Care',
        pageSubtitle:
            'Everything you need to know about our cold-pressed oils, fresh-prepped delivery guarantees, allergen handling, instant refund rules, and direct kitchen helpline.',
        faqsEyebrow: '01 · FREQUENTLY ASKED QUESTIONS',
        faqsHeading: 'Common Kitchen & Delivery Questions',
        faqs: [
            {
                question: 'Are your meals genuinely cooked without refined seed oils or sugar?',
                answer: 'Yes. Every bowl, paratha, and wrap is prepared in 100% wood-pressed mustard, sesame, or extra virgin olive oil. Sweet dishes like our Choco Smoothie Bowl are sweetened purely with ripe bananas, Medjool dates, raw cacao, and cold-dripped honey — zero refined cane sugar or industrial syrups enter our kitchen.'
            },
            {
                question: 'What does 35-min Express Delivery cost, and when is it free?',
                answer: 'Delivery is a flat ₹39 for orders under ₹399, and becomes automatically FREE for every order of ₹399 or above. All dispatches go out directly from our chilled/warm cloud kitchen counters inside leak-proof, rigid food-grade packaging.'
            },
            {
                question: 'Which dishes are naturally gluten-free or plant-forward?',
                answer: 'Falafel Salad and Mexican Salad are 100% plant-forward and wheat-free. Chilla Wrap is crafted from fermented moong dal batter (wheat-free), and Ragi Frankie uses finger millet (ragi). Because we also bake multigrain wheat parathas in the kitchen, trace gluten exposure can occur for strict celiac allergies.'
            },
            {
                question: 'How do dressings, probiotic raita, and crispy toppings stay fresh?',
                answer: 'Tahini drizzle, lime-cilantro dressing, mint chutney, tortilla crisps, and cool probiotic herb raita are sealed in separate tamper-evident cups so crunchy greens and falafels never turn soggy during transit.'
            },
            {
                question: 'How are macro counts (protein, fiber, calories) calculated?',
                answer: 'Every dish portion is standardized across weighed ingredients (fresh paneer, sprouted grains, soaked moong dal, wood-pressed oils) so calories, protein, fats, and fiber values remain consistent across orders.'
            }
        ],
        refundsEyebrow: '02 · REFUNDS & CANCELLATIONS',
        refundsHeading: 'Fair, Clear Refund Policy',
        refundsCards: [
            {
                icon: 'ph-check-circle',
                title: 'Before Kitchen Prep Begins',
                body: 'Need to change or cancel your order? Contact kitchen support before preparation begins on your ticket for an immediate 100% full refund with zero cancellation fees.'
            },
            {
                icon: 'ph-fire',
                title: 'After Fresh Prep Starts',
                body: 'Because every bowl and wrap is freshly cooked to order and perishable food cannot be resold, orders cannot be cancelled once kitchen preparation begins unless an error occurs from our kitchen.'
            },
            {
                icon: 'ph-camera',
                title: 'Missing Items or Quality Guarantee',
                body: 'If an item is missing, spilled in transit, or doesn’t meet Happy Tummy freshness standards, send your Order ID and a quick photo within 2 hours of delivery for an instant fresh replacement or refund.'
            },
            {
                icon: 'ph-clock-counter-clockwise',
                title: 'Refund Processing Timeline',
                body: 'Approved UPI, card, or wallet refunds reverse automatically to your original payment source within 5–7 working days. Cash-on-delivery adjustments are refunded directly via UPI within 24 hours.'
            }
        ],
        termsEyebrow: '03 · TERMS OF SERVICE & FOOD SAFETY',
        termsHeading: 'Ordering Terms, Allergens & Nutritional Notes',
        termsPricingText:
            'All menu prices are displayed in Indian Rupees (INR). Orders below ₹399 carry a ₹39 express dispatch fee; orders of ₹399+ qualify automatically for free express delivery during active kitchen hours. Orders are confirmed once accepted by the kitchen queue.',
        allergenHeading: 'Allergen & Cross-Contact Disclosure',
        allergenText:
            'Our cloud kitchen handles sesame (tahini), fresh dairy paneer & curd, mustard seeds, gluten/multigrain wheat, peanuts/tree nuts, and legumes in shared culinary prep zones. Macro numbers (protein, calories, fats, fiber) represent careful standardized recipes and may vary within standard fresh-produce ranges. Please alert support prior to ordering if you have a severe allergy.',
        termsLiabilityText:
            'Happy Tummy’s liability for any order-related claim is strictly limited to the amount paid for that specific order. These terms are governed by the laws of India.',
        privacyEyebrow: '04 · PRIVACY & DATA CARE',
        privacyHeading: 'Privacy Policy',
        privacyCollectText:
            'We only collect details needed to cook and deliver your meals smoothly — your name, phone number or email, saved delivery drop location, and order history (cart items also persist locally in your browser so your bag stays intact between the homepage and full menu).',
        privacySharingText:
            'Happy Tummy never stores raw card numbers or UPI PINs; online payments are processed via encrypted PCI-DSS compliant payment gateways. Information is shared strictly with active dispatch couriers for delivering your bowl and is never sold to third-party advertisers.',
        privacyRightsText:
            'You can update delivery preferences or request complete account/order data deletion anytime by emailing our support desk.'
    }
};
