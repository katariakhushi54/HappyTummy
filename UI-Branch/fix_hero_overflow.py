import re
import glob

files = glob.glob('*.html')

for file in files:
    with open(file, 'r') as f:
        content = f.read()

    # 1. Fix hero section strict heights so they can grow on mobile
    content = content.replace('h-[55vh] flex flex-col', 'min-h-[55vh] flex flex-col')
    content = content.replace('h-[65vh] flex flex-col', 'min-h-[65vh] flex flex-col')

    # 2. Fix the navbar "Order Now" button to just say "Order" on mobile
    content = content.replace(
        '<i class="ph ph-shopping-bag text-lg"></i>\n                Order Now',
        '<i class="ph ph-shopping-bag text-lg"></i>\n                <span class="md:hidden">Order</span><span class="hidden md:inline">Order Now</span>'
    )
    
    with open(file, 'w') as f:
        f.write(content)

print("Fixed overflow and button width.")
