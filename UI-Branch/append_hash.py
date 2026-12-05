with open('menu.html', 'r') as f:
    content = f.read()

hash_logic = """
        // Auto-scroll and filter if navigating from homepage bento grid
        if (window.location.hash) {
            setTimeout(() => {
                const hashId = window.location.hash.substring(1); // e.g. "burgers"
                const targetSec = document.getElementById(hashId);
                
                if (targetSec) {
                    const categoryText = targetSec.getAttribute('data-category');
                    
                    // Click the corresponding pill to trigger the native GSAP filter animation
                    const targetPill = Array.from(filterPills).find(p => p.innerText === categoryText);
                    if (targetPill) {
                        targetPill.click(); // This will visually select the pill and filter the list
                    }
                    
                    // Scroll down to the menu area so they see the result
                    targetSec.scrollIntoView({ behavior: 'smooth' });
                }
            }, 300); // Wait for GSAP and DOM to settle
        }
    </script>"""

content = content.replace("    </script>", hash_logic)

with open('menu.html', 'w') as f:
    f.write(content)

print("Appended hash logic.")
