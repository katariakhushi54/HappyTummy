import glob
import re

html_files = glob.glob('*.html')

for file in html_files:
    with open(file, 'r') as f:
        content = f.read()
    
    # We will use regex to find <button class="[anything]btn-order[anything]"> ... </button>
    # and convert it to <a href="#" class="\1"> ... </a>
    
    # 1. Replace opening tag
    content = re.sub(r'<button\s+(class="[^"]*btn-order[^"]*")([^>]*)>', r'<a href="#" \1\2>', content)
    
    # 2. Since we can't easily regex matching closing tags without a full parser, we will do a targeted string replacement for the known buttons.
    # Actually, we can just replace </button> with </a> if we know there are no other buttons!
    # Wait, there are filter buttons on the menu page!
    
    with open(file, 'w') as f:
        f.write(content)

# We need a safer way to close the tag.
