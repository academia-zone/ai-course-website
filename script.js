// --- LIVE COURSE AUTO DAY TRACKER ---
const courseSettings = {
    isLive: true,
    startDate: new Date("2026-02-21T00:00:00"), // Set to Feb 21, 2026 to ensure today is Day 8
    totalDays: 30
};

function getCourseStatus() {
    if (!courseSettings.isLive) return null;
    const today = new Date();
    const timeDiff = today.getTime() - courseSettings.startDate.getTime();
    let currentDayNumber = Math.floor(timeDiff / (1000 * 3600 * 24)) + 1;

    if (currentDayNumber < 1) currentDayNumber = 1;
    const isCompleted = currentDayNumber > courseSettings.totalDays;
    const progressPercent = isCompleted ? 100 : Math.min(Math.round(((currentDayNumber) / courseSettings.totalDays) * 100), 100);

    return {
        day: isCompleted ? courseSettings.totalDays : currentDayNumber,
        isCompleted: isCompleted,
        progress: progressPercent,
        totalDays: courseSettings.totalDays
    };
}

// --- i18n & STATE CONFIGURATION ---
const dict = {
    "nav_home": { en: "Home", ur: "ہوم", ar: "الرئيسية" },
    "nav_about": { en: "About", ur: "ہمارے بارے میں", ar: "عن" },
    "nav_notes": { en: "Notes", ur: "نوٹس", ar: "ملاحظات" },
    "nav_learn": { en: "About Course", ur: "کورس کے بارے میں", ar: "عن الدورة" },
    "nav_gallery": { en: "Gallery", ur: "گیلری", ar: "المعرض" },
    "nav_testimonials": { en: "Testimonials", ur: "تاثرات", ar: "آراء الطلاب" },
    "nav_support": { en: "Support the Mission", ur: "مشن کو سپورٹ کریں", ar: "ادعم المهمة" },
    "nav_contact": { en: "Contact", ur: "رابطہ کریں", ar: "اتصل بنا" },
    "nav_join": { en: "Join Free Class", ur: "فری کلاس جوائن کریں", ar: "انضم للفصل المجاني" },
    "marquee_text": {
        en: `✨ Discipline + Consistency = Real Skills. Don't miss today's session. <span style="margin: 0 1.5rem; opacity: 0.5;">|</span> ⏰ Today is Day ${getCourseStatus()?.day || 8} of our AI Website Development Course. Stay punctual and consistent.`,
        ur: `✨ ڈسپلن + مسلسل محنت = اصلی مہارت۔ آج کا سیشن مت چھوڑیں۔ <span style="margin: 0 1.5rem; opacity: 0.5;">|</span> ⏰ آج ہمارے AI ویب ڈویلپمنٹ کورس کا دن ${getCourseStatus()?.day || 8} ہے۔ وقت کی پابندی اور مستقل مزاجی برقرار رکھیں۔`,
        ar: `✨ الانضباط + الاستمرارية = مهارات حقيقية. لا تفوت جلسة اليوم. <span style="margin: 0 1.5rem; opacity: 0.5;">|</span> ⏰ اليوم هو اليوم ${getCourseStatus()?.day || 8} من دورة تطوير مواقع الذكاء الاصطناعي. حافظ على الالتزام.`
    },
    "footer_desc": {
        en: "Learn to build professional websites without coding using AI. Blending modern technology with timeless values under the guidance of Ustad Sikandar Hayat Baba.",
        ur: "AI کا استعمال کرتے ہوئے کوڈنگ کے بغیر پروفیشنل ویب سائٹس بنانا سیکھیں۔ استاد سکندر حیات بابا کی زیرِ نگرانی جدید ٹیکنالوجی کو لازوال اقدار کے ساتھ ملانا۔",
        ar: "تعلم بناء مواقع احترافية بدون برمجة باستخدام الذكاء الاصطناعي. دمج التكنولوجيا الحديثة مع القيم الخالدة تحت إشراف الأستاذ سكندر حياة بابا."
    },
    "footer_rem": {
        en: "Reminder: This course is absolutely free, taught by Ustad Sikandar Hayat Baba.",
        ur: "یاد دہانی: یہ کورس بالکل مفت ہے، جسے استاد سکندر حیات بابا پڑھاتے ہیں۔",
        ar: "تذكير: هذه الدورة مجانية تمامًا، ويقدمها الأستاذ سكندر حياة بابا."
    },
    "quick_links": { en: "Quick Links", ur: "فوری لنکس", ar: "روابط سريعة" },
    "rights": { en: "© 2025 Advanced Software Students. All rights reserved. Free education forever.", ur: "© 2025 ایڈوانسڈ سافٹ ویئر سٹوڈنٹس۔ جملہ حقوق محفوظ ہیں۔ مفت تعلیم ہمیشہ کے لیے۔", ar: "© 2025 طلاب البرمجيات المتقدمة. جميع الحقوق محفوظة. تعليم مجاني للأبد." }
};

function tContent(key) {
    const lang = localStorage.getItem('appLang') || 'en';
    if (dict[key]) {
        return dict[key][lang] || dict[key]['en'];
    }
    return key;
}

const tr = (en, ur, ar) => {
    const l = localStorage.getItem('appLang') || 'en';
    if (l === 'ur') return ur || en;
    if (l === 'ar') return ar || en;
    return en;
};

// Global links
const ZOOM_LINK = "https://us05web.zoom.us/j/6029853050?pwd=0ZqXms6dWrHMVJ4IXA1JodjLdu64qs.1";
const WA_LINK = "https://whatsapp.com/channel/0029VbCMwFkG3R3ZfQFGkr1U";
const FB_LINK = "https://web.facebook.com/share/g/1GREKWUi6w/";
const ZOOM_ID = "602 985 3050";
const ZOOM_PASS = "baba1122";

// --- PAGES CONFIGURATION ---
function getPages() {
    const status = getCourseStatus();
    return {
        home: `
            <section class="hero container fade-in">
                <div class="hero-grid">
                    <div class="hero-content">
                        <div class="hero-tag"><i data-lucide="sparkles"></i> ${tr('No Code Required', 'کوئی کوڈنگ ضروری نہیں', 'لا حاجة للبرمجة')}</div>
                        <h1 class="hero-title">${tr('Build Professional Websites', 'پروفیشنل ویب سائٹس بنائیں', 'إنشاء مواقع احترافية')} <span>${tr('Without Coding Using AI', 'کوڈنگ کے بغیر AI کی مدد سے', 'بدون برمجة باستخدام الذكاء الاصطناعي')}</span></h1>
                        <p class="hero-subtitle">${tr("Learn step-by-step how to create modern, high-quality websites using AI tools — no coding required.", "یہاں مرحلہ وار سیکھیں کہ AI ٹولز کی مدد سے جدید اور اعلیٰ معیار کی ویب سائٹس کیسے بنائی جائیں — کوئی کوڈنگ درکار نہیں۔", "تعلم خطوة بخطوة كيفية إنشاء مواقع حديثة وعالية الجودة باستخدام أدوات الذكاء الاصطناعي — دون الحاجة إلى البرمجة.")}</p>

                        <div class="hero-philosophy">
                            <span class="philosophy-highlight">${tr("AI writes the code — but strategy, creativity, and smart decisions are what truly build powerful websites.", "کوڈ تو AI لکھتا ہے — لیکن حکمت عملی، تخلیقی سوچ اور درست فیصلے ہی اصل میں طاقتور ویب سائٹس بناتے ہیں۔", "الذكاء الاصطناعي يكتب الكود — لكن الاستراتيجية والإبداع والقرارات الذكية هي ما تبني مواقع قوية حقًا.")}</span>
                        </div>

                        <div class="hero-actions">
                            <a href="#learn" class="btn btn-gold">${tr('Start Learning', 'سیکھنا شروع کریں', 'ابدأ التعلم')}</a>
                            <a href="#gallery" class="btn btn-outline">${tr('View Projects', 'پراجیکٹس دیکھیں', 'عرض المشاريع')}</a>
                        </div>
                    </div>
                    <div class="hero-image-wrapper">
                        <img class="hero-image" src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop" alt="Dashboard Preview">
                    </div>
                </div>
            </section>

        ${status ? `
            <div class="container fade-in" style="margin-top: -2rem; padding-bottom: 2rem; position: relative; z-index: 20;">
                <div class="course-progress-container">
                    <div class="progress-header" style="margin-bottom: 0.5rem;">
                        <span style="font-size: 1.25rem;">${tr('Course Progress Update', 'کورس کی پیش رفت اپ ڈیٹ', 'تحديث تقدم الدورة')}</span>
                        <div style="background: rgba(34, 197, 94, 0.1); color: #22c55e; padding: 0.3rem 0.8rem; border-radius: 50px; font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem;"><div class="live-dot" style="width: 8px; height: 8px;"></div> Live Session &mdash; Day ${status.day}</div>
                    </div>
                    
                    <div style="text-align: left; margin-bottom: 1.5rem; color: var(--c-text-light); line-height: 1.8;">
                        <p style="margin-bottom: 1rem;">${tr('Today marks <strong>Day ' + status.day + '</strong> of our AI Website Development Course.', 'آج ہمارے AI ویب ڈویلپمنٹ کورس کا <strong>دن ' + status.day + '</strong> ہے۔', 'اليوم يمثل <strong>اليوم ' + status.day + '</strong> من دورة تطوير مواقع الذكاء الاصطناعي.')}</p>
                        <p style="margin-bottom: 0.5rem; font-weight: 500; color: var(--c-primary);">${tr('Students are encouraged to:', 'طلباء کی حوصلہ افزائی کی جاتی ہے کہ:', 'يُشجع الطلاب على:')}</p>
                        <ul style="padding-left: 1.5rem; margin-bottom: 1.5rem; list-style-type: disc;">
                            <li>${tr('Review previous lessons', 'پچھلے اسباق کا جائزہ لیں', 'مراجعة الدروس السابقة')}</li>
                            <li>${tr('Complete practice tasks', 'عملی کام مکمل کریں', 'إكمال المهام التدريبية')}</li>
                            <li>${tr('Stay regular and punctual', 'باقاعدہ اور پابند رہیں', 'حافظ على الانتظام والمواظبة')}</li>
                        </ul>
                    </div>

                    <div class="progress-track" style="height: 8px;">
                        <div class="progress-fill" style="width: 0%;" data-progress="${status.progress}%"></div>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-top: 1rem; color: var(--c-text-light); font-size: 0.85rem;">
                        <span style="font-weight: bold;">Day ${status.day} of ${status.totalDays}</span>
                        <span style="font-weight: bold; color: var(--c-primary);">${tr('Course Progress', 'کورس کی پیش رفت', 'تقدم الدورة')}: ${status.progress}% ${tr('Completed', 'مکمل', 'مكتمل')}</span>
                    </div>
                </div>
            </div>

            <div class="container fade-in" style="margin-bottom: 4rem;">
                <div style="background: var(--c-white); border: 1px solid var(--c-bg-alt); padding: 3rem; border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm);">
                    <div style="text-align: center; margin-bottom: 2rem;">
                        <h2 style="font-size: 2rem; color: var(--c-primary); margin-bottom: 0.5rem;"><i data-lucide="book-check" style="color: var(--c-accent-gold); vertical-align: middle;"></i> ${tr('What We Have Covered So Far', 'اب تک ہم نے کیا کور کیا ہے', 'ما قمنا بتغطيته حتى الآن')}</h2>
                        <p style="color: var(--c-text-light);">${tr('During the first ' + status.day + ' days of the course, students have learned:', 'کورس کے پہلے ' + status.day + ' دنوں کے دوران، طلباء نے سیکھا ہے:', 'خلال أول ' + status.day + ' أيام من الدورة، تعلم الطلاب:')}</p>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; text-align: left;">
                        <div style="display: flex; align-items: flex-start; gap: 0.8rem; color: var(--c-text-light);"><i data-lucide="check" style="color: #22c55e; flex-shrink: 0; width: 18px;"></i> <span>${tr('Introduction to AI-based website development', 'AI پر مبنی ویب سائٹ ڈویلپمنٹ کا تعارف', 'مقدمة في تطوير المواقع بالذكاء الاصطناعي')}</span></div>
                        <div style="display: flex; align-items: flex-start; gap: 0.8rem; color: var(--c-text-light);"><i data-lucide="check" style="color: #22c55e; flex-shrink: 0; width: 18px;"></i> <span>${tr('Website structure and layout fundamentals', 'ویب سائٹ کا اسٹرکچر اور لے آؤٹ کی بنیادیں', 'هيكل الموقع وأساسيات التخطيط')}</span></div>
                        <div style="display: flex; align-items: flex-start; gap: 0.8rem; color: var(--c-text-light);"><i data-lucide="check" style="color: #22c55e; flex-shrink: 0; width: 18px;"></i> <span>${tr('No-code tools and Anti-Gravity usage', 'نو-کوڈ ٹولز اور Anti-Gravity کا استعمال', 'أدوات بدون برمجة واستخدام Anti-Gravity')}</span></div>
                        <div style="display: flex; align-items: flex-start; gap: 0.8rem; color: var(--c-text-light);"><i data-lucide="check" style="color: #22c55e; flex-shrink: 0; width: 18px;"></i> <span>${tr('Basic UI/UX and clean design principles', 'بنیادی UI/UX اور صاف ڈیزائن کے اصول', 'مبادئ UI/UX والتصميم النظيف')}</span></div>
                        <div style="display: flex; align-items: flex-start; gap: 0.8rem; color: var(--c-text-light);"><i data-lucide="check" style="color: #22c55e; flex-shrink: 0; width: 18px;"></i> <span>${tr('AI content generation using modern tools', 'جدید ٹولز سے AI مواد بنانا', 'توليد المحتوى بالذكاء الاصطناعي')}</span></div>
                        <div style="display: flex; align-items: flex-start; gap: 0.8rem; color: var(--c-text-light);"><i data-lucide="check" style="color: #22c55e; flex-shrink: 0; width: 18px;"></i> <span>${tr('Live project implementation and practical tasks', 'لائیو پروجیکٹ اور عملی کام', 'تنفيذ المشاريع الحية والمهام العملية')}</span></div>
                    </div>
                    
                    <div style="background: rgba(34, 197, 94, 0.05); padding: 2rem; border-radius: var(--border-radius); border-left: 4px solid #22c55e;">
                        <h4 style="margin-bottom: 1rem; color: var(--c-primary); display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="target" style="width: 20px; color: #22c55e;"></i> ${tr('Learning Outcome', 'سیکھنے کا نتیجہ', 'نتائج التعلم')}</h4>
                        <p style="color: var(--c-text-light); margin-bottom: 1rem;">${tr('By Day ' + status.day + ', students are able to:', 'دن ' + status.day + ' تک، طلباء اس قابل ہیں:', 'بحلول اليوم ' + status.day + '، الطلاب قادرون على:')}</p>
                        <div style="display: flex; gap: 1rem; flex-wrap: wrap; font-size: 0.9rem; font-weight: 500; color: var(--c-primary);">
                            <span style="background: var(--c-white); padding: 0.5rem 1rem; border-radius: 50px; border: 1px solid var(--c-bg-alt);">${tr('Build structured web pages', 'سٹرکچرڈ ویب پیجز بنائیں', 'بناء صفحات هيكلية')}</span>
                            <span style="background: var(--c-white); padding: 0.5rem 1rem; border-radius: 50px; border: 1px solid var(--c-bg-alt);">${tr('Use AI tools confidently', 'پورے اعتماد سے AI ٹولز استعمال کریں', 'استخدام أدوات الذكاء بثقة')}</span>
                            <span style="background: var(--c-white); padding: 0.5rem 1rem; border-radius: 50px; border: 1px solid var(--c-bg-alt);">${tr('Create responsive layouts', 'ریسپانسیو ڈیزائن بنائیں', 'إنشاء تصاميم متجاوبة')}</span>
                            <span style="background: var(--c-white); padding: 0.5rem 1rem; border-radius: 50px; border: 1px solid var(--c-bg-alt);">${tr('Develop real project websites', 'حقیقی دنیا کے پروجیکٹس تیار کریں', 'تطوير مشاريع حقيقية')}</span>
                        </div>
                    </div>
                </div>
            </div>
            ` : ''
            }

    <section class="section container fade-in" style="padding-top: 2rem; z-index: 10; position: relative;">
        <div style="text-align: center; margin-bottom: 2rem;">
            <h2 style="font-size: 2rem; color: var(--c-primary);">${tr('Platform Features', 'پلیٹ فارم کی خصوصیات', 'ميزات المنصة')}</h2>
            <p style="color: var(--c-text-light); max-width: 600px; margin: 0 auto;">${tr('Everything you need to succeed in the modern digital world.', 'جدید ڈیجیٹل دنیا میں کامیاب ہونے کے لیے آپ کو جو کچھ بھی چاہیے۔', 'كل ما تحتاجه للنجاح في العالم الرقمي الحديث.')}</p>
        </div>
        <div class="features-grid" style="grid-template-columns: repeat(3, 1fr); margin-top: 2rem;">
            <div class="feature-card">
                <div class="feature-icon"><i data-lucide="bot"></i></div>
                <h3 class="feature-title" style="font-size: 1.2rem;">${tr('AI-Powered', 'AI سے چلنے والا', 'مدعوم بالذكاء الاصطناعي')}</h3>
                <p class="feature-desc">${tr('Generate content and layouts instantly using Gemini AI.', 'Gemini AI کا استعمال کرتے ہوئے فوری طور پر مواد اور لے آؤٹ بنائیں۔', 'أنشئ المحتوى والتخطيطات فورًا باستخدام Gemini AI.')}</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon"><i data-lucide="layout-template"></i></div>
                <h3 class="feature-title" style="font-size: 1.2rem;">${tr('No Code Required', 'کوئی کوڈنگ نہیں', 'بدون برمجة')}</h3>
                <p class="feature-desc">${tr('Build beautiful sites visually without writing a single line of code.', 'کوڈ کی ایک لائن لکھے بغیر بصری طور پر خوبصورت سائٹس بنائیں۔', 'ابنِ مواقع جميلة بصريًا دون كتابة سطر واحد من الكود.')}</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon"><i data-lucide="smartphone"></i></div>
                <h3 class="feature-title" style="font-size: 1.2rem;">${tr('Fully Responsive', 'مکمل ریسپانسیو', 'متجاوب بالكامل')}</h3>
                <p class="feature-desc">${tr('Your websites will look perfect on desktop, tablet, and mobile devices.', 'آپ کی ویب سائٹس ڈیسک ٹاپ، ٹیبلٹ، اور موبائل پر پرفیکٹ نظر آئیں گی۔', 'ستبدو مواقعك مثالية على جميع الأجهزة.')}</p>
            </div>
        </div>
        <div style="text-align:center; margin-top: 3rem;">
            <a href="#learn" class="btn btn-outline">${tr('See full curriculum', 'مکمل نصاب دیکھیں', 'اطلع على المنهج الكامل')}</a>
        </div>
    </section>
    `,

        about: `
        <section class="section container fade-in" style = "padding-top: 60px;" >
                <div class="about-grid">
                    <div class="about-image">
                        <img src="baba.jpg.jpg" alt="Ustad Sikandar Hayat Baba" onerror="this.src='https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop'">
                        <p style="text-align: center; padding: 1rem; font-style: italic; font-size: 0.9rem; color: var(--c-text-light);">${tr('Under the guidance of Ustad Sikandar Hayat Baba', 'استاد سکندر حیات بابا کی زیرِ نگرانی', 'تحت إشراف الأستاذ سكندر حياة بابا')}</p>
                    </div>
                    <div class="about-content">
                        <div class="title">${tr('Mission and Vision', 'مشن اور وژن', 'الرسالة والرؤية')}</div>
                        <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--c-primary);">${tr('Empowering the Next Generation of Creators', 'تخلیق کاروں کی اگلی نسل کو بااختیار بنانا', 'تمكين الجيل القادم من المبدعين')}</h2>
                        <p style="font-size: 1.1rem; color: var(--c-text-light); margin-bottom: 1.5rem; line-height: 1.8;">
                            ${tr('This platform was created with a clear purpose: to break down the technical barriers that stop creative minds from building professional online presences. In the era of AI, coding should not be a prerequisite for digital success.', 'یہ پلیٹ فارم ایک واضح مقصد کے ساتھ بنایا گیا ہے: ان تکنیکی رکاوٹوں کو توڑنا جو تخلیقی ذہنوں کو پروفیشنل آن لائن پہچان بنانے سے روکتی ہیں۔ AI کے دور میں، ڈیجیٹل کامیابی کے لیے کوڈنگ کا ہونا ضروری نہیں ہونا چاہیے۔', 'تم إنشاء هذه المنصة لكسر الحواجز التقنية. في عصر الذكاء الاصطناعي، لا ينبغي أن تكون البرمجة شرطًا للنجاح الرقمي.')}
                        </p>
                        
                        <h3 style="margin-bottom: 0.5rem;">${tr('Benefits for Students', 'طلباء کے لیے فوائد', 'الفوائد للطلاب')}</h3>
                        <ul class="philosophy-list" style="margin-top: 1rem;">
                        <ul class="philosophy-list" style="margin-top: 1rem;">
                            <li><i data-lucide="check-circle"></i> <div><strong>${tr('Fast track your career', 'اپنے کیریئر کو تیزی سے آگے بڑھائیں', 'تسريع مسيرتك')}</strong><p>${tr('Master the tools that agencies actually use today.', 'ان ٹولز پر عبور حاصل کریں جو ایجنسیاں آج کل استعمال کرتی ہیں۔', 'إتقان الأدوات المستخدمة فعليًا.')}</p></div></li>
                            <li><i data-lucide="check-circle"></i> <div><strong>${tr('Focus on AI + No Coding', 'AI اور نو-کوڈنگ پر توجہ', 'التركيز على الذكاء الاصطناعي وبدون برمجة')}</strong><p>${tr('Spend time on design and logic, not chasing syntax errors.', 'ڈیزائن اور لاجک پر وقت گزاریں، ایررز تلاش کرنے میں نہیں۔', 'اقضِ الوقت في التصميم وليس في إصلاح الأخطاء.')}</p></div></li>
                            <li><i data-lucide="check-circle"></i> <div><strong>${tr('Completely Free Education', 'مکمل طور پر مفت تعلیم', 'تعليم مجاني تمامًا')}</strong><p>${tr('High quality learning accessible to everyone without financial barriers.', 'مالی رکاوٹوں کے بغیر ہر ایک کے لیے اعلیٰ معیار کی تعلیم تک رسائی۔', 'تعلم عالي الجودة متاح للجميع.')}</p></div></li>
                        </ul>

                        <div style="background: rgba(250, 204, 21, 0.1); border: 2px solid var(--c-accent-gold); padding: 1.5rem; border-radius: var(--border-radius); margin-top: 2rem;">
                            <h4 style="margin-bottom: 0.5rem; color: var(--c-accent-gold);">${tr('Live Class Access:', 'لائیو کلاس تک رسائی:', 'الوصول للفصول المباشرة:')}</h4>
                            <p style="margin-bottom: 0; font-weight: bold;">Zoom Meeting ID: <span style="color: var(--c-primary);">${ZOOM_ID}</span></p>
                            <p style="margin-bottom: 0.5rem; font-weight: bold;">Passcode: <span style="color: var(--c-primary);">${ZOOM_PASS}</span></p>
                            <a href="${ZOOM_LINK}" target="_blank" class="btn btn-gold btn-sm" style="padding: 0.5rem 1rem;">${tr('Join Direct via Zoom', 'زوم کے ذریعے ڈائریکٹ جوائن کریں', 'انضم مباشرة عبر زووم')}</a>
                        </div>
                    </div>
                </div>

                <div style="background: var(--c-white); margin-top: 4rem; border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); padding: 3rem;">
                    <div style="text-align: center; margin-bottom: 3rem;">
                        <h2 class="section-title"><i data-lucide="clipboard-list" style="color: var(--c-accent-gold); vertical-align: middle;"></i> ${tr('Course Requirements', 'کورس کی ضروریات', 'متطلبات الدورة')}</h2>
                        <p style="color: var(--c-text-light); max-width: 600px; margin: 0 auto;">${tr('Before joining this course, please ensure you meet the following requirements.', 'اس کورس میں شامل ہونے سے پہلے یقینی بنائیں کہ آپ درج ذیل ضروریات کو پورا کرتے ہیں۔', 'قبل الانضمام إلى الدورة، يرجى التأكد من استيفاء المتطلبات التالية.')}</p>
                    </div>

                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
                        <div style="padding: 1.5rem; background: var(--c-bg); border-radius: var(--border-radius); border-left: 3px solid #ef4444;">
                            <h4 style="color: var(--c-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="laptop" style="color: #ef4444; width: 20px;"></i> ${tr('Device Requirement', 'ڈیوائس کی ضرورت', 'متطلبات الجهاز')}</h4>
                            <p style="font-size: 0.9rem; color: var(--c-text-light); line-height: 1.6;">${tr('A Laptop or Desktop is <strong>Mandatory</strong>.<br>This course is not suitable for mobile users due to tool limitations and practical tasks.', 'لیپ ٹاپ یا ڈیسک ٹاپ <strong>لازمی</strong> ہے۔<br>یہ کورس موبائل صارفین کے لیے ٹولز اور پریکٹیکل کاموں کی وجہ سے موزوں نہیں ہے۔', 'جهاز كمبيوتر محمول أو سطح مكتب <strong>إلزامي</strong>.<br>هذه الدورة غير مناسبة لمستخدمي الهواتف.')}</p>
                        </div>
                        <div style="padding: 1.5rem; background: var(--c-bg); border-radius: var(--border-radius); border-left: 3px solid #22c55e;">
                            <h4 style="color: var(--c-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="wrench" style="color: #22c55e; width: 20px;"></i> ${tr('Required Tools', 'مطلوبہ ٹولز', 'الأدوات المطلوبة')}</h4>
                            <p style="font-size: 0.9rem; color: var(--c-text-light); line-height: 1.6;">${tr('<strong>Anti-Gravity</strong> must be installed before the course begins.<br>All tools should be properly set up before live sessions.', 'کورس شروع ہونے سے پہلے <strong>Anti-Gravity</strong> انسٹال ہونا چاہیے۔<br>لائیو سیشنز سے پہلے تمام ٹولز سیٹ اپ ہونے چاہئیں۔', 'يجب تثبيت <strong>Anti-Gravity</strong> قبل بدء الدورة.')}</p>
                        </div>
                        <div style="padding: 1.5rem; background: var(--c-bg); border-radius: var(--border-radius); border-left: 3px solid var(--c-accent-gold);">
                            <h4 style="color: var(--c-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="zap" style="color: var(--c-accent-gold); width: 20px;"></i> ${tr('Google Pro Access', 'گوگل پرو تک رسائی', 'وصول Google Pro')}</h4>
                            <p style="font-size: 0.9rem; color: var(--c-text-light); line-height: 1.6;">${tr('Recommended for better AI performance. Purchase via WhatsApp or use the 1-month free trial. Free version works, but Pro offers better features.', 'بہتر AI کارکردگی کے لیے تجویز کیا جاتا ہے۔ واٹس ایپ کے ذریعے خریدیں یا 1 ماہ کا مفت ٹرائل استعمال کریں۔ فری ورژن کام کرتا ہے لیکن پرو بہتر ہے۔', 'يوصى به لأداء ذكاء اصطناعي أفضل. يمكنك استخدام الإصدار المجاني ولكن الاحترافي أفضل.')}</p>
                        </div>
                        <div style="padding: 1.5rem; background: var(--c-bg); border-radius: var(--border-radius); border-left: 3px solid #3b82f6;">
                            <h4 style="color: var(--c-primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="wifi" style="color: #3b82f6; width: 20px;"></i> ${tr('Basic Requirements', 'بنیادی ضروریات', 'المتطلبات الأساسية')}</h4>
                            <p style="font-size: 0.9rem; color: var(--c-text-light); line-height: 1.6;">${tr('Stable internet connection.<br>Willingness to practice and stay consistent.', 'مستقل انٹرنیٹ کنکشن۔<br>مشق کرنے اور مستقل مزاج رہنے کی خواہش۔', 'اتصال إنترنت مستقر.<br>الرغبة في الممارسة والمواظبة.')}</p>
                        </div>
                    </div>
                    
                    <div style="margin-top: 2.5rem; padding: 1.5rem; border-radius: var(--border-radius); border-left: 4px solid var(--c-accent-gold); background: rgba(198, 164, 63, 0.05); font-weight: 500; font-size: 0.95rem; color: var(--c-primary);">
                        🎯 <strong>${tr('Important:', 'اہم:', 'مهم:')}</strong> ${tr('This is a practical, project-based course. Active participation is expected from all students.', 'یہ ایک عملی، پروجیکٹ پر مبنی کورس ہے۔ تمام طلباء سے فعال شرکت کی توقع کی جاتی ہے۔', 'هذه دورة عملية تعتمد على المشاريع. يُتوقع المشاركة النشطة من جميع الطلاب.')}
                    </div>
                </div>
            </section>
        `,

        learn: `
        <section class="section container fade-in" style = "padding-top: 60px;" >
                <div style="text-align:center; margin-bottom: 4rem;">
                    <h1 class="section-title">${tr('What You Will Learn', 'آپ کیا سیکھیں گے', 'ماذا ستتعلم')}</h1>
                    <p class="section-subtitle">${tr('This platform helps you become a complete digital creator — not just a website builder.', 'یہ پلیٹ فارم آپ کو ایک مکمل ڈیجیٹل تخلیق کار بننے میں مدد کرتا ہے۔', 'هذه المنصة تساعدك لتصبح مبدعًا رقميًا متكاملًا.')}</p>
                </div>

                <div class="curriculum-grid" style="display: grid; gap: 3rem;">
                    
                    <!-- Module 1 -->
                    <div class="learn-module" style="background: var(--c-white); padding: 3rem; border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); display: flex; gap: 2rem; align-items: center; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 300px;">
                            <h3 style="color: var(--c-accent-green); font-size: 1.5rem; margin-bottom: 1rem;"><i data-lucide="layout" style="vertical-align: middle; margin-right: 0.5rem;"></i> ${tr('💻 Website Foundations', '💻 ویب سائٹ کی بنیادیں', '💻 أساسيات المواقع')}</h3>
                            <ul style="list-style: none; padding: 0; line-height: 2;">
                                <li>✔️ ${tr('Understand website structure and layout', 'ویب سائٹ کے اسٹرکچر اور لے آؤٹ کو سمجھیں', 'فهم هيكل وتخطيط الموقع')}</li>
                                <li>✔️ ${tr('Create websites without writing code', 'کوڈ لکھے بغیر ویب سائٹس بنائیں', 'إنشاء مواقع بدون كتابة كود')}</li>
                                <li>✔️ ${tr('Turn ideas into real, functional websites using AI', 'آئیڈیاز کو حقیقی ویب سائٹس میں تبدیل کریں بذریعہ AI', 'تحويل الأفكار إلى مواقع حقيقية')}</li>
                                <li>✔️ ${tr('Build modern and responsive web pages', 'جدید اور ریسپانسیو ویب پیجز بنائیں', 'بناء صفحات حديثة ومتجاوبة')}</li>
                            </ul>
                        </div>
                        <div style="flex: 1; min-width: 300px;">
                             <img src="https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=800&auto=format&fit=crop" style="border-radius: var(--border-radius); box-shadow: var(--shadow-md);" alt="Layout Structure">
                        </div>
                    </div>

                    <!-- Module 2 -->
                    <div class="learn-module" style="background: var(--c-white); padding: 3rem; border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); display: flex; gap: 2rem; align-items: center; flex-wrap: wrap; flex-direction: row-reverse;">
                        <div style="flex: 1; min-width: 300px;">
                            <h3 style="color: var(--c-accent-green); font-size: 1.5rem; margin-bottom: 1rem;"><i data-lucide="palette" style="vertical-align: middle; margin-right: 0.5rem;"></i> ${tr('🎨 Smart & Beautiful Design', '🎨 اسمارٹ اور خوبصورت ڈیزائن', '🎨 تصميم ذكي وجميل')}</h3>
                            <ul style="list-style: none; padding: 0; line-height: 2;">
                                <li>✔️ ${tr('Color psychology and typography basics', 'رنگوں کی نفسیات اور ٹائپوگرافی کی بنیادیں', 'أساسيات الألوان والطباعة')}</li>
                                <li>✔️ ${tr('Clean UI/UX principles', 'صاف UI/UX کے اصول', 'مبادئ UI/UX النظيفة')}</li>
                                <li>✔️ ${tr('AI-powered design improvement', 'AI کی مدد سے ڈیزائن میں بہتری', 'تحسين التصميم بالذكاء الاصطناعي')}</li>
                                <li>✔️ ${tr('Mobile & desktop responsive layout', 'موبائل اور ڈیسک ٹاپ ریسپانسیو لے آؤٹ', 'تخطيط متجاوب للجوال وسطح المكتب')}</li>
                            </ul>
                        </div>
                        <div style="flex: 1; min-width: 300px;">
                             <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop" style="border-radius: var(--border-radius); box-shadow: var(--shadow-md);" alt="UI UX Design">
                        </div>
                    </div>

                    <!-- Module 3 -->
                    <div class="learn-module" style="background: var(--c-white); padding: 3rem; border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); display: flex; gap: 2rem; align-items: center; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 300px;">
                            <h3 style="color: var(--c-accent-green); font-size: 1.5rem; margin-bottom: 1rem;"><i data-lucide="cpu" style="vertical-align: middle; margin-right: 0.5rem;"></i> ${tr('🤖 AI-Powered Development', '🤖 AI سے چلنے والی ڈیویلپمنٹ', '🤖 التطوير بالذكاء الاصطناعي')}</h3>
                            <ul style="list-style: none; padding: 0; line-height: 2;">
                                <li>✔️ ${tr('Generate content using Gemini AI', 'Gemini AI استعمال کر کے مواد بنائیں', 'إنشاء محتوى بواسطة Gemini AI')}</li>
                                <li>✔️ ${tr('Add features using No-Code tools', 'نو-کوڈ اور Anti-Gravity ٹولز سے فیچرز شامل کریں', 'إضافة ميزات بأدوات بدون كود')}</li>
                                <li>✔️ ${tr('Auto-create sections and visuals', 'آٹو-کریئیٹ سیکشنز اور ویژولز', 'إنشاء تلقائي للأقسام والمرئيات')}</li>
                                <li>✔️ ${tr('Upgrade and improve websites instantly', 'ویب سائٹس کو فوری طور پر اپ گریڈ اور بہتر بنائیں', 'ترقية وتحسين المواقع فورًا')}</li>
                            </ul>
                        </div>
                        <div style="flex: 1; min-width: 300px;">
                             <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop" style="border-radius: var(--border-radius); box-shadow: var(--shadow-md);" alt="AI Interface Mockup">
                        </div>
                    </div>

                    <!-- Module 4 -->
                    <div class="learn-module" style="background: var(--c-white); padding: 3rem; border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); display: flex; gap: 2rem; align-items: center; flex-wrap: wrap; flex-direction: row-reverse;">
                         <div style="flex: 1; min-width: 300px;">
                            <h3 style="color: var(--c-accent-green); font-size: 1.5rem; margin-bottom: 1rem;"><i data-lucide="settings" style="vertical-align: middle; margin-right: 0.5rem;"></i> ${tr('🛠 Advanced Features', '🛠 جدید فیچرز', '🛠 ميزات متقدمة')}</h3>
                            <ul style="list-style: none; padding: 0; line-height: 2;">
                                <li>✔️ ${tr('Contact forms & interactive sections', 'رابطہ فارمز اور انٹرایکٹو سیکشنز', 'نماذج الاتصال والأقسام التفاعلية')}</li>
                                <li>✔️ ${tr('Multi-language support (Urdu, English, Arabic)', 'کثیر لسانی سپورٹ (اردو، انگریزی، عربی)', 'دعم لغات متعددة (أردو، إنجليزي، عربي)')}</li>
                                <li>✔️ ${tr('Animations and visual effects', 'اینیمیشنز اور ویژول ایفیکٹس', 'مؤثرات بصرية وحركية')}</li>
                                <li>✔️ ${tr('AI chatbot integration', 'AI چیٹ بوٹ انضمام', 'دمج روبوت الدردشة AI')}</li>
                            </ul>
                        </div>
                        <div style="flex: 1; min-width: 300px;">
                            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop" style="border-radius: var(--border-radius); box-shadow: var(--shadow-md);" alt="Advanced Multi Language Layout">
                        </div>
                    </div>

                    <!-- Module 5 -->
                    <div class="learn-module" style="background: var(--c-white); padding: 3rem; border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); display: flex; gap: 2rem; align-items: center; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 300px;">
                            <h3 style="color: var(--c-accent-green); font-size: 1.5rem; margin-bottom: 1rem;"><i data-lucide="globe" style="vertical-align: middle; margin-right: 0.5rem;"></i> ${tr('🌍 Go Professional', '🌍 پروفیشنل بنیں', '🌍 الاحترافية الرقمية')}</h3>
                            <ul style="list-style: none; padding: 0; line-height: 2;">
                                <li>✔️ ${tr('Domain & hosting basics', 'ڈومین اور ہوسٹنگ کی بنیادیں', 'أساسيات النطاق والاستضافة')}</li>
                                <li>✔️ ${tr('SEO fundamentals', 'SEO کے بنیادی اصول', 'أساسيات تحسين محركات البحث SEO')}</li>
                                <li>✔️ ${tr('Social media integration', 'سوشل میڈیا انضمام', 'تكامل وسائل التواصل الاجتماعي')}</li>
                                <li>✔️ ${tr('Build your personal digital brand', 'اپنا ذاتی ڈیجیٹل برانڈ بنائیں', 'بناء علامتك التجارية الرقمية الشخصية')}</li>
                            </ul>
                        </div>
                        <div style="flex: 1; min-width: 300px;">
                            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop" style="border-radius: var(--border-radius); box-shadow: var(--shadow-md);" alt="SEO Analytics">
                        </div>
                    </div>
                </div>
            </section>
        `,

        gallery: `
        <section class="section container fade-in" style = "padding-top: 60px; scroll-behavior: smooth;" >
                <div style="text-align: center; margin-bottom: 3rem;">
                    <div style="display: inline-block; padding: 0.5rem 1rem; background: rgba(250, 204, 21, 0.1); color: var(--c-accent-gold); border-radius: 50px; font-weight: bold; margin-bottom: 1rem;">
                        <i data-lucide="layers" style="width: 16px; margin-right: 0.5rem; display: inline; vertical-align: middle;"></i> 10+ Projects Created
                    </div>
                    <h1 class="section-title">${tr('Real Projects Built With AI', 'AI سے بنے اصلی پراجیکٹس', 'مشاريع حقيقية مبنية بالذكاء الاصطناعي')}</h1>
                    <p class="section-subtitle" style="color: var(--c-text-light); max-width: 600px; margin: 0 auto;">${tr('Explore real-world websites created using AI and modern no-code tools. Each project reflects creativity, structure, and professional design — without traditional coding.', 'AI اور جدید نو-کوڈ ٹولز کے استعمال سے بنی حقیقی ویب سائٹس کو دریافت کریں۔ یہ پراجیکٹس تخلیقی صلاحیت کو ظاہر کرتے ہیں۔', 'اكتشف مواقع واقعية تم إنشاؤها باستخدام الذكاء الاصطناعي وأدوات عدم البرمجة الحديثة.')}</p>
                </div>

                <div class="gallery-filters" style="display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;">
                    <button class="filter-btn active" data-filter="all">${tr('All', 'سب', 'الكل')}</button>
                    <button class="filter-btn" data-filter="portfolio">${tr('Portfolio', 'پورٹ فولیو', 'محفظة أعمال')}</button>
                    <button class="filter-btn" data-filter="business">${tr('Business', 'کاروبار', 'أعمال')}</button>
                    <button class="filter-btn" data-filter="education">${tr('Education', 'تعلیم', 'تعليم')}</button>
                    <button class="filter-btn" data-filter="blog">${tr('Blog', 'بلاگ', 'مدونة')}</button>
                </div>
                
                <div class="gallery-grid" id="galleryContainer">
                    
                    <!-- E-commerce / Portfolio -->
                    <div class="gallery-item" data-category="portfolio" style="border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt);">
                        <img src="https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=600&auto=format&fit=crop" alt="Portfolio Website Example">
                        <div class="gallery-overlay" style="background: linear-gradient(to top, rgba(17,17,17, 0.95), rgba(17,17,17, 0.3)); display:flex; flex-direction: column; justify-content: flex-end;">
                            <h4 class="project-title" style="color: var(--c-accent-gold);">${tr('Personal Portfolio Website', 'پرسنل پورٹ فولیو ویب سائٹ', 'موقع محفظة شخصية')}</h4>
                            <p style="font-size: 0.85rem; margin-bottom: 0.5rem;">${tr('Modern personal brand website built using AI-generated content and responsive design principles.', 'AI کے ذریعے بنائے گئے مواد اور ریسپانسیو ڈیزائن اصولوں کے ساتھ جدید پرسنل برانڈ ویب سائٹ۔', 'موقع علامة تجارية شخصية حديث مبني باستخدام المحتوى المولد بالذكاء الاصطناعي.')}</p>
                            <p style="font-size: 0.8rem; opacity: 0.8; margin-bottom: 1rem;"><i data-lucide="wrench" style="width: 14px; display:inline; vertical-align: middle;"></i> Tools: Gemini AI, Clean CSS</p>
                            <a href="#" class="btn btn-gold btn-sm" style="padding: 0.4rem 1rem; font-size: 0.85rem; align-self: flex-start;">${tr('Live Preview', 'لائیو پریویو', 'معاينة حية')} <i data-lucide="external-link" style="width: 14px; margin-left: 4px; display:inline; vertical-align: middle;"></i></a>
                        </div>
                    </div>

                    <!-- Business Landing Page -->
                    <div class="gallery-item" data-category="business" style="border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt);">
                        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" alt="Business Landing Page">
                        <div class="gallery-overlay" style="background: linear-gradient(to top, rgba(17,17,17, 0.95), rgba(17,17,17, 0.3)); display:flex; flex-direction: column; justify-content: flex-end;">
                            <h4 class="project-title" style="color: var(--c-accent-gold);">${tr('Business Landing Page', 'بزنس لینڈنگ پیج', 'صفحة هبوط للأعمال')}</h4>
                            <p style="font-size: 0.85rem; margin-bottom: 0.5rem;">${tr('Conversion-focused landing page with strong call-to-action and clean UI.', 'مضبوط کال-ٹو-ایکشن اور صاف UI کے ساتھ کنورژن پر مرکوز لینڈنگ پیج۔', 'صفحة هبوط تركز على التحويل مع دعوة قوية للعمل وواجهة مستخدم نظيفة.')}</p>
                            <p style="font-size: 0.8rem; opacity: 0.8; margin-bottom: 1rem;"><i data-lucide="wrench" style="width: 14px; display:inline; vertical-align: middle;"></i> Tools: Anti-Gravity, No-Code</p>
                            <a href="#" class="btn btn-gold btn-sm" style="padding: 0.4rem 1rem; font-size: 0.85rem; align-self: flex-start;">${tr('Live Preview', 'لائیو پریویو', 'معاينة حية')} <i data-lucide="external-link" style="width: 14px; margin-left: 4px; display:inline; vertical-align: middle;"></i></a>
                        </div>
                    </div>

                    <!-- Educational Platform Website -->
                    <div class="gallery-item" data-category="education" style="border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt);">
                        <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=600&auto=format&fit=crop" alt="Educational Platform Website">
                        <div class="gallery-overlay" style="background: linear-gradient(to top, rgba(17,17,17, 0.95), rgba(17,17,17, 0.3)); display:flex; flex-direction: column; justify-content: flex-end;">
                            <h4 class="project-title" style="color: var(--c-accent-gold);">${tr('Educational Platform Website', 'ایجوکیشنل پلیٹ فارم ویب سائٹ', 'موقع منصة تعليمية')}</h4>
                            <p style="font-size: 0.85rem; margin-bottom: 0.5rem;">${tr('AI-based learning website with multi-language support and structured layout.', 'کثیر لسانی سپورٹ اور ڈائنامک لے آؤٹ کے ساتھ AI پر مبنی سیکھنے کی ویب سائٹ۔', 'موقع تعليمي قائم على الذكاء الاصطناعي مع دعم لغات متعددة.')}</p>
                            <p style="font-size: 0.8rem; opacity: 0.8; margin-bottom: 1rem;"><i data-lucide="wrench" style="width: 14px; display:inline; vertical-align: middle;"></i> Tools: RTL CSS Config, Gemini</p>
                            <a href="#" class="btn btn-gold btn-sm" style="padding: 0.4rem 1rem; font-size: 0.85rem; align-self: flex-start;">${tr('Live Preview', 'لائیو پریویو', 'معاينة حية')} <i data-lucide="external-link" style="width: 14px; margin-left: 4px; display:inline; vertical-align: middle;"></i></a>
                        </div>
                    </div>

                    <!-- Islamic Academy Website -->
                    <div class="gallery-item" data-category="education" style="border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt);">
                        <img src="https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=600&auto=format&fit=crop" alt="Islamic Educational Website">
                        <div class="gallery-overlay" style="background: linear-gradient(to top, rgba(17,17,17, 0.95), rgba(17,17,17, 0.3)); display:flex; flex-direction: column; justify-content: flex-end;">
                            <h4 class="project-title" style="color: var(--c-accent-gold);">${tr('Islamic Academy Website', 'اسلامک اکیڈمی ویب سائٹ', 'موقع أكاديمية إسلامية')}</h4>
                            <p style="font-size: 0.85rem; margin-bottom: 0.5rem;">${tr('Simple, clean educational site with organized program sections and aesthetic typography.', 'منظم پروگرام سیکشنز اور دلکش ٹائپوگرافی کے ساتھ صاف تعلیمی سائٹ۔', 'موقع تعليمي بسيط ونظيف مع أقسام برامج منظمة.')}</p>
                            <p style="font-size: 0.8rem; opacity: 0.8; margin-bottom: 1rem;"><i data-lucide="wrench" style="width: 14px; display:inline; vertical-align: middle;"></i> Tools: No-Code Automation</p>
                            <a href="#" class="btn btn-gold btn-sm" style="padding: 0.4rem 1rem; font-size: 0.85rem; align-self: flex-start;">${tr('Live Preview', 'لائیو پریویو', 'معاينة حية')} <i data-lucide="external-link" style="width: 14px; margin-left: 4px; display:inline; vertical-align: middle;"></i></a>
                        </div>
                    </div>

                    <!-- AI Blog -->
                    <div class="gallery-item" data-category="blog" style="border-radius: var(--border-radius-lg); box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt);">
                        <img src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=600&auto=format&fit=crop" alt="AI-powered Blog Website">
                        <div class="gallery-overlay" style="background: linear-gradient(to top, rgba(17,17,17, 0.95), rgba(17,17,17, 0.3)); display:flex; flex-direction: column; justify-content: flex-end;">
                            <h4 class="project-title" style="color: var(--c-accent-gold);">${tr('AI-Powered Blog', 'AI سے چلنے والا بلاگ', 'مدونة مدعومة بالذكاء الاصطناعي')}</h4>
                            <p style="font-size: 0.85rem; margin-bottom: 0.5rem;">${tr('Automated blog system with AI-generated articles and full SEO optimization tools.', 'AI کے ذریعے لکھے گئے مضامین اور SEO ٹولز کے ساتھ آٹومیٹڈ بلاگ سسٹم۔', 'نظام مدونة آلي مع مقالات مولدة بالذكاء الاصطناعي وتحسين SEO.')}</p>
                            <p style="font-size: 0.8rem; opacity: 0.8; margin-bottom: 1rem;"><i data-lucide="wrench" style="width: 14px; display:inline; vertical-align: middle;"></i> Tools: Gemini AI integration</p>
                            <a href="#" class="btn btn-gold btn-sm" style="padding: 0.4rem 1rem; font-size: 0.85rem; align-self: flex-start;">${tr('Live Preview', 'لائیو پریویو', 'معاينة حية')} <i data-lucide="external-link" style="width: 14px; margin-left: 4px; display:inline; vertical-align: middle;"></i></a>
                        </div>
                    </div>

                    <!-- Coming Soon Project (6th Element for strict 3-col grid logic) -->
                    <div class="gallery-item" data-category="all" style="border-radius: var(--border-radius-lg); border: 2px dashed var(--c-text-light); display: flex; align-items: center; justify-content: center; background: var(--c-bg-alt); flex-direction: column;">
                        <i data-lucide="hammer" style="width: 48px; height: 48px; color: var(--c-text-light); margin-bottom: 1rem; opacity: 0.5;"></i>
                        <h4 style="color: var(--c-text-light); font-size: 1.2rem;">${tr('Coming Soon', 'جلد آ رہا ہے', 'قريباً')}</h4>
                        <p style="color: var(--c-text-light); font-size: 0.85rem; max-width: 80%; text-align: center;">${tr('More projects being developed by our amazing students.', 'ہمارے طلباء کے ذریعہ مزید پروجیکٹس تیار کیے جا رہے ہیں۔', 'المزيد من المشاريع قيد التطوير بواسطة طلابنا.')}</p>
                    </div>
                </div>

                <!--Premium Transformation Section-- >
        <div class="transformation-container" style="margin-top: 5rem;">
            <div>
                <h2 style="font-size: 2.2rem; margin-bottom: 1rem;">${tr('Before & After Transformation', 'پہلے اور بعد کی تبدیلی', 'التحول قبل وبعد')}</h2>
                <p style="font-size: 1.1rem; opacity: 0.9; margin-bottom: 2rem;">${tr('See the difference between a traditional basic layout and an AI-improved professional version. This increases trust instantly.', 'ایک عام روایتی لے آؤٹ اور AI کے ذریعے بہتر بنائے گئے پروفیشنل ورژن کے درمیان فرق دیکھیں۔', 'شاهد الفرق بين التخطيط الأساسي التقليدي والنسخة الاحترافية المحسنة بالذكاء الاصطناعي.')}</p>

                <div style="background: rgba(0,0,0,0.2); padding: 1.5rem; border-radius: var(--border-radius); border-left: 4px solid var(--c-accent-gold);">
                    <p style="font-style: italic; font-size: 1.1rem; margin: 0; font-weight: 500;">
                        "${tr('These projects prove that professional websites can be built using AI — without writing complex code.', 'یہ پروجیکٹس ثابت کرتے ہیں کہ پیچیدہ کوڈ لکھے بغیر، AI کی مدد سے پروفیشنل ویب سائٹس بنائی جا سکتی ہیں۔', 'تثبت هذه المشاريع أنه يمكن بناء مواقع احترافية باستخدام الذكاء الاصطناعي — دون كتابة كود معقد.')}"
                    </p>
                </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div class="transform-box">
                    <span style="display: block; font-weight: bold; margin-bottom: 0.5rem; color: #ff6b6b; font-size: 0.9rem; text-transform: uppercase;">${tr('Basic Version', 'بنیادی ورژن', 'النسخة الأساسية')}</span>
                    <!-- Used a simplistic wireframe feeling image representing 'before' -->
                    <img src="https://images.unsplash.com/photo-1555421689-d68471e189f2?q=80&w=600&auto=format&fit=crop" style="filter: grayscale(80%) blur(1px); border: 2px solid rgba(255,255,255,0.1);" alt="Basic Website">
                </div>
                <div class="transform-box" style="border-color: var(--c-accent-gold); box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
                    <span style="display: block; font-weight: bold; margin-bottom: 0.5rem; color: var(--c-accent-gold); font-size: 0.9rem; text-transform: uppercase;">${tr('AI-Improved Professional Version 🔥', 'AI سے بہتر پروفیشنل ورژن 🔥', 'نسخة احترافية محسنة بالذكاء الاصطناعي 🔥')}</span>
                    <!-- Used a very clean, dynamic dashboard feeling image representing 'after' -->
                    <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" style="border: 2px solid var(--c-accent-gold);" alt="Advanced Website">
                </div>
            </div>
        </div>

            </section>
        `,

        testimonials: `
        <section class="section container fade-in" style = "padding-top: 60px; text-align: center;" >
                <h1 class="section-title">${tr('What Our Students Say', 'ہمارے طلباء کیا کہتے ہیں', 'ماذا يقول طلابنا')}</h1>
                <p class="section-subtitle">${tr('Real experiences from students building their futures.', 'اپنا مستقبل بنانے والے طلباء کے حقیقی تجربات۔', 'تجارب حقيقية لطلاب يبنون مستقبلهم.')}</p>

                <div class="testimonials-track-container" style="margin-top: 3rem;">
                    <div class="testimonials-track">
                        <!-- Group 1 -->
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Amna">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"This course helped me understand AI-based website building in a very practical way. I never imagined creating professional websites without coding would be this structured and clear."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Amna R.</h4>
                        </div>
                        
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Fatima">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"The step-by-step teaching method made everything simple. The live sessions and practical tasks gave me full confidence to build real projects."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Fatima A.</h4>
                        </div>
                        
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Zainab">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"I appreciate the focus on modern tools and real implementation. This platform truly makes AI learning accessible and highly organized."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Zainab K.</h4>
                        </div>

                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1579621970284-be236e6cebb5?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Ayesha">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"An incredible journey from knowing nothing to developing complete eCommerce flows. The guidance from the instructor is truly a blessing."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Ayesha S.</h4>
                        </div>
                        
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1623091410901-00e2d268901f?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Maryam">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"A safe, modest, and incredibly respectful learning environment for women who want to enter the remote tech workforce globally."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Maryam F.</h4>
                        </div>
                        
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1584883492576-8805f1594e9f?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Haleema">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"Before this course, I thought making apps and websites meant writing thousands of lines of code. Now I build pages in just hours. Alhamdulillah!"</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Haleema R.</h4>
                        </div>

                        <!-- Duplicate Group 1 for Infinite Scroll -->
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Amna">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"This course helped me understand AI-based website building in a very practical way. I never imagined creating professional websites without coding would be this structured and clear."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Amna R.</h4>
                        </div>
                        
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Fatima">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"The step-by-step teaching method made everything simple. The live sessions and practical tasks gave me full confidence to build real projects."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Fatima A.</h4>
                        </div>
                        
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Zainab">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"I appreciate the focus on modern tools and real implementation. This platform truly makes AI learning accessible and highly organized."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Zainab K.</h4>
                        </div>

                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1579621970284-be236e6cebb5?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Ayesha">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"An incredible journey from knowing nothing to developing complete eCommerce flows. The guidance from the instructor is truly a blessing."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Ayesha S.</h4>
                        </div>
                        
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1623091410901-00e2d268901f?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Maryam">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"A safe, modest, and incredibly respectful learning environment for women who want to enter the remote tech workforce globally."</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Maryam F.</h4>
                        </div>
                        
                        <div class="testimonial-card" style="background: var(--c-white); padding: 2.5rem; border-radius: 20px; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt); position: relative; text-align: left;">
                            <img src="https://images.unsplash.com/photo-1584883492576-8805f1594e9f?q=80&w=200&auto=format&fit=crop" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; box-shadow: var(--shadow-md); border: 3px solid var(--c-white); position: absolute; top: -40px; left: 2.5rem;" alt="Haleema">
                            <div style="margin-top: 1.5rem; color: var(--c-accent-gold); margin-bottom: 0.5rem;">
                                <i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i><i data-lucide="star" style="width: 18px; fill: currentColor;"></i>
                            </div>
                            <p style="font-style: italic; color: var(--c-text-light); line-height: 1.8;">"Before this course, I thought making apps and websites meant writing thousands of lines of code. Now I build pages in just hours. Alhamdulillah!"</p>
                            <h4 style="margin-top: 1.5rem; color: var(--c-primary);">🧕 Haleema R.</h4>
                        </div>
                    </div>
                </div>

                <div style="margin-top: 4rem; padding: 2rem; background: var(--c-bg-alt); border-radius: var(--border-radius-lg); text-align: center;">
                    <h3 style="color: var(--c-primary); margin-bottom: 1.5rem;"><i data-lucide="shield-check" style="vertical-align: middle; color: #22c55e;"></i> ${tr('Why Students Trust This Course', 'طلباء اس کورس پر کیوں بھروسہ کرتے ہیں', 'لماذا يثق الطلاب في هذه الدورة')}</h3>
                    <div style="display: flex; gap: 2rem; justify-content: center; flex-wrap: wrap; color: var(--c-text-light); font-weight: 500;">
                        <span><i data-lucide="check-circle" style="width: 18px; vertical-align: middle; color: var(--c-accent-gold);"></i> Practical learning</span>
                        <span><i data-lucide="check-circle" style="width: 18px; vertical-align: middle; color: var(--c-accent-gold);"></i> Clear structure</span>
                        <span><i data-lucide="check-circle" style="width: 18px; vertical-align: middle; color: var(--c-accent-gold);"></i> Live guidance</span>
                        <span><i data-lucide="check-circle" style="width: 18px; vertical-align: middle; color: var(--c-accent-gold);"></i> Real project building</span>
                    </div>
                </div>
            </section>
        `,

        notes: `
        <section class="section container fade-in" style = "padding-top: 60px;" >
                <div style="text-align: center; margin-bottom: 3rem;">
                    <div style="display: inline-block; padding: 0.5rem 1rem; background: rgba(34, 197, 94, 0.1); color: #22c55e; border-radius: 50px; font-weight: bold; margin-bottom: 1rem;">
                        <i data-lucide="book-open" style="width: 16px; margin-right: 0.5rem; display: inline; vertical-align: middle;"></i> Day ${status?.day || 8} Notes
                    </div>
                    <h1 class="section-title">Day ${status?.day || 8} Notes & Key Learnings</h1>
                    <p class="section-subtitle">This page contains important highlights and learning outcomes from Day ${status?.day || 8}.</p>
                    <a href="#" class="btn btn-gold" style="margin-top: 1rem;"><i data-lucide="download" style="width: 18px; vertical-align: middle;"></i> Download Notes (PDF)</a>
                </div>

                <div class="notes-accordion" style="max-width: 800px; margin: 0 auto;">
                    <div class="accordion-item active">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="clipboard-list" style="color: var(--c-accent-gold);"></i> 📌 Topic Covered Today</span>
                            <i data-lucide="chevron-down"></i>
                        </div>
                        <div class="accordion-body">
                            Advanced UI structures, generating responsive layouts automatically with AI, and preparing the workspace for production. We explored how to frame perfect prompts to generate entire sections seamlessly.
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="hammer" style="color: var(--c-accent-gold);"></i> 📌 Tools Used</span>
                            <i data-lucide="chevron-down"></i>
                        </div>
                        <div class="accordion-body">
                            We utilized Anti-Gravity alongside Gemini Pro for code generation, and specifically utilized the VS Code Live Server extension to test changes rapidly.
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="brain" style="color: var(--c-accent-gold);"></i> 📌 Key Concepts</span>
                            <i data-lucide="chevron-down"></i>
                        </div>
                        <div class="accordion-body">
                            <ul style="padding-left: 1.5rem; line-height: 1.8;">
                                <li>The logic of No-Code visual building mapped to real HTML/CSS.</li>
                                <li>Using CSS Grid vs Flexbox effectively via prompts.</li>
                                <li>Translating static designs into interactive interfaces.</li>
                            </ul>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="edit-3" style="color: var(--c-accent-gold);"></i> 📌 Practical Task</span>
                            <i data-lucide="chevron-down"></i>
                        </div>
                        <div class="accordion-body">
                            Build a single landing page with a primary Hero section, an About section containing a modular 3-column grid, and a standard Footer. Implement fully responsive behavior.
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="alert-circle" style="color: var(--c-accent-gold);"></i> 📌 Important Reminder</span>
                            <i data-lucide="chevron-down"></i>
                        </div>
                        <div class="accordion-body" style="font-weight: bold; color: #ef4444;">
                            Please complete and review this task before the next live session. Consistency and discipline convert knowledge into real skills!
                        </div>
                    </div>
                </div>

                <!-- NEW ROADMAP BLOCK -->
                <div style="text-align: center; margin-top: 5rem; margin-bottom: 3rem;">
                    <div style="display: inline-block; padding: 0.5rem 1rem; background: rgba(250, 204, 21, 0.1); color: var(--c-accent-gold); border-radius: 50px; font-weight: bold; margin-bottom: 1rem;">
                        <i data-lucide="map" style="width: 16px; margin-right: 0.5rem; display: inline; vertical-align: middle;"></i> Roadmap
                    </div>
                    <h2 class="section-title" style="font-size: 2.2rem; color: var(--c-primary);">Course Journey – What We Learned So Far</h2>
                </div>

                <div class="notes-accordion roadmap-accordion" style="max-width: 800px; margin: 0 auto; margin-bottom: 5rem;">
                    
                    <!-- Day 1 -->
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.75rem;"><span class="day-badge">Day 1</span> What is AntiGravity? How to Use It?</span>
                            <i data-lucide="chevron-down" style="color: var(--c-accent-gold);"></i>
                        </div>
                        <div class="accordion-body">
                            <ul class="roadmap-list">
                                <li><i data-lucide="check-circle"></i> Introduction to AntiGravity</li>
                                <li><i data-lucide="check-circle"></i> What it is and why we use it</li>
                                <li><i data-lucide="check-circle"></i> Basic setup and usage</li>
                                <li><i data-lucide="check-circle"></i> How it helps in AI website building</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Day 2 -->
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.75rem;"><span class="day-badge">Day 2</span> What Are Extensions? How to Use Them?</span>
                            <i data-lucide="chevron-down" style="color: var(--c-accent-gold);"></i>
                        </div>
                        <div class="accordion-body">
                            <ul class="roadmap-list">
                                <li><i data-lucide="check-circle"></i> What browser extensions are</li>
                                <li><i data-lucide="check-circle"></i> Why they are important</li>
                                <li><i data-lucide="check-circle"></i> How to install and use extensions</li>
                                <li><i data-lucide="check-circle"></i> How they improve AI workflow</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Day 3 -->
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.75rem;"><span class="day-badge">Day 3</span> Practice & Building an Extension</span>
                            <i data-lucide="chevron-down" style="color: var(--c-accent-gold);"></i>
                        </div>
                        <div class="accordion-body">
                            <ul class="roadmap-list">
                                <li><i data-lucide="check-circle"></i> Practiced using AntiGravity</li>
                                <li><i data-lucide="check-circle"></i> Built a simple custom extension</li>
                                <li><i data-lucide="check-circle"></i> Understood automation basics</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Day 5 -->
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.75rem;"><span class="day-badge">Day 5</span> What is a Website & How to Create It?</span>
                            <i data-lucide="chevron-down" style="color: var(--c-accent-gold);"></i>
                        </div>
                        <div class="accordion-body">
                            <ul class="roadmap-list">
                                <li><i data-lucide="check-circle"></i> What a website is</li>
                                <li><i data-lucide="check-circle"></i> Website structure basics</li>
                                <li><i data-lucide="check-circle"></i> How to create a website using AI tools</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Day 6 -->
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.75rem;"><span class="day-badge">Day 6</span> Practice + Domain & Hosting Concepts</span>
                            <i data-lucide="chevron-down" style="color: var(--c-accent-gold);"></i>
                        </div>
                        <div class="accordion-body">
                            <ul class="roadmap-list">
                                <li><i data-lucide="check-circle"></i> Practiced website building</li>
                                <li><i data-lucide="check-circle"></i> What is a domain name</li>
                                <li><i data-lucide="check-circle"></i> What is hosting</li>
                                <li><i data-lucide="check-circle"></i> Difference between local and live website</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Day 7 -->
                    <div class="accordion-item">
                        <div class="accordion-header">
                            <span style="display: flex; align-items: center; gap: 0.75rem;"><span class="day-badge">Day 7</span> Hosting the Website Live</span>
                            <i data-lucide="chevron-down" style="color: var(--c-accent-gold);"></i>
                        </div>
                        <div class="accordion-body">
                            <ul class="roadmap-list">
                                <li><i data-lucide="check-circle"></i> Uploaded project to GitHub</li>
                                <li><i data-lucide="check-circle"></i> Connected repository to Vercel</li>
                                <li><i data-lucide="check-circle"></i> Deployed website</li>
                                <li><i data-lucide="check-circle"></i> Generated live link</li>
                            </ul>
                        </div>
                    </div>

                </div>

            </section>
        `,

        support: `
        <section class="section container fade-in" style = "padding-top: 60px;" >
            <div style="text-align: center; margin-bottom: 3rem;">
                <div style="display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 80px; background: rgba(250, 204, 21, 0.1); color: var(--c-accent-gold); border-radius: 50%; margin-bottom: 1rem;">
                    <i data-lucide="book-heart" style="width: 40px; height: 40px;"></i>
                </div>
                <h1 class="section-title">${tr('Support the Mission', 'مشن کو سپورٹ کریں', 'ادعم المهمة')}</h1>
                <p class="section-subtitle" style="font-weight: bold; color: var(--c-primary); font-size: 1.2rem;">${tr('Education First. Always Free.', 'تعلیم سب سے پہلے۔ ہمیشہ مفت۔', 'التعليم أولاً. دائمًا مجاني.')}</p>
                <p style="max-width: 600px; margin: 0 auto; color: var(--c-text-light); line-height: 1.8;">
                    ${tr('This platform was built with one clear purpose: To provide high-quality AI and website education to students — without financial barriers.', 'یہ پلیٹ فارم ایک واضح مقصد کے ساتھ بنایا گیا ہے: طلباء کو اعلیٰ معیار کی AI اور ویب سائٹ کی تعلیم فراہم کرنا — مالی رکاوٹوں کے بغیر۔', 'توفير تعليم عالي الجودة في الذكاء الاصطناعي والمواقع للطلاب — بدون حواجز مالية.')}
                    <br><br><span style="font-weight: bold;">${tr('All courses remain completely free. No hidden charges. No locked content.', 'تمام کورسز مکمل طور پر مفت ہیں۔ کوئی پوشیدہ چارجز نہیں۔ کوئی مقفل مواد نہیں۔', 'جميع الدورات مجانية. لا توجد رسوم خفية. لا يوجد محتوى مقفل.')}</span>
                    </p>
                    </div>

                    <div class="learn-module" style="background: var(--c-white); border-radius: var(--border-radius-lg); padding: 4rem; box-shadow: var(--shadow-sm); border: 1px solid var(--c-bg-alt);">
                        <div class="about-grid" style="align-items: flex-start;">
                            <div>
                                <div style="position: relative;">
                                    <img src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800&auto=format&fit=crop" style="border-radius: var(--border-radius-lg); margin-bottom: 1rem; box-shadow: var(--shadow-sm);" alt="Teacher conducting online class">
                                </div>
                                <!-- Trust Booster Section -->
                                <div style="background: rgba(255, 255, 255, 0.9); border: 1px solid var(--c-bg-alt); padding: 1.5rem; border-radius: var(--border-radius); text-align: center; margin-top: 2rem;">
                                    <i data-lucide="shield-check" style="color: var(--c-accent-green); width: 32px; height: 32px; margin-bottom: 0.5rem;"></i>
                                    <h4 style="margin-bottom: 0.5rem; color: var(--c-primary);">${tr('Transparency Promise', 'شفافیت کا وعدہ', 'وعد الشفافية')}</h4>
                                    <p style="font-size: 0.9rem; margin: 0; color: var(--c-text-light);">${tr('Every contribution directly supports platform growth and free education initiatives.', 'ہر تعاون براہ راست پلیٹ فارم کی ترقی اور مفت تعلیم کے اقدامات میں مدد کرتا ہے۔', 'كل مساهمة تدعم مباشرة نمو المنصة ومبادرات التعليم المجاني.')}</p>
                                </div>
                            </div>
                            <div>
                                <h3 style="color: var(--c-accent-green); font-size: 1.8rem; margin-bottom: 1rem;">🌟 ${tr('Become a Supporter (Optional)', 'سپورٹر بنیں (اختیاری)', 'كن داعمًا (اختياري)')}</h3>
                                <p style="color: var(--c-text-light); line-height: 1.8;">${tr('If you truly benefit from the teaching style and would like to help us continue creating more free courses, you may contribute voluntarily.', 'اگر آپ واقعی پڑھانے کے انداز سے فائدہ اٹھاتے ہیں اور مزید مفت کورسز بنانے میں ہماری مدد کرنا چاہتے ہیں، تو آپ رضاکارانہ طور پر حصہ ڈال سکتے ہیں۔', 'إذا كنت تستفيد حقًا من أسلوب التدريس وترغب في مساعدتنا في إنشاء المزيد، يمكنك المساهمة.')}</p>

                                <div style="margin: 2rem 0;">
                                    <h4 style="margin-bottom: 1rem; font-size: 1.1rem; color: var(--c-primary);">${tr('Your support helps cover:', 'آپ کا تعاون ان چیزوں کو کور کرنے میں مدد کرتا ہے:', 'دعمك يساعد في تغطية:')}</h4>
                                    <ul style="list-style: none; padding: 0; line-height: 2;">
                                        <li><i data-lucide="check" style="color: var(--c-accent-gold); width: 16px; margin-right: 0.5rem; vertical-align: middle;"></i> ${tr('Zoom subscription & class hosting costs', 'زوم سبسکرپشن اور کلاس ہوسٹنگ کے اخراجات', 'تكاليف اشتراك زووم واستضافة الفصول')}</li>
                                        <li><i data-lucide="check" style="color: var(--c-accent-gold); width: 16px; margin-right: 0.5rem; vertical-align: middle;"></i> ${tr('AI tools and software expenses', 'AI ٹولز اور سافٹ ویئر کے اخراجات', 'نفقات أدوات الذكاء الاصطناعي')}</li>
                                        <li><i data-lucide="check" style="color: var(--c-accent-gold); width: 16px; margin-right: 0.5rem; vertical-align: middle;"></i> ${tr('Website maintenance & upgrades', 'ویب سائٹ کی بحالی اور اپ گریڈ', 'صيانة الموقع وتحديثه')}</li>
                                        <li><i data-lucide="check" style="color: var(--c-accent-gold); width: 16px; margin-right: 0.5rem; vertical-align: middle;"></i> ${tr('Development of future free programs', 'مستقبل کے مفت پروگرامز کی تیاری', 'تطوير برامج مجانية مستقبلية')}</li>
                                    </ul>
                                </div>

                                <div style="margin: 2rem 0;">
                                    <h4 style="margin-bottom: 1rem; font-size: 1.1rem; color: var(--c-primary);">${tr('🤝 Why Contributions Matter', '🤝 تعاون کیوں ضروری ہے', '🤝 لماذا المساهمات مهمة')}</h4>
                                    <p style="color: var(--c-text-light); margin-bottom: 0.5rem;">${tr('When students support voluntarily, it allows us to:', 'جب طلباء رضاکارانہ طور پر تعاون کرتے ہیں، تو یہ ہمیں اس قابل بناتا ہے:', 'عندما يدعم الطلاب طواعية، فإن ذلك يتيح لنا:')}</p>
                                    <ul style="list-style: none; padding: 0; line-height: 2;">
                                        <li><i data-lucide="users" style="color: var(--c-text-light); width: 16px; margin-right: 0.5rem; vertical-align: middle;"></i> ${tr('Keep courses accessible for everyone', 'کورسز کو سب کے لیے قابل رسائی رکھنا', 'إبقاء الدورات متاحة للجميع')}</li>
                                        <li><i data-lucide="trending-up" style="color: var(--c-text-light); width: 16px; margin-right: 0.5rem; vertical-align: middle;"></i> ${tr('Launch more advanced AI programs', 'مزید ایڈوانس AI پروگرامز لانچ کرنا', 'إطلاق برامج ذكاء اصطناعي متقدمة')}</li>
                                        <li><i data-lucide="award" style="color: var(--c-text-light); width: 16px; margin-right: 0.5rem; vertical-align: middle;"></i> ${tr('Maintain high teaching quality', 'تدریس کا اعلیٰ معیار برقرار رکھنا', 'الحفاظ على جودة التدريس العالية')}</li>
                                    </ul>
                                </div>

                                <div style="background: var(--c-bg-alt); padding: 1.5rem; border-radius: var(--border-radius); border-left: 4px solid var(--c-accent-gold); margin-bottom: 2rem;">
                                    <span style="font-weight: bold; display: block; margin-bottom: 1rem; color: var(--c-primary); font-size: 1.2rem;">${tr('Suggested Contribution: 3000 PKR', 'تجویز کردہ تعاون: 3000 PKR', 'المساهمة المقترحة: ٣٠٠٠ روبية باكستانية')}</span>
                                    <p style="font-size: 0.95rem; margin: 0; color: var(--c-text-main); line-height: 1.6;">
                                        <span style="font-weight: bold;">${tr('But please remember: This is completely optional.', 'لیکن براہ کرم یاد رکھیں: یہ مکمل طور پر اختیاری ہے۔', 'لكن يرجى التذكر: هذا اختياري تمامًا.')}</span><br>
                                            ${tr('If you are unable to contribute, you can continue learning freely — without any limitation. Learning will never be restricted.', 'اگر آپ تعاون کرنے سے قاصر ہیں، تو آپ بلا جھجک مفت سیکھنا جاری رکھ سکتے ہیں۔ سیکھنے پر کبھی پابندی نہیں لگائی جائے گی۔', 'إذا كنت غير قادر على المساهمة، يمكنك الاستمرار بحرية دون أي قيود.')}<br><br>
                                                <i style="color: var(--c-text-light);">${tr('You are not paying for access. You are supporting a mission.', 'آپ رسائی کے لیے ادائیگی نہیں کر رہے ہیں۔ آپ ایک مشن کی حمایت کر رہے ہیں۔', 'أنت لا تدفع مقابل الوصول. أنت تدعم مهمة.')}</i>
                                            </p>
                                            </div>

                                            <!-- Buttons Section -->
                                            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                                                <a href="#contact" class="btn btn-gold" style="flex: 1; text-align: center; min-width: 200px;">
                                                    <i data-lucide="heart-handshake" style="width: 18px; margin-right: 6px; display: inline-block; vertical-align: middle;"></i>
                                                    ${tr('Support the Mission', 'مشن کو سپورٹ کریں', 'ادعم المهمة')}
                                                </a>
                                                <a href="#learn" class="btn btn-outline" style="flex: 1; text-align: center; min-width: 200px;">
                                                    <i data-lucide="play-circle" style="width: 18px; margin-right: 6px; display: inline-block; vertical-align: middle;"></i>
                                                    ${tr('Continue Learning Free', 'مفت سیکھنا جاری رکھیں', 'استمر في التعلم مجانًا')}
                                                </a>
                                            </div>
                                        </div>
                                </div>
                            </div>
                        </section>
                        `,

        contact: `
                        <section class="section container fade-in" style="padding-top: 60px;">
                            <div class="contact-wrapper">
                                <div class="contact-info">
                                    <div>
                                        <h1 class="section-title" style="text-align: left; margin-bottom: 0.5rem;">${tr('Get in Touch', 'ہم سے رابطہ کریں', 'تواصل معنا')}</h1>
                                        <p style="color: var(--c-text-light); margin-bottom: 2rem;">${tr('Ready to begin your journey or collaborate? Reach out to us below.', 'اپنا سفر شروع کرنے یا تعاون کے لیے تیار ہیں؟ نیچے ہم سے رابطہ کریں۔', 'هل أنت مستعد لبدء رحلتك أو التعاون؟ تواصل معنا أدناه.')}</p>
                                    </div>

                                    <div class="contact-item">
                                        <div class="contact-icon"><i data-lucide="mail"></i></div>
                                        <div>
                                            <h4 style="font-size: 1.1rem; margin-bottom: 0.2rem;">Email Address</h4>
                                            <p style="color: var(--c-text-light); margin: 0;">admissions@advancedsoftware.com</p>
                                        </div>
                                    </div>

                                    <div style="margin-top: 2rem;">
                                        <a href="${WA_LINK}" target="_blank" class="btn btn-gold" style="width: 100%; display: flex; justify-content: center; background-color: #25D366; color: white;">
                                            <i data-lucide="message-circle" style="width: 18px; margin-right: 8px;"></i> ${tr('Join WhatsApp Channel', 'واٹس ایپ چینل جوائن کریں', 'انضم لقناة واتساب')}
                                        </a>
                                        <a href="${FB_LINK}" target="_blank" class="btn btn-primary" style="width: 100%; display: flex; justify-content: center; margin-top: 1rem; background-color: #1877F2; color: white;">
                                            <i data-lucide="facebook" style="width: 18px; margin-right: 8px;"></i> ${tr('Join Facebook Group', 'فیس بک گروپ جوائن کریں', 'انضم لمجموعة فيسبوك')}
                                        </a>
                                    </div>
                                </div>

                                <div>
                                    <form class="contact-form" onsubmit="event.preventDefault(); alert('${tr('Message sent successfully! We will reply soon.', 'پیغام کامیابی سے بھیج دیا گیا! ہم جلد ہی جواب دیں گے۔', 'تم إرسال الرسالة بنجاح! سنرد قريباً.')}');">
                                        <div class="form-group">
                                            <label for="name">${tr('Full Name', 'پورا نام', 'الاسم الكامل')}</label>
                                            <input type="text" id="name" class="form-control" style="padding: 0.8rem; border-radius: var(--border-radius); border: 1px solid var(--c-bg-alt); outline: none;" placeholder="${tr('E.g. Student Name', 'جیسے طالب علم کا نام', 'مثل اسم الطالب')}" required>
                                        </div>
                                        <div class="form-group" style="margin-top: 1rem;">
                                            <label for="email">${tr('Email Address', 'ای میل ایڈریس', 'عنوان البريد الإلكتروني')}</label>
                                            <input type="email" id="email" class="form-control" style="padding: 0.8rem; border-radius: var(--border-radius); border: 1px solid var(--c-bg-alt); outline: none;" placeholder="you@example.com" required>
                                        </div>
                                        <div class="form-group" style="margin-top: 1rem;">
                                            <label for="message">${tr('Your Message', 'آپ کا پیغام', 'رسالتك')}</label>
                                            <textarea id="message" class="form-control" style="padding: 0.8rem; border-radius: var(--border-radius); border: 1px solid var(--c-bg-alt); outline: none; min-height: 120px;" placeholder="${tr('Tell us how we can help you...', 'ہمیں بتائیں ہم آپ کی کیسے مدد کر سکتے ہیں...', 'أخبرنا كيف يمكننا مساعدتك...')}" required></textarea>
                                        </div>
                                        <button type="submit" class="btn btn-primary" style="margin-top: 1rem; width: 100%;">${tr('Send Message', 'پیغام بھیجیں', 'إرسال الرسالة')}</button>
                                    </form>
                                </div>
                            </div>
                        </section>
                        `
    };
}

// --- DOM ELEMENTS & ROUTER ---
document.addEventListener("DOMContentLoaded", () => {
    // Initial configuration
    const langSwitcher = document.getElementById("lang-switcher");
    const currentLang = localStorage.getItem('appLang') || 'en';
    if (langSwitcher) {
        langSwitcher.value = currentLang;
    }

    // Apply initial static translations and RTL
    applyTranslationsAndRTL(currentLang);

    // Language switch listener
    if (langSwitcher) {
        langSwitcher.addEventListener('change', (e) => {
            localStorage.setItem('appLang', e.target.value);
            applyTranslationsAndRTL(e.target.value);
            // Reload current page to reflect new language
            const hash = window.location.hash.replace("#", "") || "home";
            loadPage(hash);
        });
    }

    const appContent = document.getElementById("app-content");
    const navLinks = document.querySelectorAll(".nav-link");
    const navbar = document.getElementById("navbar");
    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");

    if (mobileMenu && navLinks.length > 0) {
        mobileMenu.innerHTML = '';
        navLinks.forEach(link => {
            const clone = link.cloneNode(true);
            mobileMenu.appendChild(clone);
        });
    }

    const allNavLinks = document.querySelectorAll(".nav-link");

    function loadPage(pageKey) {
        const pages = getPages();
        if (!pages[pageKey]) pageKey = "home";

        appContent.innerHTML = "";
        setTimeout(() => {
            appContent.innerHTML = pages[pageKey];
            lucide.createIcons();

            const animatedEls = document.querySelectorAll(".fade-in");
            animatedEls.forEach(el => {
                setTimeout(() => el.classList.add("visible"), 50);
            });

            // Filtering Logic for Gallery
            if (pageKey === 'gallery') {
                const filterBtns = document.querySelectorAll('.filter-btn');
                const galleryItems = document.querySelectorAll('.gallery-item');

                filterBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        filterBtns.forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');

                        const filterVal = btn.getAttribute('data-filter');

                        galleryItems.forEach(item => {
                            if (filterVal === 'all' || item.getAttribute('data-category') === filterVal || item.getAttribute('data-category') === 'all') {
                                item.style.display = 'block';
                            } else {
                                item.style.display = 'none';
                            }
                        });
                    });
                });
            }

            // Remove Live Badge logic
            // Animate progress bar fill after load
            setTimeout(() => {
                const fill = document.querySelector('.progress-fill');
                if (fill) fill.style.width = fill.getAttribute('data-progress');
            }, 300);

            // Accordion functionality for Notes Page
            if (pageKey === 'notes') {
                const accHeaders = document.querySelectorAll('.accordion-header');
                accHeaders.forEach(header => {
                    header.addEventListener('click', () => {
                        const item = header.parentElement;
                        const isActive = item.classList.contains('active');

                        document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

                        if (!isActive) {
                            item.classList.add('active');
                        }
                    });
                });
            }

            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 50);

        allNavLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + pageKey) {
                link.classList.add("active");
            }
        });

        if (mobileMenu) mobileMenu.style.display = 'none';
    }

    const initialHash = window.location.hash.replace("#", "") || "home";
    loadPage(initialHash);

    window.addEventListener("hashchange", () => {
        const hash = window.location.hash.replace("#", "") || "home";
        loadPage(hash);
    });

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "var(--shadow-sm)";
            navbar.style.padding = "0.5rem 0";
        } else {
            navbar.style.boxShadow = "none";
            navbar.style.padding = "1rem 0";
        }
    });

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            const isVisible = mobileMenu.style.display === "flex";
            mobileMenu.style.display = isVisible ? "none" : "flex";
        });
    }
});

function applyTranslationsAndRTL(lang) {
    // Check RTL
    if (lang === 'ur' || lang === 'ar') {
        document.body.setAttribute('dir', 'rtl');
    } else {
        document.body.removeAttribute('dir');
    }

    // Static translations
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = tContent(key);
    });
}
