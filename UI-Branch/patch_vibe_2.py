import glob
import re

files = glob.glob('*.html')

for file in files:
    with open(file, 'r') as f:
        html = f.read()

    # 1. Update slogans
    html = html.replace("Good Food. Better Mood.", "EVERY CRAVE HITS DIFFERENT")
    html = html.replace("Great food, right around the corner.", "CHILL. WIN. BOND. Great food, right around the corner.")
    
    # 2. Update Color Palette to match cafe's actual vibe
    html = html.replace("secondary: '#F7F7F7'", "secondary: '#FAFAF5'") # Warm cream instead of stark white/gray
    html = html.replace("primary: '#111111'", "primary: '#0A0A0A'")     # Deeper black (pitch black marble)
    
    # In index.html, update the tags above the H1
    if file == 'index.html':
        html = html.replace("<span>GOOD FOOD</span>", "<span>CHILL</span>")
        html = html.replace("<span>GOOD VIBES</span>", "<span>WIN & BOND</span>")
        
        # Add a subtle black marble vibe to the Bento grid background?
        # Actually, let's just make the "Drop by to cure your cravings" section pitch black!
        html = html.replace('<section class="py-12 md:py-24 bg-white relative">', '<section class="py-12 md:py-24 bg-primary text-white relative">')
        html = html.replace('text-gray-900', 'text-white')
        html = html.replace('bg-secondary', 'bg-[#141414]')
        
    with open(file, 'w') as f:
        f.write(html)

print("Vibe thoroughly patched.")
