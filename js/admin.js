const ADMIN_SESSION_KEY = "secondhand-store-admin-session-v1";
const ADMIN_CATALOG_KEY = "secondhand-store-products-v1";
const MEMBER_USERS_KEY = "secondhand-store-members-v1";
const MEMBER_ORDERS_KEY = "secondhand-store-orders-v1";
const ADMIN_SETTINGS_KEY = "secondhand-store-admin-settings-v1";
const ADMIN_USERNAME = "krapaomookrob";
const ADMIN_PASSWORD = "27026620253";
const adminMoney = (amount) => new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(Number(amount) || 0);
const escapeAdminHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

function adminReadJSON(key, fallback) {
	try {
		const value = JSON.parse(localStorage.getItem(key));
		return value ?? fallback;
	} catch {
		return fallback;
	}
}

function adminGetProducts() {
	const saved = adminReadJSON(ADMIN_CATALOG_KEY, null);
	if (Array.isArray(saved)) return saved;
	return typeof products !== "undefined" ? products : [];
}

function adminSaveProducts(items) {
	localStorage.setItem(ADMIN_CATALOG_KEY, JSON.stringify(items));
}

function adminGetOrders() {
	const orders = adminReadJSON(MEMBER_ORDERS_KEY, []);
	return Array.isArray(orders) ? orders : [];
}

function adminGetMembers() {
	const members = adminReadJSON(MEMBER_USERS_KEY, []);
	return Array.isArray(members) ? members : [];
}

function adminGetSettings() {
	return {
		storeName: "SecondHand-Store",
		email: "hello@secondhand-store.example",
		phone: "02-000-0000",
		shippingFee: 50,
		address: "กรุงเทพมหานคร",
		...adminReadJSON(ADMIN_SETTINGS_KEY, {})
	};
}

function adminStatusClass(status) {
	if (status === "จัดส่งสำเร็จ") return "success";
	if (status === "ยกเลิกคำสั่งซื้อ") return "danger";
	if (status === "รอการชำระเงิน" || status === "รอตรวจสอบการชำระเงิน") return "warning";
	return "";
}

function adminOrderShippingFee(order) {
	const fee = Number(order.shippingFee);
	return order.shippingFee !== null && order.shippingFee !== undefined && Number.isFinite(fee) ? fee : 50;
}

function initAdminLogin() {
	const form = document.getElementById("adminLoginForm");
	if (!form) return;
	if (localStorage.getItem(ADMIN_SESSION_KEY) === "active") {
		window.location.replace("admin.html");
		return;
	}
	form.onsubmit = (event) => {
		event.preventDefault();
		const username = form.elements.username.value.trim();
		const password = form.elements.password.value;
		const message = document.getElementById("adminLoginMessage");
		if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
			message.textContent = "ชื่อผู้ดูแลหรือรหัสผ่านไม่ถูกต้อง";
			return;
		}
		localStorage.setItem(ADMIN_SESSION_KEY, "active");
		window.location.href = "admin.html";
	};
}

function adminRequireSession() {
	if (localStorage.getItem(ADMIN_SESSION_KEY) !== "active") {
		window.location.replace("admin-login.html");
		return false;
	}
	return true;
}

function adminSetView(view) {
	document.querySelectorAll("[data-admin-section]").forEach((section) => {
		section.hidden = section.dataset.adminSection !== view;
	});
	document.querySelectorAll("[data-admin-view]").forEach((item) => {
		item.classList.toggle("is-active", item.dataset.adminView === view);
	});
	const titles = {
		dashboard: "ภาพรวมร้านค้า",
		products: "จัดการสินค้า",
		"product-add": "เพิ่มหรือแก้ไขสินค้า",
		categories: "จัดการหมวดหมู่",
		orders: "จัดการคำสั่งซื้อ",
		members: "จัดการสมาชิก",
		reports: "รายงานยอดขาย",
		settings: "ตั้งค่าร้านค้า"
	};
	document.getElementById("adminTopbarTitle").textContent = titles[view] || "ผู้ดูแลร้าน";
	if (view !== "product-add") adminResetProductForm();
	if (view === "dashboard") adminRenderDashboard();
	if (view === "products") adminRenderProducts();
	if (view === "categories") adminRenderCategories();
	if (view === "orders") adminRenderOrders();
	if (view === "members") adminRenderMembers();
	if (view === "reports") adminRenderReports();
	if (view === "settings") adminRenderSettings();
	document.getElementById("adminSidebar").classList.remove("is-open");
	document.getElementById("adminSidebarOverlay").classList.remove("is-open");
	document.getElementById("adminMenuToggle").setAttribute("aria-expanded", "false");
}

function adminRenderDashboard() {
	const productItems = adminGetProducts();
	const orders = adminGetOrders();
	const members = adminGetMembers();
	const delivered = orders.filter((order) => order.status === "จัดส่งสำเร็จ");
	const sales = delivered.reduce((total, order) => total + (Number(order.subtotal) || 0), 0);
	const cards = [
		["จำนวนสินค้าทั้งหมด", productItems.length, "รายการในคลัง"],
		["จำนวนคำสั่งซื้อ", orders.length, "คำสั่งซื้อทั้งหมดที่บันทึก"],
		["จำนวนสมาชิก", members.length, "บัญชีในระบบสมาชิก"],
		["ยอดขายจากจัดส่งสำเร็จ", adminMoney(sales), "รวมเฉพาะยอดสินค้า"]
	];
	document.getElementById("adminStats").innerHTML = cards.map(([label, value, note]) => `
		<article class="admin-stat-card"><span>${escapeAdminHTML(label)}</span><strong>${escapeAdminHTML(value)}</strong><small>${escapeAdminHTML(note)}</small></article>`).join("");
	document.getElementById("adminToday").textContent = new Date().toLocaleDateString("th-TH", { year: "numeric", month: "short", day: "numeric" });

	const latestOrders = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6);
	document.getElementById("adminRecentOrders").innerHTML = latestOrders.length ? `
		<table class="admin-table"><thead><tr><th>หมายเลข</th><th>ลูกค้า</th><th>ยอดรวม</th><th>สถานะ</th></tr></thead>
		<tbody>${latestOrders.map((order) => `
			<tr><td><strong>${escapeAdminHTML(order.id)}</strong></td><td>${escapeAdminHTML(order.customerName || "-")}</td><td>${adminMoney(order.total)}</td><td><span class="admin-status ${adminStatusClass(order.status)}">${escapeAdminHTML(order.status || "รอการชำระเงิน")}</span></td></tr>`).join("")}</tbody></table>` : `<p class="admin-empty">ยังไม่มีคำสั่งซื้อในระบบ</p>`;

	const latestProducts = [...productItems].slice(-5).reverse();
	document.getElementById("adminLatestProducts").innerHTML = latestProducts.length ? latestProducts.map((product) => `
		<article class="admin-latest-item"><img src="${escapeAdminHTML(product.image)}" alt="${escapeAdminHTML(product.name)}" /><div><h3>${escapeAdminHTML(product.name)}</h3><p>${escapeAdminHTML(product.category)} · ${adminMoney(product.price)} · สต็อก ${Number(product.stock) || 0}</p></div></article>`).join("") : `<p class="admin-empty">ยังไม่มีสินค้า</p>`;
}

function adminRenderProducts() {
	const table = document.getElementById("adminProductTable");
	const term = (document.getElementById("adminProductSearch").value || "").trim().toLocaleLowerCase("th");
	const category = document.getElementById("adminProductCategory").value;
	const items = adminGetProducts().filter((product) =>
		(!category || product.category === category) &&
		(!term || `${product.id} ${product.name}`.toLocaleLowerCase("th").includes(term))
	);
	table.innerHTML = items.length ? `
		<table class="admin-table"><thead><tr><th>สินค้า</th><th>หมวดหมู่</th><th>ราคา</th><th>สต็อก</th><th>สภาพ</th><th>จัดการ</th></tr></thead>
		<tbody>${items.map((product) => `
			<tr><td><strong>${escapeAdminHTML(product.name)}</strong><br /><small>${escapeAdminHTML(product.id)}</small></td><td>${escapeAdminHTML(product.category)}</td><td>${adminMoney(product.price)}</td><td>${Number(product.stock) || 0}</td><td>${escapeAdminHTML(product.conditionLevel || "-")}</td><td><div class="admin-table-actions"><button type="button" class="admin-table-button" data-admin-edit-product="${escapeAdminHTML(product.id)}">แก้ไข</button><button type="button" class="admin-table-button danger" data-admin-delete-product="${escapeAdminHTML(product.id)}">ลบ</button></div></td></tr>`).join("")}</tbody></table>` : `<p class="admin-empty">ไม่พบสินค้าที่ตรงกับตัวกรอง</p>`;
}

function adminResetProductForm() {
	const form = document.getElementById("adminProductForm");
	if (!form) return;
	form.reset();
	form.elements.id.value = "";
	document.getElementById("adminProductFormTitle").textContent = "เพิ่มสินค้า";
	document.getElementById("adminProductMessage").textContent = "";
	document.getElementById("adminProductMessage").classList.remove("success");
}

function adminEditProduct(id) {
	const product = adminGetProducts().find((item) => item.id === id);
	if (!product) return;
	const form = document.getElementById("adminProductForm");
	adminSetView("product-add");
	form.elements.id.value = product.id;
	form.elements.name.value = product.name || "";
	form.elements.category.value = ["เสื้อผ้า", "รองเท้า", "หมวก"].includes(product.category) ? product.category : "เสื้อผ้า";
	form.elements.price.value = product.price || 0;
	form.elements.stock.value = product.stock ?? 0;
	form.elements.conditionLevel.value = product.conditionLevel || "ดี";
	form.elements.image.value = product.image || "";
	form.elements.description.value = product.description || "";
	form.elements.defects.value = product.defects || "";
	form.elements.measurements.value = product.measurements || "";
	document.getElementById("adminProductFormTitle").textContent = "แก้ไขสินค้า";
}

function adminSaveProduct(event) {
	event.preventDefault();
	const form = event.currentTarget;
	const message = document.getElementById("adminProductMessage");
	const id = form.elements.id.value;
	const name = form.elements.name.value.trim();
	const price = Number(form.elements.price.value);
	const stock = Number(form.elements.stock.value);
	if (!name || price < 1 || stock < 0) {
		message.textContent = "กรุณากรอกข้อมูลให้ครบและถูกต้อง";
		return;
	}
	const items = adminGetProducts();
	const product = {
		id: id || `admin-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
		name,
		category: form.elements.category.value,
		categoryLabel: `${form.elements.category.value}มือสอง`,
		price,
		stock,
		conditionLevel: form.elements.conditionLevel.value,
		condition: `${form.elements.conditionLevel.value} · สภาพที่บันทึกโดยผู้ดูแล`,
		image: form.elements.image.value.trim(),
		images: [form.elements.image.value.trim()],
		description: form.elements.description.value.trim(),
		defects: form.elements.defects.value.trim(),
		measurements: form.elements.measurements.value.trim(),
		createdAt: id ? (items.find((item) => item.id === id)?.createdAt || new Date().toISOString()) : new Date().toISOString()
	};
	if (id) {
		const index = items.findIndex((item) => item.id === id);
		if (index >= 0) items[index] = product;
	} else {
		items.push(product);
	}
	adminSaveProducts(items);
	message.textContent = id ? "บันทึกการแก้ไขสินค้าเรียบร้อย" : "เพิ่มสินค้าเรียบร้อย";
	message.classList.add("success");
	setTimeout(() => adminSetView("products"), 500);
}

function adminDeleteProduct(id) {
	if (!window.confirm("ต้องการลบสินค้านี้หรือไม่?")) return;
	adminSaveProducts(adminGetProducts().filter((item) => item.id !== id));
	adminRenderProducts();
	adminRenderDashboard();
}

function adminRenderCategories() {
	const items = adminGetProducts();
	document.getElementById("adminCategoryGrid").innerHTML = ["เสื้อผ้า", "รองเท้า", "หมวก"].map((category) => {
		const count = items.filter((item) => item.category === category).length;
		return `<article class="admin-category-card"><div><p class="admin-eyebrow">CATEGORY</p><h2>${category}</h2></div><span>จำนวนสินค้า</span><strong>${count}</strong></article>`;
	}).join("");
}

function adminRenderOrders() {
	const table = document.getElementById("adminOrderTable");
	const term = (document.getElementById("adminOrderSearch").value || "").trim().toLocaleLowerCase("th");
	const status = document.getElementById("adminOrderStatus").value;
	const orders = [...adminGetOrders()].filter((order) =>
		(!term || String(order.id).toLocaleLowerCase("th").includes(term)) &&
		(!status || (order.status || "รอการชำระเงิน") === status)
	).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
	table.innerHTML = orders.length ? `
		<table class="admin-table"><thead><tr><th>หมายเลข</th><th>ลูกค้า</th><th>วันที่</th><th>ยอดชำระ</th><th>สถานะ</th><th>จัดการ</th></tr></thead>
		<tbody>${orders.map((order) => `
			<tr><td><strong>${escapeAdminHTML(order.id)}</strong></td><td>${escapeAdminHTML(order.customerName || "-")}</td><td>${order.createdAt ? new Date(order.createdAt).toLocaleDateString("th-TH") : "-"}</td><td>${adminMoney(order.total)}</td>
			<td><select class="admin-order-status-select" data-admin-order-status="${escapeAdminHTML(order.id)}" aria-label="สถานะคำสั่งซื้อ ${escapeAdminHTML(order.id)}">${["รอการชำระเงิน","รอตรวจสอบการชำระเงิน","กำลังเตรียมสินค้า","กำลังจัดส่ง","จัดส่งสำเร็จ","ยกเลิกคำสั่งซื้อ"].map((value) => `<option value="${value}" ${(order.status || "รอการชำระเงิน") === value ? "selected" : ""}>${value}</option>`).join("")}</select></td>
			<td><button type="button" class="admin-table-button" data-admin-order-detail="${escapeAdminHTML(order.id)}">ดูรายละเอียด</button></td></tr>`).join("")}</tbody></table>` : `<p class="admin-empty">ไม่พบคำสั่งซื้อ</p>`;
}

function adminUpdateOrderStatus(id, status) {
	const orders = adminGetOrders();
	const order = orders.find((item) => item.id === id);
	if (!order) return;
	order.status = status;
	localStorage.setItem(MEMBER_ORDERS_KEY, JSON.stringify(orders));
	adminRenderOrders();
	adminRenderDashboard();
	if (document.querySelector('[data-admin-section="reports"]').hidden === false) adminRenderReports();
}

function adminShowOrderDetail(id) {
	const order = adminGetOrders().find((item) => item.id === id);
	if (!order) return;
	const dialog = document.getElementById("adminDialog");
	const subtotal = Number(order.subtotal) || order.items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
	const shippingFee = adminOrderShippingFee(order);
	document.getElementById("adminDialogContent").innerHTML = `
		<div class="admin-dialog-head"><div><p class="admin-eyebrow">ORDER DETAILS</p><h2>คำสั่งซื้อ ${escapeAdminHTML(order.id)}</h2></div><button type="button" class="admin-dialog-close" data-admin-dialog-close aria-label="ปิด">×</button></div>
		<div class="admin-dialog-body"><div class="admin-dialog-grid"><div class="admin-dialog-box"><strong>ลูกค้า</strong><br />${escapeAdminHTML(order.customerName || "-")}<br />${escapeAdminHTML(order.customerPhone || "-")}<br />${escapeAdminHTML(order.customerEmail || "-")}</div><div class="admin-dialog-box"><strong>จัดส่ง</strong><br />${escapeAdminHTML(order.address || "-")}<br />สถานะ: ${escapeAdminHTML(order.status || "รอการชำระเงิน")}<br />ชำระ: ${escapeAdminHTML(order.paymentMethod || "-")}</div></div>
		<div><strong>รายการสินค้า</strong>${order.items.map((item) => `<div style="display:flex;justify-content:space-between;border-bottom:1px solid #eceee7;padding:8px 0"><span>${escapeAdminHTML(item.name)} × ${Number(item.quantity)}</span><strong>${adminMoney(Number(item.price) * Number(item.quantity))}</strong></div>`).join("")}</div>
		<div style="margin-left:auto;width:min(280px,100%)"><div style="display:flex;justify-content:space-between"><span>ยอดสินค้า</span><strong>${adminMoney(subtotal)}</strong></div><div style="display:flex;justify-content:space-between"><span>ค่าจัดส่ง</span><strong>${adminMoney(shippingFee)}</strong></div><div style="display:flex;justify-content:space-between;border-top:1px solid #e2e4dd;margin-top:8px;padding-top:8px"><strong>ยอดรวม</strong><strong>${adminMoney(subtotal + shippingFee)}</strong></div></div></div>`;
	dialog.showModal();
}

function adminRenderMembers() {
	const members = adminGetMembers();
	document.getElementById("adminMemberTable").innerHTML = members.length ? `
		<table class="admin-table"><thead><tr><th>ชื่อสมาชิก</th><th>อีเมล</th><th>เบอร์โทร</th><th>จำนวนคำสั่งซื้อ</th><th>วันที่สมัคร</th></tr></thead>
		<tbody>${members.map((member) => {
			const count = adminGetOrders().filter((order) => order.userId === member.id).length;
			return `<tr><td><strong>${escapeAdminHTML(member.name)}</strong></td><td>${escapeAdminHTML(member.email)}</td><td>${escapeAdminHTML(member.phone)}</td><td>${count}</td><td>${member.createdAt ? new Date(member.createdAt).toLocaleDateString("th-TH") : "-"}</td></tr>`;
		}).join("")}</tbody></table>` : `<p class="admin-empty">ยังไม่มีสมาชิกในระบบ</p>`;
}

function adminRenderReports() {
	const delivered = adminGetOrders().filter((order) => order.status === "จัดส่งสำเร็จ");
	const subtotal = delivered.reduce((sum, order) => sum + (Number(order.subtotal) || 0), 0);
	const shipping = delivered.reduce((sum, order) => sum + (Number(order.shippingFee) || 0), 0);
	document.getElementById("adminReportStats").innerHTML = [
		["คำสั่งซื้อจัดส่งสำเร็จ", delivered.length, "รายการที่ยืนยันสถานะแล้ว"],
		["ยอดขายสินค้า", adminMoney(subtotal), "ไม่รวมค่าจัดส่ง"],
		["ค่าจัดส่งรวม", adminMoney(shipping), "เฉพาะคำสั่งซื้อสำเร็จ"],
		["ยอดรวมรายการ", adminMoney(subtotal + shipping), "ยอดรับรวมที่บันทึก"]
	].map(([label, value, note]) => `<article class="admin-stat-card"><span>${escapeAdminHTML(label)}</span><strong>${escapeAdminHTML(value)}</strong><small>${escapeAdminHTML(note)}</small></article>`).join("");
	document.getElementById("adminReportTable").innerHTML = delivered.length ? `
		<table class="admin-table"><thead><tr><th>หมายเลข</th><th>ลูกค้า</th><th>วันที่</th><th>ยอดสินค้า</th><th>ค่าจัดส่ง</th><th>ยอดรวม</th></tr></thead><tbody>${delivered.map((order) => {
			const itemTotal = Number(order.subtotal) || order.items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
			const shippingFee = Number(order.shippingFee) || 0;
			return `<tr><td><strong>${escapeAdminHTML(order.id)}</strong></td><td>${escapeAdminHTML(order.customerName || "-")}</td><td>${order.createdAt ? new Date(order.createdAt).toLocaleDateString("th-TH") : "-"}</td><td>${adminMoney(itemTotal)}</td><td>${adminMoney(shippingFee)}</td><td>${adminMoney(itemTotal + shippingFee)}</td></tr>`;
		}).join("")}</tbody></table>` : `<p class="admin-empty">ยังไม่มีคำสั่งซื้อที่จัดส่งสำเร็จ จึงไม่มียอดขายจริงให้แสดง</p>`;
}

function adminRenderSettings() {
	const form = document.getElementById("adminSettingsForm");
	const settings = adminGetSettings();
	form.elements.storeName.value = settings.storeName;
	form.elements.email.value = settings.email;
	form.elements.phone.value = settings.phone;
	form.elements.shippingFee.value = settings.shippingFee;
	form.elements.address.value = settings.address;
}

function adminSaveSettings(event) {
	event.preventDefault();
	const form = event.currentTarget;
	const settings = {
		storeName: form.elements.storeName.value.trim(),
		email: form.elements.email.value.trim(),
		phone: form.elements.phone.value.trim(),
		shippingFee: Number(form.elements.shippingFee.value),
		address: form.elements.address.value.trim()
	};
	localStorage.setItem(ADMIN_SETTINGS_KEY, JSON.stringify(settings));
	const message = document.getElementById("adminSettingsMessage");
	message.textContent = "บันทึกการตั้งค่าร้านค้าเรียบร้อย";
	message.classList.add("success");
}

function initAdminDashboard() {
	if (!adminRequireSession()) return;
	document.getElementById("adminToday").textContent = new Date().toLocaleDateString("th-TH");
	document.querySelectorAll("[data-admin-view]").forEach((button) => button.addEventListener("click", () => adminSetView(button.dataset.adminView)));
	document.querySelectorAll("[data-go-view]").forEach((button) => button.addEventListener("click", () => adminSetView(button.dataset.goView)));
	document.getElementById("adminLogout").addEventListener("click", () => {
		localStorage.removeItem(ADMIN_SESSION_KEY);
		window.location.href = "admin-login.html";
	});
	const sidebar = document.getElementById("adminSidebar");
	const overlay = document.getElementById("adminSidebarOverlay");
	document.getElementById("adminMenuToggle").addEventListener("click", () => {
		const open = !sidebar.classList.contains("is-open");
		sidebar.classList.toggle("is-open", open);
		overlay.classList.toggle("is-open", open);
		document.getElementById("adminMenuToggle").setAttribute("aria-expanded", String(open));
	});
	document.getElementById("adminSidebarClose").addEventListener("click", () => {
		sidebar.classList.remove("is-open");
		overlay.classList.remove("is-open");
	});
	overlay.addEventListener("click", () => {
		sidebar.classList.remove("is-open");
		overlay.classList.remove("is-open");
	});
	document.getElementById("adminProductSearch").addEventListener("input", adminRenderProducts);
	document.getElementById("adminProductCategory").addEventListener("change", adminRenderProducts);
	document.getElementById("adminProductTable").addEventListener("click", (event) => {
		const edit = event.target.closest("[data-admin-edit-product]");
		const remove = event.target.closest("[data-admin-delete-product]");
		if (edit) adminEditProduct(edit.dataset.adminEditProduct);
		if (remove) adminDeleteProduct(remove.dataset.adminDeleteProduct);
	});
	document.getElementById("adminProductForm").addEventListener("submit", adminSaveProduct);
	document.getElementById("adminOrderSearch").addEventListener("input", adminRenderOrders);
	document.getElementById("adminOrderStatus").addEventListener("change", adminRenderOrders);
	document.getElementById("adminOrderTable").addEventListener("change", (event) => {
		const select = event.target.closest("[data-admin-order-status]");
		if (select) adminUpdateOrderStatus(select.dataset.adminOrderStatus, select.value);
	});
	document.getElementById("adminOrderTable").addEventListener("click", (event) => {
		const button = event.target.closest("[data-admin-order-detail]");
		if (button) adminShowOrderDetail(button.dataset.adminOrderDetail);
	});
	document.getElementById("adminDialog").addEventListener("click", (event) => {
		if (event.target.closest("[data-admin-dialog-close]") || event.target === event.currentTarget) event.currentTarget.close();
	});
	document.getElementById("adminSettingsForm").addEventListener("submit", adminSaveSettings);
	window.addEventListener("storage", (event) => {
		if ([MEMBER_USERS_KEY, MEMBER_ORDERS_KEY, ADMIN_CATALOG_KEY].includes(event.key)) {
			const active = document.querySelector("[data-admin-section]:not([hidden])");
			if (active) adminSetView(active.dataset.adminSection);
		}
	});
	adminSetView("dashboard");
}

initAdminLogin();
if (document.body.dataset.adminPage === "true") initAdminDashboard();
