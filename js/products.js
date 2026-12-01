const defaultProducts = [
	{ id: "jacket-denim", name: "แจ็กเก็ตเดนิมทรงคลาสสิก", category: "เสื้อผ้า", categoryLabel: "เสื้อผ้ามือสอง", price: 890, condition: "สภาพดีมาก · 9/10", conditionLevel: "ดีมาก", stock: 1, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1200&q=85"], description: "แจ็กเก็ตเดนิมทรงคลาสสิก เนื้อผ้าอยู่ทรง สีเฟดธรรมชาติ ใส่เป็นเลเยอร์ได้ทุกฤดู", defects: "ไม่พบรอยขาดหรือคราบเด่นชัด มีสีเฟดตามธรรมชาติบริเวณตะเข็บและขอบแขน", measurements: "อก 42 นิ้ว · ยาว 25 นิ้ว · ไหล่ 18 นิ้ว" },
	{ id: "shirt-linen", name: "เชิ้ตลินินสีธรรมชาติ", category: "เสื้อผ้า", categoryLabel: "เสื้อผ้ามือสอง", price: 590, condition: "สภาพดี · 8.5/10", conditionLevel: "ดี", stock: 2, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=85"], description: "เชิ้ตลินินเนื้อนุ่ม สีธรรมชาติ ใส่สบายและเข้ากับกางเกงได้หลายแบบ", defects: "มีรอยสีไม่สม่ำเสมอจาง ๆ บริเวณชายเสื้อ ไม่มีรอยขาด", measurements: "อก 40 นิ้ว · ยาว 27 นิ้ว · ไหล่ 17 นิ้ว" },
	{ id: "sneaker-retro", name: "Retro Runner Sneakers", category: "รองเท้า", categoryLabel: "รองเท้ามือสอง", price: 1290, condition: "สภาพดีมาก · 9/10", conditionLevel: "ดีมาก", stock: 1, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1200&q=85"], description: "รองเท้าผ้าใบทรงเรโทร พื้นยังแน่นและดอกยางชัด ทำความสะอาดพร้อมใส่", defects: "พื้นรองเท้ามีรอยใช้งานเล็กน้อย สีด้านข้างซีดจางนิดหน่อย ไม่มีรอยแยก", measurements: "ระบุไซซ์ 40 · ความยาวพื้นใน 25.5 ซม." },
	{ id: "leather-loafer", name: "รองเท้าหนัง Loafer", category: "รองเท้า", categoryLabel: "รองเท้ามือสอง", price: 1590, condition: "สภาพดี · 8/10", conditionLevel: "มีตำหนิ", stock: 1, image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1543163521-1b539c6c6d87?auto=format&fit=crop&w=1200&q=85"], description: "รองเท้าหนังทรง Loafer สวมง่าย มีร่องรอยใช้งานเล็กน้อยตามสภาพ แต่ยังใส่ได้ดี", defects: "มีรอยถลอกตื้นบริเวณหัวรองเท้าด้านซ้ายและรอยยับบนหนังตามการใช้งาน แสดงตำหนิตามภาพแล้ว", measurements: "ระบุไซซ์ 39 · ความยาวพื้นใน 25 ซม." },
	{ id: "cap-navy", name: "หมวกแก๊ป Cotton Navy", category: "หมวก", categoryLabel: "หมวกมือสอง", price: 390, condition: "สภาพดีมาก · 9.5/10", conditionLevel: "ใหม่มาก", stock: 3, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=1200&q=85"], description: "หมวกแก๊ปผ้าคอตตอนสีกรมท่า ปรับขนาดได้ ซักทำความสะอาดเรียบร้อย", defects: "ไม่พบตำหนิ ผ้าด้านในและสายปรับอยู่ในสภาพเรียบร้อย", measurements: "รอบศีรษะปรับได้ประมาณ 54–60 ซม." },
	{ id: "bucket-hat", name: "Bucket Hat ลายวินเทจ", category: "หมวก", categoryLabel: "หมวกมือสอง", price: 450, condition: "สภาพดี · 8.5/10", conditionLevel: "ดี", stock: 2, image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=85", "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=1200&q=85"], description: "หมวกทรงบักเก็ตน้ำหนักเบา ลายคลาสสิก มีร่องรอยการใช้งานเล็กน้อย", defects: "มีรอยด่างจาง ๆ ด้านในขอบหมวก มองไม่เห็นเมื่อสวมใส่", measurements: "รอบศีรษะประมาณ 58 ซม. · ปีกกว้าง 5.5 ซม." },
	{ id: "cargo-pants", name: "กางเกงคาร์โก้วินเทจสีเขียว", category: "เสื้อผ้า", categoryLabel: "เสื้อผ้ามือสอง", price: 690, condition: "สภาพดี · 8.5/10", conditionLevel: "ดี", stock: 2, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=85"], description: "กางเกงคาร์โก้ทรงสบาย สีเขียววินเทจ มีกระเป๋าข้าง ใส่แมตช์ได้หลายสไตล์", defects: "มีร่องรอยการใช้งานเล็กน้อยตามสภาพ ไม่มีรอยขาด", measurements: "เอว 32 นิ้ว · ความยาว 40 นิ้ว" },
	{ id: "canvas-sneakers", name: "รองเท้าผ้าใบ Classic Canvas", category: "รองเท้า", categoryLabel: "รองเท้ามือสอง", price: 990, condition: "สภาพดีมาก · 9/10", conditionLevel: "ดีมาก", stock: 2, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=85"], description: "รองเท้าผ้าใบผ้าแคนวาสทรงคลาสสิก ทำความสะอาดแล้ว พื้นยังใช้งานได้ดี", defects: "มีรอยใช้งานเล็กน้อยบริเวณพื้นรองเท้า ไม่มีรอยแยก", measurements: "ระบุไซซ์ 41 · ความยาวพื้นใน 26.5 ซม." },
	{ id: "bucket-hat-cream", name: "หมวก Bucket Hat สีครีม", category: "หมวก", categoryLabel: "หมวกมือสอง", price: 350, condition: "สภาพดีมาก · 9/10", conditionLevel: "ดีมาก", stock: 2, image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=1200&q=85"], description: "หมวกบักเก็ตสีครีม น้ำหนักเบา ใส่ได้หลายโอกาสและพับเก็บง่าย", defects: "ไม่พบรอยขาด มีร่องรอยใช้งานเล็กน้อยตามสภาพ", measurements: "รอบศีรษะปรับได้ประมาณ 56–60 ซม." },
	{ id: "jeans-preloved", name: "กางเกงยีนส์มือสองทรงตรง", category: "เสื้อผ้า", categoryLabel: "เสื้อผ้ามือสอง", price: 520, condition: "สภาพดี · 8/10", conditionLevel: "ดี", stock: 2, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=85"], description: "กางเกงยีนส์มือสองทรงตรง สีเฟดจากการใช้งานจริง มีร่องรอยเล็กน้อยตามสภาพ", defects: "สีเฟดบริเวณเข่าและปลายขาเล็กน้อย ไม่มีรอยขาด", measurements: "เอว 30 นิ้ว · ความยาว 39 นิ้ว" },
	{ id: "knitwear-preloved", name: "เสื้อไหมพรมมือสองวินเทจ", category: "เสื้อผ้า", categoryLabel: "เสื้อผ้ามือสอง", price: 480, condition: "สภาพดี · 8.5/10", conditionLevel: "ดี", stock: 1, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1200&q=85"], description: "เสื้อไหมพรมมือสองเนื้อนุ่ม ผ่านการใช้งานและดูแลทำความสะอาดแล้ว มีขุยเล็กน้อย", defects: "มีขุยเล็กน้อยตามการใช้งาน ไม่มีรูหรือรอยขาด", measurements: "อก 38 นิ้ว · ความยาว 24 นิ้ว" },
	{ id: "sneakers-preloved-white", name: "รองเท้าผ้าใบมือสองสีขาว", category: "รองเท้า", categoryLabel: "รองเท้ามือสอง", price: 850, condition: "สภาพดี · 8/10", conditionLevel: "ดี", stock: 1, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=82", images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85"], description: "รองเท้าผ้าใบมือสองสีขาว ทำความสะอาดแล้ว มีรอยใช้งานบนพื้นรองเท้าตามสภาพ", defects: "มีรอยเหลืองและรอยถลอกเล็กน้อยบริเวณพื้นรองเท้า", measurements: "ระบุไซซ์ 40 · ความยาวพื้นใน 25.5 ซม." }
];
const CUSTOMER_PRODUCTS_ADMIN_KEY = "secondhand-store-products-v1";
const products = (() => {
	try {
		const saved = JSON.parse(localStorage.getItem(CUSTOMER_PRODUCTS_ADMIN_KEY));
		if (Array.isArray(saved) && saved.every((item) =>
			item && typeof item.id === "string" &&
			["เสื้อผ้า", "รองเท้า", "หมวก"].includes(item.category) &&
			Number.isFinite(Number(item.price)) &&
			Number.isInteger(Number(item.stock))
		)) return saved;
	} catch {}
	return defaultProducts;
})();

const state = { category: "ทั้งหมด", search: "", sort: "featured" };
const money = (amount) => new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(amount);
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

function getVisibleProducts() {
	const term = state.search.toLocaleLowerCase("th");
	const visible = products.filter((product) => {
		const categoryMatches = state.category === "ทั้งหมด" || product.category === state.category;
		const searchableText = `${product.name} ${product.categoryLabel} ${product.condition} ${product.description}`.toLocaleLowerCase("th");
		return categoryMatches && searchableText.includes(term);
	});

	if (state.sort === "price-asc") visible.sort((first, second) => first.price - second.price);
	if (state.sort === "price-desc") visible.sort((first, second) => second.price - first.price);
	return visible;
}

function renderProducts() {
	const visibleProducts = getVisibleProducts();
	const grid = document.getElementById("productGrid");
	grid.innerHTML = visibleProducts.map((product) => `
		<article class="catalog-product-card">
			<div class="product-image-wrap">
				<a class="product-image-link" href="product-detail.html?id=${encodeURIComponent(product.id)}" aria-label="ดูรายละเอียดสินค้า ${escapeHTML(product.name)}">
					<img class="product-image" src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
				</a>
				<span class="product-condition">${escapeHTML(product.condition.split(" · ")[0])}</span>
				${Number(product.stock) === 0 ? '<span class="product-stock-badge">สินค้าหมด</span>' : ""}
			</div>
			<div class="catalog-product-info">
				<span class="catalog-product-category">${escapeHTML(product.categoryLabel)}</span>
				<h2 class="catalog-product-name">${escapeHTML(product.name)}</h2>
				<p class="catalog-product-price">${money(product.price)}</p>
				<p class="catalog-product-condition">${escapeHTML(product.condition)}</p>
				<a class="catalog-detail-button" href="product-detail.html?id=${encodeURIComponent(product.id)}">ดูรายละเอียดสินค้า <span aria-hidden="true">↗</span></a>
			</div>
		</article>`).join("");
	grid.hidden = visibleProducts.length === 0;
	document.getElementById("emptyState").hidden = visibleProducts.length > 0;
	document.getElementById("resultCount").textContent = `พบสินค้า ${visibleProducts.length} ชิ้น`;
}

function setCategory(category) {
	state.category = category;
	document.querySelectorAll("[data-category]").forEach((button) => {
		const selected = button.dataset.category === category;
		button.classList.toggle("is-selected", selected);
		button.setAttribute("aria-pressed", String(selected));
	});
	renderProducts();
}

function readCart() {
	try {
		const cart = JSON.parse(localStorage.getItem("secondhand-store-cart-v1"));
		return cart && typeof cart === "object" && !Array.isArray(cart) ? cart : {};
	} catch {
		return {};
	}
}

function updateProductPageCartBadges() {
	const cart = readCart();
	const count = Object.values(cart).reduce((total, item) => {
		const quantity = Number(item?.quantity);
		return total + (Number.isInteger(quantity) && quantity > 0 ? quantity : 0);
	}, 0);
	document.querySelectorAll("#cartCount, #cartCountCompact").forEach((badge) => { badge.textContent = String(count); });
}

function showNotice(message, isError = false) {
	const notice = document.getElementById("detailNotice");
	notice.textContent = message;
	notice.classList.toggle("is-error", isError);
	notice.hidden = false;
	window.setTimeout(() => { notice.hidden = true; }, 2800);
}

function updateDetailAvailability(product) {
	const cart = readCart();
	const inCart = Number(cart[product.id]?.quantity) || 0;
	const available = Math.max(0, product.stock - inCart);
	const quantity = document.getElementById("detailQuantity");
	const addButton = document.getElementById("addToCartButton");
	quantity.max = String(available || 1);
	if (Number(quantity.value) > available && available > 0) quantity.value = String(available);
	document.getElementById("stockMessage").textContent = available > 0 ? `เหลือ ${available} ชิ้น` : "สินค้าหมดชั่วคราว";
	document.getElementById("cartMessage").textContent = inCart > 0 ? `ในตะกร้าของคุณมี ${inCart} ชิ้น` : "";
	addButton.disabled = available === 0;
	addButton.innerHTML = available > 0 ? 'เพิ่มลงตะกร้า <span aria-hidden="true">↗</span>' : "สินค้าหมด";
}

function renderRelatedProducts(currentProduct) {
	const related = products.filter((product) => product.id !== currentProduct.id)
		.sort((first, second) => Number(second.category === currentProduct.category) - Number(first.category === currentProduct.category))
		.slice(0, 3);
	document.getElementById("relatedProducts").innerHTML = related.map((product) => `
		<article class="catalog-product-card">
			<a class="related-product-image" href="product-detail.html?id=${encodeURIComponent(product.id)}" aria-label="ดู ${escapeHTML(product.name)}">
				<img class="product-image" src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
				<span class="product-condition">${escapeHTML(product.conditionLevel)}</span>
			</a>
			<div class="catalog-product-info">
				<span class="catalog-product-category">${escapeHTML(product.categoryLabel)}</span>
				<h3 class="catalog-product-name">${escapeHTML(product.name)}</h3>
				<p class="catalog-product-price">${money(product.price)}</p>
				<a class="catalog-detail-button" href="product-detail.html?id=${encodeURIComponent(product.id)}">ดูรายละเอียด <span aria-hidden="true">↗</span></a>
			</div>
		</article>`).join("");
}

function renderProductDetail(product) {
	const detail = document.getElementById("productDetailContent");
	detail.innerHTML = `
		<div class="detail-layout">
			<section class="detail-gallery" aria-label="รูปภาพสินค้า">
				<div class="detail-main-image"><img id="mainProductImage" src="${product.images[0]}" alt="${escapeHTML(product.name)}" /></div>
				<div class="detail-thumbnails" role="group" aria-label="เลือกรูปสินค้า">
					${product.images.map((image, index) => `<button class="detail-thumbnail${index === 0 ? " is-active" : ""}" type="button" data-gallery-index="${index}" aria-label="ดูรูปที่ ${index + 1}" aria-pressed="${index === 0}"><img src="${image}" alt="" loading="lazy" /></button>`).join("")}
				</div>
			</section>
			<section class="detail-summary" aria-labelledby="detailTitle">
				<p class="eyebrow eyebrow-dark">${escapeHTML(product.categoryLabel)} <span class="detail-edition">· PRE-LOVED EDIT</span></p>
				<h1 id="detailTitle">${escapeHTML(product.name)}</h1>
				<p class="detail-price">${money(product.price)}</p>
				<div class="detail-condition-row"><span class="condition-pill condition-${escapeHTML(product.conditionLevel)}">${escapeHTML(product.conditionLevel)}</span><span class="detail-rating">${escapeHTML(product.condition)}</span></div>
				<div class="detail-rule"></div>
				<p class="detail-description">${escapeHTML(product.description)}</p>
				<div class="detail-facts"><div><span>หมวดหมู่</span><strong>${escapeHTML(product.categoryLabel)}</strong></div><div><span>สภาพสินค้า</span><strong>${escapeHTML(product.conditionLevel)} · ${escapeHTML(product.condition.split("·")[1]?.trim() ?? "")}</strong></div><div><span>ขนาด</span><strong>${escapeHTML(product.measurements)}</strong></div></div>
				<div class="stock-row"><span>สินค้าคงเหลือ</span><strong id="stockMessage"></strong></div>
				<div class="detail-buy-row">
					<div class="detail-quantity" aria-label="จำนวนสินค้า"><button type="button" data-quantity-step="-1" aria-label="ลดจำนวน">−</button><input id="detailQuantity" type="number" min="1" value="1" inputmode="numeric" aria-label="จำนวนที่ต้องการ" /><button type="button" data-quantity-step="1" aria-label="เพิ่มจำนวน">+</button></div>
					<button class="button button-dark detail-add-button" id="addToCartButton" type="button">เพิ่มลงตะกร้า <span aria-hidden="true">↗</span></button>
				</div>
				<p class="detail-cart-message" id="cartMessage" aria-live="polite"></p>
				<div class="detail-notice" id="detailNotice" role="status" hidden></div>
			</section>
		</div>
		<section class="detail-description-section" aria-labelledby="descriptionTitle">
			<div><p class="eyebrow eyebrow-dark">ITEM NOTES</p><h2 id="descriptionTitle">รายละเอียดและตำหนิ</h2></div>
			<div class="detail-note-columns"><div><h3>รายละเอียดสินค้า</h3><p>${escapeHTML(product.description)}</p></div><div><h3>สภาพและตำหนิ</h3><p>${escapeHTML(product.defects)}</p></div></div>
		</section>`;
	document.getElementById("detailBreadcrumbName").textContent = product.name;
	updateDetailAvailability(product);
	renderRelatedProducts(product);
}

function initCatalog() {
	const searchInput = document.getElementById("searchInput");
	const nav = document.getElementById("mainNav");
	const menuToggle = document.getElementById("menuToggle");
	updateProductPageCartBadges();
	const query = new URLSearchParams(window.location.search);
	state.search = query.get("search")?.trim() ?? "";
	const requestedCategory = query.get("category");
	state.category = ["เสื้อผ้า", "รองเท้า", "หมวก"].includes(requestedCategory) ? requestedCategory : "ทั้งหมด";
	searchInput.value = state.search;
	document.querySelectorAll("[data-category]").forEach((button) => {
		const selected = button.dataset.category === state.category;
		button.classList.toggle("is-selected", selected);
		button.setAttribute("aria-pressed", String(selected));
	});

	renderProducts();
	searchInput.addEventListener("input", () => {
		state.search = searchInput.value.trim();
		renderProducts();
	});
	document.getElementById("searchForm").addEventListener("submit", (event) => {
		event.preventDefault();
		state.search = searchInput.value.trim();
		renderProducts();
		document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
	});
	document.querySelectorAll("[data-category]").forEach((button) => button.addEventListener("click", () => setCategory(button.dataset.category)));
	document.getElementById("sortSelect").addEventListener("change", (event) => {
		state.sort = event.currentTarget.value;
		renderProducts();
	});
	document.getElementById("resetFilters").addEventListener("click", () => {
		searchInput.value = "";
		document.getElementById("sortSelect").value = "featured";
		state.search = "";
		state.sort = "featured";
		setCategory("ทั้งหมด");
	});
	window.addEventListener("storage", (event) => {
		if (event.key === CUSTOMER_PRODUCTS_ADMIN_KEY) window.location.reload();
	});
	menuToggle.addEventListener("click", () => {
		const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
		menuToggle.setAttribute("aria-expanded", String(!isOpen));
		menuToggle.setAttribute("aria-label", isOpen ? "เปิดเมนู" : "ปิดเมนู");
		nav.classList.toggle("is-open", !isOpen);
	});
	nav.addEventListener("click", (event) => {
		if (event.target.closest("a")) {
			nav.classList.remove("is-open");
			menuToggle.setAttribute("aria-expanded", "false");
			menuToggle.setAttribute("aria-label", "เปิดเมนู");
		}
	});
}

function initProductDetail() {
	const productId = new URLSearchParams(window.location.search).get("id");
	const product = products.find((item) => item.id === productId);
	const nav = document.getElementById("mainNav");
	const menuToggle = document.getElementById("menuToggle");
	updateProductPageCartBadges();
	if (!product) {
		document.getElementById("productDetailContent").innerHTML = '<div class="detail-not-found"><p class="eyebrow eyebrow-dark">PRODUCT NOT FOUND</p><h1>ไม่พบสินค้านี้</h1><a class="button button-dark" href="products.html">กลับไปเลือกสินค้า <span aria-hidden="true">↗</span></a></div>';
		document.getElementById("relatedSection").hidden = true;
	} else {
		document.title = `${product.name} | SecondHand-Store`;
		document.getElementById("pageDescription").content = `${product.name} ${product.categoryLabel} ราคา ${product.price} บาท สภาพ${product.conditionLevel}`;
		renderProductDetail(product);
		document.getElementById("productDetailContent").addEventListener("click", (event) => {
			const thumbnail = event.target.closest("[data-gallery-index]");
			if (thumbnail) {
				const index = Number(thumbnail.dataset.galleryIndex);
				document.getElementById("mainProductImage").src = product.images[index];
				document.querySelectorAll("[data-gallery-index]").forEach((button) => {
					const active = button === thumbnail;
					button.classList.toggle("is-active", active);
					button.setAttribute("aria-pressed", String(active));
				});
			}
			const quantityStep = event.target.closest("[data-quantity-step]");
			if (quantityStep) {
				const quantity = document.getElementById("detailQuantity");
				const cartQuantity = Number(readCart()[product.id]?.quantity) || 0;
				const available = Math.max(0, product.stock - cartQuantity);
				quantity.value = String(Math.min(available || 1, Math.max(1, Number(quantity.value) + Number(quantityStep.dataset.quantityStep))));
			}
			if (event.target.closest("#addToCartButton")) {
				const quantity = Number(document.getElementById("detailQuantity").value);
				try {
					const cart = readCart();
					const inCart = Number(cart[product.id]?.quantity) || 0;
					if (!Number.isInteger(quantity) || quantity < 1 || quantity > product.stock - inCart) {
						showNotice("จำนวนสินค้าเกินสต็อกที่เหลือ", true);
						return;
					}
					cart[product.id] = { id: product.id, name: product.name, price: product.price, image: product.image, quantity: inCart + quantity };
					localStorage.setItem("secondhand-store-cart-v1", JSON.stringify(cart));
					updateProductPageCartBadges();
					updateDetailAvailability(product);
					showNotice(`เพิ่ม ${quantity} ชิ้นลงตะกร้าแล้ว`);
				} catch (error) {
					showNotice(`เพิ่มสินค้าลงตะกร้าไม่สำเร็จ: ${error.message}`, true);
				}
			}
		});
		document.getElementById("detailQuantity").addEventListener("change", (event) => {
			const cartQuantity = Number(readCart()[product.id]?.quantity) || 0;
			const available = Math.max(0, product.stock - cartQuantity);
			const quantity = Number(event.currentTarget.value);
			event.currentTarget.value = String(Math.max(1, Math.min(available || 1, Number.isInteger(quantity) ? quantity : 1)));
		});
	}
	document.getElementById("searchForm").addEventListener("submit", (event) => {
		event.preventDefault();
		const search = document.getElementById("searchInput").value.trim();
		window.location.href = `products.html${search ? `?search=${encodeURIComponent(search)}` : ""}`;
	});
	menuToggle.addEventListener("click", () => {
		const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
		menuToggle.setAttribute("aria-expanded", String(!isOpen));
		menuToggle.setAttribute("aria-label", isOpen ? "เปิดเมนู" : "ปิดเมนู");
		nav.classList.toggle("is-open", !isOpen);
	});
	nav.addEventListener("click", (event) => {
		if (event.target.closest("a")) {
			nav.classList.remove("is-open");
			menuToggle.setAttribute("aria-expanded", "false");
			menuToggle.setAttribute("aria-label", "เปิดเมนู");
		}
	});
}

if (document.getElementById("productGrid")) initCatalog();
if (document.getElementById("productDetailContent")) initProductDetail();
