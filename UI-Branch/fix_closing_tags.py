import glob
import re

for file in glob.glob('*.html'):
    with open(file, 'r') as f:
        content = f.read()

    # Find where <a href="#" class="btn-order... "> happens, and replace the next </button> with </a>
    # A simple way is to use regex with DOTALL to find Order Now\s*</button> and replace with Order Now\n</a>
    
    content = re.sub(r'(Order Now\s*)</button>', r'\1</a>', content)
    
    # Also for "Get Directions" in index.html, did we change that?
    # No, I didn't match btn-directions.
    # Let's also do btn-directions to be safe.
    content = re.sub(r'<button\s+(class="[^"]*btn-directions[^"]*")([^>]*)>', r'<a href="#" target="_blank" \1\2>', content)
    content = re.sub(r'(Get Directions\s*)</button>', r'\1</a>', content)
    
    # Also in menu.html, the header button says "Order <i..."
    content = re.sub(r'(Order\s*<i[^>]*></i>\s*)</button>', r'\1</a>', content)

    with open(file, 'w') as f:
        f.write(content)
print("Fixed closing tags.")
