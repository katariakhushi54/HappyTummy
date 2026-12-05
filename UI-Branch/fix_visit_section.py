import re

with open('index.html', 'r') as f:
    content = f.read()

# We want to replace the entire <section id="visit"> ... </section> block.
visit_regex = re.compile(r'<section id="visit".*?</section>', re.DOTALL)

clean_visit_html = """<section id="visit" class="w-full bg-[#0a0a0a] text-white overflow-hidden visit-section py-20 px-6 md:px-12">
        <div class="max-w-[1400px] mx-auto relative rounded-3xl overflow-hidden border border-bordercolor shadow-2xl flex flex-col md:flex-row min-h-[500px]">
            
            <!-- Left Content Block -->
            <div class="w-full md:w-[45%] bg-[#111] z-10 flex flex-col justify-center p-10 md:p-16 relative visit-content">
                <!-- Fade out mask for text readability over image edge -->
                <div class="hidden md:block absolute top-0 -right-24 w-24 h-full bg-gradient-to-r from-[#111] to-transparent pointer-events-none"></div>
                
                <span class="text-[11px] font-bold tracking-[0.3em] text-gray-400 mb-4 uppercase block">Visit Us</span>
                
                <h2 class="font-sans font-bold text-4xl lg:text-[42px] leading-[1.05] tracking-tight mb-6 max-w-sm">
                    Drop by to cure your cravings.
                </h2>
                
                <p class="text-gray-400 text-[15px] leading-relaxed mb-10 max-w-sm font-medium">
                    We're located right in the heart of Greater Noida West, just a short walk from Galaxy Diamond Plaza.
                </p>
                
                <a href="#" target="_blank" class="btn-directions bg-accent text-[#0a0a0a] px-6 py-2.5 rounded font-sans font-bold text-sm flex items-center gap-2 w-fit btn-joy shadow-[0_0_20px_rgba(255,184,0,0.3)] hover:shadow-[0_0_30px_rgba(255,184,0,0.5)]">
                    <i class="ph-fill ph-map-pin text-lg"></i>
                    Get Directions
                </a>
            </div>
            
            <!-- Right Image Block -->
            <div class="w-full md:w-[55%] relative h-[400px] md:h-auto overflow-hidden">
                <img src="our-space.webp" class="visit-image w-full h-[130%] absolute -top-[15%] object-cover object-center" alt="Crave Wala Bite Location" loading="lazy">
            </div>
            
        </div>
    </section>"""

new_content = visit_regex.sub(clean_visit_html, content)

with open('index.html', 'w') as f:
    f.write(new_content)
    
print("Cleaned up the visit section.")
