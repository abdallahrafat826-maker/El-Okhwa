// 1. تحديد السنة الحالية تلقائياً في الفوتر
document.getElementById('year-label').innerText = new Date().getFullYear();

// 2. تفعيل أوبشن اللايت مود والدارك مود الهادئ (شغال 100%)
const appViewport = document.getElementById('app-viewport');
const themeBtnToggle = document.getElementById('theme-btn-toggle');

themeBtnToggle.onclick = function() {
    appViewport.classList.toggle('dark-theme');
    // تغيير شكل الأيقونة بناءً على الوضع الحالي
    if (appViewport.classList.contains('dark-theme')) {
        themeBtnToggle.innerText = "🌙";
    } else {
        themeBtnToggle.innerText = "☀️";
    }
};

// 3. محرك تبديل صور المعرض وكلام القطاعات فوري وبدون إنترنت
const galleryDatabase = {
    malls: {
        title: "تأسيس شبكات المولات العملاقة",
        desc: "نعتمد في المولات والمراكز التجارية الكبيرة على أنابيب عالية الكثافة تتحمل الضغوط العالية والمواد الكيميائية، مع عزل كامل لمنع الضوضاء واختبار الشبكة بأعلى درجات الأمان.",
        img: "images/images (5).jpg",
        specs: [
            "اختبار خطوط المياه بضغط يصل إلى 20 بار مائي.",
            "عزل متطور للصرف لتقليل مستويات الضوضاء كلياً."
        ]
    },
    hotels: {
        title: "هندسة المشروعات الفندقية السياحية",
        desc: "تمديد تكنولوجيات الصرف الصامت عالي الامتصاص لضمان الهدوء التام للنزلاء، وتأسيس دوائر خطوط تدوير المياه الساخنة المركزية بضغط متزن على كافة الأدوار العلوية.",
        img: "images/images (6).jpg",
        specs: [
            "تركيب أطقم الحمامات المعلقة وخلاطات الدفن بدقة تامة.",
            "حلول ذكية لترشيد استهلاك المياه مطابقة للكود العالمي."
        ]
    },
    villas: {
        title: "سباكة الفيلات والقصور الفاخرة",
        desc: "تصميم وتنفيذ أنظمة السباكة المودرن المعلقة المخفية لضمان الشكل الجمالي وسهولة الصيانة الفنية، وربط تمديدات مضخات حمامات السباحة وشبكات ري الحدائق الذكية.",
        img: "images/images (4).jpg",
        specs: [
            "ضمان رسمي موثق يصل لـ 20 عاماً على جودة العزل والتركيبات.",
            "تأسيس محطات فلاتر تنقية مركزية ومضخات ضغط متطورة."
        ]
    }
};

// ربط الأزرار التفاعلية في المعرض
const btnMalls = document.getElementById('btn-malls');
const btnHotels = document.getElementById('btn-hotels');
const btnVillas = document.getElementById('btn-villas');

if (btnMalls && btnHotels && btnVillas) {
    btnMalls.onclick = function() { changePanel(this, 'malls'); };
    btnHotels.onclick = function() { changePanel(this, 'hotels'); };
    btnVillas.onclick = function() { changePanel(this, 'villas'); };
}

function changePanel(button, sectionKey) {
    // إزالة الكلاس النشط من جميع أزرار التابات
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active-tab'));
    button.classList.add('active-tab');
    
    // جلب البيانات الجديدة من قاعدة البيانات الفورية
    const targetData = galleryDatabase[sectionKey];
    
    // تحديث العناوين والصور والكلام
    document.getElementById('panel-title').innerText = targetData.title;
    document.getElementById('panel-desc').innerText = targetData.desc;
    document.getElementById('panel-img').src = targetData.img;
    
    // تحديث سطور المميزات والضمانات داخل لوحة المعرض
    const rowsView = document.getElementById('panel-rows');
    rowsView.innerHTML = '';
    targetData.specs.forEach(text => {
        const item = document.createElement('div');
        item.className = 'panel-spec-item';
        item.innerHTML = `<span>✓</span> ${text}`;
        rowsView.appendChild(item);
    });
}
