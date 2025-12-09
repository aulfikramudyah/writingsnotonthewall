// =================================================================
// AREA UNTUK MENAMBAH TULISAN (PORTFOLIO)
// =================================================================
const portfolioData = [
    {
        title: "Mosi Patah Hati",
        preview: "Semakin banyak menulis, semakin saya sadar",
        content: `Semakin banyak menulis, semakin saya sadar. Tidak seorang juga mungkin bisa mengerti, sebab saya lain sendirian. Bukan berbeda, lain.
                    Sebab saya terlalu panas, untuk bersembunyi dalam genggaman tanganmu yang hangat.
                    Saya terlalu basah, untuk digulung dalam lembaran kertas yang diikat pita merah jambu.
                    Saya terlalu besar, untuk masuk dalam celah bebatuan yang tidak bisa dibongkar habis.
                    Saya terlalu gelap, untuk diintip lewat lubang kunci kecil pada pintu kayu yang sudah rusak.
                    Sebab saya terlalu, keterlaluan untuk disudahi.
                    Dan bisa saja yang kamu cari itu, datangnya sesudah saya. Maka berjalanlah lurus, jangan coba-coba menoleh ke belakang, meski boleh.
                    Dan bisa saja, saya.`
    },
    {
        title: "Reda",
        preview: "Gairah mereda, ",
        content: `Gairah mereda
                    Tidak redam
                    Sesuatu dan bebatuan
                    Merah, mekar
                    Tidak lekang
                    Bunga mawar
                    Kau tersenyum lebar
                    Tidak redam
                    Tumpukan kosakata
                    Aku reda
                    Kau tertawa renyah
                    Semilir angin
                    Rerumputan basah
                    Matahari terik
                    Gairah mereda
                    Kau tersenyum hangat
                    Aku, senang.`
    },
    {
        title: "Putih (Warna)",
        preview: "Kain sutera, ",
        content: `Kain sutera
                    Kanvas kosong
                    Kupu-kupu
                    Serat pohon
                    Batu koral
                    Pot bunga
                    Pajangan tiang
                    Kertas
                    Bunga kertas
                    Pipa air
                    Kain kafan
                    Aku.`
    },
    {
        title: "Ruang Pengampunan",
        preview: "Aku mau hidup tenang lagi dan baik-baik saja.",
        content: `Aku mau hidup tenang lagi dan baik-baik saja.
                    Seusai senja dimadu pilu, waktu angin berembus kencang dan langit bergemuruh.
                    Dan terompet bersahut-sahutan mendendang nyanyian kalbu yang tidak berujung.
                    Rasanya mau aku tikam habis, suara-suara bising riuh di dalam kepalaku ini.
                    Mereka berteriak memohon ampunan, atas rasa tak berdasar dan salah tak bersalah.
                    Aku mau hidup tenang lagi dan baik-baik saja.
                    Tanpa suaramu menggema di seisi ruangan pengasingan, berteriak samar-samar.
                    Dan aku tak mau dengar apapun itu darimu.
                    Rasanya mau aku cabik-cabik, iringan melodi yang kau bawa pergi meraung-raung.
                    Berisik, aku hanya mau jadi baik-baik saja.`
    }
];

// =================================================================
// LOGIKA PROGRAM
// =================================================================

let currentIndex = 0;
const cardContainer = document.getElementById('cardContainer');
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Fungsi render kartu preview
function renderCards() {
    cardContainer.innerHTML = '';
    portfolioData.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card-preview';
        card.onclick = () => openCard(index);
        
        // Memastikan konten aman dari XSS sederhana
        const titleSafe = document.createTextNode(item.title);
        const previewSafe = document.createTextNode(item.preview);
        
        const h2 = document.createElement('h2');
        h2.appendChild(titleSafe);
        
        const p = document.createElement('p');
        p.appendChild(previewSafe);

        card.appendChild(h2);
        card.appendChild(p);
        
        cardContainer.appendChild(card);
    });
}

function openCard(index) {
    currentIndex = index;
    updateModalContent();
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; 
}

function closeCard() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto'; 
}

function updateModalContent() {
    const data = portfolioData[currentIndex];
    modalTitle.textContent = data.title;
    modalBody.textContent = data.content;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === portfolioData.length - 1;
}

function nextCard() {
    if (currentIndex < portfolioData.length - 1) {
        currentIndex++;
        updateModalContent();
        document.querySelector('.full-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateModalContent();
        document.querySelector('.full-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderCards();
});

modalOverlay.addEventListener('click', (e) => {
    // Menutup jika area di luar kartu diklik (termasuk wrapper)
    if (e.target === modalOverlay || e.target.classList.contains('modal-content-wrapper') || e.target.classList.contains('modal-header')) {
        closeCard();
    }
});

// Menambahkan support tombol Keyboard (Escape, Kanan, Kiri)
document.addEventListener('keydown', (e) => {
    if (!modalOverlay.classList.contains('active')) return;

    if (e.key === 'Escape') closeCard();
    if (e.key === 'ArrowRight') nextCard();
    if (e.key === 'ArrowLeft') prevCard();
});
