with open('visit.html', 'r') as f:
    content = f.read()

# 1. Update the parent grid
content = content.replace(
    'grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-200 features-row',
    'grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4 md:gap-4 md:divide-x divide-gray-200 features-row mt-4 md:mt-0'
)

# 2. Update the children padding
content = content.replace(
    'px-6 py-6 md:py-0 feature-group',
    'px-2 py-2 md:px-6 md:py-0 feature-group'
)

# 3. Update the icon circles
content = content.replace(
    'icon-circle mb-5',
    'icon-circle mb-4 scale-90 md:scale-100'
)

with open('visit.html', 'w') as f:
    f.write(content)

print("Fixed visit.html features grid.")
