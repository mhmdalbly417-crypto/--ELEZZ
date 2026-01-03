// التحكم في القائمة الجانبية المحسنة
const hamburger = document.getElementById('hamburger');
const sideMenu = document.getElementById('sideMenu');
const sideMenuOverlay = document.getElementById('sideMenuOverlay');
const closeMenuBtn = document.getElementById('closeMenuBtn');

function openSideMenu() {
    sideMenu.classList.add('open');
    sideMenuOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeSideMenu() {
    sideMenu.classList.remove('open');
    sideMenuOverlay.classList.remove('show');
    document.body.style.overflow = 'auto';
}

hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    openSideMenu();
});

closeMenuBtn.addEventListener('click', closeSideMenu);
sideMenuOverlay.addEventListener('click', closeSideMenu);

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.side-menu a, nav a, .btn').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }

            // تحديث العنصر النشط في القائمة الجانبية
            document.querySelectorAll('.side-menu a').forEach(link => {
                link.classList.remove('active');
            });

            // تحديث العنصر النشط في القائمة الرئيسية
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
            });

            this.classList.add('active');

            // إغلاق القائمة الجانبية
            closeSideMenu();
        }
    });
});

// إغلاق القائمة عند تغيير حجم الشاشة
window.addEventListener('resize', function () {
    if (window.innerWidth > 992 && sideMenu.classList.contains('open')) {
        closeSideMenu();
    }
});

// عداد الإحصائيات المتحرك
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const increment = target / 200;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 10);
}

// تشغيل العدادات عند التمرير
function checkScroll() {
    const statsSection = document.querySelector('.stats-counter');
    if (!statsSection) return;

    const sectionTop = statsSection.offsetTop;
    const sectionHeight = statsSection.clientHeight;

    if (window.scrollY > (sectionTop + sectionHeight - window.innerHeight)) {
        statNumbers.forEach(number => {
            if (!number.classList.contains('animated')) {
                number.classList.add('animated');
                animateCounter(number);
            }
        });
    }
}

window.addEventListener('scroll', checkScroll);

// تأثير التصغير للهيدر عند التمرير
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    const sections = document.querySelectorAll('section');

    if (window.scrollY > 50) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }

    // تحديد القسم النشط
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    // تحديث القوائم النشطة
    document.querySelectorAll('nav a, .side-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// إغلاق القائمة عند الضغط على زر Escape
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && sideMenu.classList.contains('open')) {
        closeSideMenu();
    }
});

// تحميل الصفحة
document.addEventListener('DOMContentLoaded', function () {
    // بدء العدادات عند تحميل الصفحة إذا كان قسم الإحصائيات مرئياً
    checkScroll();
});

function openSideMenu() {
    sideMenu.classList.add('open');
    sideMenuOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeSideMenu() {
    sideMenu.classList.remove('open');
    sideMenuOverlay.classList.remove('show');
    document.body.style.overflow = 'auto';
}

hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    openSideMenu();
});

closeMenuBtn.addEventListener('click', closeSideMenu);
sideMenuOverlay.addEventListener('click', closeSideMenu);

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.side-menu a, nav a, .btn').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // إذا كان الرابط يشير إلى عنصر في نفس الصفحة
        if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
            const targetId = this.getAttribute('href');

            // إذا كان الرابط ليس # فقط
            if (targetId !== '#') {
                e.preventDefault();

                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            }

            // إغلاق القائمة الجانبية
            closeSideMenu();
        }
    });
});

// إغلاق القائمة عند تغيير حجم الشاشة
window.addEventListener('resize', function () {
    if (window.innerWidth > 992 && sideMenu.classList.contains('open')) {
        closeSideMenu();
    }
});

// تأثير التصغير للهيدر عند التمرير
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    const scrollY = window.scrollY;

    if (scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        header.style.height = '60px';
    } else {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        header.style.height = '70px';
    }
});

// معالجة نموذج الاتصال
document.getElementById('messageForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // جمع بيانات النموذج
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        city: document.getElementById('city').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    // في حالة حقيقية، هنا يتم إرسال البيانات إلى الخادم
    // للعرض فقط، سنعرض رسالة نجاح
    alert('شكراً لتواصلك معنا ' + formData.name + '!\n\nلقد تلقينا رسالتك وسنتواصل معك خلال 24 ساعة على رقم: ' + formData.phone);

    // إعادة تعيين النموذج
    this.reset();

    // التمرير إلى الأعلى قليلاً
    window.scrollTo({
        top: document.getElementById('contact-form').offsetTop - 100,
        behavior: 'smooth'
    });
});

// محاكاة الدردشة المباشرة
function startLiveChat() {
    alert('مرحباً بك في خدمة الدردشة المباشرة!\n\nسيتم ربطك بأحد ممثلي خدمة العملاء في أقرب وقت ممكن.\n\nيمكنك التواصل معنا عبر واتساب في الوقت الحالي على الرقم: 0551234567');
}

// إغلاق القائمة عند الضغط على زر Escape
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && sideMenu.classList.contains('open')) {
        closeSideMenu();
    }
});

// تحميل الصفحة
document.addEventListener('DOMContentLoaded', function () {
    // إضافة تأثير ظهور تدريجي للعناصر
    const elements = document.querySelectorAll('.contact-method, .method-card, .branch-card');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';

        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
});