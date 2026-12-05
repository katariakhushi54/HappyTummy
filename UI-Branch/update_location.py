import glob

# Update HTML files
for file in glob.glob('*.html'):
    with open(file, 'r') as f:
        content = f.read()
    
    content = content.replace("ABES EC", "Galaxy Diamond Plaza")
    content = content.replace("ABES Engineering College", "Galaxy Diamond Plaza")
    content = content.replace("Crossing Republik", "Greater Noida West")
    
    with open(file, 'w') as f:
        f.write(content)

# Update business.js
with open('business.js', 'r') as f:
    content = f.read()

content = content.replace("ABES+Engineering+College+Crossing+Republik+Ghaziabad", "Galaxy+Diamond+Plaza+Greater+Noida+West")

with open('business.js', 'w') as f:
    f.write(content)

print("Updated location details.")
