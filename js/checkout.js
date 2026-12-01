const checkoutCartKey = "secondhand-store-cart-v1";
const checkoutSettingsKey = "secondhand-store-admin-settings-v1";

function checkoutSetMessage(message, isSuccess = false) {
	const element = document.getElementById("checkoutOrderMessage");
	element.textContent = message;
	element.classList.toggle("is-success", isSuccess);
}

function checkoutShowError(message) {
	const errorElement = document.getElementById("checkoutError");
	errorElement.textContent = message;
	errorElement.hidden = !message;
}

function checkoutRenderConfirmation(order, member) {
	if (!order || order.userId !== member.id) {
		checkoutShowError("ไม่พบคำสั่งซื้อในบัญชีนี้");
		return;
	}
	document.getElementById("checkoutConfirmation").hidden = false;
	document.getElementById("checkoutLayout").hidden = true;
	document.getElementById("checkoutEmpty").hidden = true;
	document.getElementById("checkoutItemCount").textContent = "";
	document.getElementById("confirmationOrderId").textContent = order.id;
}

function checkoutReadCart() {
	const rawCart = localStorage.getItem(checkoutCartKey);
	const cart = rawCart ? JSON.parse(rawCart) : {};
	if (!cart || typeof cart !== "object" || Array.isArray(cart)) {
		throw new Error("รูปแบบข้อมูลตะกร้าไม่ถูกต้อง");
	}
	return cart;
}

function checkoutReadShippingFee() {
	const rawSettings = localStorage.getItem(checkoutSettingsKey);
	if (rawSettings === null) return 50;
	let settings;
	try {
		settings = JSON.parse(rawSettings);
	} catch {
		throw new Error("ข้อมูลการตั้งค่าร้านค้าเสียหาย");
	}
	if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
		throw new Error("รูปแบบการตั้งค่าร้านค้าไม่ถูกต้อง");
	}
	const shippingFee = Number(settings.shippingFee ?? 50);
	if (!Number.isFinite(shippingFee) || shippingFee < 0) {
		throw new Error("ค่าจัดส่งในตั้งค่าร้านค้าไม่ถูกต้อง");
	}
	return shippingFee;
}

function checkoutGetItems(cart) {
	const productsById = new Map(products.map((product) => [product.id, product]));
	return Object.entries(cart).reduce((result, [id, cartItem]) => {
		const product = productsById.get(id);
		const quantity = Number(cartItem && cartItem.quantity);
		if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) {
			throw new Error("มีรายการที่ไม่ถูกต้องหรือจำนวนเกินสต็อก กรุณากลับไปตรวจตะกร้า");
		}
		result.push({
			id: product.id,
			name: product.name,
			price: product.price,
			image: product.image,
			quantity
		});
		return result;
	}, []);
}

function renderCheckout() {
	const errorElement = document.getElementById("checkoutError");
	const emptyState = document.getElementById("checkoutEmpty");
	const layout = document.getElementById("checkoutLayout");
	const itemsElement = document.getElementById("checkoutItems");
	const confirmation = document.getElementById("checkoutConfirmation");
	errorElement.hidden = true;
	confirmation.hidden = true;

	let member;
	try {
		member = memberGetCurrent();
	} catch (error) {
		checkoutShowError(error.message);
		emptyState.hidden = true;
		layout.hidden = true;
		return;
	}
	if (!member) {
		window.location.replace("login.html?next=checkout.html");
		return;
	}

	const orderId = new URLSearchParams(window.location.search).get("order");
	if (orderId) {
		try {
			const order = memberReadOrders().find((item) => item.id === orderId);
			checkoutRenderConfirmation(order, member);
		} catch (error) {
			checkoutShowError(error.message);
		}
		return;
	}

	let cart;
	let items;
	let shippingFee;
	try {
		cart = checkoutReadCart();
		items = checkoutGetItems(cart);
		shippingFee = checkoutReadShippingFee();
	} catch (error) {
		checkoutShowError(error.message);
		emptyState.hidden = true;
		layout.hidden = true;
		document.getElementById("checkoutItemCount").textContent = "";
		return;
	}

	if (items.length === 0) {
		itemsElement.replaceChildren();
		emptyState.hidden = false;
		layout.hidden = true;
		document.getElementById("checkoutItemCount").textContent = "0 ชิ้น";
		document.getElementById("cartCount").textContent = "0";
		return;
	}

	const quantityTotal = items.reduce((total, item) => total + item.quantity, 0);
	const priceTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
	document.getElementById("checkoutItemCount").textContent = `${quantityTotal} ชิ้น`;
	document.getElementById("checkoutQuantity").textContent = `${quantityTotal} ชิ้น`;
	document.getElementById("checkoutTotal").textContent = money(priceTotal);
	const summary = document.querySelector(".cart-shipping-note");
	if (summary) summary.textContent = `ค่าสินค้า ${money(priceTotal)} · ค่าจัดส่ง ${money(shippingFee)} · ยอดชำระ ${money(priceTotal + shippingFee)}`;
	document.getElementById("cartCount").textContent = String(quantityTotal);
	document.getElementById("checkoutMemberInfo").textContent = `สั่งซื้อในชื่อ ${member.name} · ${member.phone}`;
	emptyState.hidden = true;
	layout.hidden = false;
	itemsElement.innerHTML = items.map((item) => `
		<article class="checkout-item">
			<a class="checkout-item-image" href="product-detail.html?id=${encodeURIComponent(item.id)}">
				<img src="${item.image}" alt="${escapeHTML(item.name)}" />
			</a>
			<div class="checkout-item-info">
				<h2><a href="product-detail.html?id=${encodeURIComponent(item.id)}">${escapeHTML(item.name)}</a></h2>
				<p class="checkout-item-quantity">${money(item.price)} × ${item.quantity} ชิ้น</p>
			</div>
			<strong class="checkout-item-subtotal">${money(item.price * item.quantity)}</strong>
		</article>`).join("");
}

function checkoutPlaceOrder(event) {
	event.preventDefault();
	const form = event.currentTarget;
	const submit = form.querySelector('[type="submit"]');
	const address = form.elements.address.value.trim();
	const paymentMethod = form.elements.paymentMethod ? form.elements.paymentMethod.value : "โอนเงินผ่านธนาคาร";
	if (!address) {
		checkoutSetMessage("กรุณากรอกที่อยู่จัดส่ง");
		form.elements.address.focus();
		return;
	}
	submit.disabled = true;
	checkoutSetMessage("กำลังบันทึกคำสั่งซื้อทดลอง...");
	try {
		const member = memberGetCurrent();
		if (!member) {
			window.location.replace("login.html?next=checkout.html");
			return;
		}
		const items = checkoutGetItems(checkoutReadCart());
		if (items.length === 0) throw new Error("ตะกร้าว่าง กรุณาเลือกสินค้าก่อน");
		const orders = memberReadOrders();
		const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
		const shippingFee = checkoutReadShippingFee();
		const order = {
			id: `SH-${Date.now().toString(36).toUpperCase()}-${memberNewId().slice(0, 6).toUpperCase()}`,
			userId: member.id,
			customerName: member.name,
			customerEmail: member.email,
			customerPhone: member.phone,
			address,
			paymentMethod,
			items,
			subtotal,
			shippingFee,
			total: subtotal + shippingFee,
			status: paymentMethod === "เก็บเงินปลายทาง" ? "รอตรวจสอบการชำระเงิน" : "รอการชำระเงิน",
			createdAt: new Date().toISOString()
		};
		orders.push(order);
		localStorage.setItem(MEMBER_ORDERS_KEY, JSON.stringify(orders));
		localStorage.removeItem(checkoutCartKey);
		window.location.replace(`checkout.html?order=${encodeURIComponent(order.id)}`);
	} catch (error) {
		checkoutSetMessage(`บันทึกคำสั่งซื้อไม่สำเร็จ: ${error.message}`);
	} finally {
		submit.disabled = false;
	}
}

function initCheckout() {
	renderCheckout();
	document.getElementById("checkoutOrderForm").addEventListener("submit", checkoutPlaceOrder);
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
		if ([checkoutCartKey, MEMBER_SESSION_KEY, MEMBER_ORDERS_KEY].includes(event.key)) renderCheckout();
	});
}

initCheckout();