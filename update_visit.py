with open('UI-Branch/index.html', 'r') as f:
    html = f.read()

# Fix index.html Visit text
html = html.replace(
    "We're located right in the heart of Greater Noida West, just a short walk from Galaxy Diamond Plaza.",
    "We're located at Shop UGC-25, Galaxy Diamond Plaza, Sector 4, Gaur City 1."
)
with open('UI-Branch/index.html', 'w') as f:
    f.write(html)


with open('UI-Branch/visit.html', 'r') as f:
    html = f.read()

# Fix visit.html SEO & text
html = html.replace("Near Galaxy Diamond Plaza, Greater Noida West.", "Shop UGC-25, Galaxy Diamond Plaza, Gaur City 1.")
html = html.replace("Near Galaxy Diamond Plaza", "Shop UGC-25, Galaxy Diamond Plaza")
html = html.replace("near Galaxy Diamond Plaza", "inside Galaxy Diamond Plaza")
html = html.replace("Greater Noida West, Ghaziabad", "Sector 4, Gaur City 1, Greater Noida")
html = html.replace("Close to Galaxy Diamond Plaza and", "Located inside Galaxy Diamond Plaza off")

# Operating hours!
html = html.replace("11:00 AM - 10:30 PM", "11:00 AM - 3:00 AM")
html = html.replace("11:00 AM - 11:30 PM", "11:00 AM - 3:00 AM")
html = html.replace("9:00 AM - 11:30 PM", "11:00 AM - 3:00 AM")
html = html.replace("9:00 AM - 10:30 PM", "11:00 AM - 3:00 AM")

with open('UI-Branch/visit.html', 'w') as f:
    f.write(html)

print("Visit section updated.")
