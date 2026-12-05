const BusinessConfig = {
    name: "Crave Wala Bite",
    phone: "+919266347430",
    phoneDisplay: "+91 92663 47430",
    secondaryPhone: "+918931849467",
    whatsappText: "Hi Crave Wala Bite, I'd like to place an order.",
    mapsUrl: "https://maps.app.goo.gl/2YqWtocaEK4ckKJp6",
    instagramUrl: "https://instagram.com/cravewalabite",
    email: "cravewalabite@gmail.com",
    zomatoUrl: "https://www.zomato.com/ncr/crave-wala-bite-sector-16b-noida/order",
    swiggyUrl: "https://www.swiggy.com/city/noida/crave-wala-bite-sector-16b-greater-noida-west-rest1065987"
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Populate Links Dynamically (Order, Maps, Socials)
    const whatsappUrl = `https://wa.me/${BusinessConfig.phone.replace('+', '')}?text=${encodeURIComponent(BusinessConfig.whatsappText)}`;
    
    document.querySelectorAll('.btn-order').forEach(btn => {
        btn.href = whatsappUrl;
        btn.target = "_blank";
        if(btn.tagName === "BUTTON") {
            btn.onclick = () => window.open(whatsappUrl, '_blank');
        }
    });

    document.querySelectorAll('.btn-directions').forEach(btn => {
        if(btn.tagName === "A") btn.href = BusinessConfig.mapsUrl;
        else btn.onclick = () => window.open(BusinessConfig.mapsUrl, '_blank');
    });

    document.querySelectorAll('.link-instagram').forEach(btn => {
        btn.href = BusinessConfig.instagramUrl;
        btn.target = "_blank";
    });

    document.querySelectorAll('.link-whatsapp').forEach(btn => {
        btn.href = whatsappUrl;
        btn.target = "_blank";
    });

    document.querySelectorAll('.link-zomato').forEach(btn => {
        btn.href = BusinessConfig.zomatoUrl;
        btn.target = "_blank";
    });

    document.querySelectorAll('.link-swiggy').forEach(btn => {
        btn.href = BusinessConfig.swiggyUrl;
        btn.target = "_blank";
    });

    // 2. Mobile Action Bar (Sticky Bottom Navigation)
    const mobileBar = document.createElement('div');
    mobileBar.className = 'md:hidden fixed bottom-0 left-0 w-full bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-[#222] z-[100] flex justify-between items-center px-2 py-1 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.5)]';
    
    // Determine active path to highlight the correct icon
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    const getNavClass = (path) => {
        return currentPath === path ? 'text-white' : 'text-gray-500 hover:text-gray-300';
    };
    
    const getIconStyle = (path) => {
        return currentPath === path ? 'ph-fill text-accent' : 'ph';
    };

    mobileBar.innerHTML = `
        <a href="index.html" class="flex-1 flex flex-col items-center justify-center py-2 transition-colors ${getNavClass('index.html')}">
            <i class="${getIconStyle('index.html')} ph-house text-xl mb-1"></i>
            <span class="text-[9px] font-bold uppercase tracking-wider">Home</span>
        </a>
        <a href="menu.html" class="flex-1 flex flex-col items-center justify-center py-2 transition-colors ${getNavClass('menu.html')}">
            <i class="${getIconStyle('menu.html')} ph-book-open text-xl mb-1"></i>
            <span class="text-[9px] font-bold uppercase tracking-wider">Menu</span>
        </a>
        <a href="about.html" class="flex-1 flex flex-col items-center justify-center py-2 transition-colors ${getNavClass('about.html')}">
            <i class="${getIconStyle('about.html')} ph-info text-xl mb-1"></i>
            <span class="text-[9px] font-bold uppercase tracking-wider">About</span>
        </a>
        <a href="visit.html" class="flex-1 flex flex-col items-center justify-center py-2 transition-colors ${getNavClass('visit.html')}">
            <i class="${getIconStyle('visit.html')} ph-map-pin text-xl mb-1"></i>
            <span class="text-[9px] font-bold uppercase tracking-wider">Visit</span>
        </a>
    `;
    document.body.appendChild(mobileBar);
    
    // Add padding to body so mobile bar doesn't overlap content
    const style = document.createElement('style');
    style.innerHTML = `@media (max-width: 768px) { body { padding-bottom: 70px; } }`;
    document.head.appendChild(style);
});

// ==========================================
// ANALYTICS INTEGRATION (GA4)
// ==========================================
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';

window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', GA_MEASUREMENT_ID);

window.trackEvent = function(eventName, params = {}) {
    console.log(`[Analytics] Event Triggered: ${eventName}`, params);
    gtag('event', eventName, params);
};

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.btn-order').forEach(btn => {
        btn.addEventListener('click', () => {
            trackEvent('order_click', {
                method: 'whatsapp',
                page: window.location.pathname
            });
        });
    });

    document.querySelectorAll('.btn-directions').forEach(btn => {
        btn.addEventListener('click', () => {
            trackEvent('directions_click', {
                destination: 'google_maps',
                page: window.location.pathname
            });
        });
    });

    document.querySelectorAll('.link-whatsapp').forEach(btn => {
        btn.addEventListener('click', () => {
            trackEvent('whatsapp_click', {
                location: 'footer_or_bar',
                page: window.location.pathname
            });
        });
    });

    document.querySelectorAll('.link-instagram').forEach(btn => {
        btn.addEventListener('click', () => {
            trackEvent('instagram_click', {
                page: window.location.pathname
            });
        });
    });

    document.querySelectorAll('a[href^="tel:"]').forEach(btn => {
        btn.addEventListener('click', () => {
            trackEvent('call_click', {
                page: window.location.pathname
            });
        });
    });
    
    document.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', (e) => {
            trackEvent('menu_filter_click', {
                category: e.target.innerText
            });
        });
    });
});
