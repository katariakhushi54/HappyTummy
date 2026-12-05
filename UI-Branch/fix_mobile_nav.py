import re
import glob

files = ['index.html', 'menu.html', 'about.html', 'visit.html']

for file in files:
    with open(file, 'r') as f:
        content = f.read()

    # The current string:
    # fixed top-0 left-0 w-full px-6 md:px-12 py-4 flex justify-between items-center z-[100] pointer-events-auto nav-reveal bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 transition-all
    
    # We want:
    # absolute md:fixed top-0 left-0 w-full px-6 md:px-12 py-4 flex justify-between items-center z-[100] pointer-events-auto nav-reveal bg-transparent md:bg-[#0a0a0a]/80 md:backdrop-blur-xl border-b border-transparent md:border-white/5 transition-all
    
    old_nav = 'fixed top-0 left-0 w-full px-6 md:px-12 py-4 flex justify-between items-center z-[100] pointer-events-auto nav-reveal bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 transition-all'
    new_nav = 'absolute md:fixed top-0 left-0 w-full px-6 md:px-12 py-4 flex justify-between items-center z-[100] pointer-events-auto nav-reveal bg-transparent md:bg-[#0a0a0a]/80 md:backdrop-blur-xl border-b border-transparent md:border-white/5 transition-all'
    
    content = content.replace(old_nav, new_nav)

    with open(file, 'w') as f:
        f.write(content)

print("Navbar made non-sticky on mobile.")
