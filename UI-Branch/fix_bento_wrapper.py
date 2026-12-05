import re

with open('index.html', 'r') as f:
    content = f.read()

# The grid starts with: <!-- Mathematically Perfect Gapless Bento Grid -->
# and ends right before: <!-- Bottom CTA --> or <!-- Visit Us -->

# Let's use a regex to match the entire grid block
pattern = re.compile(r'<!-- Mathematically Perfect Gapless Bento Grid -->.*?<div class="flex justify-center mt-12 btn-reveal">', re.DOTALL)

replacement = """<!-- Mathematically Perfect Gapless Bento Grid -->
        <div id="homepage-bento-grid" class="bento-grid w-full mb-16 bento-wrapper">
            <!-- Dynamically populated from menuData.js -->
        </div>

        <div class="flex justify-center mt-12 btn-reveal">"""

new_content = pattern.sub(replacement, content)

with open('index.html', 'w') as f:
    f.write(new_content)

print("Replaced hardcoded grid with dynamic wrapper.")
