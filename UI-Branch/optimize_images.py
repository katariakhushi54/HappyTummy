import os
import glob
from PIL import Image
import re

# 1. Convert PNGs to WebP
png_files = glob.glob('*.png')
for png in png_files:
    if png.startswith('Screenshot') or png.startswith('ChatGPT'):
        continue # Skip raw un-renamed screenshots if any
    
    webp_name = png.replace('.png', '.webp')
    try:
        with Image.open(png) as img:
            # Convert to RGB if necessary (e.g. RGBA)
            if img.mode in ("RGBA", "P"):
                img = img.convert("RGB")
            
            # Save as optimized webp
            img.save(webp_name, 'webp', quality=80, method=6)
            print(f"Converted {png} to {webp_name}")
            
    except Exception as e:
        print(f"Failed to convert {png}: {e}")

# 2. Patch HTML to use WebP and add lazy loading
html_files = glob.glob('*.html')
for file in html_files:
    with open(file, 'r') as f:
        content = f.read()
    
    # Replace .png with .webp for our local background images
    content = content.replace('hero-bg.png', 'hero-bg.webp')
    content = content.replace('about-hero.png', 'about-hero.webp')
    content = content.replace('our-story.png', 'our-story.webp')
    content = content.replace('our-space.png', 'our-space.webp')

    # Add loading="lazy" to Unsplash images (mostly in menuData.js now, but in case they are in HTML)
    # We'll patch menuData.js separately

    # Add fetchpriority="high" to hero images (the first image usually)
    # Specifically in index.html hero
    content = re.sub(r'(<img[^>]*class="[^"]*visit-image[^"]*"[^>]*)>', r'\1 loading="lazy">', content)
    
    with open(file, 'w') as f:
        f.write(content)

# 3. Patch menuData.js to include lazy loading for menu items?
# menuData is JSON-like, the HTML renderer handles the img tag. 
# Let's patch the renderer in menu.html
with open('menu.html', 'r') as f:
    menu_html = f.read()

menu_html = menu_html.replace('<img src="${item.image}" class="w-full h-full object-cover img-hover ${item.grayscale}" alt="${item.name}">', 
                              '<img src="${item.image}" class="w-full h-full object-cover img-hover ${item.grayscale}" alt="${item.name}" loading="lazy" decoding="async">')
with open('menu.html', 'w') as f:
    f.write(menu_html)

print("Optimization complete.")
