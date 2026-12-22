
/* =================================
   GHIYAS BAKERY
   MAIN JAVASCRIPT
   ================================= */

const whatsappNumber = "6283847753655";


/* =================================
   DATA PRODUK GHIYAS BAKERY
   ================================= */

const products = [

    // MINI BREAD
    {
        name: "Coffee Bun Mini",
        category: "Roti manis",
        price: 3000,
        emoji: "☕",
        color: "#e8d0b8",
        note: "Min. order 10 pcs",
        description: "Coffee bun ukuran mini."
    },

    {
        name: "Mini Pizza",
        category: "Roti gurih",
        price: 3000,
        emoji: "🍕",
        color: "#f1d5b5",
        note: "Min. order 10 pcs",
        description: "Pizza mini dengan topping gurih."
    },

    {
        name: "Roti Isi Mini",
        category: "Roti manis",
        price: 3000,
        emoji: "🥐",
        color: "#f0d6bd",
        note: "Min. order 10 pcs",
        description: "Varian cokelat, nanas, stroberi, dan lainnya."
    },


    // REGULAR & SPECIAL BREAD
    {
        name: "Roti Manis",
        category: "Roti manis",
        price: null,
        emoji: "🍞",
        color: "#e9dfca",
        note: "By Order",
        description: "Aneka pilihan roti manis."
    },

    {
        name: "Roti Tawar",
        category: "Lainnya",
        price: null,
        emoji: "🍞",
        color: "#e9dfca",
        note: "By Order",
        description: "Roti tawar lembut."
    },

    {
        name: "Roti Sisir",
        category: "Roti manis",
        price: null,
        emoji: "🥖",
        color: "#e8c8a9",
        note: "By Order",
        description: "Roti sisir lembut dan nikmat."
    },

    {
        name: "Roll Bread",
        category: "Roti manis",
        price: null,
        emoji: "🥐",
        color: "#edc9b8",
        note: "By Order",
        description: "Aneka roti gulung."
    },

    {
        name: "Garlic Bread",
        category: "Roti gurih",
        price: null,
        emoji: "🧄",
        color: "#dce5cc",
        note: "By Order",
        description: "Roti dengan cita rasa bawang putih."
    },

    {
        name: "Cinnamon Roll",
        category: "Roti manis",
        price: null,
        emoji: "🍥",
        color: "#e8c8a9",
        note: "By Order",
        description: "Roti gulung dengan aroma kayu manis."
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

            link.setAttribute(
                "aria-current",
                "page"
            );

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


    // FORMAT HARGA
    function formatPrice(price) {

        if (price === null) {
            return "By Order";
        }

        return "Rp" + price.toLocaleString("id-ID") + " / pcs";

    }


    // TAMPILKAN PRODUK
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
                product.category.toLowerCase().includes(keyword) ||
                product.note.toLowerCase().includes(keyword) ||
                (product.description || "").toLowerCase().includes(keyword);

            return matchCategory && matchSearch;

        });


        // JIKA PRODUK TIDAK DITEMUKAN
        if (filteredProducts.length === 0) {

            productGrid.innerHTML = `
                <div class="empty-state">
                    Produk tidak ditemukan.
                    Coba kata kunci lain.
                </div>
            `;

            return;

        }


        // MEMBUAT KARTU PRODUK
        productGrid.innerHTML = filteredProducts.map(product => {

            const message = encodeURIComponent(

                product.price !== null

                    ? `Halo GHIYAS Bakery, saya ingin memesan ${product.name}. Harga Rp${product.price.toLocaleString("id-ID")} per pcs. Saya ingin memesan minimal 10 pcs. Apakah produknya tersedia?`

                    : `Halo GHIYAS Bakery, saya ingin bertanya dan memesan ${product.name}. Mohon informasi harga dan ketersediaannya.`

            );


            return `

                <article class="product-card">

                    <div class="product-visual"
                         style="background:${product.color}">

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

                        <p class="product-description">
                            ${product.description || ""}
                        </p>


                        <div class="product-bottom">

                            <span class="price">
                                ${formatPrice(product.price)}
                            </span>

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


    /* =================================
       FILTER KATEGORI
       ================================= */

    filters.addEventListener("click", event => {

        const button = event.target.closest(".filter");

        if (!button) return;


        activeCategory = button.dataset.category;


        filters.querySelectorAll(".filter").forEach(item => {

            item.classList.toggle(
                "active",
                item === button
            );

        });


        renderProducts();

    });


    /* =================================
       PENCARIAN PRODUK
       ================================= */

    searchInput.addEventListener(
        "input",
        renderProducts
    );


    /* =================================
       TAMPILKAN PRODUK
       ================================= */

    renderProducts();

}


/* =================================
   TAHUN FOOTER OTOMATIS
   ================================= */

document.querySelectorAll(".year").forEach(element => {

    element.textContent = new Date().getFullYear();

});
