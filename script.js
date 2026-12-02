// ==========================================
// PERSONAL WISHLIST & BUDGET TRACKER
// ==========================================

// ------------------------------------------
// 1. GET ELEMENTS FROM HTML
// ------------------------------------------

const productForm = document.querySelector("#product-form");

const productNameInput = document.querySelector("#product-name");
const productLinkInput = document.querySelector("#product-link");
const productCategoryInput = document.querySelector("#product-category");
const productPriceInput = document.querySelector("#product-price");
const productPriorityInput = document.querySelector("#product-priority");
const productTargetDateInput = document.querySelector("#product-target-date");
const productNotesInput = document.querySelector("#product-notes");

const formMessage = document.querySelector("#form-message");
const appMessage = document.querySelector("#app-message");

const wishlistItems = document.querySelector("#wishlist-items");
const wishlistValue = document.querySelector("#wishlist-value");

const monthlyBudgetDisplay = document.querySelector("#monthly-budget");
const totalSpentDisplay = document.querySelector("#total-spent");
const remainingBudgetDisplay = document.querySelector("#remaining-budget");

const budgetProgress = document.querySelector("#budget-progress");
const budgetProgressLabel = document.querySelector("#budget-progress-label");

const budgetForm = document.querySelector("#budget-form");
const budgetLimitInput = document.querySelector("#budget-limit");

const categorySummary = document.querySelector("#category-summary");
const priorityPreview = document.querySelector("#priority-preview");

const searchInput = document.querySelector("#wishlist-search");
const categoryFilter = document.querySelector("#wishlist-category-filter");
const statusFilter = document.querySelector("#wishlist-status-filter");
const sortSelect = document.querySelector("#wishlist-sort");

const resultCount = document.querySelector("#wishlist-result-count");

const viewTabs = document.querySelectorAll(".view-tab");
const pageViews = document.querySelectorAll(".page-view");

const brandLink = document.querySelector(".brand");
const themeToggle = document.querySelector("#theme-toggle");
const themeToggleIcon = themeToggle.querySelector(".theme-toggle-icon");
const themeToggleLabel = themeToggle.querySelector(".theme-toggle-label");

const chartArea = document.querySelector("#chart-area");

// Edit modal elements (Batch 3)
const editModal      = document.querySelector("#edit-modal");
const editForm       = document.querySelector("#edit-form");
const editNameInput       = document.querySelector("#edit-name");
const editLinkInput       = document.querySelector("#edit-link");
const editCategoryInput   = document.querySelector("#edit-category");
const editPriceInput      = document.querySelector("#edit-price");
const editPriorityInput   = document.querySelector("#edit-priority");
const editTargetDateInput = document.querySelector("#edit-target-date");
const editNotesInput      = document.querySelector("#edit-notes");
const editFormMessage     = document.querySelector("#edit-form-message");
const editModalClose      = document.querySelector(".edit-modal-close");
const editSavedAmountInput = document.querySelector("#edit-saved-amount");

// Export / Import elements (Batch 3)
const exportDataButton = document.querySelector("#export-data");
const importDataButton = document.querySelector("#import-data");
const importFileInput  = document.querySelector("#import-file");
const chartCategory = document.querySelector("#chart-category");
const loadSampleButton = document.querySelector("#load-sample-data");
const chartChange = document.querySelector("#chart-change");
const chartRangeButtons = document.querySelectorAll(".chart-range");
let activeChartRange = "6";
const chartSvgNamespace = "http://www.w3.org/2000/svg";


// ------------------------------------------
// 2. APPLICATION DATA
// ------------------------------------------

const storageKey = "my-wishlist-state-v1";
const themeStorageKey = "my-wishlist-theme-v1";

let products = [];
let monthlyBudget = 10000;
let activeTheme = "dark";

// Tracks which product IDs have already been rendered at least once.
// Cards only get the fade-up animation the very first time they appear.
const renderedCardIds = new Set();


// ------------------------------------------
// 3. CATEGORIES
// ------------------------------------------

const categories = [
    {
        value: "electronics",
        label: "Electronics"
    },
    {
        value: "home-appliances",
        label: "Home Appliances"
    },
    {
        value: "home-living",
        label: "Home & Living"
    },
    {
        value: "fashion",
        label: "Fashion"
    },
    {
        value: "books",
        label: "Books"
    },
    {
        value: "beauty",
        label: "Beauty & Personal Care"
    },
    {
        value: "sports",
        label: "Sports & Outdoors"
    },
    {
        value: "other",
        label: "Other"
    }
];


// Priority sorting order
const priorityRank = {
    High: 0,
    Medium: 1,
    Low: 2
};


// ------------------------------------------
// 4. MESSAGE FUNCTIONS
// ------------------------------------------

let messageTimer;

function showAppMessage(message) {
    appMessage.textContent = message;

    appMessage.classList.toggle(
        "is-visible",
        message !== ""
    );

    clearTimeout(messageTimer);

    if (message !== "") {
        messageTimer = setTimeout(
            function () {
                appMessage.classList.remove("is-visible");
            },
            3500
        );
    }
}


function showFormMessage(message) {
    formMessage.textContent = message;
}


function applyTheme(theme, persist) {

    activeTheme = theme;
    document.documentElement.dataset.theme = theme;

    const nextTheme = theme === "dark" ? "light" : "dark";
    const nextThemeLabel = nextTheme === "light" ? "Light mode" : "Dark mode";
    themeToggleIcon.textContent = theme === "dark" ? "☀" : "☾";
    themeToggleLabel.textContent = nextThemeLabel;
    themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
    themeToggle.setAttribute("aria-pressed", String(theme === "light"));
    themeToggle.title = `Switch to ${nextTheme} mode`;

    if (!persist) {
        return;
    }

    try {
        localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
        console.error("Unable to save theme preference:", error);
        showAppMessage("Your theme preference could not be saved in browser storage.");
    }
}


function loadTheme() {

    try {
        const savedTheme = localStorage.getItem(themeStorageKey);
        applyTheme(
            savedTheme === "light" ? "light" : "dark",
            false
        );
    } catch (error) {
        console.error("Unable to load theme preference:", error);
        applyTheme("dark", false);
        showAppMessage("Your theme preference could not be loaded from browser storage.");
    }
}


// ------------------------------------------
// 5. FORMAT MONEY
// ------------------------------------------

function formatRupees(amount) {
    if (amount < 0) {
        return `-₹${Math.abs(amount).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;
    }
    return `₹${amount.toLocaleString("en-IN", {
        maximumFractionDigits: 2
    })}`;
}


// ------------------------------------------
// 6. GET CATEGORY NAME
// ------------------------------------------

function getCategoryLabel(value) {

    const category = categories.find(function (item) {
        return item.value === value;
    });

    return category ? category.label : "Other";
}


// ------------------------------------------
// 7. SUGGEST CATEGORY
// ------------------------------------------

function suggestCategory(productName) {

    const name = productName.toLowerCase();

    const keywordGroups = [

        {
            category: "electronics",
            keywords: [
                "phone",
                "laptop",
                "tablet",
                "headphone",
                "earbud",
                "camera",
                "television",
                "monitor",
                "speaker",
                "keyboard",
                "mouse",
                "charger",
                "smartwatch"
            ]
        },

        {
            category: "home-appliances",
            keywords: [
                "refrigerator",
                "fridge",
                "washing machine",
                "microwave",
                "air conditioner",
                "vacuum",
                "dishwasher",
                "blender",
                "toaster",
                "oven",
                "kettle",
                "iron",
                "fan"
            ]
        },

        {
            category: "fashion",
            keywords: [
                "shirt",
                "dress",
                "shoes",
                "sneaker",
                "jacket",
                "jeans",
                "handbag",
                "wallet",
                "clothing"
            ]
        },

        {
            category: "books",
            keywords: [
                "book",
                "novel",
                "textbook",
                "workbook"
            ]
        },

        {
            category: "beauty",
            keywords: [
                "skincare",
                "makeup",
                "perfume",
                "cosmetic",
                "sunscreen",
                "shampoo",
                "lotion"
            ]
        },

        {
            category: "sports",
            keywords: [
                "football",
                "cricket",
                "tennis",
                "badminton",
                "yoga",
                "dumbbell",
                "bicycle",
                "hiking",
                "camping",
                "racket"
            ]
        },

        {
            category: "home-living",
            keywords: [
                "sofa",
                "chair",
                "table",
                "lamp",
                "furniture",
                "decor",
                "bedding",
                "curtain",
                "cookware",
                "pillow",
                "rug",
                "shelf",
                "mattress"
            ]
        }
    ];


    for (const group of keywordGroups) {

        const found = group.keywords.some(function (keyword) {
            // Use word boundaries so "MacBook" does not match "book"
            const pattern = new RegExp("\\b" + keyword.replace(/[-]/g, "\\-") + "\\b", "i");
            return pattern.test(name);
        });

        if (found) {
            return group.category;
        }
    }


    return "other";
}


// ------------------------------------------
// 8. SAVE DATA
// ------------------------------------------

function saveState() {

    try {

        const state = {
            products: products,
            monthlyBudget: monthlyBudget
        };

        localStorage.setItem(
            storageKey,
            JSON.stringify(state)
        );

        showAppMessage("");

    } catch (error) {

        console.error(
            "Unable to save wishlist:",
            error
        );

        showAppMessage(
            "Your changes could not be saved. Please check browser storage."
        );
    }
}


// ------------------------------------------
// 9. LOAD DATA
// ------------------------------------------

function readSavedState() {

    try {

        const savedState =
            localStorage.getItem(storageKey);


        if (!savedState) {
            return;
        }


        const state =
            JSON.parse(savedState);


        if (
            !state ||
            !Array.isArray(state.products)
        ) {

            throw new Error(
                "Invalid saved wishlist format."
            );
        }


        // Restore budget

        if (
            Number.isFinite(state.monthlyBudget) &&
            state.monthlyBudget > 0
        ) {

            monthlyBudget =
                state.monthlyBudget;
        }


        // Restore products

        products = state.products
            .filter(function (product) {

                return (
                    product &&
                    typeof product.name === "string" &&
                    typeof product.url === "string" &&
                    Number.isFinite(product.price) &&
                    product.price > 0
                );
            })
            .map(function (product, index) {

                return {

                    id:
                        product.id ||
                        `${Date.now()}-${index}`,

                    name:
                        product.name,

                    url:
                        product.url,

                    price:
                        product.price,

                    category:
                        categories.some(function (category) {

                            return (
                                category.value ===
                                product.category
                            );
                        })
                            ? product.category
                            : "other",

                    priority:
                        ["High", "Medium", "Low"]
                            .includes(product.priority)
                            ? product.priority
                            : "Medium",

                    notes:
                        typeof product.notes === "string"
                            ? product.notes
                            : "",

                    targetDate:
                        typeof product.targetDate === "string"
                            ? product.targetDate
                            : "",

                    purchased:
                        product.purchased === true,

                    purchasedAt:
                        Number.isFinite(product.purchasedAt)
                            ? product.purchasedAt
                            : null,

                    createdAt:
                        Number.isFinite(product.createdAt)
                            ? product.createdAt
                            : Date.now(),

                    // Batch 4: saved-so-far amount (safe default = 0)
                    savedAmount:
                        Number.isFinite(product.savedAmount) &&
                        product.savedAmount >= 0
                            ? product.savedAmount
                            : 0
                };
            });


    } catch (error) {

        console.error(
            "Unable to load saved wishlist:",
            error
        );

        showAppMessage(
            "Your saved wishlist could not be loaded."
        );
    }
}


// ------------------------------------------
// 10. CHANGE PAGE VIEW
// ------------------------------------------

function showView(viewName) {

    for (const tab of viewTabs) {

        const isActive =
            tab.dataset.view === viewName;

        tab.classList.toggle(
            "is-active",
            isActive
        );

        tab.setAttribute(
            "aria-pressed",
            String(isActive)
        );
    }


    for (const view of pageViews) {

        view.hidden =
            view.id !== `${viewName}-view`;
    }
}


// ------------------------------------------
// 11. CALCULATE MONTHLY SPENDING
// ------------------------------------------

function getCurrentMonthSpent() {

    const currentDate = new Date();

    return products.reduce(
        function (total, product) {

            if (
                !product.purchased ||
                !product.purchasedAt
            ) {

                return total;
            }


            const purchasedDate =
                new Date(product.purchasedAt);


            const sameMonth =
                purchasedDate.getFullYear() ===
                    currentDate.getFullYear() &&

                purchasedDate.getMonth() ===
                    currentDate.getMonth();


            if (sameMonth) {
                return total + product.price;
            }


            return total;

        },
        0
    );
}


// ------------------------------------------
// 12. CALCULATE WISHLIST VALUE
// ------------------------------------------

function getWishlistValue() {

    return products.reduce(
        function (total, product) {

            // Purchased products are not included
            // in the remaining wishlist value.

            if (product.purchased) {
                return total;
            }

            return total + product.price;

        },
        0
    );
}


// ------------------------------------------
// 13. RENDER DASHBOARD
// ------------------------------------------

function renderDashboard() {

    const spent =
        getCurrentMonthSpent();


    const wishlistTotal =
        getWishlistValue();


    const remaining =
        monthlyBudget - spent;


    const progress =
        monthlyBudget > 0
            ? (spent / monthlyBudget) * 100
            : 0;


    // --------------------------
    // Main dashboard values
    // --------------------------

    monthlyBudgetDisplay.textContent =
        formatRupees(monthlyBudget);


    totalSpentDisplay.textContent =
        formatRupees(spent);


    remainingBudgetDisplay.textContent =
        formatRupees(remaining);


    wishlistValue.textContent =
        formatRupees(wishlistTotal);


    // --------------------------
    // Budget status
    // --------------------------

    remainingBudgetDisplay.classList.toggle(
        "is-over-budget",
        remaining < 0
    );


    budgetProgress.value =
        Math.min(Math.max(progress, 0), 100);


    budgetProgress.textContent =
        `${Math.round(progress)}%`;


    budgetProgressLabel.textContent =
        `${formatRupees(spent)} of ${formatRupees(monthlyBudget)}`;


    budgetProgress.classList.toggle(
        "is-over-budget",
        spent > monthlyBudget
    );


    budgetLimitInput.value =
        String(monthlyBudget);


    // --------------------------
    // Budget warning
    // --------------------------

    renderBudgetWarning(progress);


    // --------------------------
    // Buy next suggestion
    // --------------------------

    renderBuyNext(remaining);


    // --------------------------
    // Category summary
    // --------------------------

    renderCategorySummary();


    // --------------------------
    // High priority preview
    // --------------------------

    renderPriorityPreview();
}


// ------------------------------------------
// 13b. BUDGET WARNING MESSAGE
// ------------------------------------------

function renderBudgetWarning(progressPercent) {

    const warningEl = document.querySelector("#budget-warning");
    if (!warningEl) { return; }

    warningEl.textContent = "";
    warningEl.className = "budget-warning";

    if (progressPercent >= 100) {
        warningEl.textContent =
            "You have exceeded your monthly budget.";
        warningEl.className = "budget-warning budget-warning-over";
    } else if (progressPercent >= 80) {
        const pct = Math.round(progressPercent);
        warningEl.textContent =
            `Heads up — you have used ${pct}% of your monthly budget.`;
        warningEl.className = "budget-warning budget-warning-caution";
    }
}


// ------------------------------------------
// 13c. BUY NEXT SUGGESTION
// ------------------------------------------

function renderBuyNext(remaining) {

    const panel = document.querySelector("#buy-next-content");
    if (!panel) { return; }

    panel.textContent = "";

    // Only consider unpurchased products
    const wanted = products.filter(function (p) { return !p.purchased; });

    if (wanted.length === 0) {
        const msg = document.createElement("p");
        msg.className = "muted-copy";
        msg.textContent = "Everything on your wishlist is purchased.";
        panel.append(msg);
        return;
    }

    // Priority rank: High = 0, Medium = 1, Low = 2
    // Sort: highest priority first, then cheapest first within same priority
    const sorted = wanted.slice().sort(function (a, b) {
        const rankDiff = priorityRank[a.priority] - priorityRank[b.priority];
        return rankDiff !== 0 ? rankDiff : a.price - b.price;
    });

    // Find the best item that fits the remaining budget
    const fits = sorted.find(function (p) { return p.price <= remaining; });

    if (fits) {
        // Build the "Buy next" suggestion card
        const row = document.createElement("div");
        row.className = "buy-next-row";

        const nameEl = document.createElement("span");
        nameEl.className = "buy-next-name";
        nameEl.textContent = fits.name;

        const priceEl = document.createElement("strong");
        priceEl.className = "buy-next-price";
        priceEl.textContent = formatRupees(fits.price);

        const badge = document.createElement("span");
        badge.className = "priority-badge priority-" + fits.priority.toLowerCase();
        badge.textContent = fits.priority + " priority";

        const tip = document.createElement("p");
        tip.className = "buy-next-tip";
        tip.textContent = "Fits your remaining budget this month.";

        row.append(nameEl, priceEl);
        panel.append(row, badge, tip);

    } else {
        // Nothing fits — show the closest item (smallest gap to budget)
        const closest = sorted.reduce(function (best, p) {
            const gap = p.price - remaining;
            const bestGap = best.price - remaining;
            return gap < bestGap ? p : best;
        });

        const msg = document.createElement("p");
        msg.className = "muted-copy";
        msg.textContent = "No items fit your remaining budget this month.";

        const row = document.createElement("div");
        row.className = "buy-next-row";

        const nameEl = document.createElement("span");
        nameEl.className = "buy-next-name";
        nameEl.textContent = closest.name;

        const priceEl = document.createElement("strong");
        priceEl.className = "buy-next-price";
        priceEl.textContent = formatRupees(closest.price);

        const shortfall = closest.price - remaining;
        const tip = document.createElement("p");
        tip.className = "buy-next-tip buy-next-tip-short";
        tip.textContent = `Closest fit — ${formatRupees(shortfall)} over your remaining budget.`;

        const badge = document.createElement("span");
        badge.className = "priority-badge priority-" + closest.priority.toLowerCase();
        badge.textContent = closest.priority + " priority";

        row.append(nameEl, priceEl);
        panel.append(msg, row, badge, tip);
    }
}

// ------------------------------------------
// 14. CATEGORY SUMMARY
// ------------------------------------------

function renderCategorySummary() {

    const categoryTotals =
        new Map();


    for (const product of products) {

        if (product.purchased) {
            continue;
        }


        const existing =
            categoryTotals.get(product.category) ||
            {
                count: 0,
                value: 0
            };


        existing.count += 1;

        existing.value += product.price;


        categoryTotals.set(
            product.category,
            existing
        );
    }


    categorySummary.textContent = "";


    if (categoryTotals.size === 0) {

        const empty =
            document.createElement("p");

        empty.className =
            "muted-copy";

        empty.textContent =
            "Add a product to see your category breakdown.";

        categorySummary.append(empty);

        return;
    }


    for (const category of categories) {

        const totals =
            categoryTotals.get(category.value);


        if (!totals) {
            continue;
        }


        const row =
            document.createElement("div");


        const label =
            document.createElement("span");


        const value =
            document.createElement("strong");


        row.className =
            "category-summary-row";


        label.textContent =
            `${category.label} (${totals.count})`;


        value.textContent =
            formatRupees(totals.value);


        row.append(
            label,
            value
        );


        categorySummary.append(row);
    }
}


// ------------------------------------------
// 15. HIGH PRIORITY PRODUCTS
// ------------------------------------------

function renderPriorityPreview() {

    priorityPreview.textContent = "";


    const topPicks =
        products
            .filter(function (product) {

                return (
                    !product.purchased &&
                    product.priority === "High"
                );
            })
            .sort(function (a, b) {

                return (
                    priorityRank[a.priority] -
                    priorityRank[b.priority]
                );
            })
            .slice(0, 3);


    if (topPicks.length === 0) {

        const empty =
            document.createElement("li");

        empty.className =
            "muted-copy";

        empty.textContent =
            "Your high-priority picks will show up here.";

        priorityPreview.append(empty);

        return;
    }


    for (const product of topPicks) {

        const item =
            document.createElement("li");


        const name =
            document.createElement("span");


        const price =
            document.createElement("strong");


        name.textContent =
            product.name;


        price.textContent =
            formatRupees(product.price);


        item.append(
            name,
            price
        );


        priorityPreview.append(item);
    }
}


// ------------------------------------------
// 16. GET FILTERED PRODUCTS
// ------------------------------------------

function getVisibleProducts() {

    const query =
        searchInput.value
            .trim()
            .toLowerCase();


    const category =
        categoryFilter.value;


    const status =
        statusFilter.value;


    const visibleProducts =
        products.filter(function (product) {

            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(query)

                ||

                product.notes
                    .toLowerCase()
                    .includes(query);


            const matchesCategory =
                category === "all" ||
                product.category === category;


            const matchesStatus =
                status === "all" ||

                (
                    status === "purchased" &&
                    product.purchased
                ) ||

                (
                    status === "wanted" &&
                    !product.purchased
                );


            return (
                matchesSearch &&
                matchesCategory &&
                matchesStatus
            );
        });


    // --------------------------------------
    // SORTING
    // --------------------------------------

    if (sortSelect.value === "price-low") {

        visibleProducts.sort(
            function (a, b) {
                return a.price - b.price;
            }
        );

    } else if (
        sortSelect.value === "price-high"
    ) {

        visibleProducts.sort(
            function (a, b) {
                return b.price - a.price;
            }
        );

    } else if (
        sortSelect.value === "priority"
    ) {

        visibleProducts.sort(
            function (a, b) {

                return (
                    priorityRank[a.priority] -
                    priorityRank[b.priority]
                );
            }
        );

    } else {

        visibleProducts.sort(
            function (a, b) {

                return (
                    b.createdAt -
                    a.createdAt
                );
            }
        );
    }


    return visibleProducts;
}


// ------------------------------------------
// 17. RENDER WISHLIST
// ------------------------------------------

function renderWishlist() {

    wishlistItems.textContent = "";


    const visibleProducts =
        getVisibleProducts();


    resultCount.textContent =
        `${visibleProducts.length} ${
            visibleProducts.length === 1
                ? "item"
                : "items"
        }`;


    // Empty state

    if (visibleProducts.length === 0) {

        const empty =
            document.createElement("p");


        empty.className =
            "empty-state";


        empty.textContent =
            products.length === 0
                ? "Your wishlist is empty. Add a product from the dashboard to get started."
                : "No products match these filters. Try changing your search or filters.";


        wishlistItems.append(empty);

        return;
    }


    // --------------------------------------
    // CREATE EACH PRODUCT CARD
    // --------------------------------------

    // Calculate remaining budget once for the whole render pass
    const remainingBudget = monthlyBudget - getCurrentMonthSpent();

    for (const product of visibleProducts) {

        const card =
            document.createElement("article");


        const details =
            document.createElement("div");


        const name =
            document.createElement("h3");


        const meta =
            document.createElement("p");


        const notes =
            document.createElement("p");


        const actions =
            document.createElement("div");


        const price =
            document.createElement("p");


        const priority =
            document.createElement("span");


        const categorySelect =
            document.createElement("select");


        const link =
            document.createElement("a");


        const purchaseButton =
            document.createElement("button");


        const removeButton =
            document.createElement("button");


        // ----------------------------------
        // CARD
        // ----------------------------------

        const isNewCard = !renderedCardIds.has(product.id);
        renderedCardIds.add(product.id);

        card.className =
            `wishlist-card${
                product.purchased
                    ? " is-purchased"
                    : ""
            }${isNewCard ? " is-new" : ""}`;


        details.className =
            "wishlist-card-details";


        // ----------------------------------
        // PRODUCT NAME
        // ----------------------------------

        name.textContent =
            product.name;


        // ----------------------------------
        // META
        // ----------------------------------

        meta.className =
            "wishlist-card-meta";


        meta.textContent =
            getCategoryLabel(
                product.category
            );


        // Target date  (Batch 4: warnings for overdue / due-soon)

        if (product.targetDate) {

            const date =
                document.createElement("span");


            const formattedDate =
                new Date(
                    `${product.targetDate}T00:00:00`
                ).toLocaleDateString(
                    "en-IN"
                );


            date.textContent =
                ` · Target: ${formattedDate}`;


            // Compute days until target (negative = overdue)
            if (!product.purchased) {
                const todayMidnight = new Date();
                todayMidnight.setHours(0, 0, 0, 0);
                const targetDateObj = new Date(`${product.targetDate}T00:00:00`);
                const daysUntil = Math.ceil(
                    (targetDateObj - todayMidnight) / (1000 * 60 * 60 * 24)
                );

                if (daysUntil < 0) {
                    // Overdue
                    date.className = "date-overdue";
                    date.textContent =
                        ` · ⚠ Overdue · Target: ${formattedDate}`;
                    card.classList.add("has-date-warning");
                } else if (daysUntil <= 7) {
                    // Due within a week
                    date.className = "date-soon";
                    const dueLabel = daysUntil === 0 ? "today" : `${daysUntil}d left`;
                    date.textContent =
                        ` · Target: ${formattedDate} (${dueLabel})`;
                    card.classList.add("has-date-warning");
                }
            }


            meta.append(
                date
            );
        }


        // ----------------------------------
        // PRIORITY
        // ----------------------------------

        priority.className =
            `priority-badge priority-${
                product.priority.toLowerCase()
            }`;


        priority.textContent =
            `${product.priority} priority`;


        // ----------------------------------
        // NOTES
        // ----------------------------------

        notes.className =
            "wishlist-card-notes";


        notes.textContent =
            product.notes;


        notes.hidden =
            product.notes === "";


        // ----------------------------------
        // PRICE
        // ----------------------------------

        price.className =
            "wishlist-card-price";


        price.textContent =
            formatRupees(
                product.price
            );


        // ----------------------------------
        // AFFORDABILITY BADGE
        // ----------------------------------

        // Only show the badge on items not yet purchased
        if (!product.purchased) {

            const affordBadge = document.createElement("span");

            if (product.price <= remainingBudget) {
                affordBadge.className = "afford-badge afford-fits";
                affordBadge.textContent = "Fits this month";
            } else {
                const over = product.price - remainingBudget;
                affordBadge.className = "afford-badge afford-over";
                affordBadge.textContent = `${formatRupees(over)} over budget`;
            }

            details.append(affordBadge);

            // "About N months" note for items that cost more than the monthly budget
            if (product.price > monthlyBudget && monthlyBudget > 0) {
                const months = Math.ceil(product.price / monthlyBudget);
                const monthsNote = document.createElement("p");
                monthsNote.className = "months-note";
                monthsNote.textContent =
                    `About ${months} month${months === 1 ? "" : "s"} of budget`;
                details.append(monthsNote);
            }
        }


        // ----------------------------------
        // SAVINGS PROGRESS (Batch 4)
        // ----------------------------------

        // Only show for unpurchased items that have a price > 0
        if (!product.purchased && product.price > 0) {
            const savedAmount = product.savedAmount || 0;
            if (savedAmount > 0) {
                const pct = Math.min(100, Math.round((savedAmount / product.price) * 100));

                const savingsWrap = document.createElement("div");
                savingsWrap.className = "savings-progress-wrap";

                const savingsLabel = document.createElement("p");
                savingsLabel.className = "savings-label";
                savingsLabel.textContent =
                    formatRupees(savedAmount) + " saved of " + formatRupees(product.price);

                const savingsBar = document.createElement("progress");
                savingsBar.className = "savings-bar";
                savingsBar.max = 100;
                savingsBar.value = pct;
                savingsBar.setAttribute("aria-label", "Savings progress");

                savingsWrap.append(savingsLabel, savingsBar);
                details.append(savingsWrap);
            }
        }


        // ----------------------------------
        // CATEGORY SELECT
        // ----------------------------------

        categorySelect.className =
            "wishlist-category";


        categorySelect.setAttribute(
            "aria-label",
            `Category for ${product.name}`
        );


        for (const category of categories) {

            const option =
                document.createElement("option");


            option.value =
                category.value;


            option.textContent =
                category.label;


            option.selected =
                category.value ===
                product.category;


            categorySelect.append(
                option
            );
        }


        categorySelect.addEventListener(
            "change",
            function () {

                product.category =
                    categorySelect.value;


                saveState();

                renderDashboard();

                renderWishlist();

                renderChart();
            }
        );


        // ----------------------------------
        // PRODUCT LINK
        // ----------------------------------

        link.href =
            product.url;


        link.textContent =
            "View product";


        link.target =
            "_blank";


        link.rel =
            "noopener noreferrer";


        // ----------------------------------
        // PURCHASE BUTTON
        // ----------------------------------

        purchaseButton.type =
            "button";


        purchaseButton.className =
            "secondary-button";


        purchaseButton.textContent =
            product.purchased
                ? "Mark as wanted"
                : "Mark purchased";


        purchaseButton.addEventListener(
            "click",
            function () {

                product.purchased =
                    !product.purchased;


                product.purchasedAt =
                    product.purchased
                        ? Date.now()
                        : null;


                saveState();

                renderDashboard();

                renderWishlist();

                renderChart();
            }
        );


        // ----------------------------------
        // REMOVE BUTTON
        // ----------------------------------

        removeButton.type =
            "button";


        removeButton.className =
            "remove-button";


        removeButton.textContent =
            "Remove";


        removeButton.addEventListener(
            "click",
            function () {
                removeProductWithUndo(product.id, product.name);
            }
        );


        // ----------------------------------
        // BUILD CARD
        // ----------------------------------

        details.append(
            name,
            meta,
            priority,
            notes
        );


        actions.className =
            "wishlist-card-actions";


        // Edit button (Batch 3)
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "secondary-button";
        editButton.textContent = "Edit";
        editButton.setAttribute("aria-label", `Edit ${product.name}`);
        editButton.addEventListener("click", function () {
            openEditModal(product);
        });

        actions.append(
            editButton,
            purchaseButton,
            removeButton
        );


        card.append(
            details,
            price,
            categorySelect,
            link,
            actions
        );


        wishlistItems.append(
            card
        );
    }
}


// ------------------------------------------
// CHART: MONTHLY TOTALS
// ------------------------------------------

function getMonthlyTotals(category) {

    const totals = new Map();
    const purchasedDates = [];

    for (const product of products) {

        if (!product.purchased || !product.purchasedAt) {
            continue;
        }

        if (category !== "all" && product.category !== category) {
            continue;
        }

        const date = new Date(product.purchasedAt);
        if (Number.isNaN(date.getTime())) {
            continue;
        }

        purchasedDates.push(date);

        const monthKey =
            `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

        totals.set(
            monthKey,
            (totals.get(monthKey) || 0) + product.price
        );
    }

    if (purchasedDates.length === 0) {
        return [];
    }

    const currentMonth = new Date();
    currentMonth.setDate(1);
    currentMonth.setHours(0, 0, 0, 0);

    let firstMonth = new Date(currentMonth);
    if (activeChartRange === "all") {
        for (const date of purchasedDates) {
            const month = new Date(date.getFullYear(), date.getMonth(), 1);
            if (month < firstMonth) {
                firstMonth = month;
            }
        }
    } else {
        firstMonth.setMonth(
            firstMonth.getMonth() - (Number(activeChartRange) - 1)
        );
    }

    const monthly = [];
    for (const month = new Date(firstMonth); month <= currentMonth; month.setMonth(month.getMonth() + 1)) {
        const monthKey =
            `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`;

        monthly.push({
            month: monthKey,
            date: new Date(month),
            total: totals.get(monthKey) || 0
        });
    }

    return monthly;
}


function createSvgElement(name, attributes) {
    const element = document.createElementNS(chartSvgNamespace, name);
    for (const [attribute, value] of Object.entries(attributes || {})) {
        element.setAttribute(attribute, String(value));
    }
    return element;
}


function formatChartAmount(amount) {
    if (amount === 0) {
        return "₹0";
    }
    if (amount >= 1000000) {
        return `₹${(amount / 1000000).toLocaleString("en-IN", { maximumFractionDigits: 1 })}M`;
    }
    if (amount >= 1000) {
        return `₹${(amount / 1000).toLocaleString("en-IN", { maximumFractionDigits: 1 })}k`;
    }
    return formatRupees(amount);
}


function formatChartMonth(item) {
    return item.date.toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric"
    });
}


function renderChart() {

    const monthly =
        getMonthlyTotals(chartCategory.value);

    chartArea.textContent = "";
    chartChange.textContent = "";
    chartChange.className = "chart-change";

    if (monthly.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.className = "chart-empty";
        emptyMessage.textContent =
            "No purchases yet. Mark a product as purchased, or load sample data.";
        chartArea.append(emptyMessage);
        return;
    }

    // Use the real rendered pixel size of the chart container so that
    // pointer events and tooltip positions are always 1-to-1 with SVG coords.
    const containerRect = chartArea.getBoundingClientRect();
    const width = Math.max(containerRect.width || 600, 300);
    const height = Math.max(containerRect.height || 280, 200);
    const plotLeft = Math.round(width * 0.02);
    const plotRight = Math.round(width * 0.90);
    const plotTop = 20;
    const plotBottom = height - 52;
    const plotWidth = plotRight - plotLeft;
    const plotHeight = plotBottom - plotTop;
    const maximumValue = Math.max(...monthly.map(function (item) { return item.total; }), 1);
    const rawStep = maximumValue / 4;
    // Clamp to at least 1 so axis labels are always whole rupee amounts,
    // even when all values are very small (e.g. every purchase was ₹1–₹3).
    const rawStepSafe = Math.max(rawStep, 1);
    const stepMagnitude = Math.pow(10, Math.floor(Math.log10(rawStepSafe)));
    const normalizedStep = rawStepSafe / stepMagnitude;
    const niceStep = Math.max(
        1,
        (normalizedStep <= 1 ? 1 : normalizedStep <= 2 ? 2 : normalizedStep <= 3 ? 3 : normalizedStep <= 5 ? 5 : 10) * stepMagnitude
    );
    const axisMaximum = niceStep * 4;
    const xForIndex = function (index) {
        return monthly.length === 1
            ? plotLeft + plotWidth / 2
            : plotLeft + (plotWidth * index) / (monthly.length - 1);
    };
    const yForValue = function (value) {
        return plotBottom - (value / axisMaximum) * plotHeight;
    };
    const points = monthly.map(function (item, index) {
        return {
            x: xForIndex(index),
            y: yForValue(item.total)
        };
    });
    const svg = createSvgElement("svg", {
        class: "spending-chart",
        viewBox: `0 0 ${width} ${height}`,
        role: "img",
        tabindex: "0",
        "aria-label": `Monthly spending chart for ${chartCategory.options[chartCategory.selectedIndex].textContent}`
    });
    const title = createSvgElement("title");
    title.textContent = "Monthly spending";
    const description = createSvgElement("desc");
    description.textContent = "Use the left and right arrow keys, or point at the chart, to inspect monthly spending.";
    svg.append(title, description);

    const definitions = createSvgElement("defs");
    const gradient = createSvgElement("linearGradient", {
        id: "spending-gradient",
        x1: "0",
        x2: "0",
        y1: "0",
        y2: "1"
    });
    gradient.append(
        createSvgElement("stop", {
            offset: "0%",
            "stop-color": "#FF2D95",
            "stop-opacity": "0.32"
        }),
        createSvgElement("stop", {
            offset: "100%",
            "stop-color": "#FF2D95",
            "stop-opacity": "0"
        })
    );
    definitions.append(gradient);
    svg.append(definitions);

    for (let tick = 0; tick <= 4; tick += 1) {
        const value = axisMaximum * (tick / 4);
        const y = yForValue(value);
        const gridline = createSvgElement("line", {
            class: "chart-gridline",
            x1: plotLeft,
            x2: plotRight,
            y1: y,
            y2: y
        });
        const label = createSvgElement("text", {
            class: "chart-axis-label",
            x: width - 4,
            y: y + 4,
            "text-anchor": "end"
        });
        label.textContent = formatChartAmount(value);
        svg.append(gridline, label);
    }

    const linePath = points.reduce(function (path, point, index) {
        if (index === 0) {
            return `M ${point.x} ${point.y}`;
        }

        const previous = points[index - 1];
        const beforePrevious = points[Math.max(0, index - 2)];
        const next = points[Math.min(points.length - 1, index + 1)];
        const controlOneX = previous.x + (point.x - beforePrevious.x) / 6;
        const controlOneY = previous.y + (point.y - beforePrevious.y) / 6;
        const controlTwoX = point.x - (next.x - previous.x) / 6;
        const controlTwoY = point.y - (next.y - previous.y) / 6;
        return `${path} C ${controlOneX} ${controlOneY}, ${controlTwoX} ${controlTwoY}, ${point.x} ${point.y}`;
    }, "");
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${plotBottom} L ${points[0].x} ${plotBottom} Z`;
    const area = createSvgElement("path", {
        class: "chart-area-fill",
        d: areaPath
    });
    const line = createSvgElement("path", {
        class: "chart-line",
        d: linePath,
        pathLength: "1"
    });
    svg.append(area, line);

    const labelStep = Math.max(1, Math.ceil(monthly.length / 8));
    for (let index = 0; index < monthly.length; index += 1) {
        if (index % labelStep !== 0 && index !== monthly.length - 1) {
            continue;
        }

        const label = createSvgElement("text", {
            class: "chart-month-label",
            x: xForIndex(index),
            y: plotBottom + 18,
            "text-anchor": "middle"
        });
        label.textContent = monthly[index].date.toLocaleDateString("en-IN", {
            month: "short"
        });
        svg.append(label);
    }

    const crosshair = createSvgElement("line", {
        class: "chart-crosshair",
        x1: points[0].x,
        x2: points[0].x,
        y1: plotTop,
        y2: plotBottom,
        visibility: "hidden"
    });
    const point = createSvgElement("circle", {
        class: "chart-point",
        cx: points[0].x,
        cy: points[0].y,
        r: 6,
        visibility: "hidden"
    });
    const pointerTarget = createSvgElement("rect", {
        x: plotLeft,
        y: plotTop,
        width: plotWidth,
        height: plotHeight,
        fill: "transparent",
        "pointer-events": "all"
    });
    svg.append(crosshair, point, pointerTarget);

    const tooltip = document.createElement("div");
    tooltip.className = "chart-tooltip";
    tooltip.setAttribute("role", "status");
    tooltip.setAttribute("aria-live", "polite");
    tooltip.hidden = true;
    chartArea.append(svg, tooltip);
    let inspectedIndex = monthly.length - 1;

    const updateInspection = function (index) {
        const selectedIndex = Math.max(0, Math.min(monthly.length - 1, index));
        inspectedIndex = selectedIndex;
        const selected = monthly[selectedIndex];
        const selectedPoint = points[selectedIndex];
        crosshair.setAttribute("x1", String(selectedPoint.x));
        crosshair.setAttribute("x2", String(selectedPoint.x));
        crosshair.setAttribute("visibility", "visible");
        point.setAttribute("cx", String(selectedPoint.x));
        point.setAttribute("cy", String(selectedPoint.y));
        point.setAttribute("visibility", "visible");
        tooltip.textContent = `${formatChartMonth(selected)}: ${formatRupees(selected.total)}`;
        tooltip.hidden = false;

        const chartBounds = chartArea.getBoundingClientRect();
        const svgBounds = svg.getBoundingClientRect();
        const tooltipHalfWidth = tooltip.offsetWidth / 2;
        const tooltipX = (svgBounds.left - chartBounds.left)
            + (selectedPoint.x / width) * svgBounds.width;
        const boundedX = Math.max(
            tooltipHalfWidth + 4,
            Math.min(chartBounds.width - tooltipHalfWidth - 4, tooltipX)
        );
        tooltip.style.left = `${boundedX}px`;
        svg.setAttribute(
            "aria-label",
            `${formatChartMonth(selected)}: ${formatRupees(selected.total)}`
        );
    };

    const hideInspection = function () {
        crosshair.setAttribute("visibility", "hidden");
        point.setAttribute("visibility", "hidden");
        tooltip.hidden = true;
    };

    const getIndexFromPointer = function (event) {
        const bounds = svg.getBoundingClientRect();
        const chartX = ((event.clientX - bounds.left) / bounds.width) * width;
        return Math.round(((chartX - plotLeft) / plotWidth) * (monthly.length - 1));
    };

    svg.addEventListener("pointermove", function (event) {
        updateInspection(getIndexFromPointer(event));
    });
    svg.addEventListener("pointerleave", hideInspection);
    svg.addEventListener("pointerdown", function (event) {
        updateInspection(getIndexFromPointer(event));
    });
    svg.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            updateInspection(inspectedIndex + (event.key === "ArrowRight" ? 1 : -1));
        } else if (event.key === "Escape") {
            hideInspection();
        }
    });

    const currentTotal = monthly[monthly.length - 1].total;
    const previousTotal = monthly.length > 1 ? monthly[monthly.length - 2].total : null;
    if (previousTotal === null) {
        chartChange.textContent = "No previous month";
        chartChange.classList.add("is-flat");
    } else if (previousTotal === 0 && currentTotal > 0) {
        chartChange.textContent = "▲ New spending vs last month";
        chartChange.classList.add("is-up");
    } else if (previousTotal === 0) {
        chartChange.textContent = "No change vs last month";
        chartChange.classList.add("is-flat");
    } else {
        const percentageChange = ((currentTotal - previousTotal) / previousTotal) * 100;
        const direction = percentageChange > 0 ? "▲" : percentageChange < 0 ? "▼" : "•";
        chartChange.textContent = `${direction} ${Math.abs(Math.round(percentageChange))}% vs last month`;
        chartChange.classList.add(
            percentageChange > 0 ? "is-up" : percentageChange < 0 ? "is-down" : "is-flat"
        );
    }

    updateInspection(monthly.length - 1);
    hideInspection();

}


// ------------------------------------------
// SAMPLE DATA (for testing the chart)
// ------------------------------------------

function loadSampleData() {

    const alreadyLoaded =
        products.some(function (product) {
            return String(product.id).startsWith("sample-");
        });

    if (alreadyLoaded) {
        showAppMessage("Sample data is already loaded.");
        return;
    }

    const samples = [
        { name: "Headphones", price: 2999, category: "electronics", monthsAgo: 5 },
        { name: "Running shoes", price: 3499, category: "fashion", monthsAgo: 5 },
        { name: "Novel set", price: 899, category: "books", monthsAgo: 4 },
        { name: "Desk lamp", price: 1299, category: "home-living", monthsAgo: 3 },
        { name: "Smartwatch", price: 6999, category: "electronics", monthsAgo: 3 },
        { name: "Backpack", price: 1899, category: "fashion", monthsAgo: 2 },
        { name: "Mixer grinder", price: 4200, category: "home-appliances", monthsAgo: 1 },
        { name: "Keyboard", price: 2499, category: "electronics", monthsAgo: 1 },
        { name: "Yoga mat", price: 799, category: "sports", monthsAgo: 0 }
    ];

    const now = new Date();

    samples.forEach(function (sample, index) {

        const date =
            new Date(now.getFullYear(), now.getMonth() - sample.monthsAgo, 1);

        products.push({
            id: `sample-${index}`,
            name: sample.name,
            url: "https://example.com",
            price: sample.price,
            category: sample.category,
            priority: "Medium",
            notes: "",
            targetDate: "",
            purchased: true,
            purchasedAt: date.getTime(),
            createdAt: date.getTime(),
            savedAmount: 0
        });
    });

    saveState();
    render();
    showAppMessage("Sample data loaded.");
}


// ------------------------------------------
// 18. RENDER EVERYTHING
// ------------------------------------------

function render() {

    renderDashboard();

    renderWishlist();

    renderChart();
}


// ------------------------------------------
// 19. CREATE CATEGORY FILTER OPTIONS
// ------------------------------------------

for (const category of categories) {

    const option =
        document.createElement("option");


    option.value =
        category.value;


    option.textContent =
        category.label;


    categoryFilter.append(
        option
    );

    const chartOption =
        document.createElement("option");

    chartOption.value =
        category.value;

    chartOption.textContent =
        category.label;

    chartCategory.append(
        chartOption
    );
}


// ------------------------------------------
// 20. AUTOMATIC CATEGORY SUGGESTION
// ------------------------------------------

// Track whether the user has manually changed the category field.
// Reset when the add-product form is submitted successfully.
let categoryTouched = false;

productCategoryInput.addEventListener("change", function () {
    categoryTouched = true;
});

productNameInput.addEventListener(
    "input",
    function () {

        const name =
            productNameInput.value.trim();


        if (name === "") {
            return;
        }


        // Only auto-suggest while the user has not manually chosen a category.
        if (categoryTouched) {
            return;
        }


        productCategoryInput.value =
            suggestCategory(name);
    }
);


// ------------------------------------------
// 21. NAVIGATION TABS
// ------------------------------------------

themeToggle.addEventListener("click", function () {
    applyTheme(activeTheme === "dark" ? "light" : "dark", true);
});

for (const tab of viewTabs) {

    tab.addEventListener(
        "click",
        function () {

            showView(
                tab.dataset.view
            );
        }
    );
}


// ------------------------------------------
// 22. OPEN VIEW BUTTONS
// ------------------------------------------

for (
    const button of
    document.querySelectorAll(
        "[data-open-view]"
    )
) {

    button.addEventListener(
        "click",
        function () {

            showView(
                button.dataset.openView
            );
        }
    );
}


// ------------------------------------------
// 23. BRAND → DASHBOARD
// ------------------------------------------

brandLink.addEventListener(
    "click",
    function (event) {

        event.preventDefault();

        showView("dashboard");
    }
);


// ------------------------------------------
// 24. SEARCH / FILTER / SORT
// ------------------------------------------

for (
    const control of [
        searchInput,
        categoryFilter,
        statusFilter,
        sortSelect
    ]
) {

    control.addEventListener(
        "input",
        renderWishlist
    );


    control.addEventListener(
        "change",
        renderWishlist
    );
}


// ------------------------------------------
// 25. UPDATE MONTHLY BUDGET
// ------------------------------------------

budgetForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const newBudget =
            Number(
                budgetLimitInput.value
            );


        if (
            !Number.isFinite(newBudget) ||
            newBudget <= 0
        ) {

            showAppMessage(
                "Enter a monthly budget greater than zero."
            );

            return;
        }


        monthlyBudget =
            newBudget;


        saveState();

        renderDashboard();


        showAppMessage(
            `Monthly budget updated to ${formatRupees(newBudget)}.`
        );
    }
);


// ------------------------------------------
// 26. ADD PRODUCT
// ------------------------------------------

productForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // ------------------------------
        // READ FORM VALUES
        // ------------------------------

        const name =
            productNameInput.value.trim();


        const url =
            productLinkInput.value.trim();


        const price =
            Number(
                productPriceInput.value
            );


        const category =
            productCategoryInput.value;


        const priority =
            productPriorityInput.value;


        const notes =
            productNotesInput.value.trim();


        const targetDate =
            productTargetDateInput.value;


        // ------------------------------
        // VALIDATION
        // ------------------------------

        if (name === "") {

            showFormMessage(
                "Please enter a product name."
            );

            productNameInput.focus();

            return;
        }


        if (url === "") {

            showFormMessage(
                "Please enter a product URL."
            );

            productLinkInput.focus();

            return;
        }


        let parsedUrl;


        try {

            parsedUrl =
                new URL(url);

        } catch {

            showFormMessage(
                "Please enter a valid URL."
            );

            productLinkInput.focus();

            return;
        }


        if (
            parsedUrl.protocol !== "http:" &&
            parsedUrl.protocol !== "https:"
        ) {

            showFormMessage(
                "URL must start with http:// or https://."
            );

            productLinkInput.focus();

            return;
        }


        if (
            productPriceInput.value === "" ||
            !Number.isFinite(price) ||
            price <= 0
        ) {

            showFormMessage(
                "Please enter a price greater than zero."
            );

            productPriceInput.focus();

            return;
        }


        // ------------------------------
        // DUPLICATE CHECK
        // ------------------------------

        const duplicate =
            products.some(
                function (product) {

                    return (
                        product.name
                            .toLowerCase() ===
                        name.toLowerCase()
                    );
                }
            );


        if (duplicate) {

            showFormMessage(
                "This product is already in your wishlist."
            );

            productNameInput.focus();

            return;
        }


        // ------------------------------
        // CREATE PRODUCT
        // ------------------------------

        const newProduct = {

            id:
                `${Date.now()}-${Math.random()
                    .toString(36)
                    .slice(2, 8)}`,

            name:
                name,

            url:
                parsedUrl.href,

            price:
                price,

            category:
                category || "other",

            priority:
                priority.charAt(0).toUpperCase() +
                priority.slice(1),

            notes:
                notes,

            targetDate:
                targetDate,

            purchased:
                false,

            purchasedAt:
                null,

            createdAt:
                Date.now(),

            savedAmount:
                0
        };


        // ------------------------------
        // ADD PRODUCT
        // ------------------------------

        products.push(
            newProduct
        );


        // ------------------------------
        // SAVE
        // ------------------------------

        saveState();


        // ------------------------------
        // UPDATE UI
        // ------------------------------

        render();


        // ------------------------------
        // CLEAR FORM
        // ------------------------------

        productForm.reset();
        categoryTouched = false;

        showFormMessage("");


        // ------------------------------
        // OPEN WISHLIST
        // ------------------------------

        showView(
            "wishlist"
        );


        showAppMessage(
            `"${name}" was added to your wishlist.`
        );
    }
);


// ------------------------------------------
// BATCH 3-A: EDIT PRODUCT MODAL
// ------------------------------------------

// Holds reference to the product object currently being edited.
let editingProduct = null;

function openEditModal(product) {
    editingProduct = product;

    // Populate all fields from the product
    editNameInput.value       = product.name;
    editLinkInput.value       = product.url;
    editCategoryInput.value   = product.category;
    editPriceInput.value      = String(product.price);
    editPriorityInput.value   = product.priority;
    editTargetDateInput.value = product.targetDate || "";
    editNotesInput.value      = product.notes || "";
    if (editSavedAmountInput) {
        editSavedAmountInput.value = String(product.savedAmount || 0);
    }
    editFormMessage.textContent = "";

    editModal.showModal();
    editNameInput.focus();
}

function closeEditModal() {
    editModal.close();
    editingProduct = null;
}

editModalClose.addEventListener("click", closeEditModal);

// Close when clicking the backdrop (outside the modal content)
editModal.addEventListener("click", function (event) {
    if (event.target === editModal) {
        closeEditModal();
    }
});

// Close on Escape (browsers do this natively for <dialog>, but we
// still need to clear editingProduct)
editModal.addEventListener("close", function () {
    editingProduct = null;
});

editForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!editingProduct) { return; }

    // --- Read values ---
    const name      = editNameInput.value.trim();
    const url       = editLinkInput.value.trim();
    const price     = Number(editPriceInput.value);
    const category  = editCategoryInput.value;
    const priority  = editPriorityInput.value;
    const notes     = editNotesInput.value.trim();
    const targetDate = editTargetDateInput.value;

    // --- Validate (same rules as add form) ---
    if (name === "") {
        editFormMessage.textContent = "Please enter a product name.";
        editNameInput.focus();
        return;
    }

    if (url === "") {
        editFormMessage.textContent = "Please enter a product URL.";
        editLinkInput.focus();
        return;
    }

    let parsedUrl;
    try {
        parsedUrl = new URL(url);
    } catch {
        editFormMessage.textContent = "Please enter a valid URL.";
        editLinkInput.focus();
        return;
    }

    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        editFormMessage.textContent = "URL must start with http:// or https://.";
        editLinkInput.focus();
        return;
    }

    if (editPriceInput.value === "" || !Number.isFinite(price) || price <= 0) {
        editFormMessage.textContent = "Please enter a price greater than zero.";
        editPriceInput.focus();
        return;
    }

    // Duplicate name check — allow the same name as the item being edited
    const duplicate = products.some(function (p) {
        return p.id !== editingProduct.id &&
               p.name.toLowerCase() === name.toLowerCase();
    });
    if (duplicate) {
        editFormMessage.textContent = "Another wishlist item already has this name.";
        editNameInput.focus();
        return;
    }

    // --- Apply changes in-place ---
    editingProduct.name       = name;
    editingProduct.url        = parsedUrl.href;
    editingProduct.price      = price;
    editingProduct.category   = category;
    editingProduct.priority   = priority;
    editingProduct.notes      = notes;
    editingProduct.targetDate = targetDate;
    if (editSavedAmountInput) {
        editingProduct.savedAmount = Math.max(0, Number(editSavedAmountInput.value) || 0);
    }

    saveState();
    render();
    closeEditModal();
    showAppMessage(`"${name}" was updated.`);
});


// ------------------------------------------
// BATCH 3-B: UNDO REMOVE
// ------------------------------------------

// Stores the last removed product and its original position for undo.
let undoProduct  = null;
let undoIndex    = -1;
let undoTimer    = null;

function removeProductWithUndo(productId, productName) {

    // Find the index before removing
    const index = products.findIndex(function (p) { return p.id === productId; });
    if (index === -1) { return; }

    // Stash for undo
    undoProduct = products[index];
    undoIndex   = index;

    // Remove from array
    products.splice(index, 1);
    // Also clear it from the renderedCardIds so it can animate back in
    renderedCardIds.delete(productId);

    saveState();
    render();

    // Show app message with an Undo button
    // We clear the message bar text and append two child nodes safely.
    clearTimeout(undoTimer);
    appMessage.textContent = "";

    const msgText = document.createElement("span");
    msgText.textContent = `"${productName}" removed. `;

    const undoBtn = document.createElement("button");
    undoBtn.className = "undo-button";
    undoBtn.textContent = "Undo";
    undoBtn.type = "button";
    undoBtn.setAttribute("aria-label", `Undo removal of ${productName}`);
    undoBtn.addEventListener("click", function () {
        if (undoProduct) {
            // Re-insert at original position
            products.splice(undoIndex, 0, undoProduct);
            undoProduct = null;
            undoIndex   = -1;
            clearTimeout(undoTimer);
            saveState();
            render();
            showAppMessage(`"${productName}" restored.`);
        }
    });

    appMessage.append(msgText, undoBtn);
    appMessage.classList.add("is-visible");
    // pointer-events: none is on .app-message by default; override while visible
    appMessage.style.pointerEvents = "auto";

    undoTimer = setTimeout(function () {
        appMessage.classList.remove("is-visible");
        appMessage.style.pointerEvents = "";
        undoProduct = null;
        undoIndex   = -1;
    }, 5000);
}


// ------------------------------------------
// BATCH 3-C: EXPORT & IMPORT
// ------------------------------------------

function exportData() {
    const state = JSON.stringify({ products: products, monthlyBudget: monthlyBudget }, null, 2);
    const blob  = new Blob([state], { type: "application/json" });
    const url   = URL.createObjectURL(blob);

    const link  = document.createElement("a");
    link.href   = url;
    link.download = "my-wishlist.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showAppMessage("Wishlist exported as my-wishlist.json.");
}

function importData(file) {

    if (!file) { return; }

    const reader = new FileReader();

    reader.addEventListener("load", function () {

        let state;
        try {
            state = JSON.parse(reader.result);
        } catch {
            showAppMessage("Import failed: file is not valid JSON.");
            return;
        }

        // Run through the same validation as readSavedState
        if (!state || !Array.isArray(state.products)) {
            showAppMessage("Import failed: missing products list.");
            return;
        }

        if (
            Number.isFinite(state.monthlyBudget) &&
            state.monthlyBudget > 0
        ) {
            monthlyBudget = state.monthlyBudget;
        }

        const imported = state.products
            .filter(function (product) {
                return (
                    product &&
                    typeof product.name === "string" && product.name.trim() !== "" &&
                    typeof product.url  === "string" &&
                    Number.isFinite(product.price)  && product.price > 0
                );
            })
            .map(function (product, index) {
                return {
                    id:         product.id || `imported-${Date.now()}-${index}`,
                    name:       product.name,
                    url:        product.url,
                    price:      product.price,
                    category:   categories.some(function (c) { return c.value === product.category; })
                                    ? product.category : "other",
                    priority:   ["High", "Medium", "Low"].includes(product.priority)
                                    ? product.priority : "Medium",
                    notes:      typeof product.notes === "string" ? product.notes : "",
                    targetDate: typeof product.targetDate === "string" ? product.targetDate : "",
                    purchased:  product.purchased === true,
                    purchasedAt: Number.isFinite(product.purchasedAt) ? product.purchasedAt : null,
                    createdAt:  Number.isFinite(product.createdAt) ? product.createdAt : Date.now(),
                    savedAmount: Number.isFinite(product.savedAmount) && product.savedAmount >= 0
                                     ? product.savedAmount : 0
                };
            });

        if (imported.length === 0) {
            showAppMessage("Import failed: no valid products found in file.");
            return;
        }

        // Replace current data and persist
        products = imported;
        renderedCardIds.clear();
        saveState();
        render();
        showAppMessage(`Imported ${imported.length} product${imported.length === 1 ? "" : "s"} successfully.`);
    });

    reader.addEventListener("error", function () {
        showAppMessage("Import failed: could not read the file.");
    });

    reader.readAsText(file);
}

if (exportDataButton) {
    exportDataButton.addEventListener("click", exportData);
}

if (importDataButton && importFileInput) {
    importDataButton.addEventListener("click", function () {
        importFileInput.value = ""; // allow re-importing same file
        importFileInput.click();
    });
    importFileInput.addEventListener("change", function () {
        importData(importFileInput.files[0]);
    });
}


// ------------------------------------------
// 27. START APPLICATION
// ------------------------------------------

chartCategory.addEventListener(
    "change",
    renderChart
);

for (const button of chartRangeButtons) {
    button.addEventListener("click", function () {
        activeChartRange = button.dataset.range;

        for (const rangeButton of chartRangeButtons) {
            const isActive = rangeButton === button;
            rangeButton.classList.toggle("is-active", isActive);
            rangeButton.setAttribute("aria-pressed", String(isActive));
        }

        renderChart();
    });
}

loadSampleButton.addEventListener(
    "click",
    loadSampleData
);


// Remove sample data
const removeSampleButton = document.querySelector("#remove-sample-data");

function removeSampleData() {
    const before = products.length;
    products = products.filter(function (p) {
        return !String(p.id).startsWith("sample-");
    });
    const removed = before - products.length;
    if (removed === 0) {
        showAppMessage("No sample data found.");
        return;
    }
    // Clear removed IDs from the animation tracker
    renderedCardIds.clear();
    saveState();
    render();
    showAppMessage(
        `${removed} sample item${removed === 1 ? "" : "s"} removed.`
    );
}

if (removeSampleButton) {
    removeSampleButton.addEventListener("click", removeSampleData);
}

loadTheme();
readSavedState();

render();
