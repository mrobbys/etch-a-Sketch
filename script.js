// 1. Ambil referensi elemen dari HTML
const resetBtn = document.getElementById("reset-btn");
const container = document.getElementById("container");

/**
 * Fungsi untuk membuat grid di dalam container
 * @param {number} size - Jumlah kotak per sisi (misal: 16)
 */
const createGrid = (size) => {
  const totalSquares = size * size; // Hitung total seluruh kotak
  const content = container;

  // Bersihkan grid lama sebelum menggambar yang baru
  content.innerHTML = "";

  // Hitung ukuran lebar & tinggi tiap kotak agar pas mengisi 100% container
  const squareSize = `calc(100% / ${size})`;

  // Loop untuk membuat elemen kotak satu per satu
  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement("div"); // Buat div baru
    square.classList.add("square"); // Kasih class 'square' untuk styling

    // Atur ukuran kotak secara dinamis
    square.style.width = squareSize;
    square.style.height = squareSize;

    // Event Listener: Mengubah warna saat kursor masuk ke area kotak
    square.addEventListener("mouseenter", () => {
      square.style.backgroundColor = "black";
    });

    // Masukkan kotak ke dalam container
    content.appendChild(square);
  }
};

/**
 * Fungsi untuk menangani klik tombol reset dan validasi input user
 */
const handleSizeChange = () => {
  // Minta input ukuran dari user
  let newSize = prompt("Enter new grid size (max 100):");
  newSize = parseInt(newSize); // Ubah input teks menjadi angka bulat

  // Validasi: Harus angka, lebih dari 0, dan maksimal 100 (agar browser tidak crash)
  if (isNaN(newSize) || newSize <= 0 || newSize > 100) {
    alert("Please enter a valid number between 1 and 100");
    return;
  }

  // Panggil fungsi buat grid dengan ukuran baru
  createGrid(newSize);
};

// 2. Jalankan saat halaman pertama kali dimuat
document.addEventListener("DOMContentLoaded", () => {
  // Buat grid awal 16x16
  createGrid(16);

  // Pasang fungsi klik pada tombol reset
  resetBtn.addEventListener("click", handleSizeChange);
});
