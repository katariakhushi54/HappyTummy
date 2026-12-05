import glob

html_files = glob.glob('*.html')

for file in html_files:
    if file == 'legal.html': 
        continue # skip patching itself if not needed, or just patch it.
        
    with open(file, 'r') as f:
        content = f.read()
    
    # We want to add <a href="legal.html">Privacy & Terms</a> to the bottom footer row next to "Good Food. Better Mood." or similar.
    # The bottom row usually looks like:
    # <p>Good Food. Better Mood.</p>
    # or
    # <p>&copy; 2024 Crave Wala Bite. All rights reserved.</p>
    
    if 'legal.html' not in content:
        # Replace the final text with the text + the link
        content = content.replace('<p>Good Food. Better Mood.</p>', '<p>Good Food. Better Mood.</p>\n                <a href="legal.html" class="hover:text-white transition-colors">Privacy & Terms</a>')
    
    with open(file, 'w') as f:
        f.write(content)
print("Patched footers with Legal links.")
