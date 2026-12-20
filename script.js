
/* =================================
   GHIYAS BAKERY
   MAIN JAVASCRIPT
   ================================= */

const whatsappNumber = "6283847753655";


/* =================================
   DATA PRODUK
   Tambahkan produk baru di sini
   ================================= */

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
   MENU NAVIGASI
   ================================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =================================
   TANDA HALAMAN AKTIF
   ================================= */

const currentPage = document.body.dataset.page;

const pageLinks = {
    home: "index.html",
    catalog: "katalog.html",
    about: "tentang.html"
};

if (mainNav && pageLinks[currentPage]) {

    mainNav.querySelectorAll("a").forEach(link => {

        if (link.getAttribute("href") === pageLinks[currentPage]) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }

    });

}


/* =================================
   KATALOG PRODUK
   ================================= */

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");

if (productGrid && searchInput && filters) {

    let activeCategory = "Semua";

    function renderProducts() {

        const keyword = searchInput.value
            .trim()
            .toLowerCase();

        const filteredProducts = products.filter(product => {

            const matchCategory =
                activeCategory === "Semua" ||
                product.category === activeCategory;

            const matchSearch =
                product.name.toLowerCase().includes(keyword) ||
                product.category.toLowerCase().includes(keyword);

            return matchCategory && matchSearch;

        });


        if (filteredProducts.length === 0) {

            productGrid.innerHTML = `
                <div class="empty-state">
                    Produk tidak ditemukan.
                    Coba kata kunci lain.
                </div>
            `;

            return;
        }


        productGrid.innerHTML = filteredProducts.map(product => {

            const message = encodeURIComponent(
                `Halo Ghiyas Bakery, saya ingin bertanya tentang ${product.name}. Apakah masih tersedia dan berapa harganya?`
            );

            return `
                <article class="product-card">

                    <div class="product-visual"
                         style="background:${product.color}">

                        <span class="tag">${product.note}</span>
                        <span class="emoji">${product.emoji}</span>

                    </div>

                    <div class="product-info">

                        <small>${product.category}</small>

                        <h3>${product.name}</h3>

                        <div class="product-bottom">

                            <span class="price">${product.price}</span>

                            <a class="order-link"
                               href="https://wa.me/${whatsappNumber}?text=${message}"
                               target="_blank"
                               rel="noopener">
                                Tanya Produk ↗
                            </a>

                        </div>

                    </div>

                </article>
            `;

        }).join("");

    }


    // FILTER KATEGORI

    filters.addEventListener("click", event => {

        const button = event.target.closest(".filter");

        if (!button) return;

        activeCategory = button.dataset.category;

        filters.querySelectorAll(".filter").forEach(item => {

            item.classList.toggle("active", item === button);

        });

        renderProducts();

    });


    // PENCARIAN

    searchInput.addEventListener("input", renderProducts);


    // TAMPILKAN PRODUK PERTAMA KALI

    renderProducts();

}


/* =================================
   TAHUN FOOTER OTOMATIS
   ================================= */

document.querySelectorAll(".year").forEach(element => {

    element.textContent = new Date().getFullYear();

});
