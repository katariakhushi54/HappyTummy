with open('visit.html', 'r') as f:
    content = f.read()

content = content.replace(
    'class="py-24 px-6 md:px-12 max-w-[1400px] mx-auto bg-secondary"',
    'class="py-12 md:py-24 px-6 md:px-12 max-w-[1400px] mx-auto bg-secondary"'
)

content = content.replace(
    'class="py-16 px-6 md:px-12 max-w-[1400px] mx-auto bg-secondary border-t border-gray-200"',
    'class="py-12 md:py-16 px-6 md:px-12 max-w-[1400px] mx-auto bg-secondary border-t border-gray-200"'
)

with open('visit.html', 'w') as f:
    f.write(content)

print("Fixed visit.html spacing.")
