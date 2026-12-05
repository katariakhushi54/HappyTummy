import glob

files = glob.glob('UI-Branch/*.html')

for file in files:
    with open(file, 'r') as f:
        html = f.read()

    # Logo Subtitle (in nav)
    html = html.replace("Good Food. Better Mood.", "EVERY CRAVE HITS DIFFERENT")
    
    # Specifics for index.html
    if 'index.html' in file:
        # Mini badges above H1
        html = html.replace(">GOOD FOOD<", ">CHILL<")
        html = html.replace(">GOOD VIBES<", ">WIN & BOND<")
        
        # Subheading under H1
        html = html.replace("Great food, right around the corner.", "CHILL. WIN. BOND. Every crave hits different.")
        
        # Bento Grid headlines
        html = html.replace("Drop by to cure your cravings.", "Drop by to chill, win, and bond.")

    # Visit page
    if 'visit.html' in file:
        html = html.replace("Chill Ambience", "Chill. Win. Bond.")
        
    with open(file, 'w') as f:
        f.write(html)

print("Copy updated successfully.")
