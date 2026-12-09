
/* =================================
   DATA PRODUK GHIYAS BAKERY
   ================================= */

// Nomor WhatsApp toko
const whatsappNumber = "6283847753655";

// Daftar produk
const products = [
    {
        name: "Roti Cokelat",
        category: "Roti manis",
        price: "Tanya harga",
        emoji: "🥐",
        color: "#f0d6bd",
        note: "Favorit pelanggan"
    },

    {
        name: "Roti Keju",
        category: "Roti manis",
        price: "Tanya harga",
        emoji: "🧀",
        color: "#f5e6b5",
        note: "Lembut dan nikmat"
    },

    {
        name: "Roti Susu",
        category: "Roti manis",
        price: "Tanya harga",
        emoji: "🍞",
        color: "#e9dfca",
        note: "Teman minum teh"
    },

    {
        name: "Roti Abon",
        category: "Roti gurih",
        price: "Tanya harga",
        emoji: "🥖",
        color: "#e8c8a9",
        note: "Pilihan gurih"
    },

    {
        name: "Roti Sosis",
        category: "Roti gurih",
        price: "Tanya harga",
        emoji: "🌭",
        color: "#edc9b8",
        note: "Cocok kapan saja"
    },

    {
        name: "Aneka Roti",
        category: "Lainnya",
        price: "Tanya harga",
        emoji: "🥯",
        color: "#dce5cc",
        note: "Varian lainnya"
    }
];


/* =================================
   MENGAMBIL ELEMENT HTML
   ================================= */

const productGrid = document.getElementById("productGrid");

const searchInput = document.getElementById("searchInput");

const filters = document.getElementById("filters");

let activeCategory = "Semua";


/* =================================
   MENAMPILKAN PRODUK
   ================================= */

function renderProducts() {

    const keyword = searchInput.value
        .trim()
        .toLowerCase();

    // Filter produk
    const filteredProducts = products.filter(product => {

        const matchCategory =
            activeCategory === "Semua" ||
            product.category === activeCategory;

        const matchSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword);

        return matchCategory && matchSearch;

    });


    // Jika produk tidak ditemukan
    if (filteredProducts.length === 0) {

        productGrid.innerHTML = `
            <div class="empty-state">
                Produk tidak ditemukan.
                Coba kata kunci lain.
            </div>
        `;

        return;
    }


    // Membuat kartu produk
    productGrid.innerHTML = filteredProducts.map(product => {

        const message = encodeURIComponent(
            `Halo Ghiyas Bakery, saya ingin bertanya tentang ${product.name}. Apakah masih tersedia dan berapa harganya?`
        );

        return `

            <article class="product-card">

                <div
                    class="product-visual"
                    style="background:${product.color}"
                >

                    <span class="tag">
                        ${product.note}
                    </span>

                    <span class="emoji">
                        ${product.emoji}
                    </span>

                </div>


                <div class="product-info">

                    <small>
                        ${product.category}
                    </small>

                    <h3>
                        ${product.name}
                    </h3>


                    <div class="product-bottom">

                        <span class="price">
                            ${product.price}
                        </span>

                        <a
                            class="order-link"
                            href="https://wa.me/${whatsappNumber}?text=${message}"
                            target="_blank"
                            rel="noopener"
                        >
                            Tanya Produk ↗
                        </a>

                    </div>

                </div>

            </article>

        `;

    }).join("");

}


/* =================================
   FILTER KATEGORI
   ================================= */

filters.addEventListener("click", function(event) {

    const button = event.target.closest(".filter");

    if (!button) return;

    activeCategory = button.dataset.category;

    // Mengatur tombol aktif
    document.querySelectorAll(".filter").forEach(item => {

        item.classList.toggle(
            "active",
            item === button
        );

    });

    renderProducts();

});


/* =================================
   FITUR PENCARIAN
   ================================= */

searchInput.addEventListener("input", function() {

    renderProducts();

});


/* =================================
   MENU NAVIGASI MOBILE
   ================================= */

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function() {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


/* =================================
   MENUTUP MENU SETELAH DIKLIK
   ================================= */

document.querySelectorAll("#mainNav a").forEach(link => {

    link.addEventListener("click", function() {

        mainNav.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* =================================
   MENJALANKAN KATALOG
   ================================= */

renderProducts();
// Footer year automatically updates
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} YAS. All rights reserved.`;
}
