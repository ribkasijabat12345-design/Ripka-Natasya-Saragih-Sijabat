const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const detailPage = document.getElementById('detailPage');
const envelope = document.getElementById('envelope');
const bgMusic = document.getElementById('background-music');

// Aksi ketika amplop di halaman pertama diklik
envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    
    // Memutar musik online secara otomatis saat klik amplop 🎵
    if (bgMusic) {
        bgMusic.play().catch(error => {
            console.log("Autoplay diblokir browser, musik akan menyala di interaksi selanjutnya.");
        });
    }
    
    // Jeda sebentar agar animasi lipatan amplop selesai terlihat
    setTimeout(() => {
        page1.classList.remove('active');
        page2.classList.add('active');
    }, 600);
});

// Fungsi membuka konten pilihan kado
function openContent(type) {
    page2.classList.remove('active');
    detailPage.classList.add('active');

    // Sembunyikan semua box detail biar tidak menumpuk
    document.querySelectorAll('.detail-container').forEach(container => {
        container.classList.add('hidden');
    });

    // Munculkan box detail yang sesuai
    const selectedContent = document.getElementById(`content-${type}`);
    if (selectedContent) {
        selectedContent.classList.remove('hidden');
    }
}

// Fungsi kembali ke menu kado
function closeContent() {
    detailPage.classList.remove('active');
    page2.classList.add('active');
}