export const happyTummySiteSchema = {
    name: 'happyTummySite',
    title: 'Happy Tummy Master Configuration',
    type: 'document',
    fields: [
        { name: 'brandName', title: 'Brand Name', type: 'string' },
        { name: 'updatedAt', title: 'Last Updated At', type: 'datetime' },
        { name: 'payloadJson', title: 'Structured Snapshot JSON', type: 'text' },
        {
            name: 'site',
            title: 'Site & Branding',
            type: 'object',
            fields: [
                { name: 'brandName', title: 'Brand Name', type: 'string' },
                { name: 'brandSubtext', title: 'Brand Subtext', type: 'string' },
                { name: 'tagline', title: 'Tagline', type: 'string' },
                { name: 'footerDescription', title: 'Footer Description', type: 'text' },
                { name: 'copyrightText', title: 'Copyright Text', type: 'string' },
                { name: 'homepageFeaturedLimit', title: 'Homepage Featured Dish Count', type: 'number' }
            ]
        },
        {
            name: 'timingsAndDelivery',
            title: 'Kitchen Timings & Delivery',
            type: 'object',
            fields: [
                { name: 'weekdayLabel', title: 'Weekday Label', type: 'string' },
                { name: 'weekdayHours', title: 'Weekday Hours', type: 'string' },
                { name: 'weekendLabel', title: 'Weekend Label', type: 'string' },
                { name: 'weekendHours', title: 'Weekend Hours', type: 'string' },
                { name: 'expressBannerText', title: 'Express Delivery Status', type: 'string' },
                { name: 'expressShortText', title: 'Short Delivery Summary', type: 'string' },
                { name: 'freeDeliveryThreshold', title: 'Free Delivery Above (INR)', type: 'number' },
                { name: 'deliveryFeeAmount', title: 'Flat Delivery Fee (INR)', type: 'number' },
                { name: 'deliveryZoneNote', title: 'Delivery Note', type: 'text' }
            ]
        },
        {
            name: 'categories',
            title: 'Menu Categories',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'id', title: 'Slug ID', type: 'string' },
                        { name: 'label', title: 'Display Name', type: 'string' }
                    ]
                }
            ]
        },
        {
            name: 'dishes',
            title: 'Menu Dishes',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'id', title: 'Dish ID', type: 'string' },
                        { name: 'name', title: 'Dish Name', type: 'string' },
                        { name: 'category', title: 'Category ID', type: 'string' },
                        { name: 'featured', title: 'Featured on Homepage', type: 'boolean' },
                        { name: 'priceNum', title: 'Price (INR)', type: 'number' },
                        { name: 'caloriesNum', title: 'Calories (kcal)', type: 'number' },
                        { name: 'proteinGrams', title: 'Protein (g)', type: 'number' },
                        { name: 'fatsGrams', title: 'Fats (g)', type: 'number' },
                        { name: 'fiberGrams', title: 'Fiber (g)', type: 'number' },
                        { name: 'prefix', title: 'Category Subtitle', type: 'string' },
                        { name: 'badge', title: 'Badge', type: 'string' },
                        { name: 'tag', title: 'Nutrition Tag', type: 'string' },
                        { name: 'shortDesc', title: 'Short Description', type: 'string' },
                        { name: 'desc', title: 'Full Description', type: 'text' },
                        { name: 'themeClass', title: 'Visual Theme', type: 'string' },
                        { name: 'bowlImage', title: 'Main Dish Image URL', type: 'string' },
                        { name: 'thumbImage', title: 'Thumbnail URL', type: 'string' }
                    ]
                }
            ]
        },
        {
            name: 'docs',
            title: 'FAQs, Policies & Support Docs',
            type: 'object',
            fields: [
                { name: 'pageHeading', title: 'Documentation Heading', type: 'string' },
                { name: 'pageSubtitle', title: 'Documentation Subtitle', type: 'text' },
                {
                    name: 'faqs',
                    title: 'FAQs',
                    type: 'array',
                    of: [
                        {
                            type: 'object',
                            fields: [
                                { name: 'question', title: 'Question', type: 'string' },
                                { name: 'answer', title: 'Answer', type: 'text' }
                            ]
                        }
                    ]
                },
                {
                    name: 'refundsCards',
                    title: 'Refund Clauses',
                    type: 'array',
                    of: [
                        {
                            type: 'object',
                            fields: [
                                { name: 'icon', title: 'Icon Class', type: 'string' },
                                { name: 'title', title: 'Clause Title', type: 'string' },
                                { name: 'body', title: 'Clause Details', type: 'text' }
                            ]
                        }
                    ]
                },
                { name: 'termsPricingText', title: 'Pricing & Ordering Terms', type: 'text' },
                { name: 'allergenText', title: 'Allergen Disclosure', type: 'text' },
                { name: 'termsLiabilityText', title: 'Liability Terms', type: 'text' },
                { name: 'privacyCollectText', title: 'Privacy Collection Clause', type: 'text' },
                { name: 'privacySharingText', title: 'Privacy Sharing Clause', type: 'text' },
                { name: 'privacyRightsText', title: 'Privacy User Rights Clause', type: 'text' }
            ]
        }
    ]
};
