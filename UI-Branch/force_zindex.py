import glob

for file in glob.glob('*.html'):
    with open(file, 'r') as f:
        content = f.read()
    
    # Force z-index on the nav container and button containers
    content = content.replace('class="flex-1 flex flex-col justify-center', 'class="flex-1 flex flex-col justify-center relative z-50 pointer-events-auto')
    content = content.replace('class="w-full px-6 md:px-12 py-6 flex justify-between items-center z-10 nav-reveal"', 'class="w-full px-6 md:px-12 py-6 flex justify-between items-center relative z-[100] pointer-events-auto nav-reveal"')
    
    with open(file, 'w') as f:
        f.write(content)

print("Forced z-index.")
