// 1. Set current year in the English footer dynamically
document.getElementById('year-label-en').innerText = new Date().getFullYear();

// 2. Smooth Dark & Light Mode switcher for the English version (FIXED)
const appViewport = document.getElementById('app-viewport');
const themeBtnToggle = document.getElementById('theme-btn-toggle');

themeBtnToggle.onclick = function() {
    // تم التعديل هنا ليطابق كلاس السي اس اس الموحد بالظبط
    appViewport.classList.toggle('dark-theme');
    
    // Change icon according to the active theme
    if (appViewport.classList.contains('dark-theme')) {
        themeBtnToggle.innerText = "🌙";
    } else {
        themeBtnToggle.innerText = "☀️";
    }
};

// 3. English Interactive Gallery Database for instant off-line swapping
const galleryDatabaseEn = {
    malls: {
        title: "Mega Malls Network Foundation",
        desc: "In commercial plazas, we prioritize large-diameter high-density water grids resilient to friction and chemical erosion, fully integrated with central safety frameworks.",
        img: "images/images (5).jpg",
        specs: [
            "Pressure certified test logs up to 20 bars.",
            "Advanced structural sound insulation under acoustic ceilings."
        ]
    },
    hotels: {
        title: "High Hospitality System Layouts",
        desc: "Deploying silent high-absorption drainage solutions to secure complete tenant acoustic isolation, setting up continuous centralized thermal loop systems with optimized uniform node pressures.",
        img: "images/images (6).jpg",
        specs: [
            "Millimeter-precision tuning for concealed European hardware sets.",
            "Eco-saving water fixtures compliant with international building indexes."
        ]
    },
    villas: {
        title: "Smart Estates & Luxury Palaces Plumbing",
        desc: "Designing and executing hidden suspended plumbing structures to safeguard clean minimalist wall metrics, linking backyard dynamic pools lines and smart automated yard irrigation grids.",
        img: "images/images (4).jpg",
        specs: [
            "Certified 20-year structural performance and waterproofing pipeline isolation warranties.",
            "Centralized home filtration units synchronization connected to active inverted booster nodes."
        ]
    }
};

// Bind interactive tab triggers for English gallery
const btnMallsEn = document.getElementById('btn-malls-en');
const btnHotelsEn = document.getElementById('btn-hotels-en');
const btnVillasEn = document.getElementById('btn-villas-en');

if (btnMallsEn && btnHotelsEn && btnVillasEn) {
    btnMallsEn.onclick = function() { changePanelEn(this, 'malls'); };
    btnHotelsEn.onclick = function() { changePanelEn(this, 'hotels'); };
    btnVillasEn.onclick = function() { changePanelEn(this, 'villas'); };
}

function changePanelEn(button, sectionKey) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active-tab'));
    button.classList.add('active-tab');
    
    const targetData = galleryDatabaseEn[sectionKey];
    
    document.getElementById('board-title').innerText = targetData.title;
    document.getElementById('board-desc').innerText = targetData.desc;
    document.getElementById('board-img').src = targetData.img;
    
    const rowsView = document.getElementById('board-rows');
    rowsView.innerHTML = '';
    targetData.specs.forEach(text => {
        const item = document.createElement('div');
        item.className = 'spec-row';
        item.style.justifyContent = 'flex-start';
        item.innerHTML = `<span>✓</span> ${text}`;
        rowsView.appendChild(item);
    });
}
