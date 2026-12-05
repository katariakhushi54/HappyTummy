import re

# 1. Update index.html bento grid rendering
with open('index.html', 'r') as f:
    index_content = f.read()

# The JS block rendering the grid in index.html starts at:
# html += `
#    <a href="menu.html" class="${cat.bentoClass}...
# We want to insert the slug logic.
index_pattern = re.compile(r'const imgClass = cat\.bentoClass === \'bento-square\' \? \'grayscale-\[20%\] group-hover:grayscale-0\' : \'opacity-90\';\s*const delayClass = cat\.bentoClass === \'bento-square\' \? \'\' : \'<p class="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">\' \+ cat\.subtitle \+ \'</p>\';\s*html \+= `\s*<a href="menu\.html" class="\$\{cat\.bentoClass\}')

index_replacement = """const slug = cat.category.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
                    const imgClass = cat.bentoClass === 'bento-square' ? 'grayscale-[20%] group-hover:grayscale-0' : 'opacity-90';
                    const delayClass = cat.bentoClass === 'bento-square' ? '' : '<p class="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">' + cat.subtitle + '</p>';
                    
                    html += `
                        <a href="menu.html#${slug}" class="${cat.bentoClass}"""

new_index = index_pattern.sub(index_replacement, index_content)

with open('index.html', 'w') as f:
    f.write(new_index)

# 2. Update menu.html section rendering
with open('menu.html', 'r') as f:
    menu_content = f.read()

# Replace <section class="menu-section" data-category="${section.category}">
menu_pattern = re.compile(r'html \+= `\s*<section class="menu-section" data-category="\$\{section\.category\}">')

menu_replacement = """const slug = section.category.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
            html += `
                <section id="${slug}" class="menu-section scroll-mt-[120px]" data-category="${section.category}">"""

new_menu = menu_pattern.sub(menu_replacement, menu_content)

# We should also add logic to auto-click the pill if hash exists.
# The pill logic starts around:
# pills.forEach(pill => {
#    pill.addEventListener('click', () => {

pill_logic = """pills.forEach(pill => {
            pill.addEventListener('click', () => {
                const filter = pill.dataset.filter;
                
                // Update active state
                pills.forEach(p => {
                    p.classList.remove('bg-white', 'text-primary');
                    p.classList.add('bg-primary', 'text-gray-400');
                });
                pill.classList.remove('bg-primary', 'text-gray-400');
                pill.classList.add('bg-white', 'text-primary');

                // Animate out then in
                gsap.to(sections, {
                    y: 20, opacity: 0, duration: 0.3, 
                    onComplete: () => {
                        sections.forEach(sec => {
                            if (filter === 'All' || sec.dataset.category === filter) {
                                sec.style.display = 'block';
                            } else {
                                sec.style.display = 'none';
                            }
                        });
                        gsap.to(sections, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 });
                        ScrollTrigger.refresh();
                    }
                });
            });
        });

        // Auto-select filter if URL has hash
        if (window.location.hash) {
            const hashId = window.location.hash.substring(1);
            // We just let the browser scroll to the ID. 
            // The scroll-mt-[120px] on the section ensures the header doesn't cover it!
        }"""

# Wait, the simplest robust way is just letting the browser scroll via the native #id.
# No need to auto-click the pill and hide the rest of the menu! When a user clicks "Burgers", they want to jump to Burgers, but still scroll up to see Pizza.
# The native anchor scroll + scroll-mt-[120px] is PERFECT for this.

with open('menu.html', 'w') as f:
    f.write(new_menu)

print("Linked categories to menu.html!")
