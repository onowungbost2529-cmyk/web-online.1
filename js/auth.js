const MEMBER_USERS_KEY = "secondhand-store-members-v1";
const MEMBER_SESSION_KEY = "secondhand-store-session-v1";
const MEMBER_ORDERS_KEY = "secondhand-store-orders-v1";
const MEMBER_SETTINGS_KEY = "secondhand-store-admin-settings-v1";
const MEMBER_DEFAULT_STORE_NAME = "SecondHand-Store";
const MEMBER_INITIAL_TITLE = document.title;
const MEMBER_STORE_NAME_TEXT = new WeakMap();
const MEMBER_PASSWORD_ITERATIONS = 310000;

function memberEscapeHTML(value) {
	return String(value).replace(/[&<>"']/g, (character) => ({
		"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
	})[character]);
}

function memberReadJSON(key, fallback) {
	const raw = localStorage.getItem(key);
	if (raw === null) return fallback;
	try {
		return JSON.parse(raw);
	} catch {
		throw new Error("ข้อมูลสมาชิกในเบราว์เซอร์เสียหาย");
	}
}

function memberReadUsers() {
	const users = memberReadJSON(MEMBER_USERS_KEY, []);
	if (!Array.isArray(users)) throw new Error("รูปแบบข้อมูลสมาชิกไม่ถูกต้อง");
	return users;
}

function memberReadOrders() {
	const orders = memberReadJSON(MEMBER_ORDERS_KEY, []);
	if (!Array.isArray(orders)) throw new Error("รูปแบบประวัติคำสั่งซื้อไม่ถูกต้อง");
	return orders;
}

function memberOrderShippingFee(order) {
	const fee = Number(order.shippingFee);
	return order.shippingFee !== null && order.shippingFee !== undefined && Number.isFinite(fee) ? fee : 50;
}

function memberGetCurrent() {
	const session = memberReadJSON(MEMBER_SESSION_KEY, null);
	if (!session || typeof session.userId !== "string") return null;
	return memberReadUsers().find((user) => user.id === session.userId) || null;
}

function memberGetStoreName() {
	const rawSettings = localStorage.getItem(MEMBER_SETTINGS_KEY);
	if (rawSettings === null) return MEMBER_DEFAULT_STORE_NAME;
	let settings;
	try {
		settings = JSON.parse(rawSettings);
	} catch (error) {
		console.error("ไม่สามารถอ่านชื่อร้านจากการตั้งค่าได้:", error);
		return MEMBER_DEFAULT_STORE_NAME;
	}
	if (!settings || typeof settings !== "object" || Array.isArray(settings)) return MEMBER_DEFAULT_STORE_NAME;
	const storeName = typeof settings.storeName === "string" ? settings.storeName.trim() : "";
	return storeName || MEMBER_DEFAULT_STORE_NAME;
}

function memberRefreshStoreName() {
	const storeName = memberGetStoreName();
	document.querySelectorAll(".brand-name").forEach((element) => {
		const tagline = element.querySelector("small");
		const separatorIndex = storeName.lastIndexOf("-");
		element.replaceChildren();
		if (separatorIndex > 0) {
			element.append(document.createTextNode(storeName.slice(0, separatorIndex)));
			const accent = document.createElement("span");
			accent.textContent = storeName.slice(separatorIndex);
			element.append(accent);
		} else {
			element.append(document.createTextNode(storeName));
		}
		if (tagline) element.append(tagline);
	});
	document.querySelectorAll(".brand[aria-label]").forEach((link) => {
		link.setAttribute("aria-label", `${storeName} หน้าหลัก`);
	});
	document.title = MEMBER_INITIAL_TITLE.split(MEMBER_DEFAULT_STORE_NAME).join(storeName);
	const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
	let textNode;
	while ((textNode = textWalker.nextNode())) {
		let template = MEMBER_STORE_NAME_TEXT.get(textNode);
		if (template === undefined && textNode.nodeValue.includes(MEMBER_DEFAULT_STORE_NAME)) {
			template = textNode.nodeValue;
			MEMBER_STORE_NAME_TEXT.set(textNode, template);
		}
		if (template !== undefined) {
			textNode.nodeValue = template.split(MEMBER_DEFAULT_STORE_NAME).join(storeName);
		}
	}
}

function memberShowMessage(elementId, message, isSuccess = false) {
	const element = document.getElementById(elementId);
	if (!element) return;
	element.textContent = message;
	element.classList.toggle("is-success", isSuccess);
}

function memberBase64(bytes) {
	return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
}

function memberBytes(base64) {
	return Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));
}

function memberRandomBytes(length) {
	if (!crypto || !crypto.subtle) throw new Error("เบราว์เซอร์นี้ไม่รองรับ Web Crypto; เปิดเว็บผ่าน localhost หรือ HTTPS");
	return crypto.getRandomValues(new Uint8Array(length));
}

async function memberHashPassword(password, saltBase64, iterations = MEMBER_PASSWORD_ITERATIONS) {
	if (!crypto || !crypto.subtle) throw new Error("เบราว์เซอร์นี้ไม่รองรับ Web Crypto; เปิดเว็บผ่าน localhost หรือ HTTPS");
	const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
	const bits = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: memberBytes(saltBase64),
		iterations,
		hash: "SHA-256"
	}, key, 256);
	return memberBase64(new Uint8Array(bits));
}

function memberEqual(first, second) {
	if (typeof first !== "string" || typeof second !== "string" || first.length !== second.length) return false;
	let difference = 0;
	for (let index = 0; index < first.length; index += 1) difference |= first.charCodeAt(index) ^ second.charCodeAt(index);
	return difference === 0;
}

function memberNewSalt() {
	return memberBase64(memberRandomBytes(16));
}

function memberNewId() {
	return memberBase64(memberRandomBytes(18)).replace(/[+/=]/g, "").slice(0, 20);
}

function memberPageUrl(filename) {
	return window.location.pathname.toLowerCase().includes("/pages/") ? filename : `pages/${filename}`;
}

function memberRefreshCartCount() {
	const badges = document.querySelectorAll(".cart-nav-count");
	if (badges.length === 0) return;
	try {
		const cart = JSON.parse(localStorage.getItem("secondhand-store-cart-v1") || "{}");
		if (!cart || typeof cart !== "object" || Array.isArray(cart)) {
			throw new Error("รูปแบบข้อมูลตะกร้าไม่ถูกต้อง");
		}
		const count = Object.values(cart).reduce((total, item) => {
			const quantity = Number(item && item.quantity);
			return total + (Number.isInteger(quantity) && quantity > 0 ? quantity : 0);
		}, 0);
		badges.forEach((badge) => { badge.textContent = String(count); });
	} catch (error) {
		console.error("ไม่สามารถอ่านจำนวนสินค้าในตะกร้าได้:", error);
		badges.forEach((badge) => { badge.textContent = "0"; });
	}
}

function memberRefreshNavigation() {
	const links = document.querySelectorAll("[data-member-link]");
	if (links.length === 0) return;
	let member;
	try {
		member = memberGetCurrent();
	} catch (error) {
		links.forEach((link) => {
			link.href = memberPageUrl("login.html");
			link.textContent = "บัญชีมีปัญหา";
			link.title = error.message;
		});
		return;
	}
	links.forEach((link) => {
		link.href = memberPageUrl(member ? "profile.html" : "login.html");
		link.textContent = member ? `สวัสดี ${member.name}` : "เข้าสู่ระบบ";
		link.title = member ? "ไปยังบัญชีสมาชิก" : "เข้าสู่ระบบหรือสมัครสมาชิก";
	});
}

function memberSetupBackButton() {
	const header = document.querySelector(".site-header");
	if (!header) return;

	const row = document.createElement("div");
	row.className = "page-back-row page-shell";
	const button = document.createElement("button");
	button.className = "page-back-button";
	button.type = "button";
	button.innerHTML = '<span aria-hidden="true">←</span><span>ย้อนกลับ</span>';
	button.addEventListener("click", () => {
		const path = window.location.pathname;
		const pagesIndex = path.toLowerCase().lastIndexOf("/pages/");
		const appRoot = pagesIndex >= 0
			? path.slice(0, pagesIndex + 1).toLowerCase()
			: path.slice(0, path.lastIndexOf("/") + 1).toLowerCase();
		let cameFromStorePage = false;
		try {
			const referrer = new URL(document.referrer);
			cameFromStorePage = referrer.protocol === window.location.protocol &&
				referrer.host === window.location.host &&
				referrer.pathname.toLowerCase().startsWith(appRoot);
		} catch {
			cameFromStorePage = false;
		}

		if (cameFromStorePage) {
			window.history.back();
			return;
		}

		const fallbackByPage = {
			"index.html": "pages/products.html",
			"products.html": "../index.html",
			"product-detail.html": "products.html",
			"cart.html": "products.html",
			"checkout.html": "cart.html",
			"login.html": "../index.html",
			"register.html": "login.html",
			"profile.html": "../index.html",
			"order-history.html": "profile.html",
			"logout.html": "profile.html"
		};
		window.location.href = fallbackByPage[path.split("/").pop().toLowerCase()] || "../index.html";
	});
	row.append(button);
	header.insertAdjacentElement("afterend", row);
}

function memberSetupMenu() {
	const toggle = document.getElementById("menuToggle");
	const nav = document.getElementById("mainNav");
	if (!toggle || !nav) return;
	toggle.addEventListener("click", () => {
		const isOpen = toggle.getAttribute("aria-expanded") === "true";
		toggle.setAttribute("aria-expanded", String(!isOpen));
		toggle.setAttribute("aria-label", isOpen ? "เปิดเมนู" : "ปิดเมนู");
		nav.classList.toggle("is-open", !isOpen);
	});
	nav.addEventListener("click", (event) => {
		if (!event.target.closest("a")) return;
		nav.classList.remove("is-open");
		toggle.setAttribute("aria-expanded", "false");
		toggle.setAttribute("aria-label", "เปิดเมนู");
	});
}

function memberSafeNext() {
	const next = new URLSearchParams(window.location.search).get("next");
	return next === "checkout.html" ? next : "profile.html";
}

async function memberRegister(event) {
	event.preventDefault();
	const form = event.currentTarget;
	const submit = form.querySelector('[type="submit"]');
	const name = form.elements.name.value.trim();
	const email = form.elements.email.value.trim().toLowerCase();
	const phone = form.elements.phone.value.trim();
	const password = form.elements.password.value;
	const confirmation = form.elements.confirmPassword.value;
	if (password.length < 8) {
		memberShowMessage("registerMessage", "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร");
		return;
	}
	if (password !== confirmation) {
		memberShowMessage("registerMessage", "รหัสผ่านและการยืนยันไม่ตรงกัน");
		form.elements.confirmPassword.focus();
		return;
	}
	submit.disabled = true;
	memberShowMessage("registerMessage", "กำลังสร้างบัญชี...");
	try {
		const users = memberReadUsers();
		if (users.some((user) => user.email.toLowerCase() === email)) {
			memberShowMessage("registerMessage", "อีเมลนี้มีบัญชีแล้ว กรุณาเข้าสู่ระบบ");
			return;
		}
		const salt = memberNewSalt();
		const passwordHash = await memberHashPassword(password, salt);
		const user = {
			id: memberNewId(),
			name,
			email,
			phone,
			passwordSalt: salt,
			passwordHash,
			passwordIterations: MEMBER_PASSWORD_ITERATIONS,
			createdAt: new Date().toISOString()
		};
		users.push(user);
		localStorage.setItem(MEMBER_USERS_KEY, JSON.stringify(users));
		localStorage.setItem(MEMBER_SESSION_KEY, JSON.stringify({ userId: user.id }));
		window.location.href = memberPageUrl(memberSafeNext());
	} catch (error) {
		memberShowMessage("สมัครสมาชิกไม่สำเร็จ: " + error.message);
	} finally {
		submit.disabled = false;
	}
}

async function memberLogin(event) {
	event.preventDefault();
	const form = event.currentTarget;
	const submit = form.querySelector('[type="submit"]');
	const email = form.elements.email.value.trim().toLowerCase();
	const password = form.elements.password.value;
	submit.disabled = true;
	memberShowMessage("loginMessage", "กำลังตรวจสอบบัญชี...");
	try {
		const users = memberReadUsers();
		const user = users.find((item) => item.email.toLowerCase() === email);
		if (!user) {
			memberShowMessage("loginMessage", "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
			return;
		}
		const iterations = Number(user.passwordIterations);
		if (!Number.isInteger(iterations) || iterations < 100000 || iterations > 600000) {
			throw new Error("ข้อมูลรหัสผ่านของบัญชีไม่ถูกต้อง");
		}
		const computedHash = await memberHashPassword(password, user.passwordSalt, iterations);
		if (!memberEqual(computedHash, user.passwordHash)) {
			memberShowMessage("loginMessage", "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
			return;
		}
		localStorage.setItem(MEMBER_SESSION_KEY, JSON.stringify({ userId: user.id }));
		window.location.href = memberPageUrl(memberSafeNext());
	} catch (error) {
		memberShowMessage("loginMessage", "เข้าสู่ระบบไม่สำเร็จ: " + error.message);
	} finally {
		submit.disabled = false;
	}
}

function memberRenderOrderHistory(member) {
	const list = document.getElementById("orderHistoryList");
	const empty = document.getElementById("orderHistoryEmpty");
	if (!list || !empty) return;
	const search = document.getElementById("orderSearch");
	const statusFilter = document.getElementById("orderStatusFilter");
	const sort = document.getElementById("orderSort");
	let orders;
	try {
		orders = memberReadOrders().filter((order) => order.userId === member.id)
			.map((order) => {
				if (order.status === "รอติดต่อยืนยัน (ทดลอง)") return { ...order, status: "รอการชำระเงิน" };
				return order;
			});
	} catch (error) {
		empty.hidden = false;
		empty.textContent = error.message;
		return;
	}

	const term = search ? search.value.trim().toLocaleLowerCase("th") : "";
	const status = statusFilter ? statusFilter.value : "";
	const descending = !sort || sort.value !== "asc";
	let visible = orders.filter((order) => {
		const matchesTerm = !term || order.id.toLocaleLowerCase("th").includes(term);
		const matchesStatus = !status || (order.status || "รอการชำระเงิน") === status;
		return matchesTerm && matchesStatus;
	});
	visible.sort((first, second) => {
		const difference = new Date(first.createdAt) - new Date(second.createdAt);
		return descending ? -difference : difference;
	});

	empty.hidden = visible.length > 0;
	empty.textContent = orders.length === 0 ? "ยังไม่มีประวัติการสั่งซื้อ" : "ไม่พบคำสั่งซื้อที่ตรงกับตัวกรอง";
	list.innerHTML = visible.map((order) => {
		const orderStatus = order.status || "รอการชำระเงิน";
		const statusClass = orderStatus === "จัดส่งสำเร็จ" ? "is-success"
			: orderStatus === "ยกเลิกคำสั่งซื้อ" ? "is-danger"
			: ["รอการชำระเงิน", "รอตรวจสอบการชำระเงิน"].includes(orderStatus) ? "is-warning" : "";
		const shippingFee = memberOrderShippingFee(order);
		const subtotal = Number(order.subtotal) || order.items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
		const total = Number(order.total) || subtotal + shippingFee;
		return `
		<article class="order-history-card">
			<div class="order-history-head">
				<div><strong>คำสั่งซื้อ #${memberEscapeHTML(order.id)}</strong><p>${new Date(order.createdAt).toLocaleString("th-TH")}</p></div>
				<span class="order-history-status ${statusClass}">${memberEscapeHTML(orderStatus)}</span>
			</div>
			<div class="order-history-items">${order.items.map((item) => `
				<div class="order-history-item">
					<img src="${memberEscapeHTML(item.image)}" alt="${memberEscapeHTML(item.name)}" />
					<div><div class="order-history-item-name">${memberEscapeHTML(item.name)}</div><div class="order-history-item-quantity">จำนวน ${Number(item.quantity)} ชิ้น</div></div>
					<strong>${new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(Number(item.price) * Number(item.quantity))}</strong>
				</div>`).join("")}</div>
			<div class="order-history-summary">
				<button class="button order-history-detail-button" type="button" data-order-detail="${memberEscapeHTML(order.id)}">ดูรายละเอียด <span aria-hidden="true">↗</span></button>
				<div class="order-history-total"><span>ยอดชำระเงิน</span><strong>${new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(total)}</strong></div>
			</div>
		</article>`;
	}).join("");
}

function memberShowOrderDetail(orderId) {
	const dialog = document.getElementById("orderDetailDialog");
	const content = document.getElementById("orderDetailContent");
	const member = memberGetCurrent();
	if (!member) return;
	const order = memberReadOrders().find((item) => item.id === orderId && item.userId === member.id);
	if (!order) return;
	const status = order.status === "รอติดต่อยืนยัน (ทดลอง)" ? "รอการชำระเงิน" : (order.status || "รอการชำระเงิน");
	const shippingFee = memberOrderShippingFee(order);
	const subtotal = Number(order.subtotal) || order.items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
	const total = Number(order.total) || subtotal + shippingFee;
	const moneyFormat = new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 });
	content.innerHTML = `
		<div class="order-detail-dialog-head">
			<div><p class="eyebrow eyebrow-dark">ORDER DETAILS</p><h2 id="orderDetailTitle">คำสั่งซื้อ ${memberEscapeHTML(order.id)}</h2></div>
			<button class="order-detail-close" type="button" data-close-order-detail aria-label="ปิดรายละเอียด">×</button>
		</div>
		<div class="order-detail-body">
			<div class="order-detail-grid">
				<div class="order-detail-box"><strong>ข้อมูลการจัดส่ง</strong>${memberEscapeHTML(order.customerName)} · ${memberEscapeHTML(order.customerPhone)}<br />${memberEscapeHTML(order.address || "-")}</div>
				<div class="order-detail-box"><strong>ข้อมูลคำสั่งซื้อ</strong>วันที่ ${new Date(order.createdAt).toLocaleString("th-TH")}<br />สถานะ: ${memberEscapeHTML(status)}<br />วิธีชำระเงิน: ${memberEscapeHTML(order.paymentMethod || "โอนเงินผ่านธนาคาร")}</div>
			</div>
			<div>
				<strong>รายการสินค้า</strong>
				${order.items.map((item) => `
					<div class="order-detail-product">
						<img src="${memberEscapeHTML(item.image)}" alt="${memberEscapeHTML(item.name)}" />
						<div><h3>${memberEscapeHTML(item.name)}</h3><p>${moneyFormat.format(Number(item.price))} × ${Number(item.quantity)} ชิ้น</p></div>
						<strong>${moneyFormat.format(Number(item.price) * Number(item.quantity))}</strong>
					</div>`).join("")}
			</div>
			<div class="order-detail-totals">
				<div><span>ยอดรวมสินค้า</span><strong>${moneyFormat.format(subtotal)}</strong></div>
				<div><span>ค่าจัดส่ง</span><strong>${moneyFormat.format(shippingFee)}</strong></div>
				<div class="grand"><span>ยอดชำระเงิน</span><strong>${moneyFormat.format(total)}</strong></div>
			</div>
		</div>`;
	dialog.showModal();
}

function memberInitProfile() {
	let member;
	try {
		member = memberGetCurrent();
	} catch {
		member = null;
	}
	if (!member) {
		window.location.replace("login.html?next=profile.html");
		return;
	}
	document.getElementById("profileGreeting").textContent = `สวัสดี ${member.name}`;
	document.getElementById("profileName").value = member.name;
	document.getElementById("profileEmail").value = member.email;
	document.getElementById("profilePhone").value = member.phone;
	document.querySelectorAll("[data-logout]").forEach((button) => button.addEventListener("click", () => {
		localStorage.removeItem(MEMBER_SESSION_KEY);
		window.location.href = "login.html";
	}));
	document.getElementById("profileForm").addEventListener("submit", (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		const name = form.elements.name.value.trim();
		const email = form.elements.email.value.trim().toLowerCase();
		const phone = form.elements.phone.value.trim();
		try {
			const users = memberReadUsers();
			if (users.some((user) => user.id !== member.id && user.email.toLowerCase() === email)) {
				memberShowMessage("profileMessage", "อีเมลนี้ถูกใช้กับบัญชีอื่นแล้ว");
				return;
			}
			const current = users.find((user) => user.id === member.id);
			if (!current) throw new Error("ไม่พบบัญชีสมาชิก");
			current.name = name;
			current.email = email;
			current.phone = phone;
			localStorage.setItem(MEMBER_USERS_KEY, JSON.stringify(users));
			member = current;
			document.getElementById("profileGreeting").textContent = `สวัสดี ${member.name}`;
			memberRefreshNavigation();
			memberShowMessage("profileMessage", "บันทึกข้อมูลเรียบร้อย", true);
		} catch (error) {
			memberShowMessage("profileMessage", "บันทึกข้อมูลไม่สำเร็จ: " + error.message);
		}
	});
	document.getElementById("passwordForm").addEventListener("submit", async (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		const submit = form.querySelector('[type="submit"]');
		const currentPassword = form.elements.currentPassword.value;
		const newPassword = form.elements.newPassword.value;
		if (newPassword.length < 8) {
			memberShowMessage("passwordMessage", "รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร");
			return;
		}
		if (newPassword !== form.elements.newPasswordConfirm.value) {
			memberShowMessage("passwordMessage", "รหัสผ่านใหม่และการยืนยันไม่ตรงกัน");
			return;
		}
		submit.disabled = true;
		try {
			const users = memberReadUsers();
			const current = users.find((user) => user.id === member.id);
			if (!current) throw new Error("ไม่พบบัญชีสมาชิก");
			const currentHash = await memberHashPassword(currentPassword, current.passwordSalt, current.passwordIterations);
			if (!memberEqual(currentHash, current.passwordHash)) {
				memberShowMessage("passwordMessage", "รหัสผ่านปัจจุบันไม่ถูกต้อง");
				return;
			}
			const salt = memberNewSalt();
			current.passwordSalt = salt;
			current.passwordHash = await memberHashPassword(newPassword, salt);
			current.passwordIterations = MEMBER_PASSWORD_ITERATIONS;
			localStorage.setItem(MEMBER_USERS_KEY, JSON.stringify(users));
			form.reset();
			memberShowMessage("passwordMessage", "เปลี่ยนรหัสผ่านเรียบร้อย", true);
		} catch (error) {
			memberShowMessage("passwordMessage", "เปลี่ยนรหัสผ่านไม่สำเร็จ: " + error.message);
		} finally {
			submit.disabled = false;
		}
	});
}

function memberInitOrderHistory() {
	let member;
	try {
		member = memberGetCurrent();
	} catch {
		member = null;
	}
	if (!member) {
		window.location.replace("login.html?next=profile.html");
		return;
	}
	const greeting = document.getElementById("orderHistoryGreeting");
	if (greeting) greeting.textContent = `สวัสดี ${member.name}`;
	memberRenderOrderHistory(member);
	const search = document.getElementById("orderSearch");
	const status = document.getElementById("orderStatusFilter");
	const sort = document.getElementById("orderSort");
	const list = document.getElementById("orderHistoryList");
	const dialog = document.getElementById("orderDetailDialog");
	if (search) search.addEventListener("input", () => memberRenderOrderHistory(member));
	if (status) status.addEventListener("change", () => memberRenderOrderHistory(member));
	if (sort) sort.addEventListener("change", () => memberRenderOrderHistory(member));
	if (list) list.addEventListener("click", (event) => {
		const button = event.target.closest("[data-order-detail]");
		if (button) memberShowOrderDetail(button.dataset.orderDetail);
	});
	if (dialog) dialog.addEventListener("click", (event) => {
		if (event.target.closest("[data-close-order-detail]") || event.target === event.currentTarget) event.currentTarget.close();
	});
}

function memberInitLogout() {
	const button = document.getElementById("confirmLogout");
	if (button) button.addEventListener("click", () => {
		localStorage.removeItem(MEMBER_SESSION_KEY);
		window.location.replace("login.html");
	});
}

function memberInit() {
	memberRefreshStoreName();
	memberRefreshNavigation();
	memberRefreshCartCount();
	memberSetupBackButton();
	if (document.body.dataset.authMenu === "true") memberSetupMenu();
	const registerForm = document.getElementById("registerForm");
	const loginForm = document.getElementById("loginForm");
	if (registerForm) registerForm.addEventListener("submit", memberRegister);
	if (loginForm) loginForm.addEventListener("submit", memberLogin);
	if (document.getElementById("profilePage")) memberInitProfile();
	if (document.body.dataset.orderHistoryPage === "true") memberInitOrderHistory();
	if (document.body.dataset.logoutPage === "true") memberInitLogout();
	window.addEventListener("storage", (event) => {
		if ([MEMBER_USERS_KEY, MEMBER_SESSION_KEY].includes(event.key)) memberRefreshNavigation();
		if (event.key === "secondhand-store-cart-v1") memberRefreshCartCount();
		if (event.key === MEMBER_SETTINGS_KEY || event.key === null) memberRefreshStoreName();
		if (event.key === MEMBER_ORDERS_KEY && document.getElementById("profilePage")) {
			const member = memberGetCurrent();
			if (member) memberRenderOrderHistory(member);
		}
	});
}

memberInit();