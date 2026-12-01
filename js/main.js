const defaultProducts = [
	{ id: "jacket-denim", name: "แจ็กเก็ตเดนิมทรงคลาสสิก", category: "เสื้อผ้า", price: 890, stock: 1, condition: "สภาพดีมาก · 9/10", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=82", description: "แจ็กเก็ตเดนิมทรงคลาสสิก เนื้อผ้าอยู่ทรง สีเฟดธรรมชาติ ใส่เป็นเลเยอร์ได้ทุกฤดู" },
	{ id: "shirt-linen", name: "เชิ้ตลินินสีธรรมชาติ", category: "เสื้อผ้า", price: 590, stock: 2, condition: "สภาพดี · 8.5/10", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=82", description: "เชิ้ตลินินเนื้อนุ่ม สีธรรมชาติ ใส่สบายและเข้ากับกางเกงได้หลายแบบ" },
	{ id: "sneaker-retro", name: "Retro Runner Sneakers", category: "รองเท้า", price: 1290, stock: 1, condition: "สภาพดีมาก · 9/10", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=82", description: "รองเท้าผ้าใบทรงเรโทร พื้นยังแน่นและดอกยางชัด ทำความสะอาดพร้อมใส่" },
	{ id: "leather-loafer", name: "รองเท้าหนัง Loafer", category: "รองเท้า", price: 1590, stock: 1, condition: "สภาพดี · 8/10", image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=900&q=82", description: "รองเท้าหนังทรง Loafer สวมง่าย มีร่องรอยใช้งานเล็กน้อยตามสภาพ แต่ยังใส่ได้ดี" },
	{ id: "cap-navy", name: "หมวกแก๊ป Cotton Navy", category: "หมวก", price: 390, stock: 3, condition: "สภาพดีมาก · 9.5/10", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=82", description: "หมวกแก๊ปผ้าคอตตอนสีกรมท่า ปรับขนาดได้ ซักทำความสะอาดเรียบร้อย" },
	{ id: "bucket-hat", name: "Bucket Hat ลายวินเทจ", category: "หมวก", price: 450, stock: 2, condition: "สภาพดี · 8.5/10", image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=82", description: "หมวกทรงบักเก็ตน้ำหนักเบา ลายคลาสสิก มีร่องรอยการใช้งานเล็กน้อย" },
	{ id: "cargo-pants", name: "กางเกงคาร์โก้วินเทจสีเขียว", category: "เสื้อผ้า", price: 690, stock: 2, condition: "สภาพดี · 8.5/10", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=82", description: "กางเกงคาร์โก้ทรงสบาย สีเขียววินเทจ มีกระเป๋าข้าง ใส่แมตช์ได้หลายสไตล์" },
	{ id: "canvas-sneakers", name: "รองเท้าผ้าใบ Classic Canvas", category: "รองเท้า", price: 990, stock: 2, condition: "สภาพดีมาก · 9/10", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=82", description: "รองเท้าผ้าใบผ้าแคนวาสทรงคลาสสิก ทำความสะอาดแล้ว พื้นยังใช้งานได้ดี" },
	{ id: "bucket-hat-cream", name: "หมวก Bucket Hat สีครีม", category: "หมวก", price: 350, stock: 2, condition: "สภาพดีมาก · 9/10", image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=900&q=82", description: "หมวกบักเก็ตสีครีม น้ำหนักเบา ใส่ได้หลายโอกาสและพับเก็บง่าย" },
	{ id: "jeans-preloved", name: "กางเกงยีนส์มือสองทรงตรง", category: "เสื้อผ้า", price: 520, stock: 2, condition: "สภาพดี · 8/10", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=82", description: "กางเกงยีนส์มือสองทรงตรง สีเฟดจากการใช้งานจริง มีร่องรอยเล็กน้อยตามสภาพ" },
	{ id: "knitwear-preloved", name: "เสื้อไหมพรมมือสองวินเทจ", category: "เสื้อผ้า", price: 480, stock: 1, condition: "สภาพดี · 8.5/10", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=82", description: "เสื้อไหมพรมมือสองเนื้อนุ่ม ผ่านการใช้งานและดูแลทำความสะอาดแล้ว มีขุยเล็กน้อย" },
	{ id: "sneakers-preloved-white", name: "รองเท้าผ้าใบมือสองสีขาว", category: "รองเท้า", price: 850, stock: 1, condition: "สภาพดี · 8/10", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=82", description: "รองเท้าผ้าใบมือสองสีขาว ทำความสะอาดแล้ว มีรอยใช้งานบนพื้นรองเท้าตามสภาพ" }
];

const CUSTOMER_PRODUCTS_ADMIN_KEY = "secondhand-store-products-v1";
const products = (() => {
	try {
		const saved = JSON.parse(localStorage.getItem(CUSTOMER_PRODUCTS_ADMIN_KEY));
		if (Array.isArray(saved) && saved.every((item) =>
			item &&
			typeof item.id === "string" &&
			typeof item.name === "string" &&
			["เสื้อผ้า", "รองเท้า", "หมวก"].includes(item.category) &&
			Number.isFinite(Number(item.price)) &&
			Number.isInteger(Number(item.stock))
		)) {
			return saved;
		}
	} catch {}
	return defaultProducts;
})();

const state = { category: "ทั้งหมด", search: "" };
const money = (amount) => new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(amount);
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

function renderProducts() {
	const searchTerm = state.search.toLocaleLowerCase("th");
	const visibleProducts = products.filter((product) => {
		const matchesCategory = state.category === "ทั้งหมด" || product.category === state.category;
		const searchable = `${product.name} ${product.category} ${product.condition} ${product.description}`.toLocaleLowerCase("th");
		return matchesCategory && searchable.includes(searchTerm);
	});
	const grid = document.getElementById("productGrid");
	grid.innerHTML = visibleProducts.map((product) => `
		<article class="product-card">
			<div class="product-image-wrap">
				<button class="product-image-link" type="button" data-detail="${product.id}" aria-label="ดูรายละเอียดสินค้า ${escapeHTML(product.name)}">
					<img class="product-image" src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
				</button>
				<span class="product-condition">${escapeHTML(product.condition.split(" · ")[0])}</span>
				${Number(product.stock) === 0 ? '<span class="product-stock-badge">สินค้าหมด</span>' : ""}
			</div>
			<div class="product-info">
				<span class="product-category">${escapeHTML(product.category)}</span>
				<h3 class="product-name">${escapeHTML(product.name)}</h3>
				<p class="product-price">${money(product.price)}</p>
				<p class="product-condition-text">${escapeHTML(product.condition)}</p>
				<button class="product-detail-button" type="button" data-detail="${product.id}">ดูรายละเอียดสินค้า <span aria-hidden="true">↗</span></button>
			</div>
		</article>`).join("");
	document.getElementById("resultCount").textContent = `${visibleProducts.length} ชิ้น`;
	document.getElementById("emptyState").hidden = visibleProducts.length > 0;
	grid.hidden = visibleProducts.length === 0;
}

function setCategory(category) {
	state.category = category;
	document.querySelectorAll("[data-filter]").forEach((button) => {
		button.classList.toggle("is-selected", button.dataset.filter === category);
	});
	renderProducts();
}

function showProduct(productId) {
	const product = products.find((item) => item.id === productId);
	if (!product) return;
	document.getElementById("dialogContent").innerHTML = `
		<div class="dialog-head"><button class="dialog-close" type="button" data-close-dialog aria-label="ปิดรายละเอียด">×</button></div>
		<div class="dialog-product">
			<img src="${product.image}" alt="${escapeHTML(product.name)}" />
			<div class="dialog-product-copy">
				<p class="eyebrow eyebrow-dark">${escapeHTML(product.category)} · PRE-LOVED</p>
				<h2 id="dialogTitle">${escapeHTML(product.name)}</h2>
				<p class="product-price">${money(product.price)}</p>
				<span class="dialog-condition">${escapeHTML(product.condition)}</span>
				<p>${escapeHTML(product.description)}</p>
				<div class="dialog-stock-row"><span>สินค้าคงเหลือ</span><strong id="dialogStockMessage"></strong></div>
				<div class="dialog-buy-row">
					<label for="dialogQuantity">จำนวน</label>
					<input id="dialogQuantity" type="number" min="1" value="1" inputmode="numeric" />
					<button class="button button-dark" id="dialogAddToCart" data-product-id="${escapeHTML(product.id)}" type="button">เพิ่มลงตะกร้า <span aria-hidden="true">↗</span></button>
				</div>
				<p class="dialog-cart-message" id="dialogCartMessage" role="status" aria-live="polite"></p>
			</div>
		</div>`;
	document.getElementById("productDialog").showModal();
	updateDialogAvailability(product);
}

function readDialogCart() {
	const rawCart = localStorage.getItem("secondhand-store-cart-v1");
	const cart = rawCart ? JSON.parse(rawCart) : {};
	if (!cart || typeof cart !== "object" || Array.isArray(cart)) {
		throw new Error("รูปแบบข้อมูลตะกร้าไม่ถูกต้อง");
	}
	return cart;
}

function getDialogCartQuantity(cart, productId) {
	const item = cart[productId];
	if (!item) return 0;
	const quantity = Number(item.quantity);
	if (!Number.isInteger(quantity) || quantity < 1) {
		throw new Error("จำนวนสินค้าในตะกร้าไม่ถูกต้อง");
	}
	return quantity;
}

function updateDialogAvailability(product, message = "", isError = false) {
	const quantityInput = document.getElementById("dialogQuantity");
	const addButton = document.getElementById("dialogAddToCart");
	const status = document.getElementById("dialogCartMessage");
	try {
		const cart = readDialogCart();
		const cartQuantity = getDialogCartQuantity(cart, product.id);
		const available = Math.max(0, Number(product.stock) - cartQuantity);
		document.getElementById("dialogStockMessage").textContent = available > 0 ? `เหลือ ${available} ชิ้น` : "สินค้าหมดชั่วคราว";
		quantityInput.max = String(Math.max(1, available));
		quantityInput.disabled = available === 0;
		addButton.disabled = available === 0;
		addButton.innerHTML = available > 0 ? 'เพิ่มลงตะกร้า <span aria-hidden="true">↗</span>' : "สินค้าหมด";
	} catch (error) {
		document.getElementById("dialogStockMessage").textContent = "ตรวจสอบสต็อกไม่ได้";
		quantityInput.disabled = true;
		addButton.disabled = true;
		message = `ไม่สามารถอ่านข้อมูลตะกร้าได้: ${error.message}`;
		isError = true;
	}
	status.textContent = message;
	status.classList.toggle("is-error", isError);
}

function addDialogProductToCart(productId) {
	const product = products.find((item) => item.id === productId);
	if (!product) return;
	const quantity = Number(document.getElementById("dialogQuantity").value);
	try {
		const cart = readDialogCart();
		const cartQuantity = getDialogCartQuantity(cart, product.id);
		const available = Math.max(0, Number(product.stock) - cartQuantity);
		if (!Number.isInteger(quantity) || quantity < 1 || quantity > available) {
			updateDialogAvailability(product, "จำนวนสินค้าเกินสต็อกที่เหลือ", true);
			return;
		}
		cart[product.id] = {
			id: product.id,
			name: product.name,
			price: product.price,
			image: product.image,
			quantity: cartQuantity + quantity
		};
		localStorage.setItem("secondhand-store-cart-v1", JSON.stringify(cart));
		memberRefreshCartCount();
		updateDialogAvailability(product, `เพิ่ม ${quantity} ชิ้นลงตะกร้าแล้ว`);
	} catch (error) {
		updateDialogAvailability(product, `เพิ่มสินค้าลงตะกร้าไม่สำเร็จ: ${error.message}`, true);
	}
}

function init() {
	const searchInput = document.getElementById("searchInput");
	const nav = document.getElementById("mainNav");
	const menuToggle = document.getElementById("menuToggle");

	renderProducts();
	window.addEventListener("storage", (event) => {
		if (event.key === CUSTOMER_PRODUCTS_ADMIN_KEY) window.location.reload();
	});
	searchInput.addEventListener("input", () => { state.search = searchInput.value.trim(); renderProducts(); });
	document.getElementById("searchForm").addEventListener("submit", (event) => {
		event.preventDefault();
		state.search = searchInput.value.trim();
		renderProducts();
		document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
	});
	document.querySelectorAll("[data-filter]").forEach((button) => button.addEventListener("click", () => setCategory(button.dataset.filter)));
	document.querySelectorAll("[data-category]").forEach((button) => button.addEventListener("click", () => {
		setCategory(button.dataset.category);
		document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
	}));
	document.getElementById("resetSearch").addEventListener("click", () => {
		state.search = "";
		searchInput.value = "";
		setCategory("ทั้งหมด");
	});
	document.getElementById("productGrid").addEventListener("click", (event) => {
		const button = event.target.closest("[data-detail]");
		if (button) showProduct(button.dataset.detail);
	});
	document.getElementById("dialogContent").addEventListener("click", (event) => {
		if (event.target.closest("[data-close-dialog]")) document.getElementById("productDialog").close();
		const addButton = event.target.closest("#dialogAddToCart");
		if (addButton) addDialogProductToCart(addButton.dataset.productId);
	});
	document.getElementById("productDialog").addEventListener("click", (event) => {
		if (event.target === event.currentTarget) event.currentTarget.close();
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

init();
