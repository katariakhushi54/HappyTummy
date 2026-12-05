with open('index.html', 'r') as f:
    content = f.read()

# 1. Fix the background image framing on mobile
# We will use a media query or simply change the default background position.
# Actually, `background-position: 80% center;` is great for both desktop and mobile if the food is on the right!
content = content.replace(
    'background-position: center;',
    'background-position: 75% center;'
)

# 2. Hide tags on mobile
content = content.replace(
    '<div class="flex items-center gap-3 text-[11px] font-bold tracking-[0.25em] text-gray-300 mb-6 uppercase tag-reveal">',
    '<div class="hidden md:flex items-center gap-3 text-[11px] font-bold tracking-[0.25em] text-gray-300 mb-6 uppercase tag-reveal">'
)

# 3. Hide paragraph on mobile
content = content.replace(
    '<p class="text-gray-300 text-lg leading-relaxed mb-8 md:mb-12 max-w-md p-reveal">',
    '<p class="hidden md:block text-gray-300 text-lg leading-relaxed mb-12 max-w-md p-reveal">'
)

# 4. Tweak the subhead margin to bring buttons closer on mobile
content = content.replace(
    '<h2 class="font-sans font-medium text-2xl md:text-[28px] text-gray-200 mb-6 sub-reveal tracking-tight">',
    '<h2 class="font-sans font-medium text-2xl md:text-[28px] text-gray-200 mb-10 md:mb-6 sub-reveal tracking-tight">'
)

with open('index.html', 'w') as f:
    f.write(content)

print("Fixed mobile hero.")
