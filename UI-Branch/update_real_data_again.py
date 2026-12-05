import glob

# Real Data
REAL_PHONE = "+919266347430"
REAL_PHONE_FORMATTED = "+91 92663 47430"
REAL_ADDRESS_SHORT = "Shop UGC-25, Galaxy Diamond Plaza"
REAL_ADDRESS_LONG = "Shop UGC-25, Galaxy Diamond Plaza, Sector 4, Gaur City 1, Greater Noida, 201009 (Opp. Rajhans Cinemas)"
REAL_MAPS_LINK = "https://maps.app.goo.gl/2YqWtocaEK4ckKJp6"

# Files to update
files = glob.glob("UI-Branch/*.html") + ["UI-Branch/business.js"]

for file in files:
    with open(file, 'r') as f:
        content = f.read()

    # Update Phone numbers
    content = content.replace("tel:+918931849467", f"tel:{REAL_PHONE}")
    content = content.replace("+91-89318-49467", f"+91-92663-47430")
    
    # Update Maps links
    content = content.replace('href="https://maps.google.com"', f'href="{REAL_MAPS_LINK}"')
    content = content.replace('href="#" target="_blank" class="btn-directions', f'href="{REAL_MAPS_LINK}" target="_blank" class="btn-directions')

    with open(file, 'w') as f:
        f.write(content)

# Specifically update visit.html for the address block
with open('UI-Branch/visit.html', 'r') as f:
    visit = f.read()

visit = visit.replace("Near Galaxy Diamond Plaza,<br>Greater Noida West,<br>Ghaziabad, Uttar Pradesh", "Shop UGC-25, Galaxy Diamond Plaza,<br>Sector 4, Gaur City 1,<br>Greater Noida, 201009")
with open('UI-Branch/visit.html', 'w') as f:
    f.write(visit)

print("Real data re-applied successfully.")
