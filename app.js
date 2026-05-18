const ADMIN_PASSWORD = "coffee123";

const fallbackImage =
  "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80";

const translations = {
  en: {
    tagline: "Neapolitan espresso and Italian life style",
    navProducts: "Products",
    navContact: "Contact",
    admin: "Admin",
    heroEyebrow: "Italian tradition - superior quality",
    heroTitle: "Authentic Italian coffee, delivered to your home.",
    heroDesc:
      "Espresso, Nespresso and Dolce Gusto compatible capsules, and traditional Neapolitan blends. Artisan quality with a bold Italian character.",
    browseBtn: "Browse Coffee",
    callNow: "Call Now",
    catalogEyebrow: "Catalog",
    featuredTitle: "Featured Products",
    searchLabel: "Search",
    searchPlaceholder: "Search name or description",
    noProducts: "No products found",
    noProductsDesc: "Try another search, or add a new product from the admin panel.",
    contactEyebrow: "Contact",
    contactTitle: "Ready for orders",
    contactDesc: "Update this phone number in admin settings. It appears at the bottom of every product card.",
    tapToCall: "Tap to call",
    call: "Call",
    callProduct: "Call About This Product",
    private: "Private",
    adminLogin: "Admin Login",
    passwordLabel: "Password",
    loginBtn: "Login",
    demoPassword: "Demo password: coffee123. Change it in app.js before publishing.",
    wrongPassword: "Wrong password.",
    manageProducts: "Manage Products",
    logout: "Logout",
    brandNameLabel: "Brand name",
    phoneLabel: "Phone number",
    saveSettings: "Save Settings",
    productNameLabel: "Product name",
    categoryLabel: "Category",
    priceLabel: "Price",
    descriptionLabel: "Description",
    photoLabel: "Product photo",
    addProduct: "Add Product",
    saveProduct: "Save Product",
    cancelEdit: "Cancel Edit",
    photoNote: "Photos are saved in this browser for a static Cloudflare site.",
    all: "All",
    edit: "Edit",
    delete: "Delete",
    deleteConfirm: (name) => `Delete ${name}?`,
    askPrice: "Ask for price",
    noPrice: "No price",
    scrollTop: "Scroll to top",
    scrollBottom: "Scroll to bottom",
  },
  ckb: {
    tagline: "ئێسپرێسۆی ناپۆلی و شێوازی ژیانی ئیتاڵی",
    navProducts: "بەرهەمەکان",
    navContact: "پەیوەندی",
    admin: "بەڕێوەبەر",
    heroEyebrow: "نەریتی ئیتاڵی - کوالیتی بەرز",
    heroTitle: "قاوەی ڕەسەنی ئیتاڵی، ڕاستەوخۆ بۆ ماڵەکەت.",
    heroDesc:
      "ئێسپرێسۆ، کەپسولی گونجاو بۆ نێسپرێسۆ و دۆڵچە گوستۆ، و تێکەڵەی نەریتی ناپۆلی. کوالیتی هەستپێکراو بە تامی ئیتاڵی.",
    browseBtn: "بینینی قاوە",
    callNow: "ئێستا پەیوەندی بکە",
    catalogEyebrow: "کەتەلۆگ",
    featuredTitle: "بەرهەمە تایبەتەکان",
    searchLabel: "گەڕان",
    searchPlaceholder: "بە ناو یان وەسف بگەڕێ",
    noProducts: "هیچ بەرهەمێک نەدۆزرایەوە",
    noProductsDesc: "گەڕانێکی تر تاقی بکەوە، یان لە پانێڵی بەڕێوەبەر بەرهەمێکی نوێ زیاد بکە.",
    contactEyebrow: "پەیوەندی",
    contactTitle: "ئامادەین بۆ داواکاری",
    contactDesc: "ئەم ژمارە تەلەفۆنە لە ڕێکخستنەکانی بەڕێوەبەر نوێ بکەوە. لە خوارەوەی هەموو کارتی بەرهەم دەردەکەوێت.",
    tapToCall: "بۆ پەیوەندی کرتە بکە",
    call: "پەیوەندی",
    callProduct: "دەربارەی ئەم بەرهەمە پەیوەندی بکە",
    private: "تایبەت",
    adminLogin: "چوونەژوورەوەی بەڕێوەبەر",
    passwordLabel: "وشەی نهێنی",
    loginBtn: "چوونەژوورەوە",
    demoPassword: "وشەی نهێنی نموونە: coffee123. پێش بڵاوکردنەوە لە app.js بیگۆڕە.",
    wrongPassword: "وشەی نهێنی هەڵەیە.",
    manageProducts: "بەڕێوەبردنی بەرهەمەکان",
    logout: "چوونەدەرەوە",
    brandNameLabel: "ناوی براند",
    phoneLabel: "ژمارەی تەلەفۆن",
    saveSettings: "پاشەکەوتی ڕێکخستنەکان",
    productNameLabel: "ناوی بەرهەم",
    categoryLabel: "جۆر",
    priceLabel: "نرخ",
    descriptionLabel: "وەسف",
    photoLabel: "وێنەی بەرهەم",
    addProduct: "زیادکردنی بەرهەم",
    saveProduct: "پاشەکەوتی بەرهەم",
    cancelEdit: "هەڵوەشاندنەوە",
    photoNote: "وێنەکان لەم وێبگەڕەدا بۆ سایتی ستاتیکی Cloudflare پاشەکەوت دەکرێن.",
    all: "هەموو",
    edit: "دەستکاری",
    delete: "سڕینەوە",
    deleteConfirm: (name) => `${name} بسڕدرێتەوە؟`,
    askPrice: "نرخ بپرسە",
    noPrice: "بێ نرخ",
    scrollTop: "بڕۆ بۆ سەرەوە",
    scrollBottom: "بڕۆ بۆ خوارەوە",
    // Kurdish Sorani product descriptions
    productDesc_classica: "ئێسپرێسۆیەکی بەهێزی ناپۆلی بە تامی شۆکۆلاتی تۆخ، لەشێکی پڕ، و کرێمایەکی درێژخایەن.",
    productDesc_orzo: "کەپسولی جۆی ئۆرگانیک بە تامی شێوازێکی سروشتی شەکراو. بێ کافەین و نەرمە بۆ هەر کاتێکی ڕۆژ.",
    productDesc_cappuccino: "تێکەڵەیەکی کاپوتشینۆی شل بە شیرێکی نەرم و ئێسپرێسۆی بەهێز، دروستکراو بۆ ئامێرەکانی دۆڵچە گوستۆ.",
    productDesc_granCrema: "تێکەڵەیەکی گەردوولی بە تامی فندوق و کارامێل، دیزاینکراو بۆ کرێمایەکی دەستە و شاز.",
    productDesc_espressoBar: "قاوەی ئێسپرێسۆی بەردەست بۆ قاپەکانی موکا و دروستکەرە نەریتی ئیتاڵیەکان، بە تامی بەهێزی برۆستکراو.",
    productDesc_decaf: "ئێسپرێسۆیەکی بێ کافەین کە تام و بەرەبۆن و کاراکتەری نەرمی کۆپێکی کلاسیکی ئیتاڵی لەخۆدەگرێت.",
  },
  ar: {
    tagline: "إسبريسو نابولي وأسلوب الحياة الإيطالي",
    navProducts: "المنتجات",
    navContact: "اتصل بنا",
    admin: "الإدارة",
    heroEyebrow: "تقليد إيطالي - جودة عالية",
    heroTitle: "قهوة إيطالية أصيلة تصل مباشرة إلى منزلك.",
    heroDesc:
      "إسبريسو، كبسولات متوافقة مع نسبريسو ودولتشي غوستو، وخلطات نابولية تقليدية. جودة حرفية بطابع إيطالي قوي.",
    browseBtn: "تصفح القهوة",
    callNow: "اتصل الآن",
    catalogEyebrow: "الكتالوج",
    featuredTitle: "المنتجات المميزة",
    searchLabel: "بحث",
    searchPlaceholder: "ابحث بالاسم أو الوصف",
    noProducts: "لم يتم العثور على منتجات",
    noProductsDesc: "جرّب بحثا آخر، أو أضف منتجا جديدا من لوحة الإدارة.",
    contactEyebrow: "اتصال",
    contactTitle: "جاهزون للطلبات",
    contactDesc: "حدّث رقم الهاتف من إعدادات الإدارة. يظهر الرقم أسفل كل بطاقة منتج.",
    tapToCall: "اضغط للاتصال",
    call: "اتصال",
    callProduct: "اتصل بخصوص هذا المنتج",
    private: "خاص",
    adminLogin: "تسجيل دخول الإدارة",
    passwordLabel: "كلمة المرور",
    loginBtn: "تسجيل الدخول",
    demoPassword: "كلمة المرور التجريبية: coffee123. غيّرها في app.js قبل النشر.",
    wrongPassword: "كلمة المرور غير صحيحة.",
    manageProducts: "إدارة المنتجات",
    logout: "تسجيل الخروج",
    brandNameLabel: "اسم العلامة التجارية",
    phoneLabel: "رقم الهاتف",
    saveSettings: "حفظ الإعدادات",
    productNameLabel: "اسم المنتج",
    categoryLabel: "الفئة",
    priceLabel: "السعر",
    descriptionLabel: "الوصف",
    photoLabel: "صورة المنتج",
    addProduct: "إضافة منتج",
    saveProduct: "حفظ المنتج",
    cancelEdit: "إلغاء التعديل",
    photoNote: "يتم حفظ الصور في هذا المتصفح لموقع Cloudflare ثابت.",
    all: "الكل",
    edit: "تعديل",
    delete: "حذف",
    deleteConfirm: (name) => `هل تريد حذف ${name}؟`,
    askPrice: "اسأل عن السعر",
    noPrice: "بدون سعر",
    scrollTop: "انتقل إلى الأعلى",
    scrollBottom: "انتقل إلى الأسفل",
  },
};

// Product description translations mapping (for default products)
const productDescTranslations = {
  ckb: {
    "Classica Napoletana": "productDesc_classica",
    "Orzo Bio": "productDesc_orzo",
    "Cappuccino Dolce Gusto": "productDesc_cappuccino",
    "Gran Crema": "productDesc_granCrema",
    "Espresso Bar": "productDesc_espressoBar",
    "Decaffeinato": "productDesc_decaf",
  }
};

const defaultState = {
  settings: {
    brandName: "Caffe Italiano",
    phone: "+39 333 123 4567",
  },
  products: [
    {
      id: crypto.randomUUID(),
      name: "Classica Napoletana",
      category: "Nespresso",
      price: "EUR 22 / 100 capsules",
      description:
        "A strong Neapolitan espresso with dark chocolate notes, a full body, and a lasting crema.",
      image:
        "https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: crypto.randomUUID(),
      name: "Orzo Bio",
      category: "Nespresso",
      price: "EUR 18 / 60 capsules",
      description:
        "Organic barley capsules with a naturally sweet roasted flavor. Caffeine-free and gentle for any time of day.",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: crypto.randomUUID(),
      name: "Cappuccino Dolce Gusto",
      category: "Dolce Gusto",
      price: "EUR 26 / 64 capsules",
      description:
        "A creamy cappuccino blend with velvety milk and bold espresso, made for Dolce Gusto machines.",
      image:
        "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: crypto.randomUUID(),
      name: "Gran Crema",
      category: "UNO System",
      price: "EUR 24 / 100 capsules",
      description:
        "A rounded blend with hazelnut and caramel notes, designed for a dense and elegant crema.",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: crypto.randomUUID(),
      name: "Espresso Bar",
      category: "Ground Coffee",
      price: "EUR 15 / 250g",
      description:
        "Ground espresso for moka pots and traditional Italian makers, with a bold roasted finish.",
      image:
        "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: crypto.randomUUID(),
      name: "Decaffeinato",
      category: "Nespresso",
      price: "EUR 23 / 100 capsules",
      description:
        "A decaffeinated espresso that keeps the flavor, aroma, and smooth character of a classic Italian cup.",
      image:
        "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=80",
    },
  ],
};

const storageKey = "coffeeBrandCatalog.v3";
const authKey = "coffeeBrandCatalog.adminAuthed";
const langKey = "coffeeBrandCatalog.language";

let state = loadState();
let selectedCategory = "All";
let selectedImageData = "";
let currentLang = loadLanguage();

const productGrid = document.querySelector("#productGrid");
const emptyState = document.querySelector("#emptyState");
const categoryTabs = document.querySelector("#categoryTabs");
const searchInput = document.querySelector("#searchInput");
const brandName = document.querySelector("#brandName");
const heroCallLink = document.querySelector("#heroCallLink");
const contactCallLink = document.querySelector("#contactCallLink");
const displayPhone = document.querySelector("#displayPhone");

const productModal = document.querySelector("#productModal");
const modalProductImage = document.querySelector("#modalProductImage");
const modalProductCategory = document.querySelector("#modalProductCategory");
const modalProductName = document.querySelector("#modalProductName");
const modalProductDescription = document.querySelector("#modalProductDescription");
const modalProductPrice = document.querySelector("#modalProductPrice");
const modalCallLink = document.querySelector("#modalCallLink");

const adminModal = document.querySelector("#adminModal");
const loginPanel = document.querySelector("#loginPanel");
const adminPanel = document.querySelector("#adminPanel");
const loginForm = document.querySelector("#loginForm");
const passwordInput = document.querySelector("#passwordInput");
const loginError = document.querySelector("#loginError");
const settingsForm = document.querySelector("#settingsForm");
const settingsBrandName = document.querySelector("#settingsBrandName");
const settingsPhone = document.querySelector("#settingsPhone");
const productForm = document.querySelector("#productForm");
const editingProductId = document.querySelector("#editingProductId");
const productName = document.querySelector("#productName");
const productCategory = document.querySelector("#productCategory");
const productPrice = document.querySelector("#productPrice");
const productDescription = document.querySelector("#productDescription");
const productImage = document.querySelector("#productImage");
const imagePreviewWrap = document.querySelector("#imagePreviewWrap");
const imagePreview = document.querySelector("#imagePreview");
const saveProductBtn = document.querySelector("#saveProductBtn");
const cancelEditBtn = document.querySelector("#cancelEditBtn");
const adminProductList = document.querySelector("#adminProductList");
const scrollNav = document.querySelector("#scrollNav");
const scrollUpBtn = document.querySelector("#scrollUpBtn");
const scrollDownBtn = document.querySelector("#scrollDownBtn");

function loadLanguage() {
  const saved = localStorage.getItem(langKey);
  if (saved && translations[saved]) return saved;
  return "en";
}

function saveLanguage(lang) {
  localStorage.setItem(langKey, lang);
}

function t(key, ...args) {
  const value = translations[currentLang][key] ?? translations.en[key] ?? key;
  return typeof value === "function" ? value(...args) : value;
}

// Get translated product description
function getProductDescription(product) {
  if (currentLang === "ckb" && productDescTranslations.ckb[product.name]) {
    const descKey = productDescTranslations.ckb[product.name];
    return t(descKey) || product.description;
  }
  return product.description;
}

function loadState() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return structuredClone(defaultState);

  try {
    const parsed = JSON.parse(saved);
    return {
      settings: { ...defaultState.settings, ...parsed.settings },
      products: Array.isArray(parsed.products) ? parsed.products : defaultState.products,
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function cleanPhone(phone) {
  return phone.replace(/[^\d+]/g, "");
}

function isRtl() {
  return currentLang === "ar" || currentLang === "ckb";
}

function getFilteredProducts() {
  const query = searchInput.value.trim().toLowerCase();
  return state.products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const searchable = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
}

function updateStaticText() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = isRtl() ? "rtl" : "ltr";
  document.body.lang = currentLang;
  document.body.dir = isRtl() ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === currentLang);
  });

  heroCallLink.textContent = t("callNow");
  modalCallLink.textContent = t("callProduct");
  saveProductBtn.textContent = editingProductId.value ? t("saveProduct") : t("addProduct");
  cancelEditBtn.textContent = t("cancelEdit");
  scrollUpBtn.setAttribute("aria-label", t("scrollTop"));
  scrollUpBtn.title = t("scrollTop");
  scrollDownBtn.setAttribute("aria-label", t("scrollBottom"));
  scrollDownBtn.title = t("scrollBottom");
}

function renderSettings() {
  brandName.textContent = state.settings.brandName;
  document.title = `${state.settings.brandName} Coffee`;
  displayPhone.textContent = state.settings.phone;

  const tel = `tel:${cleanPhone(state.settings.phone)}`;
  heroCallLink.href = tel;
  contactCallLink.href = tel;
  modalCallLink.href = tel;
  settingsBrandName.value = state.settings.brandName;
  settingsPhone.value = state.settings.phone;
}

function renderCategoryTabs() {
  const categories = ["All", ...new Set(state.products.map((product) => product.category).filter(Boolean))];

  if (!categories.includes(selectedCategory)) selectedCategory = "All";

  categoryTabs.innerHTML = categories
    .map((category) => {
      const label = category === "All" ? t("all") : category;
      return `
        <button
          class="tab-button"
          type="button"
          role="tab"
          aria-selected="${category === selectedCategory}"
          data-category="${escapeAttribute(category)}"
        >
          ${escapeHtml(label)}
        </button>
      `;
    })
    .join("");
}

function renderProducts() {
  const products = getFilteredProducts();
  productGrid.innerHTML = products.map(renderProductCard).join("");
  emptyState.hidden = products.length > 0;
}

function renderProductCard(product) {
  const tel = `tel:${cleanPhone(state.settings.phone)}`;
  const description = getProductDescription(product);
  return `
    <article class="product-card">
      <button class="product-image-button" type="button" data-open-product="${product.id}">
        <img src="${escapeAttribute(product.image || fallbackImage)}" alt="${escapeAttribute(product.name)}" />
      </button>
      <div class="product-copy">
        <span class="product-category">${escapeHtml(product.category)}</span>
        <div class="product-meta">
          <h3>${escapeHtml(product.name)}</h3>
          <span class="product-price">${escapeHtml(product.price || t("askPrice"))}</span>
        </div>
        <p class="product-description">${escapeHtml(description)}</p>
        <a class="product-phone" href="${tel}">
          <span>${escapeHtml(t("call"))}</span>
          <strong>${escapeHtml(state.settings.phone)}</strong>
        </a>
      </div>
    </article>
  `;
}

function renderAdminList() {
  adminProductList.innerHTML = state.products
    .map(
      (product) => `
        <div class="admin-product-row">
          <img src="${escapeAttribute(product.image || fallbackImage)}" alt="${escapeAttribute(product.name)}" />
          <div>
            <h3>${escapeHtml(product.name)}</h3>
            <p>${escapeHtml(product.category)} - ${escapeHtml(product.price || t("noPrice"))}</p>
          </div>
          <div class="row-actions">
            <button class="ghost-button" type="button" data-edit-product="${product.id}">${escapeHtml(t("edit"))}</button>
            <button class="danger-button" type="button" data-delete-product="${product.id}">${escapeHtml(t("delete"))}</button>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderAll() {
  updateStaticText();
  renderSettings();
  renderCategoryTabs();
  renderProducts();
  renderAdminList();
}

function openProduct(id) {
  const product = state.products.find((item) => item.id === id);
  if (!product) return;

  const description = getProductDescription(product);

  modalProductImage.src = product.image || fallbackImage;
  modalProductImage.alt = product.name;
  modalProductCategory.textContent = product.category;
  modalProductName.textContent = product.name;
  modalProductDescription.textContent = description;
  modalProductPrice.textContent = product.price || t("askPrice");
  modalCallLink.href = `tel:${cleanPhone(state.settings.phone)}`;
  modalCallLink.textContent = t("callProduct");
  productModal.showModal();
}

function setAdminView() {
  const authed = sessionStorage.getItem(authKey) === "true";
  loginPanel.hidden = authed;
  adminPanel.hidden = !authed;
  if (!authed) {
    passwordInput.value = "";
    loginError.hidden = true;
    setTimeout(() => passwordInput.focus(), 50);
  }
}

function resetProductForm() {
  productForm.reset();
  editingProductId.value = "";
  selectedImageData = "";
  imagePreviewWrap.hidden = true;
  imagePreview.removeAttribute("src");
  saveProductBtn.textContent = t("addProduct");
  cancelEditBtn.hidden = true;
}

function startEditProduct(id) {
  const product = state.products.find((item) => item.id === id);
  if (!product) return;

  editingProductId.value = product.id;
  productName.value = product.name;
  productCategory.value = product.category;
  productPrice.value = product.price || "";
  productDescription.value = product.description;
  selectedImageData = product.image || "";
  if (selectedImageData) {
    imagePreview.src = selectedImageData;
    imagePreviewWrap.hidden = false;
  }
  saveProductBtn.textContent = t("saveProduct");
  cancelEditBtn.hidden = false;
  productName.focus();
}

function deleteProduct(id) {
  const product = state.products.find((item) => item.id === id);
  if (!product) return;

  const confirmed = confirm(t("deleteConfirm", product.name));
  if (!confirmed) return;

  state.products = state.products.filter((item) => item.id !== id);
  saveState();
  if (editingProductId.value === id) resetProductForm();
  renderAll();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}

searchInput.addEventListener("input", renderProducts);

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderCategoryTabs();
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-product]");
  if (!button) return;
  openProduct(button.dataset.openProduct);
});

document.querySelector("#closeProductModal").addEventListener("click", () => productModal.close());

document.querySelector("#openAdminBtn").addEventListener("click", () => {
  setAdminView();
  adminModal.showModal();
});

document.querySelector("#closeAdminBtn").addEventListener("click", () => adminModal.close());

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value === ADMIN_PASSWORD) {
    sessionStorage.setItem(authKey, "true");
    setAdminView();
    return;
  }
  loginError.hidden = false;
});

document.querySelector("#logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem(authKey);
  setAdminView();
});

settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.settings.brandName = settingsBrandName.value.trim() || defaultState.settings.brandName;
  state.settings.phone = settingsPhone.value.trim() || defaultState.settings.phone;
  saveState();
  renderAll();
});

productImage.addEventListener("change", () => {
  const file = productImage.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    selectedImageData = reader.result;
    imagePreview.src = selectedImageData;
    imagePreviewWrap.hidden = false;
  });
  reader.readAsDataURL(file);
});

productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const productData = {
    name: productName.value.trim(),
    category: productCategory.value.trim(),
    price: productPrice.value.trim(),
    description: productDescription.value.trim(),
    image: selectedImageData || fallbackImage,
  };

  if (editingProductId.value) {
    state.products = state.products.map((product) =>
      product.id === editingProductId.value ? { ...product, ...productData } : product,
    );
  } else {
    state.products.unshift({ id: crypto.randomUUID(), ...productData });
  }

  saveState();
  resetProductForm();
  renderAll();
});

cancelEditBtn.addEventListener("click", resetProductForm);

adminProductList.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-product]");
  const deleteButton = event.target.closest("[data-delete-product]");

  if (editButton) startEditProduct(editButton.dataset.editProduct);
  if (deleteButton) deleteProduct(deleteButton.dataset.deleteProduct);
});

document.querySelectorAll(".lang-btn").forEach((button) => {
  button.addEventListener("click", () => {
    currentLang = button.dataset.lang;
    selectedCategory = "All";
    saveLanguage(currentLang);
    renderAll();
  });
});

function updateScrollNav() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  if (scrollTop > 100) {
    scrollNav.classList.add("visible");
  } else {
    scrollNav.classList.remove("visible");
  }
}

scrollUpBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

scrollDownBtn.addEventListener("click", () => {
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
});

window.addEventListener("scroll", updateScrollNav, { passive: true });

renderAll();
