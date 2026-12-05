with open('menu.html', 'r') as f:
    content = f.read()

import re

# We will replace the comment block about window.location.hash
# Look for: if (window.location.hash) { ... }
# It's at the end of the DOMContentLoaded block.

scroll_logic = """if (window.location.hash) {
            setTimeout(() => {
                const target = document.querySelector(window.location.hash);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    
                    // Optional: also highlight the correct pill if it matches
                    const categoryText = target.getAttribute('data-category');
                    const targetPill = Array.from(pills).find(p => p.dataset.filter === categoryText);
                    if (targetPill) {
                        pills.forEach(p => {
                            p.classList.remove('bg-white', 'text-primary');
                            p.classList.add('bg-primary', 'text-gray-400');
                        });
                        targetPill.classList.remove('bg-primary', 'text-gray-400');
                        targetPill.classList.add('bg-white', 'text-primary');
                        
                        // We also need to hide other sections to match the pill logic
                        sections.forEach(sec => {
                            if (sec.dataset.category === categoryText) {
                                sec.style.display = 'block';
                            } else {
                                sec.style.display = 'none';
                            }
                        });
                        ScrollTrigger.refresh();
                    }
                }
            }, 100);
        }"""

# Use regex to replace the old block
# Let's just find `if (window.location.hash) {` and everything inside it
content = re.sub(r'if \(window\.location\.hash\)\s*\{[^}]*\}', scroll_logic, content)

with open('menu.html', 'w') as f:
    f.write(content)

print("Added explicit JS scrolling for hash anchors!")
