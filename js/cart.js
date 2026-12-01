const cartStorageKey = "secondhand-store-cart-v1";

function showCartMessage(message, isError = false) {
	const messageElement = document.getElementById("cartMessage");
	messageElement.textContent = message;
	messageElement.classList.toggle("is-error", isError);
	messageElement.hidden = !message;
}

function readStoredCart() {
	const rawCart = localStorage.getItem(cartStorageKey);
	if (!rawCart) return {};
	const cart = JSON.parse(rawCart);
	if (!cart || typeof cart !== "object" || Array.isArray(cart)) {
		throw new Error("รูปแบบข้อมูลตะกร้าไม่ถูกต้อง");
	}
	return cart;
}

function updateCartPageBadges(cart) {
	const count = Object.values(cart).reduce((total, item) => {
		const quantity = Number(item && item.quantity);
		return total + (Number.isInteger(quantity) && quantity > 0 ? quantity : 0);
	}, 0);
	document.querySelectorAll("#cartCount, #cartCountCompact").forEach((badge) => {
		badge.textContent = String(count);
	});
}

function saveCart(cart) {
	localStorage.setItem(cartStorageKey, JSON.stringify(cart));
	updateCartPageBadges(cart);
}

function renderCart() {
	const errorElement = document.getElementById("cartError");
	const emptyState = document.getElementById("cartEmpty");
	const cartLayout = document.getElementById("cartLayout");
	const cartItemsElement = document.getElementById("cartItems");
	errorElement.hidden = true;

	let cart;
	try {
		cart = readStoredCart();
	} catch (error) {
		errorElement.textContent = `ไม่สามารถอ่านข้อมูลตะกร้าได้: ${error.message}`;
		errorElement.hidden = false;
		emptyState.hidden = true;
		cartLayout.hidden = true;
		document.getElementById("cartItemCount").textContent = "";
		updateCartPageBadges({});
		return;
	}

	const productsById = new Map(products.map((product) => [product.id, product]));
	const items = [];
	let needsSave = false;
	Object.entries(cart).forEach(([id, storedItem]) => {
		const product = productsById.get(id);
		if (!product || product.stock < 1 || !storedItem || !Number.isInteger(Number(storedItem.quantity)) || Number(storedItem.quantity) < 1) {
			needsSave = true;
			return;
		}
		const quantity = Math.min(Number(storedItem.quantity), product.stock);
		if (quantity < 1) {
			needsSave = true;
			return;
		}
		if (quantity !== Number(storedItem.quantity)) needsSave = true;
		items.push({ product, quantity });
	});
	if (needsSave) {
		cart = Object.fromEntries(items.map(({ product, quantity }) => [product.id, {
			id: product.id,
			name: product.name,
			price: product.price,
			image: product.image,
			quantity
		}]));
		try {
			saveCart(cart);
			showCartMessage("นำรายการที่ไม่ถูกต้องออกและปรับจำนวนตามสต็อกที่มีอยู่แล้ว");
		} catch (error) {
			showCartMessage(`บันทึกข้อมูลตะกร้าไม่สำเร็จ: ${error.message}`, true);
		}
	}
	updateCartPageBadges(cart);

	if (items.length === 0) {
		cartItemsElement.replaceChildren();
		emptyState.hidden = false;
		cartLayout.hidden = true;
		document.getElementById("cartItemCount").textContent = "0 ชิ้น";
		return;
	}

	emptyState.hidden = true;
	cartLayout.hidden = false;
	const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);
	const totalPrice = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
	document.getElementById("cartItemCount").textContent = `${totalQuantity} ชิ้น`;
	document.getElementById("summaryItemCount").textContent = `${totalQuantity} ชิ้น`;
	document.getElementById("cartTotal").textContent = money(totalPrice);
	cartItemsElement.innerHTML = items.map(({ product, quantity }) => `
		<article class="cart-item" data-product-id="${escapeHTML(product.id)}">
			<a class="cart-item-image" href="product-detail.html?id=${encodeURIComponent(product.id)}" aria-label="ดูรายละเอียด ${escapeHTML(product.name)}">
				<img src="${product.image}" alt="${escapeHTML(product.name)}" />
			</a>
			<div class="cart-item-info">
				<p class="cart-item-category">${escapeHTML(product.categoryLabel)}</p>
				<h2><a href="product-detail.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a></h2>
				<p class="cart-item-price">${money(product.price)}</p>
				<p class="cart-item-stock">มีสินค้า ${product.stock} ชิ้น</p>
			</div>
			<div class="cart-item-actions">
				<div class="cart-quantity" aria-label="จำนวน ${escapeHTML(product.name)}">
					<button type="button" data-cart-action="decrease" aria-label="ลดจำนวน ${escapeHTML(product.name)}" ${quantity <= 1 ? "disabled" : ""}>−</button>
					<output aria-live="polite">${quantity}</output>
					<button type="button" data-cart-action="increase" aria-label="เพิ่มจำนวน ${escapeHTML(product.name)}" ${quantity >= product.stock ? "disabled" : ""}>+</button>
				</div>
				<strong class="cart-item-subtotal">${money(product.price * quantity)}</strong>
				<button class="cart-remove-button" type="button" data-cart-action="remove">นำออก</button>
			</div>
		</article>`).join("");
}

function initCart() {
	renderCart();
	document.getElementById("cartItems").addEventListener("click", (event) => {
		const button = event.target.closest("[data-cart-action]");
		if (!button) return;
		const itemElement = button.closest("[data-product-id]");
		const product = products.find((item) => item.id === itemElement.dataset.productId);
		if (!product) return;

		try {
			const cart = readStoredCart();
			const currentQuantity = Number(cart[product.id] && cart[product.id].quantity) || 0;
			switch (button.dataset.cartAction) {
				case "increase":
					if (currentQuantity >= product.stock) {
						showCartMessage("ไม่สามารถเพิ่มเกินจำนวนสินค้าคงเหลือได้", true);
						return;
					}
					cart[product.id].quantity = currentQuantity + 1;
					break;
				case "decrease":
					if (currentQuantity <= 1) return;
					cart[product.id].quantity = currentQuantity - 1;
					break;
				case "remove":
					delete cart[product.id];
					break;
				default:
					return;
			}
			saveCart(cart);
			showCartMessage("");
			renderCart();
		} catch (error) {
			showCartMessage(`บันทึกการเปลี่ยนแปลงไม่สำเร็จ: ${error.message}`, true);
		}
	});

	const menuToggle = document.getElementById("menuToggle");
	const nav = document.getElementById("mainNav");
	menuToggle.addEventListener("click", () => {
		const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
		menuToggle.setAttribute("aria-expanded", String(!isOpen));
		menuToggle.setAttribute("aria-label", isOpen ? "เปิดเมนู" : "ปิดเมนู");
		nav.classList.toggle("is-open", !isOpen);
	});
	nav.addEventListener("click", (event) => {
		if (!event.target.closest("a")) return;
		nav.classList.remove("is-open");
		menuToggle.setAttribute("aria-expanded", "false");
		menuToggle.setAttribute("aria-label", "เปิดเมนู");
	});
	window.addEventListener("storage", (event) => {
		if (event.key === cartStorageKey) renderCart();
	});
}

initCart();