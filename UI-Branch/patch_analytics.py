import glob

html_files = glob.glob('*.html')

ga_script = """
    <!-- Google tag (gtag.js) Placeholder -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
"""

for file in html_files:
    with open(file, 'r') as f:
        content = f.read()
    
    if 'googletagmanager' not in content:
        content = content.replace('</head>', ga_script + '</head>')
    
    with open(file, 'w') as f:
        f.write(content)
print("Injected GA scripts successfully.")
