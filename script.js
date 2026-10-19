const productForm = document.querySelector("#product-form");
const productNameInput = document.querySelector("#product-name");
const productLinkInput = document.querySelector("#product-link");
const productCategoryInput = document.querySelector("#product-category");
const productPriceInput = document.querySelector("#product-price");
const productPriorityInput = document.querySelector("#product-priority");
const formMessage = document.querySelector("#form-message");
const wishlistItems = document.querySelector("#wishlist-items");
const wishlistValue = document.querySelector("#wishlist-value");
const viewTabs = document.querySelectorAll(".view-tab");
const pageViews = document.querySelectorAll(".page-view");
const brandLink = document.querySelector(".brand");

const products = [];
const categories = [
	{ value: "electronics", label: "Electronics" },
	{ value: "home-appliances", label: "Home Appliances" },
	{ value: "home-living", label: "Home & Living" },
	{ value: "fashion", label: "Fashion" },
	{ value: "books", label: "Books" },
	{ value: "beauty", label: "Beauty & Personal Care" },
	{ value: "sports", label: "Sports & Outdoors" },
	{ value: "other", label: "Other" }
];

function suggestCategory(productName) {
	const name = productName.toLowerCase();
	const keywordGroups = [
		{
			category: "electronics",
			keywords: ["phone", "laptop", "tablet", "headphone", "earbud", "camera", "television", "monitor", "speaker", "keyboard", "mouse", "charger", "smartwatch"]
		},
		{
			category: "home-appliances",
			keywords: ["refrigerator", "fridge", "washing machine", "microwave", "air conditioner", "vacuum", "dishwasher", "blender", "toaster", "oven", "kettle", "iron", "fan"]
		},
		{
			category: "fashion",
			keywords: ["shirt", "dress", "shoes", "sneaker", "jacket", "jeans", "handbag", "wallet", "clothing"]
		},
		{
			category: "books",
			keywords: ["book", "novel", "textbook", "workbook"]
		},
		{
			category: "beauty",
			keywords: ["skincare", "makeup", "perfume", "cosmetic", "sunscreen", "shampoo", "lotion"]
		},
		{
			category: "sports",
			keywords: ["football", "cricket", "tennis", "badminton", "yoga", "dumbbell", "bicycle", "hiking", "camping", "racket"]
		},
		{
			category: "home-living",
			keywords: ["sofa", "chair", "table", "lamp", "furniture", "decor", "bedding", "curtain", "cookware", "pillow", "rug", "shelf", "mattress"]
		}
	];

	for (const group of keywordGroups) {
		if (group.keywords.some(function (keyword) {
			return name.includes(keyword);
		})) {
			return group.category;
		}
	}

	return "other";
}

productNameInput.addEventListener("input", function () {
	productCategoryInput.value = suggestCategory(productNameInput.value);
});

function showView(viewName) {
	for (const tab of viewTabs) {
		const isActive = tab.dataset.view === viewName;
		tab.classList.toggle("is-active", isActive);
		tab.setAttribute("aria-pressed", isActive);
	}

	for (const view of pageViews) {
		view.hidden = view.id !== `${viewName}-view`;
	}
}

for (const tab of viewTabs) {
	tab.addEventListener("click", function () {
		showView(tab.dataset.view);
	});
}

brandLink.addEventListener("click", function (event) {
	event.preventDefault();
	showView("dashboard");
});

function showFormMessage(message) {
	formMessage.textContent = message;
}

function formatRupees(amount) {
	return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

function renderWishlist() {
	wishlistItems.textContent = "";
	let totalValue = 0;

	for (const product of products) {
		totalValue += product.price;

		const card = document.createElement("article");
		const name = document.createElement("h3");
		const price = document.createElement("p");
		const priority = document.createElement("p");
		const link = document.createElement("a");
		const categorySelect = document.createElement("select");

		card.className = "wishlist-card";
		name.textContent = product.name;
		price.textContent = `Price: ${formatRupees(product.price)}`;
		priority.textContent = `Priority: ${product.priority}`;
		categorySelect.className = "wishlist-category";
		categorySelect.setAttribute("aria-label", `Category for ${product.name}`);

		for (const category of categories) {
			const option = document.createElement("option");
			option.value = category.value;
			option.textContent = category.label;
			option.selected = category.value === product.category;
			categorySelect.append(option);
		}

		categorySelect.addEventListener("change", function () {
			product.category = categorySelect.value;
		});

		link.href = product.url;
		link.textContent = "View product";
		link.target = "_blank";
		link.rel = "noopener noreferrer";

		card.append(name, price, priority, categorySelect, link);
		wishlistItems.append(card);
	}

	wishlistValue.textContent = formatRupees(totalValue);
}

productForm.addEventListener("submit", function (event) {
	event.preventDefault();

	const name = productNameInput.value.trim();
	const url = productLinkInput.value.trim();
	const price = Number(productPriceInput.value);

	if (name === "") {
		showFormMessage("Please enter a product name.");
		return;
	}

	if (url === "") {
		showFormMessage("Please enter a product URL.");
		return;
	}

	let parsedUrl;
	try {
		parsedUrl = new URL(url);
	} catch {
		showFormMessage("Please enter a valid product URL starting with http:// or https://.");
		return;
	}

	if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
		showFormMessage("Product URLs must start with http:// or https://.");
		return;
	}

	if (productPriceInput.value === "" || !Number.isFinite(price) || price <= 0) {
		showFormMessage("Please enter a price greater than zero.");
		return;
	}

	showFormMessage("");
	products.push({
		name: name,
		url: parsedUrl.href,
		price: price,
		category: productCategoryInput.value,
		priority: productPriorityInput.value.charAt(0).toUpperCase()
			+ productPriorityInput.value.slice(1)
	});

	renderWishlist();
	productForm.reset();
	showView("wishlist");
});
