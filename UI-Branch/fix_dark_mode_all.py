import glob

files = ['menu.html', 'about.html', 'visit.html']

for file in files:
    with open(file, 'r') as f:
        html = f.read()

    # Apply same dark mode classes
    html = html.replace('bg-secondary', 'bg-[#141414]')
    html = html.replace('text-gray-800', 'text-gray-100')
    html = html.replace('text-gray-900', 'text-white')
    html = html.replace('text-primary', 'text-white')
    html = html.replace('text-gray-500', 'text-gray-400')
    html = html.replace('text-gray-600', 'text-gray-300')
    html = html.replace('bg-[#F3F3F3]', 'bg-[#1A1A1A]')
    html = html.replace('bg-white', 'bg-[#1A1A1A]')
    
    with open(file, 'w') as f:
        f.write(html)
print("All pages converted to dark mode.")
