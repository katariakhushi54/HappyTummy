with open('index.html', 'r') as f:
    content = f.read()

# 1. Revert flex direction
content = content.replace(
    'md:flex-row-reverse min-h-[500px]',
    'md:flex-row min-h-[500px]'
)

# 2. Revert gradient mask direction
content = content.replace(
    '-left-24 w-24 h-full bg-gradient-to-l from-[#111]',
    '-right-24 w-24 h-full bg-gradient-to-r from-[#111]'
)

with open('index.html', 'w') as f:
    f.write(content)

print("Reverted visit layout.")
