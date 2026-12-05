import glob
import re

html_files = glob.glob('*.html')

unified_footer = """    <!-- FOOTER -->
    <footer class="bg-[#050505] text-white pt-16 pb-12 px-6 md:px-12 border-t border-[#222]">
        <div class="max-w-[1400px] mx-auto">
            <!-- Top Row -->
            <div class="flex flex-col md:flex-row justify-between items-center md:items-end gap-10 mb-16 text-center md:text-left">
                
                <!-- Logo & Brand -->
                <div class="flex flex-col items-center md:items-start">
                    <div class="flex items-center gap-2 mb-2">
                        <span class="font-sans font-bold text-3xl tracking-tight">Crave Wala Bite</span>
                    </div>
                    <span class="text-[10px] tracking-[0.25em] text-gray-500 font-bold uppercase mt-1">Good Food. Better Mood.</span>
                </div>

                <!-- Action Links -->
                <div class="flex flex-col md:flex-row items-center gap-6 md:gap-10 w-full md:w-auto">
                    <div class="flex flex-wrap justify-center items-center gap-6 md:gap-10">
                        <a href="index.html" class="font-sans font-bold text-[14px] md:text-[15px] text-gray-400 hover:text-white transition-colors cursor-pointer">Home</a>
                        <a href="menu.html" class="font-sans font-bold text-[14px] md:text-[15px] text-gray-400 hover:text-white transition-colors cursor-pointer">Menu</a>
                        <a href="about.html" class="font-sans font-bold text-[14px] md:text-[15px] text-gray-400 hover:text-white transition-colors cursor-pointer">About</a>
                        <a href="visit.html" class="font-sans font-bold text-[14px] md:text-[15px] text-gray-400 hover:text-white transition-colors cursor-pointer">Visit</a>
                    </div>
                    
                    <div class="flex items-center gap-4 md:gap-6 md:ml-4 md:pl-8 md:border-l border-[#333] pt-6 md:pt-0 w-full md:w-auto justify-center md:justify-start border-t md:border-t-0 mt-2 md:mt-0">
                        <a href="#" class="link-instagram text-gray-400 hover:text-white btn-joy p-2 hover:bg-[#1a1a1a] rounded-full cursor-pointer"><i class="ph ph-instagram-logo text-xl"></i></a>
                        <a href="#" class="link-whatsapp text-gray-400 hover:text-white btn-joy p-2 hover:bg-[#1a1a1a] rounded-full cursor-pointer"><i class="ph ph-whatsapp-logo text-xl"></i></a>
                    </div>
                </div>
            </div>

            <!-- Bottom Row -->
            <div class="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-[#1a1a1a] text-[13px] font-medium text-gray-500 text-center md:text-left">
                <p>&copy; 2024 Crave Wala Bite. All rights reserved.</p>
                <div class="flex items-center gap-2 text-gray-400 justify-center">
                    <i class="ph-fill ph-map-pin text-sm text-gray-500"></i>
                    <span>Galaxy Diamond Plaza, Greater Noida West</span>
                </div>
                <a href="legal.html" class="hover:text-white transition-colors">Privacy & Terms</a>
            </div>
        </div>
    </footer>"""

for file in html_files:
    with open(file, 'r') as f:
        content = f.read()
    
    # Replace anything from <footer to </footer>
    content = re.sub(r'<footer.*?</footer>', unified_footer, content, flags=re.DOTALL)
    
    with open(file, 'w') as f:
        f.write(content)

print("Unified and fixed footers across all files.")
