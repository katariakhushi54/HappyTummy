import re
import glob

files = ['about.html', 'visit.html']

for file in files:
    with open(file, 'r') as f:
        content = f.read()

    # 1. Remove all <br> tags inside the features grid paragraphs
    # The paragraphs have class="text-gray-500 text-sm font-medium leading-relaxed"
    # Or text-[12px] or whatever. We'll just strip <br> globally in these files since there shouldn't be hardcoded brs.
    content = content.replace('<br>', ' ')
    content = content.replace('<br/>', ' ')

    # 2. Make the h3 smaller on mobile
    content = content.replace(
        'font-sans font-bold text-lg mb-2',
        'font-sans font-bold text-[15px] md:text-lg leading-tight mb-2 max-w-[130px] md:max-w-none'
    )
    
    # 3. Make the paragraph slightly smaller on mobile and increase line height for readability
    content = content.replace(
        'text-gray-500 text-sm font-medium leading-relaxed',
        'text-gray-500 text-[12px] md:text-sm font-medium leading-snug md:leading-relaxed px-1 md:px-0'
    )

    with open(file, 'w') as f:
        f.write(content)

print("Fixed grid text wrapping and sizing.")
