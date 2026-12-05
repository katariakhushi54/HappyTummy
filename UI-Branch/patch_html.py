import glob
import os

html_files = glob.glob('*.html')

seo_meta = """
    <!-- Local SEO & Business Meta -->
    <meta name="description" content="Crave Wala Bite - A cozy cafe and restaurant near ABES EC, Crossing Republik. Burgers, pizzas, pastas, and good vibes.">
    <meta property="og:title" content="Crave Wala Bite | Good Food. Better Mood.">
    <meta property="og:description" content="Drop by for a quick bite, a study break, or a long chat with friends. Near ABES EC.">
    <meta property="og:type" content="restaurant.menu">
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": "Crave Wala Bite",
      "image": "https://example.com/our-story.png",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Near ABES EC",
        "addressLocality": "Crossing Republik",
        "addressRegion": "UP",
        "addressCountry": "IN"
      },
      "servesCuisine": ["Burgers", "Pizza", "Pasta", "Cafe"],
      "priceRange": "₹"
    }
    </script>
"""

for file in html_files:
    with open(file, 'r') as f:
        content = f.read()
    
    # Inject SEO meta before closing head
    if '<!-- Local SEO' not in content:
        content = content.replace('</head>', seo_meta + '\n</head>')
    
    # Inject business script before closing body
    if 'business.js' not in content:
        content = content.replace('</body>', '    <script src="business.js"></script>\n</body>')
    
    # Add classes to buttons so business.js can find them
    content = content.replace('Order Now', 'Order Now').replace('Order Now</button>', 'Order Now</button>').replace('<button class="bg-white text-[#0a0a0a]', '<button class="btn-order bg-white text-[#0a0a0a]')
    content = content.replace('ph-instagram-logo', 'ph-instagram-logo').replace('<a class="text-gray-400', '<a class="link-instagram text-gray-400')
    content = content.replace('ph-whatsapp-logo', 'ph-whatsapp-logo').replace('<a class="text-gray-400 hover:text-white btn-joy p-2', '<a class="link-whatsapp text-gray-400 hover:text-white btn-joy p-2')
    content = content.replace('Get Directions', 'Get Directions').replace('class="bg-primary text-white px-6', 'class="btn-directions bg-primary text-white px-6').replace('class="bg-white text-[#0a0a0a] w-fit', 'class="btn-directions bg-white text-[#0a0a0a] w-fit')

    with open(file, 'w') as f:
        f.write(content)
print("Patched all HTML files successfully.")
