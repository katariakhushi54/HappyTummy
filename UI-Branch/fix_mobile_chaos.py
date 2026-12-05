import re
import glob

files = glob.glob('*.html')

for file in files:
    with open(file, 'r') as f:
        content = f.read()

    # 1. Fix hero padding to pt-36 on mobile, pt-32 on desktop to clear the badge and navbar
    content = re.sub(r'pt-28 pb-24', r'pt-36 md:pt-32 pb-24', content)
    content = re.sub(r'pt-4 pb-12', r'pt-36 md:pt-32 pb-12', content)
    content = re.sub(r'z-20 pt-28', r'z-20 pt-36 md:pt-32', content)

    # 2. Fix the navbar order button to not wrap/squish
    # We look for the exact button string in the nav.
    # Note: text color varies (text-primary vs text-[#0a0a0a])
    
    # We replace: px-6 py-2.5 rounded font-sans font-bold text-sm flex items-center gap-2
    # with: px-3 py-2 md:px-6 md:py-2.5 rounded font-sans font-bold text-xs md:text-sm flex items-center gap-1.5 md:gap-2 whitespace-nowrap shrink-0
    
    content = content.replace(
        'px-6 py-2.5 rounded font-sans font-bold text-sm flex items-center gap-2',
        'px-3 py-2 md:px-6 md:py-2.5 rounded font-sans font-bold text-[11px] md:text-sm flex items-center gap-1 md:gap-2 whitespace-nowrap shrink-0'
    )
    
    with open(file, 'w') as f:
        f.write(content)

# 3. Fix the badge position in business.js to top-[75px] md:top-[90px]
with open('business.js', 'r') as f:
    js_content = f.read()

js_content = js_content.replace('top-[90px]', 'top-[75px] md:top-[90px]')

with open('business.js', 'w') as f:
    f.write(js_content)

print("Fixed mobile chaos.")
