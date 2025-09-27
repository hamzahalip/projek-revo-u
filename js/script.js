// Poin 4: Welcoming Speech di Home Page
// Gunakan prompt untuk mendapatkan nama (atau ganti dengan cara lain jika tidak ingin prompt)
const userName = "Bro"; // Ganti dengan logika prompt jika diperlukan: prompt("Masukkan nama Anda:");

const welcomeElement = document.getElementById('welcome-message');

if (welcomeElement && userName) {
    // Mengisi pesan selamat datang
    welcomeElement.textContent = `Hi ${userName}, Welcome To Website`;
} else if (welcomeElement) {
    // Jika user tidak mengisi nama
    welcomeElement.textContent = `Hi Guest, Welcome To Website`;
}

// Poin 5: Validasi Form "Message Us" & menampilkan nilai

const messageForm = document.getElementById('messageForm');
const currentTimeElement = document.getElementById('current-time');
const outputNama = document.getElementById('output-nama');
const outputTanggal = document.getElementById('output-tanggal');
const outputKelamin = document.getElementById('output-kelamin');
const outputPesan = document.getElementById('output-pesan');

// Fungsi untuk menampilkan waktu saat ini
function displayCurrentTime() {
    const now = new Date();
    // Format waktu yang mirip dengan mockup (contoh saja, bisa disesuaikan)
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' };
    currentTimeElement.textContent = `Current Time : ${now.toLocaleDateString('en-US', options)}`;
}

// Panggil sekali saat script dimuat
displayCurrentTime();

if (messageForm) {
    messageForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Mencegah pengiriman form default

        // Ambil data dari form
        const nama = document.getElementById('nama').value.trim();
        const tanggalLahir = document.getElementById('tanggalLahir').value;
        const jenisKelamin = document.querySelector('input[name="jenisKelamin"]:checked');
        const pesan = document.getElementById('pesan').value.trim();

        // Validasi Sederhana
        if (!nama || !tanggalLahir || !jenisKelamin || !pesan) {
            alert('Semua kolom harus diisi!');
            return; // Hentikan proses jika ada yang kosong
        }

        // Tampilkan nilai di output
        outputNama.textContent = `Nama : ${nama}`;
        outputTanggal.textContent = `Tanggal Lahir : ${tanggalLahir}`;
        outputKelamin.textContent = `Jenis Kelamin : ${jenisKelamin.value}`;
        outputPesan.textContent = `Pesan : ${pesan}`;
        
        // Opsional: Reset form setelah berhasil submit
        // messageForm.reset();
        
        // Opsional: Beri notifikasi berhasil
        alert('Pesan berhasil dikirim dan ditampilkan!');
    });
}