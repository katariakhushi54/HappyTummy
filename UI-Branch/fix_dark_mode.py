with open('index.html', 'r') as f:
    html = f.read()

# Fix body text color
html = html.replace('text-gray-800', 'text-gray-100')

# Fix headings that were primary (black) but are now on black background
html = html.replace('text-primary', 'text-white')

# Fix paragraph text that was gray-500/600 on light bg
html = html.replace('text-gray-500', 'text-gray-400')
html = html.replace('text-gray-600', 'text-gray-300')

# Fix bento grid cards (were bg-[#F3F3F3] or bg-white)
html = html.replace('bg-[#F3F3F3]', 'bg-[#1A1A1A]')
html = html.replace('bg-white', 'bg-[#1A1A1A]')
html = html.replace('bg-primary text-white', 'bg-primary') # Prevent double classes if I messed it up

with open('index.html', 'w') as f:
    f.write(html)
print("Dark mode fixed.")
