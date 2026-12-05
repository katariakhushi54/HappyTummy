(function () {
    'use strict';

    const THEME_OPTIONS = [
        { value: 'theme-falafel', label: 'Botanical Emerald' },
        { value: 'theme-mexican', label: 'Smoked Jalapeno Olive' },
        { value: 'theme-paneer', label: 'Cardamom Turmeric Moss' },
        { value: 'theme-dhokla', label: 'Coriander Mustard Herb' },
        { value: 'theme-paratha', label: 'Roasted Methi Olive' },
        { value: 'theme-chocolate', label: 'Deep Forest Cacao' },
        { value: 'theme-chilla', label: 'Fresh Curry-Leaf Emerald' },
        { value: 'theme-ragi', label: 'Mulberry Thyme Spruce' }
    ];

    const state = {
        content: null,
        sanity: { configured: false, projectId: '', dataset: 'production' },
        source: 'local',
        activeTab: 'kitchen',
        dirty: false,
        expandedDishIds: new Set()
    };

    const loginView = document.getElementById('login-view');
    const studioView = document.getElementById('studio-view');
    const loginForm = document.getElementById('login-form');
    const passwordInput = document.getElementById('admin-password-input');
    const togglePwBtn = document.getElementById('toggle-password-btn');
    const loginError = document.getElementById('login-error');
    const loginSubmitBtn = document.getElementById('login-submit-btn');
    const syncPill = document.getElementById('sync-status-pill');
    const mobileSyncText = document.getElementById('mobile-sync-text');
    const saveBtn = document.getElementById('save-publish-btn');
    const mobileSaveBtn = document.getElementById('mobile-save-publish-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const panelsEl = document.getElementById('studio-panels');
    const toastEl = document.getElementById('admin-toast');
    const navTabs = Array.from(document.querySelectorAll('.nav-tab'));

    let toastTimer = null;
    function showToast(msg, isError = false) {
        toastEl.textContent = msg;
        toastEl.classList.toggle('is-error', isError);
        toastEl.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 3200);
    }

    function markDirty() {
        updateSyncStatus('Unsaved edits', true);
    }

    function updateSyncStatus(label, isDirty = false) {
        state.dirty = isDirty;
        if (syncPill) {
            syncPill.textContent = label;
            syncPill.classList.toggle('is-dirty', isDirty);
        }
        if (mobileSyncText) {
            mobileSyncText.textContent = label;
            mobileSyncText.classList.toggle('is-dirty', isDirty);
        }
    }

    async function apiFetch(url, options = {}) {
        const headers = new Headers(options.headers || {});
        headers.set('X-Requested-With', 'HappyTummyAdmin');
        const res = await fetch(url, {
            ...options,
            headers,
            credentials: 'same-origin'
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
            throw new Error(data.error || `Request failed (${res.status})`);
        }
        return data;
    }

    function resolvePreviewUrl(url) {
        if (!url) return '';
        if (url.startsWith('https://') || url.startsWith('http://') || url.startsWith('/')) {
            return url;
        }
        return `/new-design/${url}`;
    }

    // Safe DOM helper utilities
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function makeCard(title, subtitle, rightNode) {
        const card = el('section', 'cms-card');
        const head = el('div', 'cms-card-head');
        const left = el('div');
        left.appendChild(el('h2', 'cms-card-title', title));
        if (subtitle) left.appendChild(el('p', 'cms-card-sub', subtitle));
        head.appendChild(left);
        if (rightNode) head.appendChild(rightNode);
        card.appendChild(head);
        return card;
    }

    function makeField({ label, value, type = 'text', multiline = false, onChange }) {
        const wrap = el('div', 'field-block');
        const lbl = el('label', 'field-label', label);
        const input = document.createElement(multiline ? 'textarea' : 'input');
        if (!multiline) input.type = type;
        input.value = value ?? '';
        input.addEventListener('input', () => {
            const val = type === 'number' ? Number(input.value || 0) : input.value;
            onChange(val);
            markDirty();
        });
        wrap.append(lbl, input);
        return wrap;
    }

    function makeSelect({ label, value, options, onChange }) {
        const wrap = el('div', 'field-block');
        wrap.appendChild(el('label', 'field-label', label));
        const select = document.createElement('select');
        options.forEach((opt) => {
            const o = document.createElement('option');
            o.value = opt.value;
            o.textContent = opt.label;
            if (opt.value === value) o.selected = true;
            select.appendChild(o);
        });
        select.addEventListener('change', () => {
            onChange(select.value);
            markDirty();
        });
        wrap.appendChild(select);
        return wrap;
    }

    async function uploadBinaryImage(file, onUrlReady) {
        if (!file) return;
        const allowed = ['image/png', 'image/jpeg', 'image/webp'];
        if (!allowed.includes(file.type)) {
            showToast('Only PNG, JPG, or WebP images are allowed.', true);
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            showToast('Image must be 5 MB or smaller.', true);
            return;
        }
        try {
            showToast('Uploading image securely...');
            const buf = await file.arrayBuffer();
            const res = await apiFetch('/api/admin/upload-image', {
                method: 'POST',
                headers: { 'Content-Type': file.type },
                body: buf
            });
            onUrlReady(res.url);
            markDirty();
            showToast(res.storage === 'sanity' ? 'Uploaded to Sanity CDN!' : 'Image uploaded & ready!');
        } catch (err) {
            showToast(err.message, true);
        }
    }

    function renderKitchenTab() {
        const c = state.content;
        const brandCard = makeCard('Brand & Website Identity', 'Controls logo lockup, tagline, copyright & footer copy across all pages.');
        const g1 = el('div', 'grid-3');
        g1.append(
            makeField({ label: 'Brand Name', value: c.site.brandName, onChange: (v) => { c.site.brandName = v; } }),
            makeField({ label: 'Hero Navbar Subtext', value: c.site.brandSubtext, onChange: (v) => { c.site.brandSubtext = v; } }),
            makeField({ label: 'Homepage Featured Dish Count', type: 'number', value: c.site.homepageFeaturedLimit, onChange: (v) => { c.site.homepageFeaturedLimit = Math.max(1, Math.round(v)); } })
        );
        brandCard.append(
            g1,
            makeField({ label: 'Drawer Motto / Tagline', value: c.site.tagline, onChange: (v) => { c.site.tagline = v; } }),
            makeField({ label: 'Footer Brand Summary', value: c.site.footerDescription, multiline: true, onChange: (v) => { c.site.footerDescription = v; } }),
            makeField({ label: 'Footer Copyright Line', value: c.site.copyrightText, onChange: (v) => { c.site.copyrightText = v; } })
        );

        const timingCard = makeCard('Kitchen Operating Hours & Delivery Pricing', 'Live calculations in the shopping cart follow these numbers automatically.');
        const g2 = el('div', 'grid-2');
        g2.append(
            makeField({ label: 'Weekday Schedule Label', value: c.timingsAndDelivery.weekdayLabel, onChange: (v) => { c.timingsAndDelivery.weekdayLabel = v; } }),
            makeField({ label: 'Weekday Timings', value: c.timingsAndDelivery.weekdayHours, onChange: (v) => { c.timingsAndDelivery.weekdayHours = v; } }),
            makeField({ label: 'Weekend Schedule Label', value: c.timingsAndDelivery.weekendLabel, onChange: (v) => { c.timingsAndDelivery.weekendLabel = v; } }),
            makeField({ label: 'Weekend Timings', value: c.timingsAndDelivery.weekendHours, onChange: (v) => { c.timingsAndDelivery.weekendHours = v; } }),
            makeField({ label: 'Flat Delivery Fee (₹)', type: 'number', value: c.timingsAndDelivery.deliveryFeeAmount, onChange: (v) => { c.timingsAndDelivery.deliveryFeeAmount = Math.max(0, Math.round(v)); } }),
            makeField({ label: 'Free Delivery Above (₹)', type: 'number', value: c.timingsAndDelivery.freeDeliveryThreshold, onChange: (v) => { c.timingsAndDelivery.freeDeliveryThreshold = Math.max(0, Math.round(v)); } })
        );
        timingCard.append(
            g2,
            makeField({ label: 'Express Footer Highlight', value: c.timingsAndDelivery.expressBannerText, onChange: (v) => { c.timingsAndDelivery.expressBannerText = v; } }),
            makeField({ label: 'Short Express Summary (Drawer)', value: c.timingsAndDelivery.expressShortText, onChange: (v) => { c.timingsAndDelivery.expressShortText = v; } })
        );

        const contactCard = makeCard('Contact Details, Socials & Helpline Banner', 'Shown in footer & Policies Contact section.');
        const g3 = el('div', 'grid-3');
        g3.append(
            makeField({ label: 'Support Email', type: 'email', value: c.contact.supportEmail, onChange: (v) => { c.contact.supportEmail = v; } }),
            makeField({ label: 'Phone Display Text', value: c.contact.supportPhoneDisplay, onChange: (v) => { c.contact.supportPhoneDisplay = v; } }),
            makeField({ label: 'Phone Tel Link (+91...)', value: c.contact.supportPhoneHref, onChange: (v) => { c.contact.supportPhoneHref = v; } }),
            makeField({ label: 'Instagram URL', value: c.contact.instagramUrl, onChange: (v) => { c.contact.instagramUrl = v; } }),
            makeField({ label: 'Twitter / X URL', value: c.contact.twitterUrl, onChange: (v) => { c.contact.twitterUrl = v; } }),
            makeField({ label: 'WhatsApp URL', value: c.contact.whatsappUrl, onChange: (v) => { c.contact.whatsappUrl = v; } })
        );
        contactCard.append(
            g3,
            makeField({ label: 'Contact Section Heading', value: c.contact.contactHeading, onChange: (v) => { c.contact.contactHeading = v; } }),
            makeField({ label: 'Contact Section Description', value: c.contact.contactBody, multiline: true, onChange: (v) => { c.contact.contactBody = v; } }),
            makeField({ label: 'Schedule Box Note', value: c.contact.scheduleNote, multiline: true, onChange: (v) => { c.contact.scheduleNote = v; } })
        );

        panelsEl.append(brandCard, timingCard, contactCard);
    }

    function renderHeroTab() {
        const c = state.content;
        const heroCard = makeCard('Hero Section Copy', 'Controls the above-the-fold headline, pill, highlights, and primary CTA.');
        const hg1 = el('div', 'grid-2');
        hg1.append(
            makeField({ label: 'Top Badge Text', value: c.hero.pillText, onChange: (v) => { c.hero.pillText = v; } }),
            makeField({ label: 'CTA Button Label', value: c.hero.ctaLabel, onChange: (v) => { c.hero.ctaLabel = v; } }),
            makeField({ label: 'Headline Line 1', value: c.hero.titleLine1, onChange: (v) => { c.hero.titleLine1 = v; } }),
            makeField({ label: 'Headline Line 2 (Italic)', value: c.hero.titleLine2, onChange: (v) => { c.hero.titleLine2 = v; } })
        );
        const hg2 = el('div', 'grid-3');
        hg2.append(
            makeField({ label: 'Highlight 1', value: c.hero.feature1, onChange: (v) => { c.hero.feature1 = v; } }),
            makeField({ label: 'Highlight 2', value: c.hero.feature2, onChange: (v) => { c.hero.feature2 = v; } }),
            makeField({ label: 'Highlight 3', value: c.hero.feature3, onChange: (v) => { c.hero.feature3 = v; } })
        );
        heroCard.append(hg1, hg2);

        const promiseCard = makeCard('Clean Standards / Promise Timeline', 'Scroll-traced timeline standards on Desktop & Mobile.');
        const pg = el('div', 'grid-2');
        pg.append(
            makeField({ label: 'Section Eyebrow', value: c.promise.eyebrow, onChange: (v) => { c.promise.eyebrow = v; } }),
            makeField({ label: 'Headline Line 1', value: c.promise.headingLine1, onChange: (v) => { c.promise.headingLine1 = v; } }),
            makeField({ label: 'Line 2 Lead', value: c.promise.headingLine2Lead, onChange: (v) => { c.promise.headingLine2Lead = v; } }),
            makeField({ label: 'Line 2 Lime Accent', value: c.promise.headingLine2Accent, onChange: (v) => { c.promise.headingLine2Accent = v; } })
        );
        promiseCard.appendChild(pg);

        c.promise.steps.forEach((step, idx) => {
            const box = el('div', 'item-subcard');
            box.appendChild(el('div', 'subcard-bar', `Standard ${idx + 1}`));
            const row = el('div', 'grid-2');
            row.append(
                makeField({ label: 'Circle Code', value: step.code, onChange: (v) => { step.code = v; } }),
                makeField({ label: 'Standard Title', value: step.title, onChange: (v) => { step.title = v; } })
            );
            box.append(row, makeField({ label: 'Description', value: step.description, multiline: true, onChange: (v) => { step.description = v; } }));
            promiseCard.appendChild(box);
        });

        const menuCopyCard = makeCard('Menu Section Headings', 'Headings used on Homepage showcase & Dedicated Full Menu page.');
        const mg = el('div', 'grid-3');
        mg.append(
            makeField({ label: 'Home Menu Eyebrow', value: c.menuCopy.homeEyebrow, onChange: (v) => { c.menuCopy.homeEyebrow = v; } }),
            makeField({ label: 'Home Menu Heading', value: c.menuCopy.homeHeading, onChange: (v) => { c.menuCopy.homeHeading = v; } }),
            makeField({ label: 'Full Menu Button Text', value: c.menuCopy.showFullMenuLabel, onChange: (v) => { c.menuCopy.showFullMenuLabel = v; } }),
            makeField({ label: 'Full Page Eyebrow', value: c.menuCopy.fullPageEyebrow, onChange: (v) => { c.menuCopy.fullPageEyebrow = v; } }),
            makeField({ label: 'Full Page Heading', value: c.menuCopy.fullPageHeading, onChange: (v) => { c.menuCopy.fullPageHeading = v; } })
        );
        menuCopyCard.append(mg, makeField({ label: 'Full Menu Page Subtitle', value: c.menuCopy.fullPageSubtitle, multiline: true, onChange: (v) => { c.menuCopy.fullPageSubtitle = v; } }));

        panelsEl.append(heroCard, promiseCard, menuCopyCard);
    }

    function renderCategoriesTab() {
        const c = state.content;
        const addBtn = el('button', 'btn-outline', '+ Add Category');
        addBtn.type = 'button';
        addBtn.addEventListener('click', () => {
            c.categories.push({ id: `cat-${c.categories.length + 1}`, label: 'New Category' });
            markDirty();
            renderActivePanel();
        });

        const card = makeCard('Menu Filter Categories', 'Controls the filter tabs on both the Homepage Showcase and Full Menu page.', addBtn);

        c.categories.forEach((cat, idx) => {
            const box = el('div', 'item-subcard');
            const bar = el('div', 'subcard-bar');
            bar.appendChild(el('span', '', `Category ${idx + 1}`));
            if (c.categories.length > 1) {
                const del = el('button', 'btn-danger', 'Delete');
                del.type = 'button';
                del.addEventListener('click', () => {
                    c.categories.splice(idx, 1);
                    markDirty();
                    renderActivePanel();
                });
                bar.appendChild(del);
            }
            const grid = el('div', 'grid-2');
            grid.append(
                makeField({
                    label: 'Slug ID (lowercase, letters/hyphens)',
                    value: cat.id,
                    onChange: (v) => { cat.id = v.toLowerCase().replace(/[^a-z0-9-]/g, ''); }
                }),
                makeField({ label: 'Display Button Label', value: cat.label, onChange: (v) => { cat.label = v; } })
            );
            box.append(bar, grid);
            card.appendChild(box);
        });

        panelsEl.appendChild(card);
    }

    function renderDishesTab() {
        const c = state.content;
        const addBtn = el('button', 'btn-outline', '+ Add New Dish');
        addBtn.type = 'button';
        addBtn.addEventListener('click', () => {
            const defaultCat = c.categories[0]?.id || 'bowls';
            const newId = `dish-${Date.now().toString().slice(-5)}`;
            c.dishes.push({
                id: newId,
                name: 'New Signature Bowl',
                category: defaultCat,
                featured: false,
                prefix: 'CHEF SPECIAL',
                tag: 'Fresh • High Protein',
                badge: 'New',
                priceNum: 229,
                caloriesNum: 350,
                proteinGrams: 18,
                fatsGrams: 8,
                fiberGrams: 7,
                shortDesc: 'Freshly prepared whole-food dish made to order with cold-pressed oils.',
                desc: 'Freshly prepared whole-food dish crafted daily in our kitchen with zero seed oils and zero refined sugar.',
                themeClass: 'theme-falafel',
                bowlImage: 'assets/menu/falafel_salad.png',
                thumbImage: 'assets/menu/thumb_falafel_salad.png'
            });
            state.expandedDishIds.add(newId);
            markDirty();
            renderActivePanel();
        });

        const card = makeCard(
            `All Menu Dishes (${c.dishes.length})`,
            'Tap any dish row to edit price, macros, photos, category & description.',
            addBtn
        );

        const catOptions = c.categories.map((cat) => ({ value: cat.id, label: cat.label }));

        c.dishes.forEach((dish, idx) => {
            const isOpen = state.expandedDishIds.has(dish.id);
            const wrap = el('article', `dish-editor${isOpen ? ' is-open' : ''}`);

            const summaryBtn = el('button', 'dish-summary-btn');
            summaryBtn.type = 'button';
            summaryBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

            const summaryLeft = el('div', 'dish-summary-left');
            const summaryThumb = el('img', 'dish-summary-thumb');
            summaryThumb.src = resolvePreviewUrl(dish.bowlImage);
            summaryThumb.alt = '';

            const summaryText = el('div', 'dish-summary-text');
            const summaryTitle = el('span', 'dish-summary-title', `${idx + 1}. ${dish.name}`);
            const catLabel = c.categories.find((cat) => cat.id === dish.category)?.label || dish.category;
            const summaryMeta = el('span', 'dish-summary-meta', `₹${dish.priceNum} · ${dish.proteinGrams}g Protein · ${catLabel}`);
            summaryText.append(summaryTitle, summaryMeta);
            summaryLeft.append(summaryThumb, summaryText);

            const summaryRight = el('div', 'dish-summary-right');
            const featBadge = dish.featured ? el('span', 'dish-feat-pill', 'Featured') : null;
            if (featBadge) summaryRight.appendChild(featBadge);
            summaryRight.appendChild(el('span', 'dish-chevron', '▾'));

            summaryBtn.append(summaryLeft, summaryRight);
            summaryBtn.addEventListener('click', () => {
                const nowOpen = wrap.classList.toggle('is-open');
                summaryBtn.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
                if (nowOpen) state.expandedDishIds.add(dish.id);
                else state.expandedDishIds.delete(dish.id);
            });
            wrap.appendChild(summaryBtn);

            const body = el('div', 'dish-body');

            const toolbar = el('div', 'dish-toolbar');
            const featLbl = el('label', 'checkbox-row');
            const featCb = document.createElement('input');
            featCb.type = 'checkbox';
            featCb.checked = Boolean(dish.featured);
            featCb.addEventListener('change', () => {
                dish.featured = featCb.checked;
                markDirty();
                renderActivePanel();
            });
            featLbl.append(featCb, document.createTextNode('Featured on Homepage'));

            const orderCtrl = el('div', 'dish-order-actions');
            if (idx > 0) {
                const upBtn = el('button', 'btn-outline', '↑');
                upBtn.type = 'button';
                upBtn.setAttribute('aria-label', `Move ${dish.name} up`);
                upBtn.addEventListener('click', () => {
                    [c.dishes[idx - 1], c.dishes[idx]] = [c.dishes[idx], c.dishes[idx - 1]];
                    markDirty();
                    renderActivePanel();
                });
                orderCtrl.appendChild(upBtn);
            }
            if (idx < c.dishes.length - 1) {
                const dnBtn = el('button', 'btn-outline', '↓');
                dnBtn.type = 'button';
                dnBtn.setAttribute('aria-label', `Move ${dish.name} down`);
                dnBtn.addEventListener('click', () => {
                    [c.dishes[idx + 1], c.dishes[idx]] = [c.dishes[idx], c.dishes[idx + 1]];
                    markDirty();
                    renderActivePanel();
                });
                orderCtrl.appendChild(dnBtn);
            }
            if (c.dishes.length > 1) {
                const delBtn = el('button', 'btn-danger', 'Delete');
                delBtn.type = 'button';
                delBtn.addEventListener('click', () => {
                    state.expandedDishIds.delete(dish.id);
                    c.dishes.splice(idx, 1);
                    markDirty();
                    renderActivePanel();
                });
                orderCtrl.appendChild(delBtn);
            }
            toolbar.append(featLbl, orderCtrl);
            body.appendChild(toolbar);

            // Dish Image Upload Row
            const imgRow = el('div', 'dish-img-row');
            const imgPreview = el('img', 'dish-preview');
            imgPreview.src = resolvePreviewUrl(dish.bowlImage);
            imgPreview.alt = dish.name;

            const imgInfo = el('div', 'dish-img-fields');
            imgInfo.appendChild(makeField({
                label: 'Main Bowl Image Path or Uploaded URL',
                value: dish.bowlImage,
                onChange: (v) => {
                    dish.bowlImage = v;
                    const resolved = resolvePreviewUrl(v);
                    imgPreview.src = resolved;
                    summaryThumb.src = resolved;
                }
            }));
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/png,image/jpeg,image/webp';
            fileInput.className = 'hidden';
            fileInput.addEventListener('change', () => {
                const f = fileInput.files?.[0];
                if (f) {
                    uploadBinaryImage(f, (uploadedUrl) => {
                        dish.bowlImage = uploadedUrl;
                        dish.thumbImage = uploadedUrl;
                        renderActivePanel();
                    });
                }
            });
            const uploadBtn = el('button', 'btn-outline', 'Upload New Photo (PNG/JPG/WebP)');
            uploadBtn.type = 'button';
            uploadBtn.addEventListener('click', () => fileInput.click());
            imgInfo.append(uploadBtn, fileInput);
            imgRow.append(imgPreview, imgInfo);
            body.appendChild(imgRow);

            const basicGrid = el('div', 'grid-3');
            basicGrid.append(
                makeField({
                    label: 'Dish Name',
                    value: dish.name,
                    onChange: (v) => {
                        dish.name = v;
                        summaryTitle.textContent = `${idx + 1}. ${v}`;
                    }
                }),
                makeSelect({
                    label: 'Category',
                    value: dish.category,
                    options: catOptions,
                    onChange: (v) => {
                        dish.category = v;
                        const nextCatLabel = c.categories.find((cat) => cat.id === v)?.label || v;
                        summaryMeta.textContent = `₹${dish.priceNum} · ${dish.proteinGrams}g Protein · ${nextCatLabel}`;
                    }
                }),
                makeSelect({ label: 'Theme Palette', value: dish.themeClass, options: THEME_OPTIONS, onChange: (v) => { dish.themeClass = v; } }),
                makeField({ label: 'Dish Slug ID', value: dish.id, onChange: (v) => { dish.id = v.toLowerCase().replace(/[^a-z0-9-]/g, ''); } }),
                makeField({ label: 'Subtitle Prefix', value: dish.prefix, onChange: (v) => { dish.prefix = v; } }),
                makeField({ label: 'Badge Label', value: dish.badge, onChange: (v) => { dish.badge = v; } })
            );
            body.appendChild(basicGrid);

            const macroGrid = el('div', 'grid-macro');
            const refreshMeta = () => {
                const curCatLabel = c.categories.find((cat) => cat.id === dish.category)?.label || dish.category;
                summaryMeta.textContent = `₹${dish.priceNum} · ${dish.proteinGrams}g Protein · ${curCatLabel}`;
            };
            macroGrid.append(
                makeField({ label: 'Price (₹)', type: 'number', value: dish.priceNum, onChange: (v) => { dish.priceNum = Math.max(1, Math.round(v)); refreshMeta(); } }),
                makeField({ label: 'Calories (kcal)', type: 'number', value: dish.caloriesNum, onChange: (v) => { dish.caloriesNum = Math.max(0, Math.round(v)); } }),
                makeField({ label: 'Protein (g)', type: 'number', value: dish.proteinGrams, onChange: (v) => { dish.proteinGrams = Math.max(0, v); refreshMeta(); } }),
                makeField({ label: 'Fats (g)', type: 'number', value: dish.fatsGrams, onChange: (v) => { dish.fatsGrams = Math.max(0, v); } })
            );
            const extraGrid = el('div', 'grid-2');
            extraGrid.append(
                makeField({ label: 'Fiber (g)', type: 'number', value: dish.fiberGrams, onChange: (v) => { dish.fiberGrams = Math.max(0, v); } }),
                makeField({ label: 'Highlight Tag Line', value: dish.tag, onChange: (v) => { dish.tag = v; } })
            );
            body.append(macroGrid, extraGrid);

            body.append(
                makeField({ label: 'Short Card Summary', value: dish.shortDesc, onChange: (v) => { dish.shortDesc = v; } }),
                makeField({ label: 'Full Description', value: dish.desc, multiline: true, onChange: (v) => { dish.desc = v; } })
            );

            wrap.appendChild(body);
            card.appendChild(wrap);
        });

        panelsEl.appendChild(card);
    }

    function renderDocsTab() {
        const d = state.content.docs;
        const heroCard = makeCard('Policies Page Header', 'Top emerald banner of /new-design/policies.html.');
        heroCard.append(
            makeField({ label: 'Page Eyebrow', value: d.pageEyebrow, onChange: (v) => { d.pageEyebrow = v; } }),
            makeField({ label: 'Page Title', value: d.pageHeading, onChange: (v) => { d.pageHeading = v; } }),
            makeField({ label: 'Page Subtitle', value: d.pageSubtitle, multiline: true, onChange: (v) => { d.pageSubtitle = v; } })
        );

        const addFaqBtn = el('button', 'btn-outline', '+ Add FAQ');
        addFaqBtn.type = 'button';
        addFaqBtn.addEventListener('click', () => {
            d.faqs.push({ question: 'New question?', answer: 'Clear answer for your customers.' });
            markDirty();
            renderActivePanel();
        });
        const faqCard = makeCard('FAQs Accordion Items', 'Customer questions & kitchen answers.', addFaqBtn);
        faqCard.append(
            makeField({ label: 'FAQs Eyebrow', value: d.faqsEyebrow, onChange: (v) => { d.faqsEyebrow = v; } }),
            makeField({ label: 'FAQs Section Title', value: d.faqsHeading, onChange: (v) => { d.faqsHeading = v; } })
        );
        d.faqs.forEach((faq, idx) => {
            const box = el('div', 'item-subcard');
            const bar = el('div', 'subcard-bar');
            bar.appendChild(el('span', '', `FAQ ${idx + 1}`));
            if (d.faqs.length > 1) {
                const del = el('button', 'btn-danger', 'Remove');
                del.type = 'button';
                del.addEventListener('click', () => {
                    d.faqs.splice(idx, 1);
                    markDirty();
                    renderActivePanel();
                });
                bar.appendChild(del);
            }
            box.append(
                bar,
                makeField({ label: 'Question', value: faq.question, onChange: (v) => { faq.question = v; } }),
                makeField({ label: 'Answer', value: faq.answer, multiline: true, onChange: (v) => { faq.answer = v; } })
            );
            faqCard.appendChild(box);
        });

        const addRefundBtn = el('button', 'btn-outline', '+ Add Refund Clause');
        addRefundBtn.type = 'button';
        addRefundBtn.addEventListener('click', () => {
            d.refundsCards.push({ icon: 'ph-check-circle', title: 'New Policy Clause', body: 'Details about cancellations or refunds.' });
            markDirty();
            renderActivePanel();
        });
        const refundCard = makeCard('Refunds & Cancellations Policy', 'Editable refund rules and timelines.', addRefundBtn);
        refundCard.append(
            makeField({ label: 'Refunds Eyebrow', value: d.refundsEyebrow, onChange: (v) => { d.refundsEyebrow = v; } }),
            makeField({ label: 'Refunds Title', value: d.refundsHeading, onChange: (v) => { d.refundsHeading = v; } })
        );
        d.refundsCards.forEach((rc, idx) => {
            const box = el('div', 'item-subcard');
            const bar = el('div', 'subcard-bar');
            bar.appendChild(el('span', '', `Refund Card ${idx + 1}`));
            if (d.refundsCards.length > 1) {
                const del = el('button', 'btn-danger', 'Remove');
                del.type = 'button';
                del.addEventListener('click', () => {
                    d.refundsCards.splice(idx, 1);
                    markDirty();
                    renderActivePanel();
                });
                bar.appendChild(del);
            }
            box.append(
                bar,
                makeField({ label: 'Clause Title', value: rc.title, onChange: (v) => { rc.title = v; } }),
                makeField({ label: 'Clause Details', value: rc.body, multiline: true, onChange: (v) => { rc.body = v; } })
            );
            refundCard.appendChild(box);
        });

        const legalCard = makeCard('Terms of Service, Allergens & Privacy Policy', 'Complete legal clauses rendered cleanly on /new-design/policies.html.');
        legalCard.append(
            makeField({ label: 'Terms Title', value: d.termsHeading, onChange: (v) => { d.termsHeading = v; } }),
            makeField({ label: 'Pricing & Fulfillment Clause', value: d.termsPricingText, multiline: true, onChange: (v) => { d.termsPricingText = v; } }),
            makeField({ label: 'Allergen Box Title', value: d.allergenHeading, onChange: (v) => { d.allergenHeading = v; } }),
            makeField({ label: 'Allergen & Macro Notice', value: d.allergenText, multiline: true, onChange: (v) => { d.allergenText = v; } }),
            makeField({ label: 'Liability & Jurisdiction', value: d.termsLiabilityText, multiline: true, onChange: (v) => { d.termsLiabilityText = v; } }),
            makeField({ label: 'Privacy Policy — What We Collect', value: d.privacyCollectText, multiline: true, onChange: (v) => { d.privacyCollectText = v; } }),
            makeField({ label: 'Privacy Policy — Payments & Sharing', value: d.privacySharingText, multiline: true, onChange: (v) => { d.privacySharingText = v; } }),
            makeField({ label: 'Privacy Policy — Your Control', value: d.privacyRightsText, multiline: true, onChange: (v) => { d.privacyRightsText = v; } })
        );

        panelsEl.append(heroCard, faqCard, refundCard, legalCard);
    }

    function renderReviewsTab() {
        const r = state.content.reviews;
        const addBtn = el('button', 'btn-outline', '+ Add Review');
        addBtn.type = 'button';
        addBtn.addEventListener('click', () => {
            r.items.push({ quote: '"Fresh, tasty, and macro-friendly!"', author: 'New Customer', role: 'Regular Patron', initials: 'NC' });
            markDirty();
            renderActivePanel();
        });

        const card = makeCard('Customer Reviews Section', 'Displayed on homepage above the footer.', addBtn);
        const topGrid = el('div', 'grid-2');
        topGrid.append(
            makeField({ label: 'Badge Text', value: r.badge, onChange: (v) => { r.badge = v; } }),
            makeField({ label: 'Section Heading', value: r.heading, onChange: (v) => { r.heading = v; } })
        );
        card.append(topGrid, makeField({ label: 'Section Subheading', value: r.subheading, onChange: (v) => { r.subheading = v; } }));

        r.items.forEach((rev, idx) => {
            const box = el('div', 'item-subcard');
            const bar = el('div', 'subcard-bar');
            bar.appendChild(el('span', '', `Review ${idx + 1}`));
            if (r.items.length > 1) {
                const del = el('button', 'btn-danger', 'Remove');
                del.type = 'button';
                del.addEventListener('click', () => {
                    r.items.splice(idx, 1);
                    markDirty();
                    renderActivePanel();
                });
                bar.appendChild(del);
            }
            const row = el('div', 'grid-3');
            row.append(
                makeField({ label: 'Author Name', value: rev.author, onChange: (v) => { rev.author = v; } }),
                makeField({ label: 'Role / City', value: rev.role, onChange: (v) => { rev.role = v; } }),
                makeField({ label: 'Initials (2 chars)', value: rev.initials, onChange: (v) => { rev.initials = v.slice(0, 4).toUpperCase(); } })
            );
            box.append(bar, row, makeField({ label: 'Quote', value: rev.quote, multiline: true, onChange: (v) => { rev.quote = v; } }));
            card.appendChild(box);
        });

        panelsEl.appendChild(card);
    }

    function renderSanityTab() {
        const card = makeCard('Sanity Content Lake Connection & Backup', 'Live cloud sync runs strictly on the server — tokens are never exposed to browsers.');
        const statusMsg = state.sanity.configured
            ? `Connected cleanly to Sanity Project "${state.sanity.projectId}" (Dataset: ${state.sanity.dataset}). Every Save & Publish pushes directly to Sanity AND backs up locally.`
            : 'Running cleanly in Local Snapshot mode (cms-data/site-content.json). Add your Sanity keys inside server-only .env.local to sync every save & uploaded image straight to Sanity CDN.';

        card.appendChild(el('p', 'cms-card-sub', statusMsg));

        const envGuide = el('pre', 'mono-box');
        envGuide.textContent = [
            '# Server-side .env.local (never exposed publicly)',
            'SANITY_PROJECT_ID="your-sanity-project-id"',
            'SANITY_DATASET="production"',
            'SANITY_API_WRITE_TOKEN="sk_your_editor_token"'
        ].join('\n');
        card.appendChild(envGuide);

        const dlBtn = el('button', 'btn-outline', 'Download Full CMS JSON Backup');
        dlBtn.type = 'button';
        dlBtn.addEventListener('click', () => {
            const blob = new Blob([JSON.stringify(state.content, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `happy-tummy-cms-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
        });
        card.appendChild(dlBtn);
        panelsEl.appendChild(card);
    }

    function renderActivePanel() {
        if (!state.content) return;
        panelsEl.innerHTML = '';
        navTabs.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.tab === state.activeTab));

        switch (state.activeTab) {
            case 'kitchen': renderKitchenTab(); break;
            case 'hero': renderHeroTab(); break;
            case 'categories': renderCategoriesTab(); break;
            case 'dishes': renderDishesTab(); break;
            case 'docs': renderDocsTab(); break;
            case 'reviews': renderReviewsTab(); break;
            case 'sanity': renderSanityTab(); break;
            default: renderKitchenTab();
        }
    }

    async function loadStudioData() {
        const res = await apiFetch('/api/admin/content');
        state.content = res.content;
        state.sanity = res.sanity || state.sanity;
        state.source = res.source || 'local';
        updateSyncStatus(state.sanity.configured ? 'Synced with Sanity' : 'Local Mode Ready', false);
        renderActivePanel();
    }

    async function init() {
        togglePwBtn.addEventListener('click', () => {
            const isPw = passwordInput.type === 'password';
            passwordInput.type = isPw ? 'text' : 'password';
            togglePwBtn.textContent = isPw ? 'Hide' : 'Show';
        });

        navTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                state.activeTab = tab.dataset.tab;
                renderActivePanel();
            });
        });

        async function handlePublish() {
            if (!state.content) return;
            const publishButtons = [saveBtn, mobileSaveBtn].filter(Boolean);
            try {
                publishButtons.forEach((btn) => {
                    btn.disabled = true;
                    btn.textContent = 'Publishing...';
                });
                const res = await apiFetch('/api/admin/content', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(state.content)
                });
                state.content = res.content;
                updateSyncStatus(res.syncedToSanity ? 'Published to Sanity' : 'Published Live', false);
                showToast(res.syncedToSanity ? 'Published cleanly to Sanity & Live Site!' : 'Published cleanly to Live Site!');
            } catch (err) {
                showToast(err.message, true);
            } finally {
                publishButtons.forEach((btn) => {
                    btn.disabled = false;
                    btn.textContent = 'Save & Publish';
                });
            }
        }

        if (saveBtn) saveBtn.addEventListener('click', handlePublish);
        if (mobileSaveBtn) mobileSaveBtn.addEventListener('click', handlePublish);

        logoutBtn.addEventListener('click', async () => {
            await apiFetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
            state.content = null;
            passwordInput.value = '';
            studioView.classList.add('hidden');
            loginView.classList.remove('hidden');
            showToast('Signed out cleanly.');
        });

        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            loginError.classList.add('hidden');
            loginSubmitBtn.disabled = true;
            loginSubmitBtn.textContent = 'Verifying...';
            try {
                await apiFetch('/api/admin/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ password: passwordInput.value })
                });
                passwordInput.value = '';
                await loadStudioData();
                loginView.classList.add('hidden');
                studioView.classList.remove('hidden');
            } catch (err) {
                loginError.textContent = err.message;
                loginError.classList.remove('hidden');
            } finally {
                loginSubmitBtn.disabled = false;
                loginSubmitBtn.textContent = 'Unlock Kitchen Studio';
            }
        });

        try {
            const session = await apiFetch('/api/admin/session');
            if (session.authenticated) {
                await loadStudioData();
                loginView.classList.add('hidden');
                studioView.classList.remove('hidden');
            }
        } catch {
            // Stay on login view cleanly
        }
    }

    init();
})();
