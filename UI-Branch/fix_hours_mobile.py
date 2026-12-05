with open('visit.html', 'r') as f:
    content = f.read()

# Replace the specific div wrapper to center everything on mobile
content = content.replace(
    '<div class="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-24 py-20 hours-text">',
    '<div class="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left justify-center px-8 md:px-24 py-20 hours-text">'
)

with open('visit.html', 'w') as f:
    f.write(content)

print("Fixed mobile centering for Hours section.")
