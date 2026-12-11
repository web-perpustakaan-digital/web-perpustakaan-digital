const books = [
  {
    title: "0 MDPL",
    author: "Nurwina Sari",
    category: "Novel",
    cover: "images/0-MDPL.jpeg",
    description:
      "Kisah perjalanan dan pengalaman yang dikemas dalam sebuah cerita.",
  },
  {
    title: "3726 MDPL",
    author: "Nurwina Sari",
    category: "Novel",
    cover: "images/3726-MDPL.jpeg",
    description:
      "Novel yang mengangkat kisah perjalanan, kehidupan, dan pengalaman.",
  },
  {
    title: "Jika Kita Tak Pernah Jatuh Cinta",
    author: "Alvi Syahrin",
    category: "Novel",
    cover: "images/Jika-kita-tak-pernah-jatuh-cinta .jpeg",
    description: "Buku bertema cinta dan perjalanan perasaan.",
  },
  {
    title: "Kamar Nomor 7",
    author: "Hazzahrrra",
    category: "Novel",
    cover: "images/Kamar-Nomor-7.jpeg",
    description: "Novel dengan cerita misteri dan suasana yang menegangkan.",
  },
  {
    title: "Kasus Pembunuhan",
    author: "Seishi Yokomizo",
    category: "Misteri",
    cover: "images/Kasus-Pembunuhan-Honjin.jpeg",
    description: "Koleksi bacaan bertema misteri dan kasus kriminal.",
  },
  {
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    category: "Novel",
    cover: "images/Laut-Bercerita.jpeg",
    description:
      "Novel tentang persahabatan, keluarga, kehilangan, dan sejarah.",
  },
  {
    title: "Seporsi Mie Ayam Sebelum Mati",
    author: "Brian Khrisna",
    category: "Novel",
    cover: "images/Seporsi-Mie-Ayam-Sebelum-Mati.jpeg",
    description:
      "Novel yang mengangkat kehidupan dan makna dari hal-hal sederhana.",
  },
  {
    title: "Seribu Wajah Ayah",
    author: "Nurun Ala",
    category: "Novel",
    cover: "images/Seribu-Wajah-Ayah.jpeg",
    description:
      "Cerita tentang keluarga dan hubungan seorang anak dengan ayah.",
  },
  {
    title: "Sisi Tergelap Surga",
    author: "Brian Khrisna",
    category: "Novel",
    cover: "images/Sisi-Gelap-Surga.jpeg",
    description: "Bacaan fiksi dengan kisah kehidupan dan konflik manusia.",
  },
  {
    title: "Surat Untuk Jenaka",
    author: "Gigrey",
    category: "Novel",
    cover: "images/Surat-Untuk-Jenaka.jpeg",
    description: "Cerita yang disajikan melalui kisah dan surat.",
  },
  {
    title: "Tanah Para Bandit",
    author: "Tere Liye",
    category: "Novel",
    cover: "images/Tanah-Para-Bandit.jpeg",
    description: "Novel fiksi dengan cerita petualangan dan konflik.",
  },
  {
    title: "Teka-Teki Rumah Aneh",
    author: "Uketsu",
    category: "Misteri",
    cover: "images/Teka-Teki-Rumah-Aneh.jpeg",
    description: "Bacaan bertema teka-teki dan misteri.",
  },
  {
    title: "Topeng Anak Baik-Baik",
    author: "Holly Jackson",
    category: "Novel",
    cover: "images/Topeng-Anak-Baik-baik.jpeg",
    description: "Koleksi cerita fiksi tentang kehidupan dan karakter manusia.",
  },
  {
    title: "Young Adult: Panduan Membunuh",
    author: "Holly Jackson",
    category: "Misteri",
    cover: "images/Panduan-Membunuh-dari-Anak-Baik-baik.jpeg",
    description: "Bacaan fiksi untuk kategori young adult dengan tema misteri.",
  },
];

function showBookDetail(index) {
  const book = books[index];
  const modal = document.getElementById("book-modal");
  const detail = document.getElementById("book-detail");

  if (!modal || !detail) return;

  const bacaLink =
    book.driveLink || book.pdf
      ? `<p style="margin-top:15px;"><a href="${book.driveLink || book.pdf}" target="_blank" rel="noopener noreferrer" class="btn">Baca / Unduh Buku</a></p>`
      : `<p style="margin-top:15px;color:#627d98;"></p>`;

  detail.innerHTML = `
        <h2>${book.title}</h2>
        <p><strong>Penulis:</strong> ${book.author}</p>
        <p><strong>Kategori:</strong> ${book.category}</p>
        <p><strong>Deskripsi:</strong> ${book.description}</p>
        ${bacaLink}
    `;

  modal.style.display = "block";
}

function closeBookModal() {
  const modal = document.getElementById("book-modal");
  if (modal) modal.style.display = "none";
}

window.addEventListener("click", function (event) {
  const modal = document.getElementById("book-modal");
  if (modal && event.target === modal) {
    closeBookModal();
  }
});

function renderBooks(list, elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  container.innerHTML = "";

  list.forEach((book) => {
    const index = books.indexOf(book);

    container.innerHTML += `
            <div class="book-card">
            <img src="${book.cover}" alt="Cover ${book.title}" class="book-cover">
                <h3>${book.title}</h3>
                <p>Penulis: ${book.author}</p>
                <p>Kategori: ${book.category}</p>
                <button class="btn" onclick="showBookDetail(${index})">
                    Detail Buku
                </button>
            </div>
        `;
  });

  const empty = document.getElementById("empty-message");
  if (empty) {
    empty.style.display = list.length ? "none" : "block";
  }
}

function searchBooks() {
  const input = document.getElementById("search-input");
  if (!input) return;

  const keyword = input.value.toLowerCase();

  const results = books.filter(
    (book) =>
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword) ||
      book.category.toLowerCase().includes(keyword),
  );

  renderBooks(results, "book-list");
}

function filterBooks(category) {
  const results =
    category === "Semua"
      ? books
      : books.filter((book) => book.category === category);

  renderBooks(results, "book-list");

  document
    .querySelectorAll(".filter-buttons button")
    .forEach((button) => button.classList.remove("selected"));

  const activeButton = document.querySelector(
    `.filter-buttons button[data-category="${category}"]`,
  );

  if (activeButton) activeButton.classList.add("selected");
}

document.addEventListener("DOMContentLoaded", function () {
  renderBooks(books, "book-list");

  const recommendationList = document.getElementById("recommendation-list");

  if (recommendationList) {
    const recommendations = [books[5], books[10], books[7]];

    renderBooks(recommendations, "recommendation-list");
  }

  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Terima kasih! Pesan kamu berhasil dicatat sebagai simulasi.");
      contactForm.reset();
    });
  }
});

const catalogBooks = [
  {
    title: "0 MDPL",
    author: "Nurwina Sari",
    isbn: "9786233103190",
    publisher: "Romancious",
    year: "2025",
    city: "Jakarta",
    pages: "300 halaman",
    language: "Indonesia",
    category: "Novel",
    cover: "images/0-MDPL.jpeg",
    description:
      "Ini tentang Rangga Raja setelah pendakian 3726 MDPL yang ia rencanakan bersama Andini Hangura selesai. Di puncak Rinjani, ia bertemu dengan orang baru yang menyenangkan, La Nina. Dan di kehidupannya yang sekarang, ia juga bertemu dengan teman lama, Nadia G. Sahara. Kedatangan Nina dan Nadia membentuk hal-hal yang baru dan berkesan, tapi tentang Andini Hangura masih cukup indah untuk Rangga. Lalu, dengan siapa ia akan selamanya?",
    driveLink:
      "https://drive.google.com/file/d/1V9qyuwUMZntMIC_yg7RFppdN6skBwbBM/view?usp=drive_link",
  },
  {
    title: "3726 MDPL",
    author: "Nurwina Sari",
    isbn: "9786233102599",
    publisher: "Romancious",
    year: "2024",
    city: "Jakarta",
    pages: "280 halaman",
    language: "Indonesia",
    category: "Novel",
    cover: "images/3726-MDPL.jpeg",
    description:
      "Ini tentang Rangga Raja setelah pendakian 3726 MDPL yang ia rencanakan bersama Andini Hangura selesai. Di puncak Rinjani, ia bertemu dengan orang baru yang menyenangkan, La Nina. Dan di kehidupannya yang sekarang, ia juga bertemu dengan teman lama, Nadia G. Sahara. Kedatangan Nina dan Nadia membentuk hal-hal yang baru dan berkesan, tapi tentang Andini Hangura masih cukup indah untuk Rangga. Lalu, dengan siapa ia akan selamanya?",
    driveLink:
      "https://drive.google.com/file/d/1jyRieEV779jA60NuNXFCB6lWrv96QLUn/view?usp=drive_link",
  },
  {
    title: "Jika Kita Tak Pernah Jatuh Cinta",
    author: "Alvi Syahrin",
    isbn: "9789797809348",
    publisher: "Gagas Media",
    year: "2018",
    city: "Jakarta",
    pages: "224 halaman",
    language: "Indonesia",
    category: "Self-Improvement, Pengembangan Diri, Psikologi",
    cover: "images/Jika-kita-tak-pernah-jatuh-cinta .jpeg",
    description:
      "Buku ini membahas tentang cinta, patah hati, kehilangan, dan proses belajar menghargai diri sendiri. Melalui tulisan-tulisan reflektif, Alvi Syahrin mengajak pembaca memahami bahwa pengalaman jatuh cinta tidak selalu berakhir bahagia, tetapi juga dapat menjadi pelajaran untuk tumbuh lebih kuat, mengenali harga diri, dan belajar melepaskan seseorang yang tidak baik untuk kehidupan kita.",
    driveLink:
      "https://drive.google.com/file/d/1Qz6urNEoFBnSRCjWti8vkUezFnWI9c_j/view?usp=drive_link",
  },
  {
    title: "Kamar Nomor 7",
    author: "Hazzahrrra",
    isbn: "9789797946623",
    publisher: "Media Kita",
    year: "2022",
    city: "Jakarta",
    pages: "324 halaman",
    language: "Indonesia",
    category: "Novel, Horor, Thriller, Misteri",
    cover: "images/Kamar-Nomor-7.jpeg",
    description:
      "Novel ini menceritakan tujuh siswa SMA yang tinggal di kamar nomor 7 asrama Maitra Boarding School. Kamar tersebut dikenal memiliki cerita misterius dan sering dikaitkan dengan kejadian aneh yang menimpa para penghuninya. Karena penasaran dengan berbagai kejanggalan yang terjadi, ketujuh siswa tersebut mulai mencari tahu rahasia di balik kamar nomor 7 hingga akhirnya menemukan fakta tersembunyi dan sosok di balik semua kejadian tersebut.",
    driveLink:
      "https://drive.google.com/file/d/11SJ4idft5ZIAf9l4Y7G1jbJ4OqxnHUvN/view?usp=drive_link",
  },
  {
    title: "Kasus Pembunuhan",
    author: "Seishi Yokomizo",
    isbn: "9786020677903",
    publisher: "Gramedia Pustaka Utama",
    year: "2024",
    city: "Jakarta",
    pages: "416 halaman",
    language: "Indonesia",
    category: "Fiksi Jepang, Misteri, Kriminal",
    cover: "images/Kasus-Pembunuhan-Honjin.jpeg",
    description:
      "Novel misteri kriminal tentang pembunuhan pasangan pengantin baru dari keluarga Ichiyanagi. Kasus tersebut menyisakan berbagai kejanggalan yang harus dipecahkan melalui penyelidikan dan petunjuk-petunjuk misterius.",
    driveLink:
      "https://drive.google.com/file/d/1mk0PYecqiUYAd-1JbHVOCkX9B-eaZPpu/view?usp=drive_link",
  },
  {
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    isbn: "9786024246925",
    publisher: "Kepustakaan Populer Gramedia (KPG)",
    year: "2023",
    city: "Jakarta",
    pages: "379 halaman",
    language: "Indonesia",
    category: "Novel, Fiksi Sejarah, Drama",
    cover: "images/Laut-Bercerita.jpeg",
    description:
      "Novel yang mengangkat kisah persahabatan, keluarga, kehilangan, dan perjuangan aktivis pada masa Orde Baru. Ceritanya menggambarkan orang-orang yang mengalami penghilangan paksa serta keluarga yang terus mencari kejelasan tentang nasib orang-orang tercinta.",
    driveLink:
      "https://drive.google.com/file/d/1LP8mFGWs9waNhaZbAIEojO6SI-vOB674/view?usp=drive_link",
  },
  {
    title: "Seporsi Mie Ayam Sebelum Mati",
    author: "Brian Khrisna",
    isbn: "9786020531328",
    publisher: "Grasindo",
    year: "2025",
    city: "Jakarta",
    pages: "210 halaman",
    language: "Indonesia",
    category: "Novel, Fiksi Indonesia, Drama",
    cover: "images/Seporsi-Mie-Ayam-Sebelum-Mati.jpeg",
    description:
      "Menceritakan Ale, seorang pria berusia 37 tahun yang mengalami depresi dan merasa tidak diterima oleh lingkungan sekitarnya. Sebelum mengakhiri hidupnya, ia memiliki satu keinginan sederhana, yaitu menikmati seporsi mi ayam terakhir.",
    driveLink:
      "https://drive.google.com/file/d/1Ul55HazSggEvBzQvoSFke-PcR5DCgQPk/view?usp=drive_link",
  },
  {
    title: "Seribu Wajah Ayah",
    author: "Nurun Ala",
    isbn: "9786020522678",
    publisher: "Grasindo",
    year: "2020",
    city: "Jakarta",
    pages: "144 halaman",
    language: "Indonesia",
    category: "Novel, Fiksi Indonesia, Keluarga",
    cover: "images/Seribu-Wajah-Ayah.jpeg",
    description:
      "Kisah reflektif tentang hubungan seorang anak dengan ayahnya. Melalui kenangan dan foto-foto lama, pembaca diajak memahami kasih sayang, pengorbanan, serta penyesalan yang terkadang baru disadari setelah seseorang pergi.",
    driveLink:
      "https://drive.google.com/file/d/1BSduXqMsAaFp3-E1kVv_b9afRshrItDv/view?usp=drive_link",
  },
  {
    title: "Sisi Tergelap Surga",
    author: "Brian Khrisna",
    isbn: "9786020674384",
    publisher: "Gramedia Pustaka Utama",
    year: "2025",
    city: "Jakarta",
    pages: "301 halaman",
    language: "Indonesia",
    category: "Novel, Fiksi Sosial, Drama",
    cover: "images/Sisi-Gelap-Surga.jpeg",
    description:
      "Menggambarkan kehidupan masyarakat kecil di sudut kota Jakarta yang harus berjuang menghadapi kerasnya kehidupan. Cerita ini memperlihatkan berbagai persoalan sosial, kemiskinan, ketidakadilan, dan perjuangan manusia dalam mempertahankan hidup.",
    driveLink:
      "https://drive.google.com/file/d/1e8OWV5Mj7YDdovGOrWIcV9bu1CQIoHE-/view?usp=drive_link",
  },
  {
    title: "Surat Untuk Jenaka",
    author: "Gigrey",
    isbn: "9786235953885",
    publisher: "Akad",
    year: "2024",
    city: "Depok",
    pages: "456 halaman",
    language: "Indonesia",
    category: "Novel, Fiksi Indonesia, Misteri, Romansa Sejarah",
    cover: "images/Surat-Untuk-Jenaka.jpeg",
    description:
      "Mengisahkan Jenaka, seorang mahasiswi hukum yang secara misterius melakukan perjalanan waktu ke tahun 1923. Di sana, ia berusaha mengungkap kasus pembunuhan yang melibatkan nenek buyutnya dan menemukan berbagai rahasia keluarga.",
    driveLink:
      "https://drive.google.com/file/d/13-jCQV1rD4605XnAOEMzpnIEmcwg2Hsw/view?usp=drive_link",
  },
  {
    title: "Tanah Para Bandit",
    author: "Tere Liye",
    isbn: "9786238829675",
    publisher: "Sabak Grip Nusantara",
    year: "2023",
    city: "Depok",
    pages: "436 halaman",
    language: "Indonesia",
    category: "Novel, Fiksi Indonesia, Aksi, Politik",
    cover: "images/Tanah-Para-Bandit.jpeg",
    description:
      "Novel yang mengangkat kehidupan dunia penuh kebohongan, kemunafikan, dan ketidakadilan. Ceritanya menggambarkan bagaimana kekuasaan dan uang dapat memengaruhi kebenaran serta kehidupan masyarakat.",
    driveLink:
      "https://drive.google.com/file/d/1jQXgRyPKorZkRhiXK0eAV4ddKrWa9X2e/view?usp=drive_link",
  },
  {
    title: "Teka-Teki Rumah Aneh",
    author: "Uketsu",
    isbn: "9786020669960",
    publisher: "Gramedia Pustaka Utama",
    year: "2024",
    city: "Jakarta",
    pages: "224 halaman",
    language: "Indonesia",
    category: "Misteri, Novel, Horor, Thriller",
    cover: "images/Teka-Teki-Rumah-Aneh.jpeg",
    description:
      "SCerita misteri yang berawal dari sebuah denah rumah dengan tata ruang yang terlihat tidak biasa. Berbagai kejanggalan pada denah tersebut perlahan mengungkap kenyataan mengerikan yang tersembunyi di balik rumah itu.",
    driveLink:
      "https://drive.google.com/file/d/1ZAvlV-aOEEwPtYjeIgBJbZfLux6h92T5/view?usp=drive_link",
  },
  {
    title: "Topeng Anak Baik-Baik",
    author: "Holly Jackson",
    isbn: "9786020681573",
    publisher: "Gramedia Pustaka Utama",
    year: "2026",
    city: "Jakarta",
    pages: "444 halaman",
    language: "Indonesia",
    category: "Novel, Thriller, Misteri, Kriminal",
    cover: "images/Topeng-Anak-Baik-baik.jpeg",
    description:
      "Melanjutkan kisah Pip Fitz-Amobi setelah berhasil memecahkan kasus pembunuhan sebelumnya. Pip berusaha menjalani kehidupan biasa, tetapi kembali terlibat dalam penyelidikan ketika seseorang yang dikenalnya menghilang secara misterius.",
    driveLink:
      "https://drive.google.com/file/d/1vWiMjtxCqS_EJX9zGlu8tjqmTKUkz5Gw/view?usp=drive_link",
  },
  {
    title: "Young Adult: Panduan Membunuh",
    author: "Holly Jackson",
    isbn: "9786020676043",
    publisher: "Gramedia Pustaka Utama",
    year: "2024",
    city: "Jakarta",
    pages: "480 halaman",
    language: "Indonesia",
    category: "Young Adult, Thriller, Kriminal, Misteri",
    cover: "images/Panduan-Membunuh-dari-Anak-Baik-baik.jpeg",
    description:
      "Mengisahkan Pippa Fitz-Amobi yang memilih kasus pembunuhan Andie Bell sebagai proyek sekolahnya. Meskipun kasus tersebut telah dianggap selesai, Pip mulai menemukan berbagai rahasia dan petunjuk yang membuatnya mempertanyakan kebenaran penyelidikan sebelumnya.",
    driveLink:
      "https://drive.google.com/file/d/1gHRhvsk029Bohv-9W4eosDGM70BY3B0X/view?usp=drive_link",
  },
  {
    title: "Jika Kita Tidak Pernah Jadi Apa-Apa",
    author: "Alvi Syahrin",
    isbn: "9789797809485",
    publisher: "Gagas Media",
    year: "2019",
    city: "Jakarta",
    pages: "241 halaman",
    language: "Indonesia",
    category: "Nonfiksi, Pengembangan Diri/Motivasi",
    cover: "images/Jika-Kita-Tak-Pernah-Jadi-Apa-apa.jpeg",
    description:
      "Buku ini berisi 45 bab pendek dengan gaya bahasa santai seperti obrolan teman, yang membahas keresahan seputar masa depan, kegagalan masuk kampus impian, salah jurusan, standar kesuksesan sosial, hingga realitas mencari kerja. Alvi Syahrin mengajak pembaca untuk berhenti membandingkan garis hidupnya dengan orang lain dan mulai menghargai proses yang sedang dijalani saat ini.",
    driveLink:
      "https://drive.google.com/file/d/1uve03nRn7_4W2Af4JdlYs0usi2t_QMQh/view?usp=drive_link",
  },
];

function renderCatalog(list) {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  grid.innerHTML = "";

  list.forEach((book) => {
    const index = catalogBooks.indexOf(book);

    grid.innerHTML += `
            <div class="catalog-card">
              <img src="${book.cover}" alt="Cover ${book.title}" class="book.cover">
                <h3>${book.title}</h3>
                <p>Pengarang: ${book.author}</p>
                <p>Kategori: ${book.category}</p>
                <button onclick="openCatalogDetail(${index})">
                    Lihat Detail
                </button>
            </div>
        `;
  });

  document.getElementById("catalogEmpty").style.display = list.length
    ? "none"
    : "block";

  document.getElementById("bookCount").textContent =
    `Menampilkan ${list.length} dari ${catalogBooks.length} buku`;
}

function openCatalogDetail(index) {
  const book = catalogBooks[index];
  const bacaLink =
    book.driveLink || book.pdf
      ? `<p style="margin-top:15px;"><a href="${book.driveLink || book.pdf}" target="_blank" rel="noopener noreferrer" class="btn">Baca / Unduh Buku</a></p>`
      : `<p style="margin-top:15px;color:#627d98;">Informasi ini merupakan deskripsi singkat koleksi. File bacaan lengkap belum tersedia.</p>`;

  document.getElementById("catalogDetailContent").innerHTML = `
        <h2>${book.title}</h2>
        <p>${book.description}</p>

        <h3>Informasi Bibliografi</h3>

        <table class="bibliography">
            <tr><td>Judul</td><td>${book.title}</td></tr>
            <tr><td>Pengarang</td><td>${book.author}</td></tr>
            <tr><td>ISBN</td><td>${book.isbn}</td></tr>
            <tr><td>Penerbit</td><td>${book.publisher}</td></tr>
            <tr><td>Tahun Terbit</td><td>${book.year}</td></tr>
            <tr><td>Kota Terbit</td><td>${book.city}</td></tr>
            <tr><td>Jumlah Halaman</td><td>${book.pages}</td></tr>
            <tr><td>Bahasa</td><td>${book.language}</td></tr>
            <tr><td>Kategori</td><td>${book.category}</td></tr>
        </table>
        ${bacaLink}
    `;

  document.getElementById("catalogModal").style.display = "block";
}

function closeCatalogDetail() {
  document.getElementById("catalogModal").style.display = "none";
}

function filterCatalog() {
  const keyword = document.getElementById("catalogSearch").value.toLowerCase();

  const category = document.getElementById("categoryFilter").value;

  const results = catalogBooks.filter((book) => {
    const matchesKeyword =
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword) ||
      book.isbn.toLowerCase().includes(keyword);

    const matchesCategory = category === "Semua" || book.category === category;

    return matchesKeyword && matchesCategory;
  });

  renderCatalog(results);
}

document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("catalogGrid")) {
    renderCatalog(catalogBooks);

    document
      .getElementById("catalogSearch")
      .addEventListener("input", filterCatalog);

    document
      .getElementById("categoryFilter")
      .addEventListener("change", filterCatalog);
  }

  const modal = document.getElementById("catalogModal");

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeCatalogDetail();
      }
    });
  }
});
