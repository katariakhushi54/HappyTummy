import glob

html_files = glob.glob('*.html')

for file in html_files:
    with open(file, 'r') as f:
        content = f.read()
    
    # Nav Order Now button
    content = content.replace('<button class="bg-white text-primary', '<button class="btn-order bg-white text-primary')
    content = content.replace('<button class="bg-white text-[#0a0a0a]', '<button class="btn-order bg-white text-[#0a0a0a]')
    
    # Hero View Menu button (change to anchor)
    content = content.replace('<button class="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded font-sans font-bold text-base btn-joy hover:border-white">\n                        View Menu\n                    </button>', '<a href="menu.html" class="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded font-sans font-bold text-base btn-joy hover:border-white flex items-center justify-center">\n                        View Menu\n                    </a>')

    # Remove duplicates like class="btn-order btn-order bg-white..."
    content = content.replace('btn-order btn-order', 'btn-order')
    
    with open(file, 'w') as f:
        f.write(content)
print("Fixed buttons.")
