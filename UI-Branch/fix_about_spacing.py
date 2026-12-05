with open('about.html', 'r') as f:
    content = f.read()

# Fix Our Story section padding
content = content.replace(
    'class="py-24 px-6 md:px-12 max-w-[1400px] mx-auto bg-secondary"',
    'class="py-12 md:py-24 px-6 md:px-12 max-w-[1400px] mx-auto bg-secondary"'
)

# Fix Features Row padding
content = content.replace(
    'class="py-16 px-6 md:px-12 max-w-[1400px] mx-auto bg-secondary border-t border-gray-200"',
    'class="py-12 md:py-16 px-6 md:px-12 max-w-[1400px] mx-auto bg-secondary border-t border-gray-200"'
)

# Also fix the gap between text and image in Our Story on mobile
content = content.replace(
    'class="flex flex-col md:flex-row items-center gap-16 md:gap-24"',
    'class="flex flex-col md:flex-row items-center gap-12 md:gap-24"'
)

with open('about.html', 'w') as f:
    f.write(content)

print("Fixed about.html mobile spacing.")
