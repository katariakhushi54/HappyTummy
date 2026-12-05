import re
import glob

files = ['index.html', 'menu.html', 'about.html', 'visit.html', 'legal.html']

for file in files:
    with open(file, 'r') as f:
        content = f.read()

    # The block we want to replace:
    # <div class="flex flex-wrap justify-center items-center gap-6 md:gap-10">
    #     <a href="index.html" class="font-sans font-bold text-[14px] md:text-[15px] text-gray-400 hover:text-white transition-colors cursor-pointer">Home</a>
    #     <a href="menu.html" class="font-sans font-bold text-[14px] md:text-[15px] text-gray-400 hover:text-white transition-colors cursor-pointer">Menu</a>
    #     <a href="about.html" class="font-sans font-bold text-[14px] md:text-[15px] text-gray-400 hover:text-white transition-colors cursor-pointer">About</a>
    #     <a href="visit.html" class="font-sans font-bold text-[14px] md:text-[15px] text-gray-400 hover:text-white transition-colors cursor-pointer">Visit</a>
    # </div>
    
    # We will use regex to capture the exact block since it might have slight variations (like formatting).
    pattern = re.compile(r'<div class="flex flex-wrap justify-center items-center gap-6 md:gap-10">\s*<a href="index.html".*?Home</a>\s*<a href="menu.html".*?Menu</a>\s*<a href="about.html".*?About</a>\s*<a href="visit.html".*?Visit</a>\s*</div>', re.DOTALL)
    
    new_html = """<div class="flex flex-wrap justify-center items-center gap-6 md:gap-10">
                        <a href="#" class="btn-directions flex items-center gap-2 font-sans font-bold text-[13px] md:text-[14px] text-gray-400 hover:text-white transition-colors cursor-pointer uppercase tracking-wider">
                            <i class="ph ph-map-pin text-lg"></i> Directions
                        </a>
                        <a href="tel:+918931849467" class="flex items-center gap-2 font-sans font-bold text-[13px] md:text-[14px] text-gray-400 hover:text-white transition-colors cursor-pointer uppercase tracking-wider">
                            <i class="ph ph-phone text-lg"></i> Call Us
                        </a>
                        <a href="mailto:cravewalabite@gmail.com" class="flex items-center gap-2 font-sans font-bold text-[13px] md:text-[14px] text-gray-400 hover:text-white transition-colors cursor-pointer uppercase tracking-wider">
                            <i class="ph ph-envelope text-lg"></i> Email Us
                        </a>
                    </div>"""
    
    content = pattern.sub(new_html, content)
    
    with open(file, 'w') as f:
        f.write(content)

print("Updated footer across all pages.")
