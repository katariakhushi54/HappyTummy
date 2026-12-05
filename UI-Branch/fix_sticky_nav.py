import re
import glob

# Files to patch
files = ['index.html', 'menu.html', 'about.html', 'visit.html']

for file in files:
    with open(file, 'r') as f:
        content = f.read()

    # Find the nav block
    # It looks like: <nav class="w-full px-6 md:px-12 py-6 flex justify-between items-center relative z-[100] pointer-events-auto nav-reveal">
    # We will change `relative` to `fixed top-0 left-0 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5`
    
    # We need to change py-6 to py-4 or py-5 to make it slightly slimmer when sticky.
    # And we MUST add padding to the hero content so it doesn't get hidden behind the fixed nav.
    
    content = content.replace(
        'w-full px-6 md:px-12 py-6 flex justify-between items-center relative z-[100] pointer-events-auto nav-reveal',
        'fixed top-0 left-0 w-full px-6 md:px-12 py-4 flex justify-between items-center z-[100] pointer-events-auto nav-reveal bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 transition-all'
    )
    
    # Now fix the padding of the hero container right below it.
    # index.html has: <div class="flex-1 flex flex-col justify-center relative z-[100] pointer-events-auto px-6 md:px-12 w-full pt-12 pb-24">
    # menu.html has: <div class="max-w-2xl text-center relative z-20 pt-10">
    # about.html has: <div class="flex-1 flex flex-col justify-center px-6 md:px-12 w-full z-10 pt-12 pb-24 text-center">
    # visit.html has: <div class="flex-1 flex flex-col justify-center px-6 md:px-12 w-full z-10 pt-12 pb-24 text-center">
    
    content = content.replace('pt-12 pb-24', 'pt-28 pb-24')
    content = content.replace('pt-10', 'pt-28')

    with open(file, 'w') as f:
        f.write(content)

print("Navbar made sticky across pages.")
