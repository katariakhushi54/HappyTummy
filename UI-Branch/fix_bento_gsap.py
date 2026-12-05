with open('index.html', 'r') as f:
    content = f.read()

import re

# Extract the GSAP block
gsap_block = """        // 3. Image Scale & Fade Scroll for Bento Cards (GPT-Taste & Follow Through)
        gsap.utils.toArray('.bento-card').forEach(card => {
            gsap.from(card, {
                y: 50,
                opacity: 0,
                scale: 0.95,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    end: 'top 60%',
                    scrub: false, // Fire once
                    toggleActions: 'play none none reverse'
                }
            });
        });"""

# Remove it from the original place
content = content.replace(gsap_block, "")

# Inject it after bentoContainer.innerHTML = html;
inject_point = "bentoContainer.innerHTML = html;"
content = content.replace(inject_point, inject_point + "\n" + gsap_block)

with open('index.html', 'w') as f:
    f.write(content)

print("Moved GSAP logic to run after dynamic injection.")
