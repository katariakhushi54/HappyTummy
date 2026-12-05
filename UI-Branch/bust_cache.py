import glob
import time

timestamp = int(time.time())

for file in glob.glob('*.html'):
    with open(file, 'r') as f:
        content = f.read()
    
    # Replace business.js with cache busted version
    import re
    content = re.sub(r'src="business\.js(\?v=[0-9]+)?"', f'src="business.js?v={timestamp}"', content)
    content = re.sub(r'src="menuData\.js(\?v=[0-9]+)?"', f'src="menuData.js?v={timestamp}"', content)
    
    with open(file, 'w') as f:
        f.write(content)

print("Added cache buster.")
