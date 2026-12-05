with open('index.html', 'r') as f:
    content = f.read()

import re

# Find the bento grid wrapper
# It starts at: <div class="bento-grid w-full mb-16 bento-wrapper">
# and ends at: </div> (before <a href="menu.html")

bento_grid_regex = re.compile(r'<div class="bento-grid w-full mb-16 bento-wrapper">.*?</div>\s*<a href="menu.html"', re.DOTALL)

dynamic_html = """<div id="homepage-bento-grid" class="bento-grid w-full mb-16 bento-wrapper">
            <!-- Rendered dynamically from menuData.js -->
        </div>

        <a href="menu.html\""""

content = bento_grid_regex.sub(dynamic_html, content)

# Include menuData.js and rendering logic at the end before </body>
script_logic = """
    <!-- Data -->
    <script src="menuData.js"></script>
    <script src="business.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const bentoContainer = document.getElementById('homepage-bento-grid');
            if(bentoContainer && typeof MenuData !== 'undefined') {
                let html = '';
                MenuData.forEach(cat => {
                    if(!cat.bentoClass) return; // Skip if no bento mapping
                    // Add grayscale hover effect for square items, full opacity for others
                    const imgClass = cat.bentoClass === 'bento-square' ? 'grayscale-[20%] group-hover:grayscale-0' : 'opacity-90';
                    const delayClass = cat.bentoClass === 'bento-square' ? '' : '<p class="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">' + cat.subtitle + '</p>';
                    
                    html += `
                        <a href="menu.html" class="${cat.bentoClass} group relative rounded-2xl overflow-hidden cursor-pointer bg-primary shadow-2xl bento-card block">
                            <img src="${cat.bentoImage}" alt="${cat.category}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 ${imgClass}" loading="lazy">
                            <div class="absolute inset-0 card-img-overlay flex flex-col justify-end p-6 md:p-8 text-left transition-opacity duration-500">
                                <h3 class="font-sans font-bold text-white text-xl md:text-3xl mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">${cat.category}</h3>
                                ${delayClass}
                            </div>
                        </a>
                    `;
                });
                bentoContainer.innerHTML = html;
            }
        });
    </script>
</body>"""

# We must safely remove the old business.js call to not duplicate
content = content.replace('<script src="business.js"></script>\n</body>', script_logic)

with open('index.html', 'w') as f:
    f.write(content)

print("Patched index.html with dynamic bento grid")
