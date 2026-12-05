import glob

files = glob.glob('*.html')

for file in files:
    with open(file, 'r') as f:
        html = f.read()

    # Update Tailwind config to Red
    html = html.replace("accent: '#FFB800'", "accent: '#E61E28'") # Vivid Red
    html = html.replace("accent: '#ff4757'", "accent: '#E61E28'") # Just in case

    # Update slogans in index.html specifically
    if file == 'index.html':
        # Replace the main hero H1 or paragraph
        html = html.replace("Elevating the everyday", "CHILL. WIN. BOND.")
        html = html.replace("A curated menu", "EVERY CRAVE HITS DIFFERENT. Our menu is")
        
        # Make the brand logo / header text red if needed, wait, the button colors use `bg-accent` so they will automatically turn red!
        
    with open(file, 'w') as f:
        f.write(html)

print("Vibe patched.")
