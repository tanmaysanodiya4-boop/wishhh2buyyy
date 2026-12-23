// ==========================================
// PERSONAL WISHLIST & BUDGET TRACKER
// ==========================================

// Supabase project (Project Settings > API Keys). The publishable key is meant
// to be public; never put a secret or service_role key here.
const SUPABASE_URL = "https://euyvkdefqpusppdytywc.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_UnSapNa39cVnWIdwLXO32A_oDYQ0AcV";

// The live address of this site. QR codes and share links always open here.
const PUBLIC_SITE_URL = "https://wishh2buyyy.vercel.app/";

const WORK_DAYS_PER_MONTH = 22;
const WORK_HOURS_PER_DAY = 8;
const WORK_HOURS_PER_MONTH = WORK_DAYS_PER_MONTH * WORK_HOURS_PER_DAY;
const MAX_PLAN_MONTHS = 12;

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
const productTargetPriceInput = document.querySelector("#product-target-price");
const productCoolOffInput = document.querySelector("#product-cool-off");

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
let incomeForm = null;
let monthlyIncomeInput = null;

const categorySummary = document.querySelector("#category-summary");
const monthlySummaryContent = document.querySelector("#monthly-summary-content");
const skippedSummary = document.querySelector("#skipped-summary");
const wishlistTab = document.querySelector('.view-tab[data-view="wishlist"]');
const wishlistTabCount = document.querySelector("#wishlist-tab-count");

const compareBar = document.querySelector("#compare-bar");
const compareBarText = document.querySelector("#compare-bar-text");
const compareOpenButton = document.querySelector("#compare-open");
const compareClearButton = document.querySelector("#compare-clear");
const compareModal = document.querySelector("#compare-modal");
const compareModalClose = document.querySelector("#compare-modal-close");
const compareContent = document.querySelector("#compare-content");

const searchInput = document.querySelector("#wishlist-search");
const categoryFilter = document.querySelector("#wishlist-category-filter");
const statusFilter = document.querySelector("#wishlist-status-filter");
const sortSelect = document.querySelector("#wishlist-sort");

const resultCount = document.querySelector("#wishlist-result-count");
const wishlistViewListBtn = document.querySelector("#wishlist-view-list");
const wishlistViewMapBtn = document.querySelector("#wishlist-view-map");
const wishlistMapPurchasedLabel = document.querySelector("#wishlist-map-purchased-label");
const wishlistMapShowPurchased = document.querySelector("#wishlist-map-show-purchased");
const wishlistMapWrap = document.querySelector("#wishlist-map-wrap");
const wishlistGroupControls = document.querySelector("#wishlist-group-controls");
const wishlistGroupToggle = document.querySelector("#wishlist-group-toggle");
const wishlistCollapseAllBtn = document.querySelector("#wishlist-collapse-all");
const wishlistExpandAllBtn = document.querySelector("#wishlist-expand-all");
const mapToggle = document.querySelector("#map-toggle");
const mapView = document.querySelector("#map-view");
const mapPageShowPurchased = document.querySelector("#map-page-show-purchased");
const mapPageResultCount = document.querySelector("#map-page-result-count");
const mapPageWrap = document.querySelector("#map-page-wrap");

const viewTabs = document.querySelectorAll(".view-tab");
const pageViews = document.querySelectorAll(".page-view");
const plannerView = document.querySelector("#planner-view");
const plannerSummary = document.querySelector("#planner-summary");
const plannerLiveStatus = document.querySelector("#planner-live-status");
const plannerContent = document.querySelector("#planner-content");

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
const editTargetPriceInput = document.querySelector("#edit-target-price");
const editCoolOffInput     = document.querySelector("#edit-cool-off");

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

// Calculator elements
const calcToggle       = document.querySelector("#calc-toggle");
const calcPanel        = document.querySelector("#calc-panel");
const calcHeader       = document.querySelector("#calc-header");
const calcMinimize     = document.querySelector("#calc-minimize");
const calcClose        = document.querySelector("#calc-close");
const calcExpression   = document.querySelector("#calc-expression");
const calcDisplay      = document.querySelector("#calc-display");
const calcBudgetLine   = document.querySelector("#calc-budget-line");
const calcUseBudget    = document.querySelector("#calc-use-budget");
const calcHistoryList  = document.querySelector("#calc-history-list");
const calcClearHistory = document.querySelector("#calc-clear-history");
const calcOpButtons    = calcPanel ? calcPanel.querySelectorAll("[data-calc-op]") : [];

// Features menu elements
const featuresToggle   = document.querySelector("#features-toggle");
const featuresMenu     = document.querySelector("#features-menu");
const featuresMenuClose = document.querySelector("#features-menu-close");
const featuresMenuList = document.querySelector("#features-menu-list");


// ------------------------------------------
// 2. APPLICATION DATA
// ------------------------------------------

const storageKey = "my-wishlist-state-v1";
const themeStorageKey = "my-wishlist-theme-v1";
const featuresStorageKey = "my-wishlist-features-v1";

let products = [];
let monthlyBudget = 10000;
let monthlyIncome = 0;
let skippedItems = [];
// Lists such as "My birthday": { id, name, occasion, date }
let lists = [];
let activeListId = "all";
let activeTheme = "dark";
let featureSettings = {};

// Tracks which product IDs have already been rendered at least once.
// Cards only get the fade-up animation the very first time they appear.
const renderedCardIds = new Set();
const renderedPlannerKeys = new Set();

const MAX_PRICE_HISTORY = 50;
const MAX_COMPARE_ITEMS = 3;
const QUICK_SAVE_AMOUNTS = [100, 500];
const DAY_MS = 24 * 60 * 60 * 1000;
const compareIds = new Set();
const expandedPriceIds = new Set();

const MAP_ITEM_NAME_LIMIT = 24;
let activeViewName = "dashboard";
let wishlistViewMode = "list";
let mapShowPurchased = false;
const collapsedMapCategories = new Set();
let shouldAnimateMapOpen = false;
let lastToggledMapCategory = "";
let pendingMapFocusCategory = "";
let listGroupedByCategory = false;
const collapsedListCategories = new Set();
let animatingListGroupKey = "";
let pendingListFocusCategory = "";

function getSafeHttpUrl(rawUrl) {
    if (typeof rawUrl !== "string") {
        return "";
    }

    const trimmed = rawUrl.trim();
    if (trimmed === "") {
        return "";
    }

    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
            return parsed.href;
        }
    } catch {
        return "";
    }

    return "";
}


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
let saveJustFailed = false;
const SAVE_FAILED_TEXT = "Not saved: browser storage is full or blocked.";

// A success message shown right after a failed save must still say so.
function withSaveWarning(message) {
    return saveJustFailed && message !== "" && !message.includes(SAVE_FAILED_TEXT)
        ? `${message.trim()} ${SAVE_FAILED_TEXT} `
        : message;
}

function showAppMessage(rawMessage) {
    const message = withSaveWarning(rawMessage);
    clearTimeout(messageTimer);
    clearTimeout(undoTimer);
    activeUndoAction = null;
    appMessage.style.pointerEvents = "";

    appMessage.textContent = message;

    appMessage.classList.toggle(
        "is-visible",
        message !== ""
    );

    if (message !== "") {
        updateAppMessagePlacement();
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
// 5b. WORK HOURS CALCULATION
// ------------------------------------------

function sanitizeMonthlyIncome(value) {
    return Number.isFinite(value) && value >= 0 ? value : 0;
}

function sanitizePlannedMonth(value) {
    return typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value)
        ? value
        : "";
}

function formatWorkValue(value) {
    const rounded = Math.round((value + Number.EPSILON) * 10) / 10;
    return String(Object.is(rounded, -0) ? 0 : rounded);
}

function getWorkTimeLabel(price) {
    if (
        !isFeatureEnabled("work-hours") ||
        !Number.isFinite(monthlyIncome) ||
        monthlyIncome <= 0 ||
        !Number.isFinite(price) ||
        price <= 0
    ) {
        return "";
    }

    const hourlyRate = monthlyIncome / WORK_HOURS_PER_MONTH;
    if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) {
        return "";
    }

    const workHours = price / hourlyRate;

    if (workHours < 1) {
        const minutes = Math.round(workHours * 60);
        if (minutes < 60) {
            return `≈ ${Math.max(1, minutes)} min of work`;
        }
    }

    if (workHours < WORK_HOURS_PER_DAY) {
        const hoursText = formatWorkValue(workHours);
        const unit = hoursText === "1" ? "hr" : "hrs";
        return `≈ ${hoursText} ${unit} of work`;
    }

    if (workHours < WORK_HOURS_PER_MONTH) {
        const roundedHours = Math.max(WORK_HOURS_PER_DAY, Math.round(workHours));
        const daysText = formatWorkValue(workHours / WORK_HOURS_PER_DAY);
        const hourUnit = roundedHours === 1 ? "hr" : "hrs";
        const dayUnit = daysText === "1" ? "work day" : "work days";
        return `≈ ${roundedHours} ${hourUnit} (${daysText} ${dayUnit})`;
    }

    const monthsText = formatWorkValue(workHours / WORK_HOURS_PER_MONTH);
    const monthUnit = monthsText === "1" ? "month" : "months";
    return `≈ ${monthsText} ${monthUnit} of work`;
}

function getMonthsOfBudgetLabel(amount, lowercase = false) {
    if (!Number.isFinite(amount) || !Number.isFinite(monthlyBudget) || monthlyBudget <= 0) {
        return "";
    }
    const months = Math.ceil(amount / monthlyBudget);
    const prefix = lowercase ? "about" : "About";
    return `${prefix} ${months} month${months === 1 ? "" : "s"} of budget`;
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
                "smartphone",
                "earphone",
                "laptop",
                "macbook",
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
            // Whole words only (so "MacBook" does not match "book"), plural allowed
            const pattern = new RegExp("\\b" + keyword + "(?:s|es)?\\b", "i");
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

function buildStateSnapshot() {
    return {
        products: products,
        monthlyBudget: monthlyBudget,
        monthlyIncome: monthlyIncome,
        skippedItems: skippedItems,
        lists: lists
    };
}

function saveState() {

    try {

        localStorage.setItem(
            storageKey,
            JSON.stringify(buildStateSnapshot())
        );

        saveJustFailed = false;
        showAppMessage("");

    } catch (error) {

        console.error(
            "Unable to save wishlist:",
            error
        );

        saveJustFailed = true;
        showAppMessage(SAVE_FAILED_TEXT);

        // Only messages from the same action carry the warning.
        setTimeout(function () {
            saveJustFailed = false;
        }, 0);
    }

    noteLocalChange();
}


// ------------------------------------------
// 9. LOAD DATA
// ------------------------------------------

function sanitizeTargetDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return "";
    }
    return Number.isNaN(new Date(`${value}T00:00:00`).getTime()) ? "" : value;
}

function sanitizePriceHistory(rawHistory, price, createdAt) {
    const history = (Array.isArray(rawHistory) ? rawHistory : [])
        .filter(function (entry) {
            return (
                entry &&
                Number.isFinite(entry.price) && entry.price > 0 &&
                Number.isFinite(entry.at)
            );
        })
        .map(function (entry) {
            return { price: entry.price, at: entry.at };
        })
        .sort(function (a, b) {
            return a.at - b.at;
        });

    if (history.length === 0) {
        history.push({ price: price, at: createdAt });
    } else if (history[history.length - 1].price !== price) {
        history.push({ price: price, at: Date.now() });
    }

    return history.slice(-MAX_PRICE_HISTORY);
}

function sanitizeProduct(product, index) {
    const createdAt = Number.isFinite(product.createdAt)
        ? product.createdAt
        : Date.now();
    const purchased = product.purchased === true;
    const hasCoolOff =
        !purchased &&
        Number.isFinite(product.coolOffStartedAt) &&
        Number.isFinite(product.coolOffUntil) &&
        product.coolOffUntil > product.coolOffStartedAt;

    return {
        id: product.id ? String(product.id) : `${Date.now()}-${index}`,
        name: product.name,
        url: product.url,
        price: product.price,
        category: getValidatedCategory(product.category),
        priority: ["High", "Medium", "Low"].includes(product.priority)
            ? product.priority
            : "Medium",
        notes: typeof product.notes === "string" ? product.notes : "",
        targetDate: sanitizeTargetDate(product.targetDate),
        purchased: purchased,
        purchasedAt: Number.isFinite(product.purchasedAt)
            ? product.purchasedAt
            : null,
        createdAt: createdAt,
        savedAmount:
            Number.isFinite(product.savedAmount) && product.savedAmount >= 0
                ? product.savedAmount
                : 0,
        plannedMonth: sanitizePlannedMonth(product.plannedMonth),
        // Cooling-off timer (null = no timer)
        coolOffStartedAt: hasCoolOff ? product.coolOffStartedAt : null,
        coolOffUntil: hasCoolOff ? product.coolOffUntil : null,
        // Target price (0 = not set) and price history
        targetPrice:
            Number.isFinite(product.targetPrice) && product.targetPrice > 0
                ? product.targetPrice
                : 0,
        priceHistory: sanitizePriceHistory(
            product.priceHistory,
            product.price,
            createdAt
        ),
        // Picture ("" = none) and the list it belongs to ("" = no list)
        photo: sanitizePhoto(product.photo),
        listId: sanitizeListId(product.listId)
    };
}

function sanitizeProducts(rawProducts) {
    const usedIds = new Set();

    return rawProducts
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
            const clean = sanitizeProduct(product, index);
            const baseId = clean.id;
            let copy = 2;
            while (usedIds.has(clean.id)) {
                clean.id = `${baseId}-${copy}`;
                copy += 1;
            }
            usedIds.add(clean.id);
            return clean;
        });
}

function sanitizeSkippedItems(rawItems) {
    return (Array.isArray(rawItems) ? rawItems : [])
        .filter(function (item) {
            return (
                item &&
                typeof item.name === "string" &&
                Number.isFinite(item.price) && item.price > 0
            );
        })
        .map(function (item, index) {
            return {
                id: item.id ? String(item.id) : `skipped-${index}`,
                name: item.name,
                price: item.price,
                skippedAt: Number.isFinite(item.skippedAt)
                    ? item.skippedAt
                    : Date.now()
            };
        });
}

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

        monthlyIncome = sanitizeMonthlyIncome(state.monthlyIncome);


        // Restore products

        // Every field is validated and given a default in sanitizeProduct()

        products = sanitizeProducts(state.products);
        skippedItems = sanitizeSkippedItems(state.skippedItems);
        lists = sanitizeLists(state.lists);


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
    if (viewName === "planner" && !isFeatureEnabled("planner-tab")) {
        viewName = "dashboard";
    }

    const previousView = activeViewName;
    activeViewName = viewName;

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

        if (isActive) {
            tab.setAttribute("aria-current", "page");
        } else {
            tab.removeAttribute("aria-current");
        }
    }

    if (mapToggle) {
        const isMapTab = viewName === "map";
        mapToggle.classList.toggle("is-active", isMapTab);
        mapToggle.setAttribute("aria-pressed", String(isMapTab));
        if (isMapTab) {
            mapToggle.setAttribute("aria-current", "page");
        } else {
            mapToggle.removeAttribute("aria-current");
        }
    }


    for (const view of pageViews) {

        view.hidden =
            view.id !== `${viewName}-view`;
    }

    if (viewName === "dashboard") {
        // The chart measures its container, so draw it once the view is visible
        renderChart();
    } else if (viewName === "planner") {
        renderPlanner();
    } else if (viewName === "map") {
        if (previousView !== "map") {
            shouldAnimateMapOpen = true;
        }
        renderMapPage();
    }

    renderCompareBar();
}


const viewOrder = ["dashboard", "wishlist", "planner", "map"];

// Changes page with a smooth directional transition where the browser
// supports it. Use showView() directly when code must run right after it.
function navigateTo(viewName, update) {
    const isNewView = viewName !== activeViewName;
    const run = function () {
        update();
        if (isNewView) {
            window.scrollTo(0, 0);
        }
    };

    if (
        !isNewView ||
        !document.startViewTransition ||
        document.hidden ||
        prefersReducedMotion()
    ) {
        run();
        return;
    }

    document.documentElement.dataset.navDirection =
        viewOrder.indexOf(viewName) > viewOrder.indexOf(activeViewName)
            ? "forward"
            : "back";

    const transition = document.startViewTransition(run);
    // A skipped transition (fast clicking) rejects these; the view still changes.
    const ignore = function () {};
    transition.ready.catch(ignore);
    transition.finished.catch(ignore);
}


// ------------------------------------------
// 11. CALCULATE MONTHLY SPENDING
// ------------------------------------------

function getMonthSpent(year, month) {

    return products.reduce(
        function (total, product) {

            if (
                !product.purchased ||
                !Number.isFinite(product.purchasedAt) ||
                !Number.isFinite(product.price)
            ) {

                return total;
            }


            const purchasedDate =
                new Date(product.purchasedAt);


            if (Number.isNaN(purchasedDate.getTime())) {
                return total;
            }


            const sameMonth =
                purchasedDate.getFullYear() === year &&
                purchasedDate.getMonth() === month;


            if (sameMonth) {
                return total + product.price;
            }


            return total;

        },
        0
    );
}


function getCurrentMonthSpent() {

    const currentDate = new Date();

    return getMonthSpent(
        currentDate.getFullYear(),
        currentDate.getMonth()
    );
}


function formatMonthYearLabel(date) {

    return date.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });
}


function renderMonthlySummary() {

    if (!monthlySummaryContent) {
        return;
    }

    monthlySummaryContent.textContent = "";

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const prevDate = new Date(currentYear, currentMonth - 1, 1);

    const currentSpent = getMonthSpent(currentYear, currentMonth);
    const lastMonthSpent = getMonthSpent(
        prevDate.getFullYear(),
        prevDate.getMonth()
    );
    const hasBudget = Number.isFinite(monthlyBudget) && monthlyBudget > 0;

    const currentBlock = document.createElement("div");
    currentBlock.className = "monthly-summary-block";

    const currentRow = document.createElement("div");
    currentRow.className = "monthly-summary-row";

    const currentLabel = document.createElement("span");
    currentLabel.className = "monthly-summary-label";
    currentLabel.textContent =
        "This month (" + formatMonthYearLabel(now) + ")";

    const currentValue = document.createElement("span");
    currentValue.className = "monthly-summary-value";
    currentValue.textContent = hasBudget
        ? formatRupees(currentSpent) + " of " + formatRupees(monthlyBudget)
        : formatRupees(currentSpent) + " spent";

    if (hasBudget && currentSpent > monthlyBudget) {
        currentValue.classList.add("is-over-budget");
    }

    currentRow.appendChild(currentLabel);
    currentRow.appendChild(currentValue);
    currentBlock.appendChild(currentRow);

    const statusText = document.createElement("p");
    statusText.className = "monthly-summary-status";

    if (hasBudget) {
        const usedPercent = Math.round((currentSpent / monthlyBudget) * 100);
        const isOverBudget = currentSpent > monthlyBudget;
        const barPercent = Math.min(
            Math.max((currentSpent / monthlyBudget) * 100, 0),
            100
        );
        const ariaPercent = Math.min(Math.max(usedPercent, 0), 100);

        statusText.textContent = isOverBudget
            ? usedPercent + "% of monthly budget used (over budget by " +
                formatRupees(currentSpent - monthlyBudget) + ")"
            : usedPercent + "% of monthly budget used";

        if (isOverBudget) {
            statusText.classList.add("is-over-budget");
        }

        currentBlock.appendChild(statusText);

        const track = document.createElement("div");
        track.className = "summary-progress-track";
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-label", "This month spending progress");
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", "100");
        track.setAttribute("aria-valuenow", String(ariaPercent));
        track.setAttribute(
            "aria-valuetext",
            usedPercent + "% of monthly budget used" +
                (isOverBudget ? " (over budget)" : "")
        );

        const fill = document.createElement("div");
        fill.className = "summary-progress-fill";
        if (isOverBudget) {
            fill.classList.add("is-over-budget");
        }
        fill.style.width = barPercent + "%";

        track.appendChild(fill);
        currentBlock.appendChild(track);
    } else {
        statusText.textContent = "Set a monthly budget to see progress";
        currentBlock.appendChild(statusText);
    }

    const comparisonBlock = document.createElement("div");
    comparisonBlock.className = "monthly-summary-block monthly-summary-comparison";

    const comparisonRow = document.createElement("div");
    comparisonRow.className = "monthly-summary-row";

    const lastLabel = document.createElement("span");
    lastLabel.className = "monthly-summary-label";
    lastLabel.textContent =
        "Last month (" + formatMonthYearLabel(prevDate) + ")";

    const lastValue = document.createElement("span");
    lastValue.className = "monthly-summary-value";
    if (hasBudget && lastMonthSpent > 0) {
        const lastUsedPercent = Math.round(
            (lastMonthSpent / monthlyBudget) * 100
        );
        lastValue.textContent =
            formatRupees(lastMonthSpent) +
            " (" + lastUsedPercent + "% of current budget)";
    } else {
        lastValue.textContent = formatRupees(lastMonthSpent);
    }

    comparisonRow.appendChild(lastLabel);
    comparisonRow.appendChild(lastValue);
    comparisonBlock.appendChild(comparisonRow);

    const diffText = document.createElement("p");
    diffText.className = "monthly-summary-diff";

    if (currentSpent === 0 && lastMonthSpent === 0) {
        diffText.textContent = "No purchases yet";
    } else if (lastMonthSpent === 0) {
        diffText.textContent = "No purchases last month";
    } else {
        const diff = currentSpent - lastMonthSpent;
        if (diff === 0) {
            diffText.textContent = "Same as last month (0% change)";
        } else if (diff > 0) {
            const changePercent = Math.round((diff / lastMonthSpent) * 100);
            diffText.textContent =
                formatRupees(diff) +
                " more than last month (up " + changePercent + "%)";
        } else {
            const absDiff = Math.abs(diff);
            const changePercent = Math.round(
                (absDiff / lastMonthSpent) * 100
            );
            diffText.textContent =
                formatRupees(absDiff) +
                " less than last month (down " + changePercent + "%)";
        }
    }

    comparisonBlock.appendChild(diffText);

    const noteText = document.createElement("p");
    noteText.className = "monthly-summary-note";
    noteText.textContent =
        "Last month's percentage is measured against your current monthly budget, because budget history is not saved.";
    comparisonBlock.appendChild(noteText);

    monthlySummaryContent.appendChild(currentBlock);
    monthlySummaryContent.appendChild(comparisonBlock);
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

function getRemainingBudget() {

    return monthlyBudget - getCurrentMonthSpent();
}


function renderDashboard() {

    const spent =
        getCurrentMonthSpent();


    const wishlistTotal =
        getWishlistValue();


    const remaining =
        getRemainingBudget();


    const progress =
        monthlyBudget > 0
            ? (spent / monthlyBudget) * 100
            : 0;


    // --------------------------
    // Main dashboard values
    // --------------------------

    setAnimatedMoney(monthlyBudgetDisplay, monthlyBudget);


    setAnimatedMoney(totalSpentDisplay, spent);


    setAnimatedMoney(remainingBudgetDisplay, remaining);


    setAnimatedMoney(wishlistValue, wishlistTotal);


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

    if (monthlyIncomeInput) {
        monthlyIncomeInput.value =
            monthlyIncome > 0
                ? String(monthlyIncome)
                : "";
    }


    // --------------------------
    // Budget warning
    // --------------------------

    renderBudgetWarning(progress);


    // --------------------------
    // Buy next suggestion
    // --------------------------

    renderBuyNext(remaining);


    // --------------------------
    // Monthly summary
    // --------------------------

    renderMonthlySummary();


    // --------------------------
    // Category summary
    // --------------------------

    renderCategorySummary();


    // --------------------------
    // Skipped items and wishlist count
    // --------------------------

    renderSkippedSummary();
    renderWishlistTabCount();


    // --------------------------
    // Calculator budget comparison line
    // --------------------------

    updateCalcBudgetLine();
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

// What is still to pay after the money already saved for the item.
function getAmountLeft(product) {
    return Math.max(0, product.price - (product.savedAmount || 0));
}

function getBudgetFit(product, remainingBudget) {
    const left = getAmountLeft(product);

    if (left === 0) {
        return { fits: true, label: "Ready to buy" };
    }
    if (left <= remainingBudget) {
        return { fits: true, label: "Fits this month" };
    }
    return {
        fits: false,
        label: `${formatRupees(left - remainingBudget)} over budget`
    };
}

function renderBuyNext(remaining) {

    const panel = document.querySelector("#buy-next-content");
    if (!panel) { return; }

    panel.textContent = "";

    // Only consider unpurchased products
    const unpurchased = products.filter(function (p) { return !p.purchased; });

    // Items still cooling off are not suggested yet
    const wanted = unpurchased.filter(function (p) {
        return getCoolOffStatus(p) !== "active";
    });
    lastActiveCoolOffCount = unpurchased.length - wanted.length;

    if (wanted.length === 0) {
        const msg = document.createElement("p");
        msg.className = "muted-copy";
        msg.textContent = products.length === 0
            ? "Add a product to get a suggestion."
            : unpurchased.length > 0
                ? "Everything you want is still cooling off. Check back when a timer ends."
                : "Everything on your wishlist is purchased.";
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
    const fits = sorted.find(function (p) { return getBudgetFit(p, remaining).fits; });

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
        const leftToPay = getAmountLeft(fits);
        tip.textContent = leftToPay === 0
            ? "Fully saved. Ready to buy."
            : fits.savedAmount > 0
                ? `${formatRupees(leftToPay)} left to pay fits your remaining budget this month.`
                : "Fits your remaining budget this month.";

        row.append(nameEl, priceEl);
        panel.append(row, badge, tip);

    } else {
        // Nothing fits — show the closest item (smallest gap to budget)
        const closest = sorted.reduce(function (best, p) {
            return getAmountLeft(p) < getAmountLeft(best) ? p : best;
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

        const shortfall = getAmountLeft(closest) - remaining;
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

function getValidatedCategory(value) {
    return categories.some(function (category) {
        return category.value === value;
    })
        ? value
        : "other";
}

function openCategoryInWishlist(categoryValue) {
    const safeCategory = getValidatedCategory(categoryValue);

    if (searchInput) {
        searchInput.value = "";
    }
    if (categoryFilter) {
        categoryFilter.value = safeCategory;
    }
    if (statusFilter) {
        statusFilter.value = "wanted";
    }
    activeListId = "all";

    renderWishlist();
    showView("wishlist");

    if (categoryFilter) {
        categoryFilter.focus({ preventScroll: true });
    }
}

function renderCategorySummary() {

    const categoryTotals =
        new Map();


    for (const product of products) {

        if (product.purchased) {
            continue;
        }

        const safeCategory = getValidatedCategory(product.category);

        const existing =
            categoryTotals.get(safeCategory) ||
            {
                count: 0,
                value: 0
            };


        existing.count += 1;

        existing.value += product.price;


        categoryTotals.set(
            safeCategory,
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

        const categoryLabel = getCategoryLabel(category.value);
        const totalText = formatRupees(totals.value);
        const itemWord = totals.count === 1 ? "item" : "items";

        const row =
            document.createElement("button");


        const label =
            document.createElement("span");


        const value =
            document.createElement("strong");


        row.type = "button";

        row.className =
            "category-summary-row";

        row.setAttribute(
            "aria-label",
            `${categoryLabel}, ${totals.count} ${itemWord}, total ${totalText}. Open in Wishlist.`
        );


        label.textContent =
            `${categoryLabel} (${totals.count})`;


        value.textContent =
            totalText;


        row.append(
            label,
            value
        );

        row.addEventListener("click", function () {
            navigateTo("wishlist", function () {
                playCategoryScene(category.value);
                openCategoryInWishlist(category.value);
            });
        });


        categorySummary.append(row);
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
                matchesStatus &&
                isInActiveList(product)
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

function groupProductsByCategory(productList) {
    const grouped = new Map();

    for (const product of productList) {
        const rawCat = typeof product.category === "string"
            ? product.category.trim()
            : "";
        const key = rawCat === "" ? "uncategorized" : rawCat;
        const label = key === "uncategorized"
            ? "Uncategorized"
            : getCategoryLabel(key);
        if (!grouped.has(key)) {
            grouped.set(key, {
                key: key,
                label: label,
                items: []
            });
        }
        grouped.get(key).items.push(product);
    }

    const orderedGroups = [];
    for (const category of categories) {
        if (grouped.has(category.value)) {
            orderedGroups.push(grouped.get(category.value));
            grouped.delete(category.value);
        }
    }
    for (const remainingGroup of grouped.values()) {
        orderedGroups.push(remainingGroup);
    }

    return orderedGroups;
}


function createGroupChevronSvg() {
    const chevron = createSvgElement("svg", {
        class: "wishlist-group-chevron",
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        "aria-hidden": "true"
    });
    chevron.append(
        createSvgElement("path", {
            d: "M4 6l4 4 4-4",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
        })
    );
    return chevron;
}


function syncWishlistViewControls() {
    const isMap = wishlistViewMode === "map";

    if (wishlistViewListBtn) {
        wishlistViewListBtn.classList.toggle("is-active", !isMap);
        wishlistViewListBtn.setAttribute("aria-pressed", String(!isMap));
    }

    if (wishlistViewMapBtn) {
        wishlistViewMapBtn.classList.toggle("is-active", isMap);
        wishlistViewMapBtn.setAttribute("aria-pressed", String(isMap));
    }

    if (wishlistGroupControls) {
        wishlistGroupControls.hidden = isMap;
    }

    if (wishlistGroupToggle) {
        wishlistGroupToggle.classList.toggle("is-active", listGroupedByCategory);
        wishlistGroupToggle.setAttribute("aria-pressed", String(listGroupedByCategory));
    }

    if (wishlistCollapseAllBtn) {
        wishlistCollapseAllBtn.hidden = isMap || !listGroupedByCategory;
    }

    if (wishlistExpandAllBtn) {
        wishlistExpandAllBtn.hidden = isMap || !listGroupedByCategory;
    }

    if (wishlistMapPurchasedLabel) {
        wishlistMapPurchasedLabel.hidden = !isMap;
    }

    if (wishlistMapShowPurchased) {
        wishlistMapShowPurchased.checked = mapShowPurchased;
    }

    if (wishlistItems) {
        wishlistItems.hidden = isMap;
    }

    if (wishlistMapWrap) {
        wishlistMapWrap.hidden = !isMap;
    }
}


// Re-renders the list, then glides cards to their new places and
// gives keyboard focus back to the control that was being used.
function renderWishlist() {
    const previousRects = getCardRects();
    const focused = getFocusedCardControl();

    pruneCardSelections();
    renderWishlistContent();
    renderCompareBar();

    animateCardMoves(previousRects);
    restoreFocusedCardControl(focused);
}

function getCardRects() {
    const rects = new Map();
    for (const card of wishlistItems.querySelectorAll(".wishlist-card")) {
        const rect = card.getBoundingClientRect();
        if (rect.width > 0) {
            rects.set(card.dataset.cardId, rect);
        }
    }
    return rects;
}

function animateCardMoves(previousRects) {
    if (previousRects.size === 0 || prefersReducedMotion()) {
        return;
    }

    for (const card of wishlistItems.querySelectorAll(".wishlist-card")) {
        const rect = card.getBoundingClientRect();
        const before = previousRects.get(card.dataset.cardId);

        if (!before) {
            if (isRectOnScreen(rect) && !card.classList.contains("is-new")) {
                card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease" });
            }
            continue;
        }

        const moveX = before.left - rect.left;
        const moveY = before.top - rect.top;
        if (
            (Math.abs(moveX) < 1 && Math.abs(moveY) < 1) ||
            (!isRectOnScreen(before) && !isRectOnScreen(rect))
        ) {
            continue;
        }

        card.animate(
            [
                { transform: `translate(${moveX}px, ${moveY}px)` },
                { transform: "none" }
            ],
            { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
    }
}

function getFocusedCardControl() {
    const active = document.activeElement;
    const card = active && active.closest(".wishlist-card");
    return card && active.dataset.focusKey
        ? { cardId: card.dataset.cardId, key: active.dataset.focusKey }
        : null;
}

function findCard(productId) {
    for (const card of wishlistItems.querySelectorAll(".wishlist-card")) {
        if (card.dataset.cardId === productId) {
            return card;
        }
    }
    return null;
}

function restoreFocusedCardControl(focused) {
    const card = focused && findCard(focused.cardId);
    if (!card) {
        return;
    }
    const control =
        card.querySelector(`[data-focus-key="${focused.key}"]`) ||
        card.querySelector('[data-focus-key="edit"]');
    control.focus({ preventScroll: true });
}

function pruneCardSelections() {
    const wantedIds = new Set();
    const allIds = new Set();
    for (const product of products) {
        allIds.add(product.id);
        if (!product.purchased) {
            wantedIds.add(product.id);
        }
    }
    for (const id of [...compareIds]) {
        if (!wantedIds.has(id)) {
            compareIds.delete(id);
        }
    }
    for (const id of [...expandedPriceIds]) {
        if (!allIds.has(id)) {
            expandedPriceIds.delete(id);
        }
    }
}

function renderWishlistContent() {

    renderLists();
    syncWishlistViewControls();

    if (wishlistViewMode === "map") {
        renderWishlistMap();
        return;
    }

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


    const remainingBudget = getRemainingBudget();
    const expandAnimKey = animatingListGroupKey;
    animatingListGroupKey = "";
    const focusGroupKey = pendingListFocusCategory;
    pendingListFocusCategory = "";

    if (!listGroupedByCategory) {
        for (const product of visibleProducts) {
            wishlistItems.append(
                createWishlistCardElement(product, remainingBudget)
            );
        }
        return;
    }

    const groups = groupProductsByCategory(visibleProducts);
    const isSearchActive = searchInput.value.trim() !== "";

    for (const group of groups) {
        const isCollapsed =
            !isSearchActive &&
            collapsedListCategories.has(group.key);
        const safeKey = group.key.replace(/[^a-z0-9_-]/gi, "-");
        const panelId = `wishlist-group-panel-${safeKey}`;

        const section = document.createElement("section");
        section.className =
            `wishlist-category-group${isCollapsed ? " is-collapsed" : ""}`;
        section.dataset.categoryKey = group.key;

        const headerBtn = document.createElement("button");
        headerBtn.type = "button";
        headerBtn.className = "wishlist-group-header";
        headerBtn.dataset.categoryKey = group.key;
        headerBtn.setAttribute("aria-expanded", String(!isCollapsed));
        headerBtn.setAttribute("aria-controls", panelId);

        const titleWrap = document.createElement("span");
        titleWrap.className = "wishlist-group-title-wrap";

        const labelEl = document.createElement("span");
        labelEl.className = "wishlist-group-name";
        labelEl.textContent = group.label;

        const countEl = document.createElement("span");
        countEl.className = "wishlist-group-count";
        countEl.textContent = `(${group.items.length})`;

        titleWrap.append(labelEl, countEl);
        headerBtn.append(titleWrap, createGroupChevronSvg());

        headerBtn.addEventListener("click", function () {
            if (isSearchActive) {
                collapsedListCategories.add(group.key);
            } else if (collapsedListCategories.has(group.key)) {
                collapsedListCategories.delete(group.key);
                animatingListGroupKey = group.key;
            } else {
                collapsedListCategories.add(group.key);
            }
            pendingListFocusCategory = group.key;
            renderWishlist();
        });

        const panel = document.createElement("div");
        panel.id = panelId;
        panel.className =
            `wishlist-group-panel${!isCollapsed && expandAnimKey === group.key ? " is-expanding" : ""}`;
        panel.hidden = isCollapsed;

        if (!isCollapsed) {
            for (const product of group.items) {
                panel.append(
                    createWishlistCardElement(product, remainingBudget)
                );
            }
        }

        section.append(headerBtn, panel);
        wishlistItems.append(section);
    }

    if (focusGroupKey !== "") {
        for (const header of wishlistItems.querySelectorAll(".wishlist-group-header")) {
            if (header.dataset.categoryKey === focusGroupKey) {
                header.focus({ preventScroll: true });
                break;
            }
        }
    }
}


function createWishlistCardElement(product, remainingBudget) {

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


        const priceWrap =
            document.createElement("div");

        priceWrap.className =
            "wishlist-card-price-wrap";
        priceWrap.dataset.productId =
            product.id;

        const price = createCardPriceElement(product);

        const workTime =
            document.createElement("p");


        const priority =
            document.createElement("span");


        const categorySelect =
            document.createElement("select");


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

        card.dataset.cardId = product.id;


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

        const workTimeLabel = getWorkTimeLabel(product.price);
        workTime.className = "wishlist-card-work-time";
        workTime.dataset.price = String(product.price);
        workTime.textContent = workTimeLabel;
        workTime.hidden = workTimeLabel === "";


        // ----------------------------------
        // BADGES (priority, budget fit, target price)
        // ----------------------------------

        const badges = document.createElement("div");
        badges.className = "wishlist-card-badges";
        badges.append(priority);

        const extras = document.createElement("div");
        extras.className = "wishlist-card-extras";

        // Only show planning help on items not yet purchased
        if (!product.purchased) {

            const fit = getBudgetFit(product, remainingBudget);
            const affordBadge = document.createElement("span");
            affordBadge.className =
                `afford-badge ${fit.fits ? "afford-fits" : "afford-over"}`;
            affordBadge.textContent = fit.label;
            badges.append(affordBadge);

            if (product.targetPrice > 0) {
                badges.append(createTargetPriceBadge(product));
            }

            // "About N months" note for items that cost more than the monthly budget
            const amountLeft = getAmountLeft(product);
            if (amountLeft > monthlyBudget && monthlyBudget > 0) {
                const monthsNote = document.createElement("p");
                monthsNote.className = "months-note";
                monthsNote.textContent = getMonthsOfBudgetLabel(amountLeft, false);
                extras.append(monthsNote);
            }

            const coolOff = createCoolOffElement(product);
            if (coolOff) {
                extras.append(coolOff);
            }

            extras.append(createSavingsElement(product));
        }

        if (expandedPriceIds.has(product.id)) {
            extras.append(createPricePanel(product));
        }


        // ----------------------------------
        // CATEGORY SELECT
        // ----------------------------------

        categorySelect.className =
            "wishlist-category";

        categorySelect.dataset.focusKey =
            "category";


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

        const safeUrl =
            getSafeHttpUrl(product.url);

        let linkElement;

        if (safeUrl) {
            const link =
                document.createElement("a");

            link.href =
                safeUrl;

            link.textContent =
                "View product";

            link.target =
                "_blank";

            link.rel =
                "noopener noreferrer";

            linkElement = link;
        } else {
            const noLink =
                document.createElement("span");

            noLink.className =
                "wishlist-card-no-link";

            noLink.textContent =
                "No link";

            linkElement = noLink;
        }


        // ----------------------------------
        // PURCHASE BUTTON
        // ----------------------------------

        purchaseButton.type =
            "button";


        purchaseButton.className =
            `secondary-button wishlist-purchase-btn${product.purchased ? "" : " is-main-action"}`;

        purchaseButton.dataset.productId =
            product.id;


        purchaseButton.textContent =
            product.purchased
                ? "Mark as wanted"
                : getCoolOffStatus(product) === "active"
                    ? "Buy anyway"
                    : "Mark purchased";


        purchaseButton.addEventListener(
            "click",
            function () {

                const wasPurchased = product.purchased;
                const beforeCard = purchaseButton.closest(".wishlist-card");
                const beforeRect = beforeCard
                    ? beforeCard.getBoundingClientRect()
                    : null;

                product.purchased =
                    !product.purchased;


                product.purchasedAt =
                    product.purchased
                        ? Date.now()
                        : null;

                product.coolOffStartedAt = null;
                product.coolOffUntil = null;


                saveState();

                renderDashboard();

                renderWishlist();

                renderChart();

                const rebuiltButton = findVisiblePurchaseButton(product.id);
                if (rebuiltButton) {
                    rebuiltButton.focus({ preventScroll: true });
                } else if (statusFilter) {
                    statusFilter.focus({ preventScroll: true });
                }

                if (!wasPurchased && product.purchased) {
                    const targetRect = resolvePurchaseStampRect(beforeRect, rebuiltButton);
                    showPurchaseStamp(targetRect);
                }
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
            badges,
            notes
        );


        actions.className =
            "wishlist-card-actions";


        // Edit button (Batch 3)
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "secondary-button";
        editButton.textContent = "Edit";
        editButton.dataset.focusKey = "edit";
        editButton.setAttribute("aria-label", `Edit ${product.name}`);
        editButton.addEventListener("click", function () {
            openEditModal(product);
        });

        actions.append(
            editButton,
            removeButton,
            purchaseButton
        );


        const tools = document.createElement("div");
        tools.className = "wishlist-card-tools";
        tools.append(
            categorySelect,
            createPriceToggle(product)
        );
        if (!product.purchased) {
            tools.append(createCompareToggle(product));
        }
        tools.append(linkElement);


        priceWrap.append(price);
        const priceTrend = createPriceTrend(product);
        if (priceTrend) {
            priceWrap.append(priceTrend);
        }
        priceWrap.append(workTime);

        addProductPhoto(card, product.photo);
        card.append(
            createCategoryIcon(product.category),
            details,
            priceWrap,
            extras,
            tools,
            actions
        );

        return card;
}


function createMapIconSvg() {
    const mapSvg = createSvgElement("svg", {
        width: "18",
        height: "18",
        viewBox: "0 0 20 20",
        "aria-hidden": "true"
    });
    mapSvg.append(
        createSvgElement("circle", {
            cx: "5.5",
            cy: "5",
            r: "2.2",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.7"
        }),
        createSvgElement("circle", {
            cx: "14.5",
            cy: "5",
            r: "2.2",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.7"
        }),
        createSvgElement("circle", {
            cx: "10",
            cy: "15",
            r: "2.2",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.7"
        }),
        createSvgElement("path", {
            d: "M5.5 7.2V8.4A1.6 1.6 0 0 0 7.1 10H12.9A1.6 1.6 0 0 0 14.5 8.4V7.2",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.7",
            "stroke-linecap": "round"
        }),
        createSvgElement("line", {
            x1: "10",
            y1: "10",
            x2: "10",
            y2: "12.8",
            stroke: "currentColor",
            "stroke-width": "1.7",
            "stroke-linecap": "round"
        })
    );
    return mapSvg;
}

function initWishlistViewIcons() {
    if (wishlistViewListBtn) {
        const listSvg = createSvgElement("svg", {
            width: "18",
            height: "18",
            viewBox: "0 0 20 20",
            "aria-hidden": "true"
        });
        for (const y of [5, 10, 15]) {
            listSvg.append(
                createSvgElement("circle", {
                    cx: "3.5",
                    cy: String(y),
                    r: "1.4",
                    fill: "currentColor"
                }),
                createSvgElement("line", {
                    x1: "7",
                    y1: String(y),
                    x2: "17",
                    y2: String(y),
                    stroke: "currentColor",
                    "stroke-width": "1.8",
                    "stroke-linecap": "round"
                })
            );
        }
        wishlistViewListBtn.textContent = "";
        wishlistViewListBtn.append(listSvg);
    }

    if (wishlistViewMapBtn) {
        wishlistViewMapBtn.textContent = "";
        wishlistViewMapBtn.append(createMapIconSvg());
    }

    if (mapToggle) {
        mapToggle.textContent = "";
        mapToggle.append(createMapIconSvg());
    }
}


function truncateMapItemName(name) {
    if (name.length <= MAP_ITEM_NAME_LIMIT) {
        return name;
    }
    return name.slice(0, MAP_ITEM_NAME_LIMIT - 3).trimEnd() + "...";
}


function renderMapTreeInto(container, countEl, baseProducts, onToggleRender) {
    if (!container) {
        return;
    }

    const animateOpen = shouldAnimateMapOpen;
    shouldAnimateMapOpen = false;
    const fadedCategoryKey = lastToggledMapCategory;
    lastToggledMapCategory = "";
    const restoreFocusCatKey = pendingMapFocusCategory;
    pendingMapFocusCategory = "";

    const mapProducts = mapShowPurchased
        ? baseProducts
        : baseProducts.filter(function (product) {
            return !product.purchased;
        });

    if (countEl) {
        countEl.textContent =
            `${mapProducts.length} ${
                mapProducts.length === 1
                    ? "item"
                    : "items"
            }`;
    }

    container.textContent = "";

    if (mapProducts.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "Add items to see your map";
        container.append(empty);
        return;
    }

    const orderedGroups = groupProductsByCategory(mapProducts);

    const rootX = 24;
    const rootY = 20;
    const rootW = 148;
    const rootH = 38;
    const trunkX = rootX + 24;
    const trunkTopY = rootY + rootH;

    const catX = trunkX + 34;
    const catW = 228;
    const catH = 38;
    const branchX = catX + catW + 26;
    const itemX = branchX + 26;
    const itemW = 400;
    const itemH = 44;
    const itemGap = 12;
    const blockGap = 20;

    let cursorY = rootY + rootH + 28;
    let hasAnyExpandedItems = false;
    const layoutGroups = [];

    for (let catIndex = 0; catIndex < orderedGroups.length; catIndex += 1) {
        const group = orderedGroups[catIndex];
        const isCollapsed = collapsedMapCategories.has(group.key);
        const rowCount = isCollapsed ? 1 : Math.max(1, group.items.length);
        const blockHeight = rowCount * itemH + (rowCount - 1) * itemGap;
        const catCenterY = cursorY + blockHeight / 2;
        const catY = catCenterY - catH / 2;

        if (!isCollapsed && group.items.length > 0) {
            hasAnyExpandedItems = true;
        }

        const itemLayouts = isCollapsed
            ? []
            : group.items.map(function (product, idx) {
                const y = cursorY + idx * (itemH + itemGap);
                return {
                    product: product,
                    y: y,
                    centerY: y + itemH / 2
                };
            });

        layoutGroups.push({
            index: catIndex,
            key: group.key,
            label: group.label,
            count: group.items.length,
            isCollapsed: isCollapsed,
            catY: catY,
            catCenterY: catCenterY,
            items: itemLayouts
        });

        cursorY += blockHeight + blockGap;
    }

    const lastCatCenterY = layoutGroups[layoutGroups.length - 1].catCenterY;
    const totalHeight = cursorY + 8;
    const totalWidth = hasAnyExpandedItems
        ? itemX + itemW + 24
        : catX + catW + 32;

    const svg = createSvgElement("svg", {
        class: `wishlist-map-svg${animateOpen ? " is-opening" : ""}`,
        width: String(totalWidth),
        height: String(totalHeight),
        viewBox: `0 0 ${totalWidth} ${totalHeight}`,
        role: "img",
        "aria-label": "Wishlist map grouped by category"
    });

    const mapTitle = createSvgElement("title");
    mapTitle.textContent = "Wishlist map grouped by category";
    svg.append(mapTitle);

    const trunkLine = createSvgElement("line", {
        class: "map-trunk-line",
        x1: String(trunkX),
        y1: String(trunkTopY),
        x2: String(trunkX),
        y2: String(lastCatCenterY),
        pathLength: "1"
    });
    svg.append(trunkLine);

    const rootGroup = createSvgElement("g", {
        class: "map-root-node"
    });
    const rootBox = createSvgElement("rect", {
        class: "map-root-box",
        x: String(rootX),
        y: String(rootY),
        width: String(rootW),
        height: String(rootH),
        rx: "10"
    });
    const rootLabel = createSvgElement("text", {
        class: "map-root-label",
        x: String(rootX + rootW / 2),
        y: String(rootY + rootH / 2),
        "text-anchor": "middle",
        "dominant-baseline": "central"
    });
    rootLabel.textContent = "My Wishlist";
    rootGroup.append(rootBox, rootLabel);
    svg.append(rootGroup);

    let itemAnimationSeq = 0;

    for (const layout of layoutGroups) {
        const toneClass = `map-cat-tone-${layout.index % 2}`;
        const catGroup = createSvgElement("g", {
            class: `map-cat-group ${toneClass}`
        });
        if (animateOpen) {
            catGroup.style.setProperty(
                "--map-cat-delay",
                `${160 + Math.min(layout.index, 6) * 40}ms`
            );
        }

        const catBranch = createSvgElement("line", {
            class: "map-cat-branch",
            x1: String(trunkX),
            y1: String(layout.catCenterY),
            x2: String(catX),
            y2: String(layout.catCenterY)
        });

        const catNode = createSvgElement("g", {
            class: `map-cat-node${layout.isCollapsed ? " is-collapsed" : ""}`,
            role: "button",
            tabindex: "0",
            "aria-expanded": String(!layout.isCollapsed),
            "aria-label": `${layout.label}, ${layout.count} ${layout.count === 1 ? "item" : "items"}`,
            "data-category-key": layout.key
        });

        const catBox = createSvgElement("rect", {
            class: "map-cat-box",
            x: String(catX),
            y: String(layout.catY),
            width: String(catW),
            height: String(catH),
            rx: "9"
        });
        const catText = createSvgElement("text", {
            class: "map-cat-label",
            x: String(catX + 14),
            y: String(layout.catCenterY),
            "dominant-baseline": "central"
        });
        catText.textContent =
            `${layout.isCollapsed ? "+ " : ""}${layout.label} (${layout.count})`;

        const toggleMapCategory = function () {
            if (collapsedMapCategories.has(layout.key)) {
                collapsedMapCategories.delete(layout.key);
                lastToggledMapCategory = layout.key;
            } else {
                collapsedMapCategories.add(layout.key);
            }
            pendingMapFocusCategory = layout.key;
            onToggleRender();
        };

        catNode.addEventListener("click", toggleMapCategory);
        catNode.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleMapCategory();
            }
        });

        catNode.append(catBox, catText);
        catGroup.append(catBranch, catNode);
        svg.append(catGroup);

        if (layout.isCollapsed || layout.items.length === 0) {
            continue;
        }

        const isCategoryFade = !animateOpen && fadedCategoryKey === layout.key;
        const itemsWrap = createSvgElement("g", {
            class: `map-cat-items ${toneClass}${isCategoryFade ? " is-map-fade" : ""}`
        });

        const firstItemCenterY = layout.items[0].centerY;
        const lastItemCenterY = layout.items[layout.items.length - 1].centerY;
        const firstConnectorEndX = layout.items.length === 1 ? itemX : branchX;

        const stubLine = createSvgElement("line", {
            class: `map-dotted-line${animateOpen ? " map-item-animate" : ""}`,
            x1: String(catX + catW),
            y1: String(layout.catCenterY),
            x2: String(firstConnectorEndX),
            y2: String(layout.catCenterY)
        });
        if (animateOpen) {
            stubLine.style.setProperty(
                "--map-item-delay",
                `${280 + Math.min(itemAnimationSeq, 10) * 28}ms`
            );
        }
        itemsWrap.append(stubLine);

        if (layout.items.length > 1) {
            const spineLine = createSvgElement("line", {
                class: `map-dotted-line${animateOpen ? " map-item-animate" : ""}`,
                x1: String(branchX),
                y1: String(firstItemCenterY),
                x2: String(branchX),
                y2: String(lastItemCenterY)
            });
            if (animateOpen) {
                spineLine.style.setProperty(
                    "--map-item-delay",
                    `${280 + Math.min(itemAnimationSeq, 10) * 28}ms`
                );
            }
            itemsWrap.append(spineLine);
        }

        for (const itemLayout of layout.items) {
            const product = itemLayout.product;
            const safeUrl = getSafeHttpUrl(product.url);
            const itemDelay = `${280 + Math.min(itemAnimationSeq, 10) * 28}ms`;
            itemAnimationSeq += 1;

            if (layout.items.length > 1) {
                const branchLine = createSvgElement("line", {
                    class: `map-dotted-line${animateOpen ? " map-item-animate" : ""}`,
                    x1: String(branchX),
                    y1: String(itemLayout.centerY),
                    x2: String(itemX),
                    y2: String(itemLayout.centerY)
                });
                if (animateOpen) {
                    branchLine.style.setProperty("--map-item-delay", itemDelay);
                }
                itemsWrap.append(branchLine);
            }

            let nodeEl;
            if (safeUrl) {
                nodeEl = createSvgElement("a", {
                    href: safeUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    class: `map-item-link${product.purchased ? " is-purchased" : ""}${animateOpen ? " map-item-animate" : ""}`
                });
            } else {
                nodeEl = createSvgElement("g", {
                    class: `map-item-node is-no-link${product.purchased ? " is-purchased" : ""}${animateOpen ? " map-item-animate" : ""}`
                });
            }

            if (animateOpen) {
                nodeEl.style.setProperty("--map-item-delay", itemDelay);
            }

            const itemTitle = createSvgElement("title");
            itemTitle.textContent = product.name;

            const itemBox = createSvgElement("rect", {
                class: "map-item-box",
                x: String(itemX),
                y: String(itemLayout.y),
                width: String(itemW),
                height: String(itemH),
                rx: "8"
            });

            const itemName = createSvgElement("text", {
                class: "map-item-name",
                x: String(itemX + 12),
                y: String(itemLayout.centerY),
                "dominant-baseline": "central"
            });
            itemName.textContent = truncateMapItemName(product.name);

            nodeEl.append(itemTitle, itemBox, itemName);

            const priceStr = formatRupees(product.price);

            if (safeUrl) {
                const priceEl = createSvgElement("text", {
                    class: "map-item-price",
                    x: String(itemX + itemW - 32),
                    y: String(product.purchased ? itemLayout.centerY - 8 : itemLayout.centerY),
                    "text-anchor": "end",
                    "dominant-baseline": "central"
                });
                priceEl.textContent = priceStr;
                nodeEl.append(priceEl);

                if (product.purchased) {
                    const boughtEl = createSvgElement("text", {
                        class: "map-item-meta",
                        x: String(itemX + itemW - 32),
                        y: String(itemLayout.centerY + 9),
                        "text-anchor": "end",
                        "dominant-baseline": "central"
                    });
                    boughtEl.textContent = "Bought";
                    nodeEl.append(boughtEl);
                }

                const iconX = itemX + itemW - 22;
                const iconY = itemLayout.centerY - 6;
                const extIcon = createSvgElement("g", {
                    class: "map-item-ext-icon",
                    transform: `translate(${iconX}, ${iconY})`,
                    "aria-hidden": "true"
                });
                extIcon.append(
                    createSvgElement("path", {
                        d: "M7 2H3C2.45 2 2 2.45 2 3V9C2 9.55 2.45 10 3 10H9C9.55 10 10 9.55 10 9V5"
                    }),
                    createSvgElement("path", {
                        d: "M6.5 5.5L10.5 1.5"
                    }),
                    createSvgElement("path", {
                        d: "M7.5 1.5H10.5V4.5"
                    })
                );
                nodeEl.append(extIcon);
            } else {
                if (product.purchased) {
                    const priceEl = createSvgElement("text", {
                        class: "map-item-price",
                        x: String(itemX + itemW - 12),
                        y: String(itemLayout.centerY - 8),
                        "text-anchor": "end",
                        "dominant-baseline": "central"
                    });
                    priceEl.textContent = priceStr;

                    const metaEl = createSvgElement("text", {
                        class: "map-item-meta",
                        x: String(itemX + itemW - 12),
                        y: String(itemLayout.centerY + 9),
                        "text-anchor": "end",
                        "dominant-baseline": "central"
                    });
                    metaEl.textContent = "Bought · No link";

                    nodeEl.append(priceEl, metaEl);
                } else {
                    const noLinkEl = createSvgElement("text", {
                        class: "map-item-meta",
                        x: String(itemX + itemW - 12),
                        y: String(itemLayout.centerY),
                        "text-anchor": "end",
                        "dominant-baseline": "central"
                    });
                    noLinkEl.textContent = "No link";

                    const priceEl = createSvgElement("text", {
                        class: "map-item-price",
                        x: String(itemX + itemW - 64),
                        y: String(itemLayout.centerY),
                        "text-anchor": "end",
                        "dominant-baseline": "central"
                    });
                    priceEl.textContent = priceStr;

                    nodeEl.append(priceEl, noLinkEl);
                }
            }

            itemsWrap.append(nodeEl);
        }

        svg.append(itemsWrap);
    }

    container.append(svg);

    if (restoreFocusCatKey !== "") {
        for (const catEl of container.querySelectorAll(".map-cat-node")) {
            if (catEl.dataset.categoryKey === restoreFocusCatKey) {
                catEl.focus({ preventScroll: true });
                break;
            }
        }
    }
}


function renderWishlistMap() {
    if (!wishlistMapWrap || wishlistViewMode !== "map") {
        return;
    }

    if (wishlistMapShowPurchased) {
        wishlistMapShowPurchased.checked = mapShowPurchased;
    }

    renderMapTreeInto(
        wishlistMapWrap,
        resultCount,
        getVisibleProducts(),
        renderWishlistMap
    );
}


function renderMapPage() {
    if (!mapPageWrap || activeViewName !== "map") {
        return;
    }

    if (mapPageShowPurchased) {
        mapPageShowPurchased.checked = mapShowPurchased;
    }

    const sortedProducts = products.slice().sort(function (a, b) {
        return b.createdAt - a.createdAt;
    });

    renderMapTreeInto(
        mapPageWrap,
        mapPageResultCount,
        sortedProducts,
        renderMapPage
    );
}


function createCardPriceElement(product) {
    if (isFeatureEnabled("calculator")) {
        const priceButton = document.createElement("button");
        priceButton.type = "button";
        priceButton.className = "wishlist-card-price";
        priceButton.title = "Add to calculator";
        priceButton.setAttribute(
            "aria-label",
            `Add ${formatRupees(product.price)} for ${product.name} to calculator`
        );
        priceButton.textContent = formatRupees(product.price);
        priceButton.addEventListener("click", function () {
            sendPriceToCalculator(product.price);
        });
        return priceButton;
    }

    const priceText = document.createElement("span");
    priceText.className = "wishlist-card-price is-static";
    priceText.textContent = formatRupees(product.price);
    return priceText;
}

function updateWishlistCardPrices() {
    if (wishlistItems) {
        const wraps = wishlistItems.querySelectorAll(".wishlist-card-price-wrap");
        for (const wrap of wraps) {
            const product = products.find(function (item) {
                return item.id === wrap.dataset.productId;
            });
            if (!product || !wrap.firstElementChild) {
                continue;
            }
            wrap.replaceChild(createCardPriceElement(product), wrap.firstElementChild);
        }
    }

    if (wishlistViewMode === "map") {
        renderWishlistMap();
    }
    if (activeViewName === "map") {
        renderMapPage();
    }
}

function updateWishlistWorkTimeLabels() {
    if (wishlistItems) {
        const labels = wishlistItems.querySelectorAll(".wishlist-card-work-time");
        for (const label of labels) {
            const price = Number(label.dataset.price);
            const text = getWorkTimeLabel(price);
            label.textContent = text;
            label.hidden = text === "";
        }
    }

    if (wishlistViewMode === "map") {
        renderWishlistMap();
    }
    if (activeViewName === "map") {
        renderMapPage();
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


let activePurchaseStampOverlay = null;
let purchaseStampTimer = null;

function removePurchaseStampOverlay() {
    clearTimeout(purchaseStampTimer);
    purchaseStampTimer = null;
    if (activePurchaseStampOverlay && activePurchaseStampOverlay.parentNode) {
        activePurchaseStampOverlay.parentNode.removeChild(activePurchaseStampOverlay);
    }
    activePurchaseStampOverlay = null;
}

function findVisiblePurchaseButton(productId) {
    if (!wishlistItems) {
        return null;
    }

    for (const btn of wishlistItems.querySelectorAll(".wishlist-purchase-btn")) {
        if (btn.dataset.productId === productId && !btn.closest("[hidden]")) {
            return btn;
        }
    }

    return null;
}

function isRectOnScreen(rect) {
    return Boolean(
        rect &&
        rect.width > 0 &&
        rect.height > 0 &&
        rect.bottom > 0 &&
        rect.top < window.innerHeight &&
        rect.right > 0 &&
        rect.left < window.innerWidth
    );
}

function resolvePurchaseStampRect(beforeRect, rebuiltButton) {
    if (!isRectOnScreen(beforeRect) || !rebuiltButton) {
        return null;
    }

    const rebuiltCard = rebuiltButton.closest(".wishlist-card");
    if (!rebuiltCard || rebuiltCard.closest("[hidden]")) {
        return null;
    }

    const afterRect = rebuiltCard.getBoundingClientRect();
    return isRectOnScreen(afterRect) ? afterRect : null;
}

function showPurchaseStamp(targetRect) {
    if (calcReducedMotion && calcReducedMotion.matches) {
        return;
    }

    removePurchaseStampOverlay();

    const overlay = document.createElement("div");
    overlay.className = "purchase-stamp-overlay";
    overlay.setAttribute("aria-hidden", "true");

    if (isRectOnScreen(targetRect)) {
        const marginX = Math.min(96, window.innerWidth / 2);
        const marginY = Math.min(48, window.innerHeight / 2);
        const centerX = Math.min(
            Math.max(targetRect.left + targetRect.width / 2, marginX),
            window.innerWidth - marginX
        );
        const centerY = Math.min(
            Math.max(targetRect.top + targetRect.height / 2, marginY),
            window.innerHeight - marginY
        );
        overlay.style.left = `${Math.round(centerX)}px`;
        overlay.style.top = `${Math.round(centerY)}px`;
    }

    const badge = document.createElement("span");
    badge.className = "purchase-stamp-badge";
    badge.textContent = "Purchased";

    overlay.append(badge);
    document.body.appendChild(overlay);
    addConfetti(overlay);

    activePurchaseStampOverlay = overlay;
    purchaseStampTimer = setTimeout(removePurchaseStampOverlay, 1600);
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

        products.push(sanitizeProduct({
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
            savedAmount: 0,
            plannedMonth: ""
        }, index));
    });

    saveState();
    render();
    showAppMessage("Sample data loaded.");
}


// ------------------------------------------
// 17b. PURCHASE PLANNER (PART 1)
// ------------------------------------------

function parseTargetMonthIndex(targetDate) {
    if (typeof targetDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(targetDate)) {
        return null;
    }
    const parts = targetDate.split("-");
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    if (!Number.isFinite(year) || !Number.isFinite(month) || month < 0 || month > 11) {
        return null;
    }
    return year * 12 + month;
}

function comparePlanItems(a, b) {
    const rankDiff = priorityRank[a.product.priority] - priorityRank[b.product.priority];
    if (rankDiff !== 0) {
        return rankDiff;
    }

    const aDate = a.product.targetDate || "";
    const bDate = b.product.targetDate || "";
    if (aDate !== bDate) {
        if (aDate === "") { return 1; }
        if (bDate === "") { return -1; }
        return aDate < bDate ? -1 : 1;
    }

    if (a.plannedAmount !== b.plannedAmount) {
        return a.plannedAmount - b.plannedAmount;
    }
    return a.product.price - b.product.price;
}

function buildPlan() {
    const unpurchased = products.filter(function (product) {
        return !product.purchased;
    });

    if (unpurchased.length === 0) {
        return {
            hasUnpurchased: false,
            months: [],
            allMonths: [],
            needsSaving: [],
            later: [],
            summary: "Add products to see your plan."
        };
    }

    const now = new Date();
    const spentThisMonth = getCurrentMonthSpent();
    const months = [];
    const monthByKey = new Map();

    for (let offset = 0; offset < MAX_PLAN_MONTHS; offset += 1) {
        const monthDate = new Date(now.getFullYear(), now.getMonth() + offset, 1);
        const year = monthDate.getFullYear();
        const month = monthDate.getMonth();
        const alreadySpent = offset === 0 ? spentThisMonth : 0;
        const capacity = offset === 0
            ? Math.max(0, monthlyBudget - alreadySpent)
            : Math.max(0, monthlyBudget);

        const slot = {
            offset: offset,
            key: `${year}-${String(month + 1).padStart(2, "0")}`,
            label: monthDate.toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
            year: year,
            month: month,
            monthIndex: year * 12 + month,
            capacity: capacity,
            alreadySpent: alreadySpent,
            plannedTotal: 0,
            remaining: capacity,
            items: []
        };

        months.push(slot);
        monthByKey.set(slot.key, slot);
    }

    const pinnedReady = [];
    const pinnedPlanned = [];
    const readyItems = [];
    const remainingItems = [];

    for (const product of unpurchased) {
        const saved = Number.isFinite(product.savedAmount) && product.savedAmount > 0
            ? product.savedAmount
            : 0;
        const plannedAmount = Math.max(0, product.price - saved);
        const pinnedKey = sanitizePlannedMonth(product.plannedMonth);
        const pinnedSlot = pinnedKey ? monthByKey.get(pinnedKey) : null;
        const entry = {
            product: product,
            plannedAmount: plannedAmount,
            savedAmount: saved,
            isReady: plannedAmount === 0,
            targetMonthIndex: parseTargetMonthIndex(product.targetDate),
            pinnedSlot: pinnedSlot || null
        };

        if (entry.pinnedSlot) {
            if (entry.isReady) {
                pinnedReady.push(entry);
            } else {
                pinnedPlanned.push(entry);
            }
        } else if (entry.isReady) {
            readyItems.push(entry);
        } else {
            remainingItems.push(entry);
        }
    }

    pinnedReady.sort(comparePlanItems);
    pinnedPlanned.sort(comparePlanItems);
    readyItems.sort(comparePlanItems);
    remainingItems.sort(comparePlanItems);

    for (const item of pinnedReady) {
        item.pinnedSlot.items.push({
            product: item.product,
            plannedAmount: 0,
            savedAmount: item.savedAmount,
            isReady: true,
            isAfterTargetDate:
                item.targetMonthIndex !== null &&
                item.pinnedSlot.monthIndex > item.targetMonthIndex
        });
    }

    for (const item of readyItems) {
        months[0].items.push({
            product: item.product,
            plannedAmount: 0,
            savedAmount: item.savedAmount,
            isReady: true,
            isAfterTargetDate:
                item.targetMonthIndex !== null &&
                months[0].monthIndex > item.targetMonthIndex
        });
    }

    for (const item of pinnedPlanned) {
        const slot = item.pinnedSlot;
        slot.items.push({
            product: item.product,
            plannedAmount: item.plannedAmount,
            savedAmount: item.savedAmount,
            isReady: false,
            isAfterTargetDate:
                item.targetMonthIndex !== null &&
                slot.monthIndex > item.targetMonthIndex
        });
        slot.remaining -= item.plannedAmount;
        slot.plannedTotal += item.plannedAmount;
    }

    const needsSaving = [];
    const later = [];
    const lastWindowMonthIndex = months[months.length - 1].monthIndex;

    for (const item of remainingItems) {
        if (monthlyBudget <= 0 || item.plannedAmount > monthlyBudget) {
            const monthsNeeded = monthlyBudget > 0
                ? Math.ceil(item.plannedAmount / monthlyBudget)
                : 0;
            const estimatedCompletionIndex = monthsNeeded > 0
                ? months[0].monthIndex + monthsNeeded - 1
                : months[0].monthIndex;

            needsSaving.push({
                product: item.product,
                plannedAmount: item.plannedAmount,
                savedAmount: item.savedAmount,
                monthsNeeded: monthsNeeded,
                isAfterTargetDate:
                    item.targetMonthIndex !== null &&
                    estimatedCompletionIndex > item.targetMonthIndex
            });
            continue;
        }

        const slot = months.find(function (month) {
            return month.remaining >= item.plannedAmount;
        });

        if (slot) {
            slot.items.push({
                product: item.product,
                plannedAmount: item.plannedAmount,
                savedAmount: item.savedAmount,
                isReady: false,
                isAfterTargetDate:
                    item.targetMonthIndex !== null &&
                    slot.monthIndex > item.targetMonthIndex
            });
            slot.remaining -= item.plannedAmount;
            slot.plannedTotal += item.plannedAmount;
        } else {
            later.push({
                product: item.product,
                plannedAmount: item.plannedAmount,
                savedAmount: item.savedAmount,
                isAfterTargetDate:
                    item.targetMonthIndex !== null &&
                    lastWindowMonthIndex >= item.targetMonthIndex
            });
        }
    }

    const activeMonths = months.filter(function (month) {
        return month.items.length > 0;
    });

    const allMonths = months.map(function (month) {
        return {
            key: month.key,
            label: month.label
        };
    });

    let summary;
    if (
        activeMonths.length === 1 &&
        activeMonths[0].offset === 0 &&
        needsSaving.length === 0 &&
        later.length === 0
    ) {
        summary = "Everything on your wishlist fits in this month.";
    } else if (activeMonths.length > 0 && needsSaving.length === 0 && later.length === 0) {
        const lastMonth = activeMonths[activeMonths.length - 1];
        summary = `At this pace, your wishlist is done by ${lastMonth.label}.`;
    } else if (activeMonths.length > 0) {
        const lastMonth = activeMonths[activeMonths.length - 1];
        summary = `Monthly items fit by ${lastMonth.label}; remaining items need saving up or more time.`;
    } else {
        summary = "Your remaining items cost more than one month's budget or fall beyond 12 months.";
    }

    return {
        hasUnpurchased: true,
        months: activeMonths,
        allMonths: allMonths,
        needsSaving: needsSaving,
        later: later,
        summary: summary
    };
}

let draggedProductId = null;
let draggedFromMonthKey = "";

function clearPlannerDragStates() {
    draggedProductId = null;
    draggedFromMonthKey = "";
    if (!plannerContent) {
        return;
    }
    for (const el of plannerContent.querySelectorAll(".is-dragging")) {
        el.classList.remove("is-dragging");
    }
    for (const el of plannerContent.querySelectorAll(".is-drop-target")) {
        el.classList.remove("is-drop-target");
    }
}

function announcePlannerStatus(text) {
    if (plannerLiveStatus) {
        plannerLiveStatus.textContent = text;
    }
}

function formatMonthKeyLabel(monthKey) {
    if (!monthKey) {
        return "unscheduled";
    }
    const parts = monthKey.split("-");
    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    if (!Number.isFinite(year) || !Number.isFinite(month)) {
        return monthKey;
    }
    return new Date(year, month, 1).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric"
    });
}

function movePlannedItem(productId, targetMonthKey, currentMonthKey) {
    if (!targetMonthKey || targetMonthKey === currentMonthKey) {
        return;
    }

    const product = products.find(function (item) {
        return item.id === productId && !item.purchased;
    });
    if (!product || product.plannedMonth === targetMonthKey) {
        return;
    }

    const previousPlannedMonth = sanitizePlannedMonth(product.plannedMonth);
    const previousDisplayLabel = currentMonthKey
        ? formatMonthKeyLabel(currentMonthKey)
        : "unscheduled";
    const targetLabel = formatMonthKeyLabel(targetMonthKey);
    const productName = product.name;

    product.plannedMonth = targetMonthKey;
    saveState();
    render();

    if (plannerContent) {
        for (const select of plannerContent.querySelectorAll(".planner-move-select")) {
            if (select.dataset.productId === productId) {
                select.focus();
                break;
            }
        }
    }

    announcePlannerStatus(`Moved ${productName} to ${targetLabel}`);

    showUndoMessage(
        `Moved "${productName}" to ${targetLabel}. `,
        `Undo moving ${productName}`,
        function () {
            const target = products.find(function (item) {
                return item.id === productId;
            });
            if (!target) {
                clearUndoMessage();
                return;
            }
            target.plannedMonth = previousPlannedMonth;
            saveState();
            render();
            announcePlannerStatus(`Moved ${productName} back to ${previousDisplayLabel}`);
            showAppMessage(`"${productName}" moved back.`);
        }
    );
}

function createPlannerItemElement(item, extraNote, allMonths, currentMonthKey) {
    const li = document.createElement("li");
    li.className = "planner-item";
    li.draggable = true;

    li.addEventListener("dragstart", function (event) {
        if (event.target !== li && event.target.closest("select")) {
            event.preventDefault();
            return;
        }
        draggedProductId = item.product.id;
        draggedFromMonthKey = currentMonthKey;
        li.classList.add("is-dragging");
        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", item.product.id);
        }
    });

    li.addEventListener("dragend", clearPlannerDragStates);

    const main = document.createElement("div");
    main.className = "planner-item-main";

    const name = document.createElement("span");
    name.className = "planner-item-name";
    name.textContent = item.product.name;

    const badges = document.createElement("div");
    badges.className = "planner-item-badges";

    const priority = document.createElement("span");
    priority.className = `priority-badge priority-${item.product.priority.toLowerCase()}`;
    priority.textContent = `${item.product.priority} priority`;
    badges.append(priority);

    if (item.isReady) {
        const readyBadge = document.createElement("span");
        readyBadge.className = "planner-badge-ready";
        readyBadge.textContent = "Ready to buy";
        badges.append(readyBadge);
    }

    if (getCoolOffStatus(item.product) === "active") {
        const coolBadge = document.createElement("span");
        coolBadge.className = "planner-badge-warning";
        coolBadge.textContent = "Cooling off";
        badges.append(coolBadge);
    }

    if (item.isAfterTargetDate) {
        const dateBadge = document.createElement("span");
        dateBadge.className = "planner-badge-warning";
        dateBadge.textContent = "After target date";
        badges.append(dateBadge);
    }

    main.append(name, badges);

    if (extraNote) {
        const note = document.createElement("p");
        note.className = "planner-item-note";
        note.textContent = extraNote;
        main.append(note);
    } else if (item.savedAmount > 0 && !item.isReady) {
        const savedNote = document.createElement("p");
        savedNote.className = "planner-item-note";
        savedNote.textContent = `${formatRupees(item.savedAmount)} saved of ${formatRupees(item.product.price)}`;
        main.append(savedNote);
    }

    const displayPrice = item.isReady ? item.product.price : item.plannedAmount;
    const controls = document.createElement("div");
    controls.className = "planner-item-controls";

    const priceWrap = document.createElement("div");
    priceWrap.className = "planner-item-price-wrap";

    const price = document.createElement("strong");
    price.className = "planner-item-price";
    price.textContent = formatRupees(displayPrice);

    const workTime = document.createElement("p");
    workTime.className = "planner-item-work-time";
    workTime.dataset.price = String(displayPrice);
    const workLabel = getWorkTimeLabel(displayPrice);
    workTime.textContent = workLabel;
    workTime.hidden = workLabel === "";

    priceWrap.append(price, workTime);

    const moveSelect = document.createElement("select");
    moveSelect.className = "planner-move-select";
    moveSelect.dataset.productId = item.product.id;
    moveSelect.setAttribute("aria-label", `Move ${item.product.name} to month`);

    if (currentMonthKey === "") {
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Move to month…";
        placeholder.disabled = true;
        placeholder.selected = true;
        moveSelect.append(placeholder);
    }

    for (const monthOption of allMonths) {
        const option = document.createElement("option");
        option.value = monthOption.key;
        option.textContent = monthOption.label;
        option.selected = monthOption.key === currentMonthKey;
        moveSelect.append(option);
    }

    moveSelect.addEventListener("mousedown", function (event) {
        event.stopPropagation();
    });

    moveSelect.addEventListener("change", function () {
        const chosenMonth = moveSelect.value;
        if (!chosenMonth || chosenMonth === currentMonthKey) {
            return;
        }
        movePlannedItem(item.product.id, chosenMonth, currentMonthKey);
    });

    controls.append(priceWrap, moveSelect);
    li.append(main, controls);
    return li;
}

function renderPlanner() {
    if (!plannerSummary || !plannerContent) {
        return;
    }

    const plan = buildPlan();
    const isPlannerVisible = Boolean(plannerView && !plannerView.hidden);

    plannerSummary.textContent = plan.summary;
    plannerContent.textContent = "";

    if (!plan.hasUnpurchased) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "Your wishlist has no unpurchased items yet. Add a product from the dashboard to build your plan.";
        plannerContent.append(empty);
        return;
    }

    let animationIndex = 0;

    if (plan.months.length > 0) {
        const timeline = document.createElement("div");
        timeline.className = "planner-timeline";

        for (const month of plan.months) {
            const card = document.createElement("article");
            const isNew = !renderedPlannerKeys.has(month.key);
            if (isPlannerVisible) {
                renderedPlannerKeys.add(month.key);
            }

            card.className = `planner-month-card${isNew ? " is-new" : ""}`;
            card.dataset.monthKey = month.key;
            if (isNew) {
                card.style.animationDelay = `${Math.min(animationIndex, 8) * 60}ms`;
                animationIndex += 1;
            }

            card.addEventListener("dragover", function (event) {
                if (draggedProductId !== null && draggedFromMonthKey === month.key) {
                    return;
                }
                event.preventDefault();
                if (event.dataTransfer) {
                    event.dataTransfer.dropEffect = "move";
                }
                card.classList.add("is-drop-target");
            });

            card.addEventListener("dragleave", function (event) {
                if (event.relatedTarget && card.contains(event.relatedTarget)) {
                    return;
                }
                card.classList.remove("is-drop-target");
            });

            card.addEventListener("drop", function (event) {
                event.preventDefault();
                const droppedId = (event.dataTransfer && event.dataTransfer.getData("text/plain")) || draggedProductId;
                const fromKey = draggedFromMonthKey;
                clearPlannerDragStates();
                if (!droppedId) {
                    return;
                }
                movePlannedItem(droppedId, month.key, fromKey);
            });

            const head = document.createElement("div");
            head.className = "planner-card-head";

            const title = document.createElement("h2");
            title.textContent = month.label;

            const totals = document.createElement("div");
            totals.className = "planner-card-totals";

            const totalEl = document.createElement("span");
            totalEl.className = "planner-month-total";
            totalEl.textContent = `Month total: ${formatRupees(month.plannedTotal)}`;

            const usedAmount = month.alreadySpent + month.plannedTotal;
            const isOverBudget = usedAmount > monthlyBudget;

            const leftEl = document.createElement("span");
            leftEl.className = `planner-month-left${isOverBudget ? " is-over-budget" : ""}`;
            leftEl.textContent = isOverBudget
                ? `${formatRupees(usedAmount - monthlyBudget)} over budget`
                : `${formatRupees(month.remaining)} left`;

            totals.append(totalEl, leftEl);
            head.append(title, totals);

            const pct = monthlyBudget > 0 ? (usedAmount / monthlyBudget) * 100 : 0;

            const progressWrap = document.createElement("div");
            progressWrap.className = "planner-progress-wrap";

            const progress = document.createElement("progress");
            progress.className = `planner-progress${isOverBudget ? " is-over-budget" : ""}`;
            progress.max = 100;
            progress.value = Math.min(Math.max(pct, 0), 100);
            progress.setAttribute("aria-label", `${month.label} budget used`);
            progress.textContent = `${Math.round(pct)}%`;

            progressWrap.append(progress);

            const list = document.createElement("ul");
            list.className = "planner-item-list";

            for (const item of month.items) {
                list.append(createPlannerItemElement(item, "", plan.allMonths, month.key));
            }

            card.append(head, progressWrap, list);
            timeline.append(card);
        }

        plannerContent.append(timeline);
    }

    const groups = [
        {
            key: "needs-saving",
            title: "Needs saving up",
            subtitle: "Items that cost more than one full monthly budget.",
            items: plan.needsSaving,
            getNote: function (item) {
                return getMonthsOfBudgetLabel(item.plannedAmount, true);
            }
        },
        {
            key: "later",
            title: "Later",
            subtitle: "Items that do not fit within the next 12 months.",
            items: plan.later,
            getNote: function () {
                return "";
            }
        }
    ];

    for (const group of groups) {
        if (group.items.length === 0) {
            continue;
        }

        const card = document.createElement("section");
        const isNew = !renderedPlannerKeys.has(group.key);
        if (isPlannerVisible) {
            renderedPlannerKeys.add(group.key);
        }

        card.className = `planner-group-card${isNew ? " is-new" : ""}`;
        if (isNew) {
            card.style.animationDelay = `${Math.min(animationIndex, 8) * 60}ms`;
            animationIndex += 1;
        }

        const head = document.createElement("div");
        head.className = "planner-group-head";

        const heading = document.createElement("h2");
        heading.textContent = group.title;

        const subtitle = document.createElement("p");
        subtitle.textContent = group.subtitle;

        head.append(heading, subtitle);

        const list = document.createElement("ul");
        list.className = "planner-item-list";

        for (const item of group.items) {
            list.append(createPlannerItemElement(item, group.getNote(item), plan.allMonths, ""));
        }

        card.append(head, list);
        plannerContent.append(card);
    }
}

function updatePlannerWorkTimeLabels() {
    if (!plannerContent) {
        return;
    }
    const labels = plannerContent.querySelectorAll(".planner-item-work-time");
    for (const label of labels) {
        const price = Number(label.dataset.price);
        const text = getWorkTimeLabel(price);
        label.textContent = text;
        label.hidden = text === "";
    }
}


// ------------------------------------------
// 17c. SHOPPING ANIMATIONS
// ------------------------------------------

function prefersReducedMotion() {
    return calcReducedMotion.matches;
}

const categoryIconPaths = {
    "electronics": "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z",
    "home-appliances": "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
    "home-living": "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 11h3v4h12v-4h3v7H3zM6 18v2M18 18v2",
    "fashion": "M8 4L3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z",
    "books": "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11",
    "beauty": "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
    "sports": "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18",
    "other": "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-5-7-4-5 0M12 7c2-5 7-4 5 0"
};

function createCategoryIcon(categoryValue) {
    const wrap = document.createElement("span");
    wrap.className = "category-icon";
    wrap.setAttribute("aria-hidden", "true");

    const svg = createSvgElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24" });
    svg.append(createSvgElement("path", {
        d: categoryIconPaths[getValidatedCategory(categoryValue)],
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.7",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
    }));
    wrap.append(svg);
    return wrap;
}

const moneyAnimations = new WeakMap();

const MONEY_ROLL_MS = 900;

// Rolls the digits like a meter from the amount currently shown to the new one.
function setAnimatedMoney(element, value) {
    const state = moneyAnimations.get(element) || { shown: 0, timer: 0 };
    const from = state.shown;
    const isRolling = state.timer !== 0;
    moneyAnimations.set(element, state);

    // Same target as before: let a running roll finish
    if (from === value && isRolling) {
        return;
    }

    clearTimeout(state.timer);
    state.timer = 0;
    state.shown = value;

    if (
        from === value ||
        document.hidden ||
        prefersReducedMotion() ||
        element.getClientRects().length === 0
    ) {
        element.textContent = formatRupees(value);
        return;
    }

    element.replaceChildren(...createMoneyRoll(from, value));
    // The plain text always returns, even if the browser pauses the animation
    state.timer = setTimeout(function () {
        state.timer = 0;
        element.textContent = formatRupees(value);
    }, MONEY_ROLL_MS + 100);
}

function createMoneyRoll(from, value) {
    const finalText = formatRupees(value);
    const oldDigits = formatRupees(from).replace(/\D/g, "");
    const digitCount = finalText.replace(/\D/g, "").length;
    const isIncrease = value > from;
    let digitIndex = 0;

    const spoken = document.createElement("span");
    spoken.className = "sr-only";
    spoken.textContent = finalText;

    const roll = document.createElement("span");
    roll.setAttribute("aria-hidden", "true");

    for (const character of finalText) {
        if (character < "0" || character > "9") {
            roll.append(character);
            continue;
        }

        // Line digits up from the right: ones with ones, tens with tens
        const placeFromRight = digitCount - digitIndex;
        const oldDigit = Number(oldDigits.charAt(oldDigits.length - placeFromRight) || 0);
        const newDigit = Number(character);
        digitIndex += 1;

        const column = document.createElement("span");
        column.className = "money-digit";
        const resting = document.createElement("span");
        resting.textContent = character;
        column.append(resting);
        roll.append(column);

        if (oldDigit === newDigit) {
            continue;
        }

        // One extra full turn, so even a small change is easy to notice
        const steps = 10 + (isIncrease ? newDigit - oldDigit + 10 : oldDigit - newDigit + 10) % 10;
        const strip = document.createElement("span");
        strip.className = "money-digit-strip";
        for (let step = 0; step <= steps; step += 1) {
            const digit = document.createElement("span");
            digit.textContent = String((oldDigit + (isIncrease ? step : 20 - step)) % 10);
            if (isIncrease) {
                strip.append(digit);
            } else {
                strip.prepend(digit);
            }
        }
        resting.style.visibility = "hidden";
        column.append(strip);

        const farEnd = `translateY(-${steps / (steps + 1) * 100}%)`;
        strip.animate(
            [
                { transform: isIncrease ? "translateY(0)" : farEnd },
                { transform: isIncrease ? farEnd : "translateY(0)" }
            ],
            {
                duration: MONEY_ROLL_MS - 250 + 250 * digitIndex / digitCount,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "both"
            }
        );
    }

    return [spoken, roll];
}

// Rolls the price on a wishlist card after it was changed.
function rollCardPrice(product, oldPrice) {
    const card = findCard(product.id);
    const price = card ? card.querySelector(".wishlist-card-price") : null;
    if (!price || oldPrice === product.price) {
        return;
    }
    moneyAnimations.set(price, { shown: oldPrice, timer: 0 });
    setAnimatedMoney(price, product.price);
}

// A heart that pops with small dots flying out of it.
function burstHeart(rect) {
    if (prefersReducedMotion() || document.hidden || !isRectOnScreen(rect)) {
        return;
    }

    const burst = document.createElement("div");
    burst.className = "heart-burst";
    burst.setAttribute("aria-hidden", "true");
    burst.style.left = `${rect.left + rect.width / 2}px`;
    burst.style.top = `${rect.top + rect.height / 2}px`;

    const heart = createSvgElement("svg", { width: "56", height: "56", viewBox: "0 0 24 24" });
    heart.append(createSvgElement("path", {
        d: "M12 20.5C5.5 15.8 3 12.4 3 8.9A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 9 2.7c0 3.5-2.5 6.9-9 11.6z",
        fill: "currentColor"
    }));
    burst.append(heart);
    document.body.append(burst);

    heart.animate(
        [
            { transform: "scale(0)", opacity: 0 },
            { transform: "scale(1.35)", opacity: 1, offset: 0.35 },
            { transform: "scale(1)", opacity: 1, offset: 0.6 },
            { transform: "scale(0.7)", opacity: 0 }
        ],
        { duration: 900, easing: "ease-out", fill: "both" }
    );

    const dotCount = 10;
    for (let index = 0; index < dotCount; index += 1) {
        const angle = (index / dotCount) * Math.PI * 2;
        const dot = document.createElement("span");
        burst.append(dot);
        dot.animate(
            [
                { transform: "scale(0)", opacity: 0 },
                { opacity: 1, offset: 0.25 },
                {
                    transform: `translate(${Math.cos(angle) * 62}px, ${Math.sin(angle) * 62}px) scale(1)`,
                    opacity: 0
                }
            ],
            { duration: 700, delay: 180, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
        );
    }

    setTimeout(function () {
        burst.remove();
    }, 950);
}

function renderWishlistTabCount() {
    const count = products.filter(function (product) {
        return !product.purchased;
    }).length;
    wishlistTabCount.textContent = String(count);
    wishlistTabCount.hidden = count === 0;
}

function flyToWishlistTab(startRect, categoryValue) {
    if (prefersReducedMotion() || document.hidden) {
        return;
    }

    const end = wishlistTab.getBoundingClientRect();
    const startX = isRectOnScreen(startRect)
        ? startRect.left + startRect.width / 2
        : window.innerWidth / 2;
    const startY = isRectOnScreen(startRect)
        ? startRect.top + startRect.height / 2
        : window.innerHeight / 2;
    const moveX = end.left + end.width / 2 - startX;
    const moveY = end.top + end.height / 2 - startY;

    const flyer = document.createElement("div");
    flyer.className = "fly-item";
    flyer.style.left = `${startX}px`;
    flyer.style.top = `${startY}px`;
    flyer.append(createCategoryIcon(categoryValue));
    document.body.append(flyer);

    flyer.animate(
        [
            { transform: "translate(-50%, -50%) scale(0.6)", opacity: 0 },
            { transform: "translate(-50%, -50%) scale(1.15)", opacity: 1, offset: 0.18 },
            {
                transform: `translate(calc(-50% + ${moveX * 0.55}px), calc(-50% + ${moveY * 0.75 - 40}px)) scale(1)`,
                opacity: 1,
                offset: 0.6
            },
            {
                transform: `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px)) scale(0.3)`,
                opacity: 0.3
            }
        ],
        { duration: 750, easing: "cubic-bezier(0.4, 0, 0.3, 1)", fill: "forwards" }
    );

    setTimeout(function () {
        flyer.remove();
        wishlistTabCount.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(1.5)" },
                { transform: "scale(1)" }
            ],
            { duration: 320, easing: "ease-out" }
        );
        burstHeart(wishlistTab.getBoundingClientRect());
    }, 750);
}

function addConfetti(overlay) {
    const pieceCount = 22;

    for (let index = 0; index < pieceCount; index += 1) {
        const piece = document.createElement("span");
        piece.className = `confetti-piece confetti-tone-${index % 4}`;
        overlay.append(piece);

        const angle = (index / pieceCount) * Math.PI * 2 + Math.random() * 0.4;
        const distance = 80 + Math.random() * 90;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance * 0.8 - 30;

        piece.animate(
            [
                { transform: "translate(-50%, -50%) scale(0.4)", opacity: 0 },
                { transform: `translate(${x}px, ${y}px) rotate(${angle * 120}deg)`, opacity: 1, offset: 0.45 },
                { transform: `translate(${x * 1.15}px, ${y + 110}px) rotate(${angle * 260}deg)`, opacity: 0 }
            ],
            { duration: 1150, delay: 180, easing: "cubic-bezier(0.2, 0.7, 0.4, 1)", fill: "both" }
        );
    }
}


// ------------------------------------------
// 17d. COOLING-OFF TIMER & SKIPPED ITEMS
// ------------------------------------------

let lastActiveCoolOffCount = 0;

// "none", "active" (still waiting) or "done" (time to decide)
function getCoolOffStatus(product) {
    if (product.purchased || !Number.isFinite(product.coolOffUntil)) {
        return "none";
    }
    return Date.now() < product.coolOffUntil ? "active" : "done";
}

function setCoolOff(product, days) {
    const now = Date.now();
    product.coolOffStartedAt = days > 0 ? now : null;
    product.coolOffUntil = days > 0 ? now + days * DAY_MS : null;
}

function formatTimeLeft(milliseconds) {
    const minutes = Math.max(1, Math.ceil(milliseconds / 60000));
    const days = Math.floor(minutes / 1440);
    const hours = Math.floor((minutes % 1440) / 60);
    if (days > 0) {
        return `${days}d ${hours}h left`;
    }
    return hours > 0
        ? `${hours}h ${minutes % 60}m left`
        : `${minutes}m left`;
}

function createCardButton(text, className, focusKey, ariaLabel, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = text;
    button.dataset.focusKey = focusKey;
    button.setAttribute("aria-label", ariaLabel);
    button.addEventListener("click", onClick);
    return button;
}

function createCoolOffElement(product) {
    const status = getCoolOffStatus(product);
    if (status === "none") {
        return null;
    }

    const wrap = document.createElement("div");
    wrap.className = `cool-off is-${status}`;
    wrap.dataset.productId = product.id;

    const ring = createSvgElement("svg", {
        class: "cool-off-ring",
        width: "42",
        height: "42",
        viewBox: "0 0 42 42",
        "aria-hidden": "true"
    });
    ring.append(
        createSvgElement("circle", { class: "cool-off-track", cx: "21", cy: "21", r: "17" }),
        createSvgElement("circle", {
            class: "cool-off-progress",
            cx: "21",
            cy: "21",
            r: "17",
            pathLength: "1"
        })
    );

    const copy = document.createElement("div");
    copy.className = "cool-off-copy";
    const title = document.createElement("strong");
    title.textContent = status === "active" ? "Cooling off" : "Time's up";
    const detail = document.createElement("span");
    detail.className = "cool-off-detail";
    copy.append(title, detail);

    const buttons = document.createElement("div");
    buttons.className = "cool-off-actions";
    if (status === "done") {
        buttons.append(createCardButton(
            "Still want it",
            "secondary-button is-main-action",
            "cool-keep",
            `Still want ${product.name}`,
            function () {
                setCoolOff(product, 0);
                saveState();
                render();
                showAppMessage(`"${product.name}" stays on your wishlist.`);
            }
        ));
    }
    buttons.append(createCardButton(
        "Skip it",
        "secondary-button",
        "cool-skip",
        `Skip buying ${product.name}`,
        function () {
            skipProduct(product);
        }
    ));

    wrap.append(ring, copy, buttons);
    updateCoolOffElement(wrap, product);
    return wrap;
}

function updateCoolOffElement(wrap, product) {
    const total = product.coolOffUntil - product.coolOffStartedAt;
    const left = Math.max(0, product.coolOffUntil - Date.now());
    const share = Math.min(1, left / total);

    wrap.querySelector(".cool-off-progress")
        .setAttribute("stroke-dashoffset", String(share));
    wrap.querySelector(".cool-off-detail").textContent =
        left > 0 ? formatTimeLeft(left) : "Do you still want it?";
}

function updateCoolOffTimers() {
    const activeCount = products.filter(function (product) {
        return getCoolOffStatus(product) === "active";
    }).length;

    if (activeCount !== lastActiveCoolOffCount) {
        const active = document.activeElement;
        const isTypingInCard =
            active && active.tagName === "INPUT" && active.closest(".wishlist-card");
        if (!isTypingInCard) {
            renderBuyNext(getRemainingBudget());
            renderWishlist();
            if (activeViewName === "planner") {
                renderPlanner();
            }
            return;
        }
    }

    for (const wrap of wishlistItems.querySelectorAll(".cool-off")) {
        const product = products.find(function (item) {
            return item.id === wrap.dataset.productId;
        });
        if (product && getCoolOffStatus(product) !== "none") {
            updateCoolOffElement(wrap, product);
        }
    }
}

function skipProduct(product) {
    const index = products.indexOf(product);
    if (index === -1) {
        return;
    }

    const skipped = {
        id: `skipped-${Date.now()}-${product.id}`,
        name: product.name,
        price: product.price,
        skippedAt: Date.now()
    };

    products.splice(index, 1);
    skippedItems.push(skipped);
    renderedCardIds.delete(product.id);
    saveState();
    render();

    showUndoMessage(
        `Skipped "${product.name}". ${formatRupees(product.price)} not spent. `,
        `Undo skipping ${product.name}`,
        function () {
            skippedItems = skippedItems.filter(function (item) {
                return item.id !== skipped.id;
            });
            products.splice(index, 0, product);
            saveState();
            render();
            showAppMessage(`"${product.name}" is back on your wishlist.`);
        }
    );
}

let skippedTotalElement = null;

function renderSkippedSummary() {
    if (skippedItems.length === 0) {
        skippedTotalElement = null;
        skippedSummary.textContent = "";
        const empty = document.createElement("p");
        empty.className = "muted-copy";
        empty.textContent =
            "Add a cooling-off timer to a product. If you skip it, the money you kept shows up here.";
        skippedSummary.append(empty);
        return;
    }

    // Keep the same total element so the amount can count up from its old value
    if (!skippedTotalElement) {
        skippedTotalElement = document.createElement("strong");
        skippedTotalElement.className = "skipped-total";
    }

    const total = skippedItems.reduce(function (sum, item) {
        return sum + item.price;
    }, 0);

    const caption = document.createElement("p");
    caption.className = "muted-copy";
    caption.textContent =
        `from ${skippedItems.length} skipped item${skippedItems.length === 1 ? "" : "s"}`;

    const list = document.createElement("ul");
    list.className = "skipped-list";
    for (const item of skippedItems.slice(-3).reverse()) {
        const row = document.createElement("li");
        const name = document.createElement("span");
        name.textContent = item.name;
        const price = document.createElement("strong");
        price.textContent = formatRupees(item.price);
        row.append(name, price);
        list.append(row);
    }

    skippedSummary.replaceChildren(skippedTotalElement, caption, list);
    setAnimatedMoney(skippedTotalElement, total);
}


// ------------------------------------------
// 17e. TARGET PRICE & PRICE HISTORY
// ------------------------------------------

const TARGET_PRICE_ERROR = "Target price must be greater than zero, or left blank.";

// Returns 0 when blank and null when the value is not valid.
function readTargetPrice(input) {
    if (input.validity.badInput) {
        return null;
    }
    if (input.value.trim() === "") {
        return 0;
    }
    const value = Number(input.value);
    return Number.isFinite(value) && value > 0 ? value : null;
}

function changeProductPrice(product, newPrice) {
    if (product.price === newPrice) {
        return;
    }
    product.price = newPrice;
    product.priceHistory = product.priceHistory
        .concat({ price: newPrice, at: Date.now() })
        .slice(-MAX_PRICE_HISTORY);
}

function isTargetReached(product) {
    return product.targetPrice > 0 && product.price <= product.targetPrice;
}

function createTargetPriceBadge(product) {
    const reached = isTargetReached(product);
    const badge = document.createElement("span");
    badge.className = `target-badge${reached ? " is-reached" : ""}`;
    badge.textContent = reached
        ? "Target reached"
        : `Target price ${formatRupees(product.targetPrice)}`;
    return badge;
}

function createPriceTrend(product) {
    const difference = product.price - product.priceHistory[0].price;
    if (product.priceHistory.length < 2 || difference === 0) {
        return null;
    }
    const trend = document.createElement("p");
    trend.className = `price-trend ${difference < 0 ? "is-drop" : "is-rise"}`;
    trend.textContent =
        `${difference < 0 ? "▼" : "▲"} ${formatRupees(Math.abs(difference))} ${difference < 0 ? "less" : "more"}`;
    trend.title = "Compared with the first price you saved";
    return trend;
}

function createPriceToggle(product) {
    const isOpen = expandedPriceIds.has(product.id);
    const button = createCardButton(
        "Price history",
        `secondary-button card-toggle${isOpen ? " is-active" : ""}`,
        "price-toggle",
        `Price history for ${product.name}`,
        function () {
            if (expandedPriceIds.has(product.id)) {
                expandedPriceIds.delete(product.id);
            } else {
                expandedPriceIds.add(product.id);
            }
            renderWishlist();
        }
    );
    button.setAttribute("aria-expanded", String(isOpen));
    return button;
}

function createSparkline(product) {
    const history = product.priceHistory;
    const width = 300;
    const height = 70;
    const pad = 8;
    const prices = history.map(function (entry) { return entry.price; });
    const levels = product.targetPrice > 0 ? prices.concat(product.targetPrice) : prices;
    const lowest = Math.min(...levels);
    const range = Math.max(...levels) - lowest || 1;
    const xFor = function (index) {
        return pad + ((width - pad * 2) * index) / (history.length - 1);
    };
    const yFor = function (price) {
        return height - pad - ((price - lowest) / range) * (height - pad * 2);
    };

    const svg = createSvgElement("svg", {
        class: "price-sparkline",
        viewBox: `0 0 ${width} ${height}`,
        role: "img",
        "aria-label":
            `Price went from ${formatRupees(prices[0])} to ${formatRupees(product.price)} over ${history.length} recorded prices`
    });

    if (product.targetPrice > 0) {
        svg.append(createSvgElement("line", {
            class: "price-target-line",
            x1: pad,
            x2: width - pad,
            y1: yFor(product.targetPrice),
            y2: yFor(product.targetPrice)
        }));
    }

    svg.append(createSvgElement("polyline", {
        class: "price-line",
        points: history.map(function (entry, index) {
            return `${xFor(index)},${yFor(entry.price)}`;
        }).join(" ")
    }));

    history.forEach(function (entry, index) {
        const dot = createSvgElement("circle", {
            class: "price-dot",
            cx: xFor(index),
            cy: yFor(entry.price),
            r: index === history.length - 1 ? 4.5 : 3
        });
        const title = createSvgElement("title");
        title.textContent =
            `${new Date(entry.at).toLocaleDateString("en-IN")}: ${formatRupees(entry.price)}`;
        dot.append(title);
        svg.append(dot);
    });

    return svg;
}

function createPricePanel(product) {
    const panel = document.createElement("div");
    panel.className = "price-panel";

    const prices = product.priceHistory.map(function (entry) { return entry.price; });

    if (prices.length > 1) {
        panel.append(createSparkline(product));
    }

    const summary = document.createElement("p");
    summary.className = "price-panel-summary";
    summary.textContent = prices.length > 1
        ? `Lowest ${formatRupees(Math.min(...prices))} · Highest ${formatRupees(Math.max(...prices))}`
        : "No price changes yet. Record a new price when you see one.";
    panel.append(summary);

    if (product.purchased) {
        return panel;
    }

    const form = document.createElement("form");
    form.className = "price-panel-form";
    form.noValidate = true;

    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.step = "0.01";
    input.placeholder = "New price";
    input.dataset.focusKey = "price-input";
    input.setAttribute("aria-label", `New price for ${product.name}`);

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "secondary-button";
    submit.dataset.focusKey = "price-submit";
    submit.textContent = "Record price";

    form.append(input, submit);
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        recordNewPrice(product, Number(input.value));
    });
    panel.append(form);
    return panel;
}

function recordNewPrice(product, newPrice) {
    if (!Number.isFinite(newPrice) || newPrice <= 0) {
        showAppMessage("Enter a price greater than zero.");
        return;
    }
    if (newPrice === product.price) {
        showAppMessage("That is already the current price.");
        return;
    }

    const oldPrice = product.price;
    const oldHistory = product.priceHistory;
    const difference = newPrice - oldPrice;

    changeProductPrice(product, newPrice);
    saveState();
    render();
    rollCardPrice(product, oldPrice);

    showUndoMessage(
        `"${product.name}" is now ${formatRupees(newPrice)} (${formatRupees(Math.abs(difference))} ${difference < 0 ? "less" : "more"}).${isTargetReached(product) ? " Target reached!" : ""} `,
        `Undo price change for ${product.name}`,
        function () {
            product.price = oldPrice;
            product.priceHistory = oldHistory;
            saveState();
            render();
            rollCardPrice(product, newPrice);
            showAppMessage(`"${product.name}" is back to ${formatRupees(oldPrice)}.`);
        }
    );
}


// ------------------------------------------
// 17f. QUICK SAVINGS
// ------------------------------------------

function getSavedPercent(product) {
    return Math.min(100, Math.round(((product.savedAmount || 0) / product.price) * 100));
}

function createSavingsElement(product) {
    const wrap = document.createElement("div");
    wrap.className = "savings-progress-wrap";

    const label = document.createElement("p");
    label.className = "savings-label";
    label.textContent =
        `${formatRupees(product.savedAmount)} saved of ${formatRupees(product.price)}`;

    const bar = document.createElement("progress");
    bar.className = "savings-bar";
    bar.max = 100;
    bar.value = getSavedPercent(product);
    bar.setAttribute("aria-label", `Savings progress for ${product.name}`);

    wrap.append(label, bar);

    if (getAmountLeft(product) > 0) {
        const chips = document.createElement("div");
        chips.className = "savings-chips";
        for (const amount of QUICK_SAVE_AMOUNTS) {
            chips.append(createCardButton(
                `+${formatRupees(amount)}`,
                "savings-chip",
                `save-${amount}`,
                `Add ${formatRupees(amount)} to savings for ${product.name}`,
                function () {
                    addSavings(product, amount);
                }
            ));
        }
        wrap.append(chips);
    }

    return wrap;
}

function addSavings(product, amount) {
    const previousPercent = getSavedPercent(product);
    const added = Math.min(amount, getAmountLeft(product));
    if (added <= 0) {
        return;
    }

    product.savedAmount = roundCalcNumber(product.savedAmount + added);
    saveState();
    render();

    // Grow the rebuilt bar from its old value
    const card = findCard(product.id);
    const bar = card && card.querySelector(".savings-bar");
    if (bar && !prefersReducedMotion()) {
        const newPercent = bar.value;
        bar.value = previousPercent;
        bar.getBoundingClientRect(); // apply the old width before changing it
        bar.value = newPercent;
    }

    showUndoMessage(
        getAmountLeft(product) === 0
            ? `"${product.name}" is fully saved. Ready to buy! `
            : `Added ${formatRupees(added)} to "${product.name}". `,
        `Undo adding ${formatRupees(added)} to ${product.name}`,
        function () {
            product.savedAmount = Math.max(0, roundCalcNumber(product.savedAmount - added));
            saveState();
            render();
            showAppMessage(`${formatRupees(added)} taken back out of "${product.name}".`);
        }
    );
}


// ------------------------------------------
// 17g. COMPARE PRODUCTS
// ------------------------------------------

function createCompareToggle(product) {
    const isSelected = compareIds.has(product.id);
    const button = createCardButton(
        isSelected ? "Comparing" : "Compare",
        `secondary-button card-toggle${isSelected ? " is-active" : ""}`,
        "compare",
        `Compare ${product.name}`,
        function () {
            if (compareIds.has(product.id)) {
                compareIds.delete(product.id);
            } else if (compareIds.size >= MAX_COMPARE_ITEMS) {
                showAppMessage(`You can compare up to ${MAX_COMPARE_ITEMS} products at once.`);
                return;
            } else {
                compareIds.add(product.id);
            }
            renderWishlist();
        }
    );
    button.setAttribute("aria-pressed", String(isSelected));
    return button;
}

function renderCompareBar() {
    const count = compareIds.size;
    const isVisible = count > 0 && activeViewName === "wishlist";

    compareBar.hidden = !isVisible;
    document.body.classList.toggle("compare-active", isVisible);
    compareBarText.textContent = count === 1
        ? "1 selected. Pick one more."
        : `${count} selected`;
    compareOpenButton.disabled = count < 2;
}

function clearCompare() {
    compareIds.clear();
    renderWishlist();
}

function renderCompareTable() {
    const items = products.filter(function (product) {
        return compareIds.has(product.id);
    });
    const remaining = getRemainingBudget();
    const cheapest = Math.min(...items.map(function (item) { return item.price; }));
    const leastLeft = Math.min(...items.map(getAmountLeft));
    const isTie = function (getValue) {
        return new Set(items.map(getValue)).size === 1;
    };
    const priceTie = isTie(function (item) { return item.price; });
    const leftTie = isTie(getAmountLeft);

    const rows = [
        {
            label: "Price",
            value: function (item) { return formatRupees(item.price); },
            isBest: function (item) { return !priceTie && item.price === cheapest; }
        },
        {
            label: "Left to pay",
            value: function (item) { return formatRupees(getAmountLeft(item)); },
            isBest: function (item) { return !leftTie && getAmountLeft(item) === leastLeft; }
        },
        {
            label: "This month",
            value: function (item) { return getBudgetFit(item, remaining).label; }
        },
        { label: "Priority", value: function (item) { return item.priority; } },
        { label: "Category", value: function (item) { return getCategoryLabel(item.category); } },
        {
            label: "Target price",
            value: function (item) {
                if (item.targetPrice === 0) { return "Not set"; }
                return isTargetReached(item)
                    ? `${formatRupees(item.targetPrice)} (reached)`
                    : formatRupees(item.targetPrice);
            }
        },
        {
            label: "Lowest seen",
            value: function (item) {
                return formatRupees(Math.min(...item.priceHistory.map(function (entry) {
                    return entry.price;
                })));
            }
        },
        {
            label: "Cooling off",
            value: function (item) {
                const status = getCoolOffStatus(item);
                if (status === "none") { return "No timer"; }
                return status === "active"
                    ? formatTimeLeft(item.coolOffUntil - Date.now())
                    : "Time to decide";
            }
        },
        { label: "Notes", value: function (item) { return item.notes || "None"; } }
    ];

    if (getWorkTimeLabel(cheapest) !== "") {
        rows.splice(2, 0, {
            label: "Work time",
            value: function (item) { return getWorkTimeLabel(item.price); }
        });
    }

    const table = document.createElement("table");
    table.className = "compare-table";

    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    const corner = document.createElement("td");
    headRow.append(corner);
    for (const item of items) {
        const cell = document.createElement("th");
        cell.scope = "col";
        const name = document.createElement("span");
        name.textContent = item.name;
        cell.append(createCategoryIcon(item.category), name);
        headRow.append(cell);
    }
    head.append(headRow);

    const body = document.createElement("tbody");
    for (const row of rows) {
        const rowElement = document.createElement("tr");
        const label = document.createElement("th");
        label.scope = "row";
        label.textContent = row.label;
        rowElement.append(label);

        for (const item of items) {
            const cell = document.createElement("td");
            cell.textContent = row.value(item);
            if (row.isBest && row.isBest(item)) {
                cell.className = "is-best";
                const best = document.createElement("span");
                best.className = "compare-best";
                best.textContent = "Lowest";
                cell.append(best);
            }
            rowElement.append(cell);
        }
        body.append(rowElement);
    }

    table.append(head, body);
    compareContent.replaceChildren(table);
}

compareOpenButton.addEventListener("click", function () {
    if (compareIds.size < 2) {
        return;
    }
    renderCompareTable();
    compareModal.showModal();
});

compareClearButton.addEventListener("click", function () {
    clearCompare();
    searchInput.focus({ preventScroll: true });
});

compareModalClose.addEventListener("click", function () {
    compareModal.close();
});

compareModal.addEventListener("click", function (event) {
    if (event.target === compareModal) {
        compareModal.close();
    }
});


// ------------------------------------------
// 18. RENDER EVERYTHING
// ------------------------------------------

function render() {

    renderDashboard();

    renderWishlist();

    renderChart();

    renderPlanner();

    renderMapPage();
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
    if (wishlistViewMode === "map") {
        renderWishlistMap();
    }
    if (activeViewName === "map") {
        renderMapPage();
    }
});

for (const tab of viewTabs) {

    tab.addEventListener(
        "click",
        function () {

            navigateTo(tab.dataset.view, function () {
                showView(tab.dataset.view);
            });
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

            navigateTo(button.dataset.openView, function () {
                showView(button.dataset.openView);
            });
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

        if (sharedToken !== "") {
            openOwnWishlist();
            return;
        }

        navigateTo("dashboard", function () {
            showView("dashboard");
        });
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

if (wishlistViewListBtn) {
    wishlistViewListBtn.addEventListener("click", function () {
        if (wishlistViewMode === "list") {
            return;
        }
        wishlistViewMode = "list";
        shouldAnimateMapOpen = false;
        renderWishlist();
    });
}

if (wishlistViewMapBtn) {
    wishlistViewMapBtn.addEventListener("click", function () {
        if (wishlistViewMode === "map") {
            return;
        }
        wishlistViewMode = "map";
        shouldAnimateMapOpen = true;
        renderWishlist();
    });
}

if (wishlistMapShowPurchased) {
    wishlistMapShowPurchased.addEventListener("change", function () {
        mapShowPurchased = wishlistMapShowPurchased.checked;
        if (mapPageShowPurchased) {
            mapPageShowPurchased.checked = mapShowPurchased;
        }
        renderWishlist();
        if (activeViewName === "map") {
            renderMapPage();
        }
    });
}

if (mapPageShowPurchased) {
    mapPageShowPurchased.addEventListener("change", function () {
        mapShowPurchased = mapPageShowPurchased.checked;
        if (wishlistMapShowPurchased) {
            wishlistMapShowPurchased.checked = mapShowPurchased;
        }
        renderMapPage();
        if (wishlistViewMode === "map") {
            renderWishlistMap();
        }
    });
}

if (wishlistGroupToggle) {
    wishlistGroupToggle.addEventListener("click", function () {
        listGroupedByCategory = !listGroupedByCategory;
        renderWishlist();
    });
}

if (wishlistCollapseAllBtn) {
    wishlistCollapseAllBtn.addEventListener("click", function () {
        for (const group of groupProductsByCategory(getVisibleProducts())) {
            collapsedListCategories.add(group.key);
        }
        renderWishlist();
    });
}

if (wishlistExpandAllBtn) {
    wishlistExpandAllBtn.addEventListener("click", function () {
        collapsedListCategories.clear();
        renderWishlist();
    });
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

        render();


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


        const targetPrice = readTargetPrice(productTargetPriceInput);

        if (targetPrice === null) {

            showFormMessage(TARGET_PRICE_ERROR);

            productTargetPriceInput.focus();

            return;
        }


        const photo = productPhotoField.read();

        if (photo === null) {

            showFormMessage(PHOTO_LINK_ERROR);

            productPhotoField.focus();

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

        const createdAt = Date.now();
        const coolOffDays = Number(productCoolOffInput.value);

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
                createdAt,

            savedAmount:
                0,

            plannedMonth:
                "",

            coolOffStartedAt:
                coolOffDays > 0 ? createdAt : null,

            coolOffUntil:
                coolOffDays > 0 ? createdAt + coolOffDays * DAY_MS : null,

            targetPrice:
                targetPrice,

            priceHistory:
                [{ price: price, at: createdAt }],

            photo:
                photo,

            listId:
                sanitizeListId(productListInput.value)
        };

        const submitButtonRect =
            productForm.querySelector(".primary-button").getBoundingClientRect();


        // ------------------------------
        // ADD PRODUCT
        // ------------------------------

        products.push(
            newProduct
        );

        // Show the list that the new item is in
        activeListId = newProduct.listId || "all";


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
        productPhotoField.set("");
        fillListSelect(productListInput, activeListId);
        autoFilledName = "";
        categoryTouched = false;

        showFormMessage("");


        // ------------------------------
        // OPEN WISHLIST
        // ------------------------------

        showView(
            "wishlist"
        );

        window.scrollTo(0, 0);

        flyToWishlistTab(submitButtonRect, newProduct.category);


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
    editTargetPriceInput.value =
        product.targetPrice > 0 ? String(product.targetPrice) : "";
    editCoolOffInput.value = "keep";
    editCoolOffInput.disabled = product.purchased;
    editCoolOffInput.options[0].textContent =
        getCoolOffStatus(product) === "active"
            ? `Keep current (${formatTimeLeft(product.coolOffUntil - Date.now())})`
            : "Keep as it is";
    editPhotoField.set(product.photo);
    fillListSelect(editListInput, product.listId);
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

    const targetPrice = readTargetPrice(editTargetPriceInput);
    if (targetPrice === null) {
        editFormMessage.textContent = TARGET_PRICE_ERROR;
        editTargetPriceInput.focus();
        return;
    }

    const photo = editPhotoField.read();
    if (photo === null) {
        editFormMessage.textContent = PHOTO_LINK_ERROR;
        editPhotoField.focus();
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
    const editedProduct = editingProduct;
    const oldPrice = editingProduct.price;
    changeProductPrice(editingProduct, price);
    editingProduct.targetPrice = targetPrice;
    if (!editingProduct.purchased && editCoolOffInput.value !== "keep") {
        setCoolOff(editingProduct, Number(editCoolOffInput.value));
    }
    editingProduct.category   = category;
    editingProduct.priority   = priority;
    editingProduct.notes      = notes;
    editingProduct.targetDate = targetDate;
    editingProduct.photo      = photo;
    editingProduct.listId     = sanitizeListId(editListInput.value);
    if (editSavedAmountInput) {
        editingProduct.savedAmount = Math.max(0, Number(editSavedAmountInput.value) || 0);
    }

    saveState();
    render();
    closeEditModal();
    rollCardPrice(editedProduct, oldPrice);
    showAppMessage(`"${name}" was updated.`);
});


// ------------------------------------------
// BATCH 3-B: UNDO REMOVE
// ------------------------------------------

let activeUndoAction = null;
let undoTimer        = null;

function clearUndoMessage() {
    clearTimeout(undoTimer);
    activeUndoAction = null;
    appMessage.classList.remove("is-visible");
    appMessage.style.pointerEvents = "";
}

function showUndoMessage(messageText, undoAriaLabel, onUndo, duration = 5000) {
    clearTimeout(messageTimer);
    clearTimeout(undoTimer);
    activeUndoAction = onUndo;
    appMessage.textContent = "";

    const msgText = document.createElement("span");
    msgText.textContent = withSaveWarning(messageText);

    const undoBtn = document.createElement("button");
    undoBtn.className = "undo-button";
    undoBtn.textContent = "Undo";
    undoBtn.type = "button";
    undoBtn.setAttribute("aria-label", undoAriaLabel);
    undoBtn.addEventListener("click", function () {
        if (!activeUndoAction) {
            return;
        }
        const action = activeUndoAction;
        clearTimeout(undoTimer);
        activeUndoAction = null;
        appMessage.style.pointerEvents = "";
        action();
    });

    appMessage.append(msgText, undoBtn);
    appMessage.classList.add("is-visible");
    // pointer-events: none is on .app-message by default; override while visible
    appMessage.style.pointerEvents = "auto";
    updateAppMessagePlacement();

    undoTimer = setTimeout(clearUndoMessage, duration);
}

function removeProductWithUndo(productId, productName) {

    // Find the index before removing
    const index = products.findIndex(function (p) { return p.id === productId; });
    if (index === -1) { return; }

    // Stash for undo
    const removedProduct = products[index];
    const removedIndex   = index;

    // Remove from array
    products.splice(index, 1);
    // Also clear it from the renderedCardIds so it can animate back in
    renderedCardIds.delete(productId);

    saveState();
    render();

    showUndoMessage(
        `"${productName}" removed. `,
        `Undo removal of ${productName}`,
        function () {
            products.splice(removedIndex, 0, removedProduct);
            saveState();
            render();
            showAppMessage(`"${productName}" restored.`);
        }
    );
}


// ------------------------------------------
// BATCH 3-C: EXPORT & IMPORT
// ------------------------------------------

function exportData() {
    const state = JSON.stringify(
        Object.assign(buildStateSnapshot(), {
            features: validateFeatureSettings(featureSettings)
        }),
        null,
        2
    );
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

        const imported = sanitizeProducts(
            state.products.filter(function (product) {
                return (
                    product &&
                    typeof product.name === "string" &&
                    product.name.trim() !== ""
                );
            })
        );

        if (imported.length === 0) {
            showAppMessage("Import failed: no valid products found in file.");
            return;
        }

        const importedLabel =
            `${imported.length} product${imported.length === 1 ? "" : "s"}`;

        if (
            products.length > 0 &&
            !window.confirm(
                `Replace your current wishlist (${products.length} item${products.length === 1 ? "" : "s"}) with ${importedLabel} from this file?`
            )
        ) {
            showAppMessage("Import cancelled. Your wishlist was not changed.");
            return;
        }

        const previous = Object.assign(buildStateSnapshot(), {
            features: validateFeatureSettings(featureSettings)
        });

        const applyData = function (data) {
            products = data.products;
            monthlyBudget = data.monthlyBudget;
            monthlyIncome = data.monthlyIncome;
            skippedItems = data.skippedItems;
            lists = data.lists;
            if (data.features !== undefined) {
                featureSettings = validateFeatureSettings(data.features);
                saveFeatureSettings();
                syncFeaturesMenuUI();
            }
            renderedCardIds.clear();
            saveState();
            render();
            applyAllFeatures();
        };

        // Replace current data and persist
        applyData({
            products: imported,
            monthlyBudget:
                Number.isFinite(state.monthlyBudget) && state.monthlyBudget > 0
                    ? state.monthlyBudget
                    : monthlyBudget,
            monthlyIncome: sanitizeMonthlyIncome(state.monthlyIncome),
            skippedItems: sanitizeSkippedItems(state.skippedItems),
            lists: sanitizeLists(state.lists),
            features: state.features
        });

        showUndoMessage(
            `Imported ${importedLabel}. `,
            "Undo import",
            function () {
                applyData(previous);
                showAppMessage("Import undone. Your previous wishlist is back.");
            },
            12000
        );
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


// ------------------------------------------
// 27b. BUILT-IN CALCULATOR
// ------------------------------------------

const calcStorageKey = "my-wishlist-calc-v1";
const calcPhoneMedia = window.matchMedia("(max-width: 760px)");
const calcReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const calcState = {
    open: false,
    minimized: false,
    x: null,
    y: null,
    currentInput: "0",
    previousValue: null,
    operator: null,
    waitingForSecond: false,
    justEvaluated: false,
    hasActiveEntry: false,
    error: false,
    currentIsMoney: false,
    previousIsMoney: false,
    history: []
};

let calcCloseTimer = null;

function isCalcPhoneViewport() {
    return calcPhoneMedia.matches;
}

function saveCalcState() {
    try {
        const data = {
            open: calcState.open,
            minimized: calcState.minimized,
            x: calcState.x,
            y: calcState.y
        };
        localStorage.setItem(calcStorageKey, JSON.stringify(data));
    } catch (error) {
        console.error("Unable to save calculator state:", error);
    }
}

function readCalcState() {
    try {
        const raw = localStorage.getItem(calcStorageKey);
        if (!raw) {
            return;
        }
        const saved = JSON.parse(raw);
        if (!saved || typeof saved !== "object") {
            return;
        }
        calcState.open = saved.open === true;
        calcState.minimized = saved.minimized === true;
        calcState.x = Number.isFinite(saved.x) ? saved.x : null;
        calcState.y = Number.isFinite(saved.y) ? saved.y : null;
    } catch (error) {
        console.error("Unable to read calculator state:", error);
    }
}

function roundCalcNumber(value) {
    if (!Number.isFinite(value)) {
        return 0;
    }
    const rounded = Math.round((value + Math.sign(value) * Number.EPSILON) * 100) / 100;
    return Object.is(rounded, -0) ? 0 : rounded;
}

function getOperatorSymbol(op) {
    if (op === "*") { return "×"; }
    if (op === "/") { return "÷"; }
    if (op === "-") { return "−"; }
    return "+";
}

function formatCalcValue(num, isMoney) {
    const clean = roundCalcNumber(num);
    return isMoney ? formatRupees(clean) : String(clean);
}

function calculateBinary(left, right, operator) {
    if (operator === "+") { return roundCalcNumber(left + right); }
    if (operator === "-") { return roundCalcNumber(left - right); }
    if (operator === "*") { return roundCalcNumber(left * right); }
    if (operator === "/") {
        if (right === 0) {
            return null;
        }
        return roundCalcNumber(left / right);
    }
    return roundCalcNumber(right);
}

function updateCalcBudgetLine() {
    if (!calcBudgetLine) {
        return;
    }
    calcBudgetLine.textContent = `Remaining budget: ${formatRupees(getRemainingBudget())}`;
}

function renderCalcHistory() {
    if (!calcHistoryList) {
        return;
    }
    calcHistoryList.textContent = "";

    if (calcState.history.length === 0) {
        const empty = document.createElement("li");
        empty.className = "calc-history-empty";
        empty.textContent = "No calculations yet.";
        calcHistoryList.append(empty);
        return;
    }

    for (const entry of calcState.history) {
        const item = document.createElement("li");
        item.className = "calc-history-item";

        const expr = document.createElement("span");
        expr.textContent = entry.expr;

        const res = document.createElement("strong");
        res.textContent = entry.result;

        item.append(expr, res);
        calcHistoryList.append(item);
    }
}

function recordCalcHistory(exprText, resultText) {
    calcState.history.unshift({
        expr: exprText,
        result: resultText
    });
    if (calcState.history.length > 5) {
        calcState.history.length = 5;
    }
    renderCalcHistory();
}

function clearCalcHistory() {
    calcState.history = [];
    renderCalcHistory();
}

function renderCalcDisplay() {
    if (!calcDisplay || !calcExpression) {
        return;
    }

    if (calcState.error) {
        calcDisplay.textContent = "Can't divide by 0";
        calcDisplay.classList.add("is-error");
        calcExpression.textContent = "";
    } else {
        calcDisplay.classList.remove("is-error");

        if (calcState.currentIsMoney) {
            calcDisplay.textContent = formatCalcValue(Number(calcState.currentInput), true);
        } else {
            calcDisplay.textContent = calcState.currentInput;
        }

        if (calcState.operator && calcState.previousValue !== null) {
            calcExpression.textContent =
                `${formatCalcValue(calcState.previousValue, calcState.previousIsMoney)} ${getOperatorSymbol(calcState.operator)}`;
        } else {
            calcExpression.textContent = "";
        }
    }

    for (const btn of calcOpButtons) {
        const isActiveOp = !calcState.error && calcState.operator === btn.dataset.calcOp;
        btn.classList.toggle("is-active", isActiveOp);
    }
}

function handleCalcClear() {
    calcState.currentInput = "0";
    calcState.previousValue = null;
    calcState.operator = null;
    calcState.waitingForSecond = false;
    calcState.justEvaluated = false;
    calcState.hasActiveEntry = false;
    calcState.error = false;
    calcState.currentIsMoney = false;
    calcState.previousIsMoney = false;
    renderCalcDisplay();
}

function handleCalcBackspace() {
    if (calcState.error || calcState.justEvaluated) {
        handleCalcClear();
        return;
    }
    if (calcState.waitingForSecond) {
        return;
    }
    if (calcState.currentIsMoney) {
        // Convert formatted money back to plain editable digits when editing via backspace
        calcState.currentIsMoney = false;
    }
    if (calcState.currentInput.length <= 1 || (calcState.currentInput.length === 2 && calcState.currentInput.startsWith("-"))) {
        calcState.currentInput = "0";
    } else {
        calcState.currentInput = calcState.currentInput.slice(0, -1);
    }
    renderCalcDisplay();
}

function handleCalcDigit(digit) {
    if (calcState.error) {
        handleCalcClear();
    }

    if (calcState.justEvaluated) {
        calcState.previousValue = null;
        calcState.operator = null;
        calcState.previousIsMoney = false;
        calcState.justEvaluated = false;
        calcState.currentIsMoney = false;
        calcState.currentInput = digit;
    } else if (calcState.waitingForSecond) {
        calcState.currentInput = digit;
        calcState.waitingForSecond = false;
        calcState.currentIsMoney = false;
    } else {
        if (calcState.currentIsMoney) {
            calcState.currentIsMoney = false;
            calcState.currentInput = digit;
        } else if (calcState.currentInput === "0") {
            calcState.currentInput = digit;
        } else if (calcState.currentInput.length < 16) {
            calcState.currentInput += digit;
        }
    }

    calcState.hasActiveEntry = true;
    renderCalcDisplay();
}

function handleCalcDecimal() {
    if (calcState.error) {
        handleCalcClear();
    }

    if (calcState.justEvaluated) {
        calcState.previousValue = null;
        calcState.operator = null;
        calcState.previousIsMoney = false;
        calcState.justEvaluated = false;
        calcState.currentIsMoney = false;
        calcState.currentInput = "0.";
        calcState.hasActiveEntry = true;
        renderCalcDisplay();
        return;
    }

    if (calcState.waitingForSecond) {
        calcState.currentInput = "0.";
        calcState.waitingForSecond = false;
        calcState.currentIsMoney = false;
        calcState.hasActiveEntry = true;
        renderCalcDisplay();
        return;
    }

    if (calcState.currentIsMoney) {
        calcState.currentIsMoney = false;
    }

    if (!calcState.currentInput.includes(".")) {
        calcState.currentInput += ".";
        calcState.hasActiveEntry = true;
    }
    renderCalcDisplay();
}

function handleCalcOperator(nextOp) {
    if (calcState.error) {
        handleCalcClear();
    }

    const inputValue = Number(calcState.currentInput);

    if (calcState.operator && calcState.waitingForSecond) {
        calcState.operator = nextOp;
        renderCalcDisplay();
        return;
    }

    if (calcState.previousValue === null || calcState.justEvaluated) {
        calcState.previousValue = roundCalcNumber(inputValue);
        calcState.previousIsMoney = calcState.currentIsMoney;
    } else if (calcState.operator) {
        const result = calculateBinary(calcState.previousValue, inputValue, calcState.operator);
        if (result === null) {
            calcState.error = true;
            renderCalcDisplay();
            return;
        }
        const combinedMoney = calcState.previousIsMoney || calcState.currentIsMoney;
        calcState.previousValue = result;
        calcState.previousIsMoney = combinedMoney;
        calcState.currentInput = String(result);
        calcState.currentIsMoney = combinedMoney;
    }

    calcState.operator = nextOp;
    calcState.waitingForSecond = true;
    calcState.justEvaluated = false;
    calcState.hasActiveEntry = true;
    renderCalcDisplay();
}

function handleCalcPercent() {
    if (calcState.error) {
        return;
    }

    const currentVal = Number(calcState.currentInput);
    let pctResult;

    if (
        calcState.previousValue !== null &&
        (calcState.operator === "+" || calcState.operator === "-") &&
        !calcState.waitingForSecond
    ) {
        pctResult = roundCalcNumber((calcState.previousValue * currentVal) / 100);
    } else {
        pctResult = roundCalcNumber(currentVal / 100);
        calcState.waitingForSecond = false;
    }

    calcState.currentInput = String(pctResult);
    calcState.hasActiveEntry = true;
    renderCalcDisplay();
}

function handleCalcEquals() {
    if (calcState.error) {
        return;
    }

    if (calcState.operator === null || calcState.previousValue === null) {
        calcState.justEvaluated = true;
        renderCalcDisplay();
        return;
    }

    const rightVal = Number(calcState.currentInput);
    const result = calculateBinary(calcState.previousValue, rightVal, calcState.operator);

    if (result === null) {
        calcState.error = true;
        renderCalcDisplay();
        return;
    }

    const resultIsMoney = calcState.previousIsMoney || calcState.currentIsMoney;
    const exprText =
        `${formatCalcValue(calcState.previousValue, calcState.previousIsMoney)} ${getOperatorSymbol(calcState.operator)} ${formatCalcValue(rightVal, calcState.currentIsMoney)}`;
    const resultText = formatCalcValue(result, resultIsMoney);

    recordCalcHistory(exprText, resultText);

    calcState.currentInput = String(result);
    calcState.currentIsMoney = resultIsMoney;
    calcState.previousValue = null;
    calcState.previousIsMoney = false;
    calcState.operator = null;
    calcState.waitingForSecond = false;
    calcState.justEvaluated = true;
    calcState.hasActiveEntry = true;
    renderCalcDisplay();
}

function sendMoneyValueToCalculator(amount) {
    if (!calcState.open) {
        openCalculator(false);
    }
    if (calcState.minimized && isCalcPhoneViewport()) {
        calcState.minimized = false;
        syncCalcMinimizedState();
        saveCalcState();
    }

    if (calcState.error) {
        handleCalcClear();
    }

    const cleanAmount = roundCalcNumber(amount);

    if (calcState.justEvaluated || !calcState.hasActiveEntry) {
        // Fresh calculation after "=" or from clean state
        calcState.previousValue = null;
        calcState.previousIsMoney = false;
        calcState.operator = null;
        calcState.waitingForSecond = false;
        calcState.justEvaluated = false;
        calcState.currentInput = String(cleanAmount);
        calcState.currentIsMoney = true;
        calcState.hasActiveEntry = true;
        renderCalcDisplay();
        return;
    }

    if (calcState.operator && calcState.waitingForSecond) {
        // An operator is already waiting for the second number
        calcState.currentInput = String(cleanAmount);
        calcState.currentIsMoney = true;
        calcState.waitingForSecond = false;
        calcState.hasActiveEntry = true;
        renderCalcDisplay();
        return;
    }

    // A number is already displayed and no operator is waiting: auto-insert "+"
    const currentVal = Number(calcState.currentInput);
    if (calcState.operator && calcState.previousValue !== null) {
        const runningTotal = calculateBinary(calcState.previousValue, currentVal, calcState.operator);
        if (runningTotal === null) {
            calcState.error = true;
            renderCalcDisplay();
            return;
        }
        calcState.previousValue = runningTotal;
        calcState.previousIsMoney = calcState.previousIsMoney || calcState.currentIsMoney;
    } else {
        calcState.previousValue = roundCalcNumber(currentVal);
        calcState.previousIsMoney = calcState.currentIsMoney;
    }

    calcState.operator = "+";
    calcState.waitingForSecond = false;
    calcState.justEvaluated = false;
    calcState.currentInput = String(cleanAmount);
    calcState.currentIsMoney = true;
    calcState.hasActiveEntry = true;
    renderCalcDisplay();
}

function sendPriceToCalculator(price) {
    if (!isFeatureEnabled("calculator")) {
        return;
    }
    sendMoneyValueToCalculator(price);
}

function useRemainingBudgetInCalc() {
    const remaining = roundCalcNumber(getRemainingBudget());
    if (calcState.error) {
        handleCalcClear();
    }

    if (calcState.operator && calcState.waitingForSecond) {
        calcState.currentInput = String(remaining);
        calcState.currentIsMoney = true;
        calcState.waitingForSecond = false;
        calcState.hasActiveEntry = true;
    } else {
        calcState.previousValue = null;
        calcState.previousIsMoney = false;
        calcState.operator = null;
        calcState.waitingForSecond = false;
        calcState.justEvaluated = false;
        calcState.currentInput = String(remaining);
        calcState.currentIsMoney = true;
        calcState.hasActiveEntry = true;
    }

    renderCalcDisplay();
}

function clampCalcPosition(x, y) {
    if (!calcPanel) {
        return { x: x, y: y };
    }
    const rect = calcPanel.getBoundingClientRect();
    const width = rect.width || 300;
    const height = rect.height || 430;
    const maxX = Math.max(8, window.innerWidth - width - 8);
    const maxY = Math.max(8, window.innerHeight - height - 8);
    return {
        x: Math.min(Math.max(8, x), maxX),
        y: Math.min(Math.max(8, y), maxY)
    };
}

function applyCalcPosition() {
    if (!calcPanel || !calcState.open) {
        return;
    }

    if (isCalcPhoneViewport()) {
        calcPanel.style.left = "";
        calcPanel.style.top = "";
        calcPanel.style.right = "";
        calcPanel.style.bottom = "";
        return;
    }

    if (Number.isFinite(calcState.x) && Number.isFinite(calcState.y)) {
        const clamped = clampCalcPosition(calcState.x, calcState.y);
        calcState.x = clamped.x;
        calcState.y = clamped.y;
        calcPanel.style.left = `${clamped.x}px`;
        calcPanel.style.top = `${clamped.y}px`;
        calcPanel.style.right = "auto";
        calcPanel.style.bottom = "auto";
    } else {
        calcPanel.style.left = "";
        calcPanel.style.top = "";
        calcPanel.style.right = "";
        calcPanel.style.bottom = "";
    }
}

function updateAppMessagePlacement() {
    if (!appMessage) {
        return;
    }

    appMessage.classList.remove("app-message-left", "app-message-top", "app-message-right");

    if (isCalcPhoneViewport()) {
        return;
    }

    const activePanels = [];
    if (calcState.open && calcPanel && !calcPanel.hidden) {
        activePanels.push(calcPanel.getBoundingClientRect());
    }
    if (featuresMenu && !featuresMenu.hidden) {
        activePanels.push(featuresMenu.getBoundingClientRect());
    }

    if (activePanels.length === 0) {
        return;
    }

    const msgWidth = Math.min(420, window.innerWidth - 40);
    const msgHeight = appMessage.offsetHeight || 52;
    const candidates = [
        { cls: ["app-message-right"], left: window.innerWidth - 20 - msgWidth, top: window.innerHeight - 16 - msgHeight },
        { cls: ["app-message-left"], left: 20, top: window.innerHeight - 16 - msgHeight },
        { cls: ["app-message-top", "app-message-left"], left: 20, top: 90 },
        { cls: ["app-message-top", "app-message-right"], left: window.innerWidth - 20 - msgWidth, top: 90 }
    ];

    for (const candidate of candidates) {
        const overlapsAny = activePanels.some(function (rect) {
            return (
                candidate.left < rect.right + 12 &&
                candidate.left + msgWidth > rect.left - 12 &&
                candidate.top < rect.bottom + 12 &&
                candidate.top + msgHeight > rect.top - 12
            );
        });

        if (!overlapsAny) {
            for (const className of candidate.cls) {
                appMessage.classList.add(className);
            }
            return;
        }
    }
}

function syncCalcMinimizedState() {
    if (!calcPanel || !calcMinimize) {
        return;
    }
    const minimizedOnPhone = isCalcPhoneViewport() && calcState.minimized;
    calcPanel.classList.toggle("is-minimized", minimizedOnPhone);
    document.body.classList.toggle("calc-minimized", calcState.open && minimizedOnPhone);
    calcMinimize.setAttribute("aria-pressed", String(calcState.minimized));
    calcMinimize.setAttribute("aria-label", calcState.minimized ? "Expand calculator" : "Minimize calculator");
    calcMinimize.textContent = calcState.minimized ? "▴" : "▾";
    calcMinimize.title = calcState.minimized ? "Expand calculator" : "Minimize calculator";
}

function syncCalcToggleButton() {
    if (!calcToggle) {
        return;
    }
    calcToggle.classList.toggle("is-active", calcState.open);
    calcToggle.setAttribute("aria-pressed", String(calcState.open));
    calcToggle.setAttribute("aria-label", calcState.open ? "Close calculator" : "Open calculator");
    calcToggle.title = calcState.open ? "Close calculator" : "Open calculator";
}

function openCalculator(focusPanel = true) {
    if (!calcPanel || !isFeatureEnabled("calculator")) {
        return;
    }
    clearTimeout(calcCloseTimer);
    calcPanel.classList.remove("is-closing");
    calcPanel.hidden = false;
    calcState.open = true;

    document.body.classList.add("calc-open");
    syncCalcMinimizedState();
    syncCalcToggleButton();
    updateCalcBudgetLine();
    renderCalcDisplay();
    applyCalcPosition();
    updateAppMessagePlacement();
    saveCalcState();

    if (focusPanel) {
        calcPanel.focus({ preventScroll: true });
    }
}

function closeCalculator(restoreFocus = false) {
    if (!calcPanel || calcPanel.hidden) {
        return;
    }

    calcState.open = false;
    document.body.classList.remove("calc-open", "calc-minimized");
    syncCalcToggleButton();
    updateAppMessagePlacement();
    saveCalcState();

    clearTimeout(calcCloseTimer);
    if (calcReducedMotion.matches) {
        calcPanel.hidden = true;
        calcPanel.classList.remove("is-closing");
    } else {
        calcPanel.classList.add("is-closing");
        calcCloseTimer = setTimeout(function () {
            calcPanel.hidden = true;
            calcPanel.classList.remove("is-closing");
        }, 150);
    }

    if (restoreFocus && calcToggle) {
        calcToggle.focus();
    }
}

function toggleCalculatorMinimize() {
    calcState.minimized = !calcState.minimized;
    syncCalcMinimizedState();
    updateAppMessagePlacement();
    saveCalcState();
}

// Dragging on desktop title bar
let calcDragState = null;

if (calcHeader && calcPanel) {
    calcHeader.addEventListener("pointerdown", function (event) {
        if (isCalcPhoneViewport() || event.button !== 0 || event.target.closest("button")) {
            return;
        }
        const rect = calcPanel.getBoundingClientRect();
        calcDragState = {
            startX: event.clientX,
            startY: event.clientY,
            origLeft: rect.left,
            origTop: rect.top
        };
        calcPanel.classList.add("is-dragging");
        event.preventDefault();
    });

    document.addEventListener("pointermove", function (event) {
        if (!calcDragState) {
            return;
        }
        const nextX = calcDragState.origLeft + (event.clientX - calcDragState.startX);
        const nextY = calcDragState.origTop + (event.clientY - calcDragState.startY);
        const clamped = clampCalcPosition(nextX, nextY);
        calcState.x = clamped.x;
        calcState.y = clamped.y;
        applyCalcPosition();
        updateAppMessagePlacement();
    });

    document.addEventListener("pointerup", function () {
        if (!calcDragState) {
            return;
        }
        calcDragState = null;
        calcPanel.classList.remove("is-dragging");
        saveCalcState();
    });
}

if (calcToggle) {
    calcToggle.addEventListener("click", function () {
        if (calcState.open) {
            closeCalculator(false);
        } else {
            openCalculator(true);
        }
    });
}

if (calcClose) {
    calcClose.addEventListener("click", function () {
        closeCalculator(true);
    });
}

if (calcMinimize) {
    calcMinimize.addEventListener("click", toggleCalculatorMinimize);
}

if (calcUseBudget) {
    calcUseBudget.addEventListener("click", useRemainingBudgetInCalc);
}

if (calcClearHistory) {
    calcClearHistory.addEventListener("click", clearCalcHistory);
}

if (calcPanel) {
    // Button clicks on the keypad
    calcPanel.addEventListener("click", function (event) {
        const key = event.target.closest(".calc-key");
        if (!key) {
            return;
        }
        if (key.dataset.calcDigit !== undefined) {
            handleCalcDigit(key.dataset.calcDigit);
        } else if (key.dataset.calcOp) {
            handleCalcOperator(key.dataset.calcOp);
        } else if (key.dataset.calcAction === "decimal") {
            handleCalcDecimal();
        } else if (key.dataset.calcAction === "clear") {
            handleCalcClear();
        } else if (key.dataset.calcAction === "backspace") {
            handleCalcBackspace();
        } else if (key.dataset.calcAction === "percent") {
            handleCalcPercent();
        } else if (key.dataset.calcAction === "equals") {
            handleCalcEquals();
        }
    });

    // Keep keyboard typing scoped strictly to when focus is inside #calc-panel
    calcPanel.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            event.preventDefault();
            closeCalculator(true);
            return;
        }

        if (/^[0-9]$/.test(event.key)) {
            event.preventDefault();
            handleCalcDigit(event.key);
            return;
        }

        if (event.key === ".") {
            event.preventDefault();
            handleCalcDecimal();
            return;
        }

        if (event.key === "+" || event.key === "-" || event.key === "*" || event.key === "/") {
            event.preventDefault();
            handleCalcOperator(event.key);
            return;
        }

        if (event.key === "%") {
            event.preventDefault();
            handleCalcPercent();
            return;
        }

        if (event.key === "Backspace") {
            event.preventDefault();
            handleCalcBackspace();
            return;
        }

        if (event.key === "c" || event.key === "C" || event.key === "Delete") {
            event.preventDefault();
            handleCalcClear();
            return;
        }

        if (event.key === "=") {
            event.preventDefault();
            handleCalcEquals();
            return;
        }

        if (event.key === "Enter") {
            const actionBtn = event.target.closest("#calc-close, #calc-minimize, #calc-clear-history, #calc-use-budget");
            if (!actionBtn) {
                event.preventDefault();
                handleCalcEquals();
            }
        }
    });
}

// ------------------------------------------
// 27c. FEATURES MENU (⋮)
// ------------------------------------------

let workHoursExtraEl = null;

function applyCalculatorFeature(isOn) {
    if (calcToggle) {
        calcToggle.hidden = !isOn;
    }

    if (!isOn) {
        if (calcPanel) {
            clearTimeout(calcCloseTimer);
            calcPanel.classList.remove("is-closing");
            calcPanel.hidden = true;
        }
        document.body.classList.remove("calc-open", "calc-minimized");
        updateAppMessagePlacement();
    } else {
        syncCalcToggleButton();
        if (calcState.open) {
            openCalculator(false);
        }
    }

    updateWishlistCardPrices();
}

function applyWorkHoursFeature(isOn) {
    if (workHoursExtraEl) {
        workHoursExtraEl.hidden = !isOn;
    }
    updateWishlistWorkTimeLabels();
    updatePlannerWorkTimeLabels();
    updateAppMessagePlacement();
}

function applyPlannerTabFeature(isOn) {
    const plannerTab = document.querySelector('.view-tab[data-view="planner"]');
    const plannerView = document.querySelector("#planner-view");

    if (plannerTab) {
        plannerTab.hidden = !isOn;
    }

    if (!isOn && plannerView && !plannerView.hidden) {
        showView("dashboard");
    }
}

// How to add a feature:
// 1. Add an object { id, label, description, defaultOn, onChange(isOn) } to featureList.
// 2. Put the show/hide DOM updates inside onChange(isOn).
const featureList = [
    {
        id: "calculator",
        label: "Calculator",
        description: "Quick math panel and clickable card prices.",
        defaultOn: true,
        onChange: applyCalculatorFeature
    },
    {
        id: "work-hours",
        label: "Cost in work hours",
        description: "Show card prices in work hours using your monthly income.",
        defaultOn: false,
        onChange: applyWorkHoursFeature
    },
    {
        id: "planner-tab",
        label: "Planner tab",
        description: "Show the Planner tab in the top navigation bar.",
        defaultOn: true,
        onChange: applyPlannerTabFeature
    },
    {
        id: "category-scenes",
        label: "Category effects",
        description: "Play a short effect the first time you open a category.",
        defaultOn: true,
        onChange: applyCategoryScenesFeature
    }
];

function validateFeatureSettings(raw) {
    const validated = {};
    const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};

    for (const feature of featureList) {
        validated[feature.id] =
            typeof source[feature.id] === "boolean"
                ? source[feature.id]
                : feature.defaultOn;
    }

    return validated;
}

function isFeatureEnabled(featureId) {
    if (Object.prototype.hasOwnProperty.call(featureSettings, featureId)) {
        return featureSettings[featureId] === true;
    }
    const found = featureList.find(function (feature) {
        return feature.id === featureId;
    });
    return found ? found.defaultOn : false;
}

function saveFeatureSettings() {
    try {
        localStorage.setItem(
            featuresStorageKey,
            JSON.stringify(validateFeatureSettings(featureSettings))
        );
    } catch (error) {
        console.error("Unable to save feature settings:", error);
        showAppMessage("Your feature settings could not be saved in browser storage.");
    }
}

function readFeatureSettings() {
    try {
        const raw = localStorage.getItem(featuresStorageKey);
        if (!raw) {
            featureSettings = validateFeatureSettings({});
            return;
        }
        featureSettings = validateFeatureSettings(JSON.parse(raw));
    } catch (error) {
        console.error("Unable to load feature settings:", error);
        featureSettings = validateFeatureSettings({});
        showAppMessage("Your feature settings could not be loaded from browser storage.");
    }
}

function buildIncomeFormElement() {
    const form = document.createElement("form");
    form.id = "income-form";
    form.className = "feature-income-form";
    form.noValidate = true;

    const label = document.createElement("label");
    label.htmlFor = "monthly-income";
    label.textContent = "Monthly income ";

    const optional = document.createElement("span");
    optional.className = "optional-label";
    optional.textContent = "Optional";
    label.append(optional);

    const hint = document.createElement("p");
    hint.id = "income-hint";
    hint.className = "feature-income-hint";
    hint.textContent = "Used to show prices in hours of work. Stays in your browser.";

    const wrap = document.createElement("div");
    wrap.className = "budget-input-wrap";

    const symbol = document.createElement("span");
    symbol.setAttribute("aria-hidden", "true");
    symbol.textContent = "₹";

    const input = document.createElement("input");
    input.type = "number";
    input.id = "monthly-income";
    input.min = "0";
    input.step = "1";
    input.placeholder = "Not set";
    input.setAttribute("aria-describedby", "income-hint");

    const submit = document.createElement("button");
    submit.className = "secondary-button";
    submit.type = "submit";
    submit.textContent = "Save";

    wrap.append(symbol, input, submit);
    form.append(label, hint, wrap);

    incomeForm = form;
    monthlyIncomeInput = input;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (monthlyIncomeInput.validity.badInput) {
            showAppMessage(
                "Enter a valid monthly income of 0 or more, or leave it blank to clear."
            );
            monthlyIncomeInput.focus();
            return;
        }

        const rawIncome = monthlyIncomeInput.value.trim();

        if (rawIncome === "") {
            monthlyIncome = 0;
            saveState();
            renderDashboard();
            updateWishlistWorkTimeLabels();
            updatePlannerWorkTimeLabels();
            showAppMessage("Monthly income cleared.");
            return;
        }

        const newIncome = Number(rawIncome);

        if (!Number.isFinite(newIncome) || newIncome < 0) {
            showAppMessage(
                "Enter a valid monthly income of 0 or more, or leave it blank to clear."
            );
            monthlyIncomeInput.focus();
            return;
        }

        monthlyIncome = newIncome;
        saveState();
        renderDashboard();
        updateWishlistWorkTimeLabels();
        updatePlannerWorkTimeLabels();

        showAppMessage(
            newIncome === 0
                ? "Monthly income cleared."
                : `Monthly income saved (${formatRupees(newIncome)}).`
        );
    });

    return form;
}

function buildFeaturesMenu() {
    if (!featuresMenuList) {
        return;
    }

    featuresMenuList.textContent = "";
    workHoursExtraEl = null;

    for (const feature of featureList) {
        const row = document.createElement("div");
        row.className = "feature-row";

        const head = document.createElement("div");
        head.className = "feature-row-head";

        const copy = document.createElement("div");
        copy.className = "feature-row-copy";

        const inputId = `feature-switch-${feature.id}`;
        const label = document.createElement("label");
        label.className = "feature-row-label";
        label.htmlFor = inputId;
        label.textContent = feature.label;

        const desc = document.createElement("p");
        desc.className = "feature-row-description";
        desc.textContent = feature.description;

        copy.append(label, desc);

        const switchLabel = document.createElement("label");
        switchLabel.className = "feature-switch";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = inputId;
        checkbox.className = "feature-switch-input";
        checkbox.dataset.featureId = feature.id;
        checkbox.setAttribute("role", "switch");
        const enabled = isFeatureEnabled(feature.id);
        checkbox.checked = enabled;
        checkbox.setAttribute("aria-checked", String(enabled));
        checkbox.setAttribute("aria-label", feature.label);

        const track = document.createElement("span");
        track.className = "feature-switch-track";
        track.setAttribute("aria-hidden", "true");

        const knob = document.createElement("span");
        knob.className = "feature-switch-knob";
        track.append(knob);

        switchLabel.append(checkbox, track);
        head.append(copy, switchLabel);
        row.append(head);

        if (feature.id === "work-hours") {
            const extra = document.createElement("div");
            extra.className = "feature-extra";
            extra.hidden = !enabled;
            extra.append(buildIncomeFormElement());
            workHoursExtraEl = extra;
            row.append(extra);
        }

        checkbox.addEventListener("change", function () {
            const isOn = checkbox.checked;
            featureSettings[feature.id] = isOn;
            checkbox.setAttribute("aria-checked", String(isOn));
            saveFeatureSettings();
            feature.onChange(isOn);
        });

        featuresMenuList.append(row);
    }
}

function syncFeaturesMenuUI() {
    if (!featuresMenuList) {
        return;
    }
    const inputs = featuresMenuList.querySelectorAll(".feature-switch-input");
    for (const input of inputs) {
        const enabled = isFeatureEnabled(input.dataset.featureId);
        input.checked = enabled;
        input.setAttribute("aria-checked", String(enabled));
    }
}

function applyAllFeatures() {
    for (const feature of featureList) {
        feature.onChange(isFeatureEnabled(feature.id));
    }
}

function positionFeaturesMenu() {
    if (!featuresMenu || !featuresToggle || featuresMenu.hidden) {
        return;
    }

    if (isCalcPhoneViewport()) {
        featuresMenu.style.top = "";
        featuresMenu.style.right = "";
        featuresMenu.style.left = "";
        featuresMenu.style.bottom = "";
        return;
    }

    const rect = featuresToggle.getBoundingClientRect();
    const rightOffset = Math.max(16, window.innerWidth - rect.right);
    featuresMenu.style.top = `${Math.round(rect.bottom + 8)}px`;
    featuresMenu.style.right = `${Math.round(rightOffset)}px`;
    featuresMenu.style.left = "auto";
    featuresMenu.style.bottom = "auto";
}

function openFeaturesMenu() {
    if (!featuresMenu || !featuresToggle) {
        return;
    }

    featuresMenu.hidden = false;
    document.body.classList.add("features-menu-open");
    featuresToggle.classList.add("is-active");
    featuresToggle.setAttribute("aria-expanded", "true");
    positionFeaturesMenu();
    updateAppMessagePlacement();

    const firstSwitch = featuresMenu.querySelector(".feature-switch-input");
    if (firstSwitch) {
        firstSwitch.focus({ preventScroll: true });
    } else {
        featuresMenu.focus({ preventScroll: true });
    }
}

function closeFeaturesMenu(restoreFocus = false) {
    if (!featuresMenu || !featuresToggle || featuresMenu.hidden) {
        return;
    }

    featuresMenu.hidden = true;
    document.body.classList.remove("features-menu-open");
    featuresToggle.classList.remove("is-active");
    featuresToggle.setAttribute("aria-expanded", "false");
    updateAppMessagePlacement();

    if (restoreFocus) {
        featuresToggle.focus();
    }
}

if (featuresToggle && featuresMenu) {
    featuresToggle.addEventListener("click", function () {
        if (featuresMenu.hidden) {
            openFeaturesMenu();
        } else {
            closeFeaturesMenu(true);
        }
    });

    if (featuresMenuClose) {
        featuresMenuClose.addEventListener("click", function () {
            closeFeaturesMenu(true);
        });
    }

    document.addEventListener("click", function (event) {
        if (featuresMenu.hidden) {
            return;
        }
        if (featuresMenu.contains(event.target) || featuresToggle.contains(event.target)) {
            return;
        }
        const clickedInteractive = Boolean(
            event.target.closest("button, a, input, select, textarea, [tabindex]")
        );
        closeFeaturesMenu(!clickedInteractive);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !featuresMenu.hidden) {
            event.preventDefault();
            closeFeaturesMenu(true);
        }
    });
}

let chartResizeTimer = null;

window.addEventListener("resize", function () {
    clearTimeout(chartResizeTimer);
    chartResizeTimer = setTimeout(function () {
        const drawnChart = chartArea.querySelector(".spending-chart");
        if (
            activeViewName === "dashboard" &&
            drawnChart &&
            Math.abs(drawnChart.viewBox.baseVal.width - chartArea.getBoundingClientRect().width) > 1
        ) {
            renderChart();
        }
    }, 150);
    if (calcState.open && isFeatureEnabled("calculator")) {
        syncCalcMinimizedState();
        applyCalcPosition();
    }
    if (featuresMenu && !featuresMenu.hidden) {
        positionFeaturesMenu();
    }
    updateAppMessagePlacement();
});

// ------------------------------------------
// 27d. ACCOUNTS & SYNC (SUPABASE)
// ------------------------------------------

const sessionStorageKey = "my-wishlist-session-v1";
const syncStorageKey = "my-wishlist-sync-v1";
const guestStorageKey = "my-wishlist-guest-v1";
const MIN_PASSWORD_LENGTH = 8;
const DEFAULT_MONTHLY_BUDGET = 10000;

const accountToggle = document.querySelector("#account-toggle");
const accountModal = document.querySelector("#account-modal");
const accountModalClose = document.querySelector("#account-modal-close");
const accountEyebrow = document.querySelector("#account-eyebrow");
const accountTitle = document.querySelector("#account-title");
const accountIntro = document.querySelector("#account-intro");
const accountForm = document.querySelector("#account-form");
const accountEmailField = document.querySelector("#account-email-field");
const accountEmailInput = document.querySelector("#account-email");
const accountPasswordField = document.querySelector("#account-password-field");
const accountPasswordInput = document.querySelector("#account-password");
const accountShowPassword = document.querySelector("#account-show-password");
const accountMessage = document.querySelector("#account-message");
const accountSubmit = document.querySelector("#account-submit");
const accountLinks = document.querySelector("#account-links");
const accountPanel = document.querySelector("#account-panel");
const accountUserEmail = document.querySelector("#account-user-email");
const accountSyncStatus = document.querySelector("#account-sync-status");
const accountSyncButton = document.querySelector("#account-sync");
const accountLogoutButton = document.querySelector("#account-logout");

let session = null;
// Which account the data on this device belongs to, the last cloud version
// it was based on, and whether it has changes the cloud does not have yet.
let syncMeta = { userId: "", version: 0, dirty: false };
let changeCounter = 0;
let isApplyingCloudData = false;
let syncTimer = null;
let activeSync = null;
let activeRefresh = null;
let lastSyncAt = 0;
let accountMode = "login";
let isAccountBusy = false;

function isAccountConfigured() {
    return SUPABASE_URL !== "" && SUPABASE_PUBLISHABLE_KEY !== "";
}

function readStoredJson(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value && typeof value === "object" ? value : null;
    } catch {
        return null;
    }
}

function writeStoredJson(key, value) {
    try {
        if (value === null) {
            localStorage.removeItem(key);
        } else {
            localStorage.setItem(key, JSON.stringify(value));
        }
    } catch (error) {
        console.error("Unable to save account data:", error);
    }
}

function readStoredSession() {
    const saved = readStoredJson(sessionStorageKey);
    return saved &&
        typeof saved.accessToken === "string" &&
        typeof saved.refreshToken === "string" &&
        typeof saved.userId === "string" &&
        typeof saved.email === "string" &&
        Number.isFinite(saved.expiresAt)
        ? saved
        : null;
}

function readSyncMeta() {
    const saved = readStoredJson(syncStorageKey);
    return {
        userId: saved && typeof saved.userId === "string" ? saved.userId : "",
        version: saved && Number.isInteger(saved.version) ? saved.version : 0,
        dirty: Boolean(saved && saved.dirty === true)
    };
}

function setSyncMeta(changes) {
    syncMeta = Object.assign({}, syncMeta, changes);
    writeStoredJson(syncStorageKey, syncMeta.userId === "" ? null : syncMeta);
}

// ----- Requests -----

async function apiRequest(path, options = {}) {
    const headers = Object.assign(
        { apikey: SUPABASE_PUBLISHABLE_KEY },
        options.headers
    );
    if (options.body !== undefined) {
        headers["Content-Type"] = "application/json";
    }
    if (options.token) {
        headers.Authorization = `Bearer ${options.token}`;
    }

    let response;
    let text;
    try {
        response = await fetch(SUPABASE_URL.replace(/\/+$/, "") + path, {
            method: options.method || "GET",
            headers: headers,
            body: options.body === undefined ? undefined : JSON.stringify(options.body),
            signal: AbortSignal.timeout(15000)
        });
        text = await response.text();
    } catch {
        const offline = new Error("Network request failed");
        offline.code = "offline";
        throw offline;
    }

    let data = null;
    try {
        data = text === "" ? null : JSON.parse(text);
    } catch {
        data = null;
    }

    if (!response.ok) {
        const failure = new Error(`Request failed (${response.status})`);
        failure.status = response.status;
        failure.code = String((data && (data.error_code || data.code || data.error)) || "");
        throw failure;
    }
    return data;
}

function getAccountErrorText(error) {
    const messages = {
        offline: "Could not reach the server. Check your internet connection.",
        invalid_credentials: "Email or password is not correct.",
        email_not_confirmed: "Confirm your email first. Check your inbox for the link.",
        user_already_exists: "This email already has an account. Log in instead.",
        email_exists: "This email already has an account. Log in instead.",
        weak_password: "Choose a stronger password.",
        same_password: "Choose a password you have not used before.",
        email_address_invalid: "Enter a valid email address.",
        email_address_not_authorized: "Emails cannot be sent to this address yet.",
        over_email_send_rate_limit: "Too many emails were sent. Try again later.",
        over_request_rate_limit: "Too many attempts. Wait a few minutes and try again.",
        signup_disabled: "New accounts are turned off right now.",
        PGRST205: "The database is not set up yet.",
        PGRST202: "The database is not set up yet.",
        "42703": "The database is not set up yet.",
        PGRST204: "The database is not set up yet.",
        "42P01": "The database is not set up yet.",
        "42501": "The database permissions are not set up yet.",
        session_missing: "Your login ended. Log in again."
    };
    return messages[error.code] || "Something went wrong. Please try again.";
}

function setSession(data) {
    session = {
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
        expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000,
        userId: data.user.id,
        email: data.user.email || ""
    };
    writeStoredJson(sessionStorageKey, session);
    updateAccountUI();
}

function createSessionMissingError() {
    const error = new Error("No session");
    error.code = "session_missing";
    return error;
}

function refreshSession() {
    if (!activeRefresh) {
        activeRefresh = runSessionRefresh().finally(function () {
            activeRefresh = null;
        });
    }
    return activeRefresh;
}

async function runSessionRefresh() {
    const current = session;

    // Another tab may already have refreshed this login
    const stored = readStoredSession();
    if (
        stored &&
        stored.userId === current.userId &&
        stored.accessToken !== current.accessToken &&
        stored.expiresAt - 60000 > Date.now()
    ) {
        session = stored;
        return;
    }

    try {
        const data = await apiRequest("/auth/v1/token?grant_type=refresh_token", {
            method: "POST",
            body: { refresh_token: current.refreshToken }
        });
        if (session === current) {
            setSession(data);
        }
    } catch (error) {
        if ([400, 401, 403].includes(error.status)) {
            if (session === current) {
                expireSession();
            }
            throw createSessionMissingError();
        }
        throw error;
    }
}

async function userRequest(path, options = {}) {
    if (!session) {
        throw createSessionMissingError();
    }
    if (session.expiresAt - 60000 <= Date.now()) {
        await refreshSession();
    }
    const send = function () {
        if (!session) {
            throw createSessionMissingError();
        }
        return apiRequest(path, Object.assign({}, options, { token: session.accessToken }));
    };
    try {
        return await send();
    } catch (error) {
        if (error.status !== 401) {
            throw error;
        }
        await refreshSession();
        return send();
    }
}

// ----- Cloud copy of the wishlist -----

async function fetchCloudWishlist(userId) {
    const rows = await userRequest(
        `/rest/v1/wishlists?select=data,version&user_id=eq.${encodeURIComponent(userId)}`
    );
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

// Returns false when another device saved first.
async function pushCloudWishlist(userId, baseVersion) {
    const body = { data: buildStateSnapshot(), version: baseVersion + 1 };

    if (baseVersion === 0) {
        try {
            await userRequest("/rest/v1/wishlists", {
                method: "POST",
                body: Object.assign({ user_id: userId }, body),
                headers: { Prefer: "return=minimal" }
            });
            return true;
        } catch (error) {
            if (error.status === 409) {
                return false;
            }
            throw error;
        }
    }

    const rows = await userRequest(
        `/rest/v1/wishlists?select=version&user_id=eq.${encodeURIComponent(userId)}&version=eq.${baseVersion}`,
        {
            method: "PATCH",
            body: body,
            headers: { Prefer: "return=representation" }
        }
    );
    return Array.isArray(rows) && rows.length > 0;
}

function applyStateData(data) {
    const source = data && typeof data === "object" ? data : {};

    products = sanitizeProducts(Array.isArray(source.products) ? source.products : []);
    skippedItems = sanitizeSkippedItems(source.skippedItems);
    lists = sanitizeLists(source.lists);
    monthlyBudget = Number.isFinite(source.monthlyBudget) && source.monthlyBudget > 0
        ? source.monthlyBudget
        : DEFAULT_MONTHLY_BUDGET;
    monthlyIncome = sanitizeMonthlyIncome(source.monthlyIncome);

    // An open edit form must keep pointing at the item in the new list
    if (editingProduct) {
        const editingId = editingProduct.id;
        editingProduct = products.find(function (product) {
            return product.id === editingId;
        }) || null;
        if (!editingProduct) {
            closeEditModal();
        }
    }

    renderedCardIds.clear();
    isApplyingCloudData = true;
    saveState();
    isApplyingCloudData = false;
    render();
}

// Keeps everything from both lists; the first list wins for the same item.
function mergeStateData(first, second) {
    const mergeById = function (firstList, secondList) {
        const ids = new Set(firstList.map(function (item) { return item.id; }));
        return firstList.concat(secondList.filter(function (item) {
            return !ids.has(item.id);
        }));
    };
    const listOf = function (value) {
        return Array.isArray(value) ? value : [];
    };
    const skipped = mergeById(
        sanitizeSkippedItems(first.skippedItems),
        sanitizeSkippedItems(second.skippedItems)
    );

    return Object.assign({}, second, first, {
        skippedItems: skipped,
        lists: mergeById(sanitizeLists(first.lists), sanitizeLists(second.lists)).slice(0, MAX_LISTS),
        products: mergeById(
            sanitizeProducts(listOf(first.products)),
            sanitizeProducts(listOf(second.products))
        ).filter(function (product) {
            // Skipped on one device: do not bring it back from the other
            return !skipped.some(function (item) {
                return item.id.endsWith(`-${product.id}`);
            });
        })
    });
}

function noteLocalChange() {
    if (isApplyingCloudData || syncMeta.userId === "") {
        return;
    }
    changeCounter += 1;
    setSyncMeta({ dirty: true });
    if (session && session.userId === syncMeta.userId) {
        setSyncStatus("Saving...");
        scheduleSync(1000);
    }
}

function scheduleSync(delay) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncNow, delay);
}

function syncNow() {
    clearTimeout(syncTimer);
    if (!session || session.userId !== syncMeta.userId) {
        return Promise.resolve();
    }
    if (!activeSync) {
        activeSync = runSync().finally(function () {
            activeSync = null;
            if (session && syncMeta.dirty && syncMeta.userId === session.userId) {
                scheduleSync(30000);
            }
        });
    }
    return activeSync;
}

async function runSync() {
    const userId = session.userId;
    const isStillCurrent = function () {
        return Boolean(session) && session.userId === userId && syncMeta.userId === userId;
    };

    setSyncStatus("Saving...");

    try {
        if (!syncMeta.dirty) {
            const cloud = await fetchCloudWishlist(userId);
            if (!isStillCurrent()) {
                return;
            }
            // Skip if the user changed something while this was loading
            if (!syncMeta.dirty && cloud && cloud.version !== syncMeta.version) {
                setSyncMeta({ version: cloud.version });
                applyStateData(cloud.data);
            }
        }

        for (let attempt = 0; attempt < 5 && syncMeta.dirty; attempt += 1) {
            const pushedChange = changeCounter;
            const baseVersion = syncMeta.version;
            const saved = await pushCloudWishlist(userId, baseVersion);
            if (!isStillCurrent()) {
                return;
            }

            if (saved) {
                setSyncMeta({
                    version: baseVersion + 1,
                    dirty: changeCounter !== pushedChange
                });
                continue;
            }

            const cloud = await fetchCloudWishlist(userId);
            if (!isStillCurrent()) {
                return;
            }
            setSyncMeta({ version: cloud ? cloud.version : 0 });
            if (cloud) {
                applyStateData(mergeStateData(buildStateSnapshot(), cloud.data));
                showAppMessage("Combined with changes from your other device.");
            }
        }

        lastSyncAt = Date.now();
        setSyncStatus(syncMeta.dirty ? "Some changes are still waiting to sync." : "All changes saved to your account.");
    } catch (error) {
        if (error.code !== "session_missing") {
            console.error("Unable to sync wishlist:", error);
        }
        setSyncStatus(
            error.code === "offline"
                ? "Offline. Changes are kept on this device and sync later."
                : getAccountErrorText(error)
        );
    }
}

// Connects the list on this device with the account that just logged in.
async function adoptAccountData() {
    const userId = session.userId;

    if (syncMeta.userId === userId) {
        await syncNow();
        return;
    }

    const cloud = await fetchCloudWishlist(userId);
    const belongsToOther = syncMeta.userId !== "";

    if (
        belongsToOther &&
        syncMeta.dirty &&
        !window.confirm(
            "This device has unsynced changes from another account. Continue and delete those changes?"
        )
    ) {
        throw createSessionMissingError();
    }

    const itemCount = products.length + skippedItems.length;
    const hasGuestItems = !belongsToOther && itemCount > 0;
    const addGuestItems = hasGuestItems && window.confirm(
        `Add the ${itemCount} item${itemCount === 1 ? "" : "s"} on this device to ${session.email}?\n\nCancel keeps them only on this device. You will see them again after you log out.`
    );

    if (hasGuestItems && !addGuestItems) {
        writeStoredJson(guestStorageKey, buildStateSnapshot());
    }

    let nextData = cloud ? cloud.data : {};
    if (addGuestItems) {
        nextData = cloud
            ? mergeStateData(cloud.data, buildStateSnapshot())
            : buildStateSnapshot();
    }

    setSyncMeta({
        userId: userId,
        version: cloud ? cloud.version : 0,
        dirty: addGuestItems || !cloud
    });
    applyStateData(nextData);
    await syncNow();
}

async function startSession(data) {
    setSession(data);
    try {
        await adoptAccountData();
        refreshGiftCount();
    } catch (error) {
        session = null;
        writeStoredJson(sessionStorageKey, null);
        updateAccountUI();
        throw error;
    }
}

// The login ended on the server. Data stays here until the same user returns.
function expireSession() {
    session = null;
    writeStoredJson(sessionStorageKey, null);
    updateAccountUI();
    if (accountModal.open && accountMode === "account") {
        setAccountMode("login");
    }
    showAppMessage("Your login ended. Log in again to keep syncing.");
}

async function logOut() {
    if (syncMeta.dirty) {
        await syncNow();
    }
    if (!session) {
        return false;
    }
    if (
        syncMeta.dirty &&
        !window.confirm("Some changes are not saved to your account yet. Log out and lose them?")
    ) {
        return false;
    }

    try {
        await userRequest("/auth/v1/logout?scope=local", { method: "POST" });
    } catch (error) {
        console.error("Unable to end the login on the server:", error);
    }

    clearTimeout(syncTimer);
    session = null;
    setSyncMeta({ userId: "", version: 0, dirty: false });
    applyStateData(readStoredJson(guestStorageKey));
    writeStoredJson(guestStorageKey, null);
    writeStoredJson(sessionStorageKey, null);
    updateAccountUI();
    return true;
}

// ----- Account window -----

const accountModes = {
    setup: {
        eyebrow: "ACCOUNT",
        title: "Login is not ready yet",
        intro: "Your wishlist works on this device. Accounts will be available soon.",
        links: []
    },
    login: {
        eyebrow: "WELCOME BACK",
        title: "Log in",
        intro: "Open your wishlist on any phone or computer.",
        submit: "Log in",
        links: [["signup", "Create an account"], ["forgot", "Forgot password?"]]
    },
    signup: {
        eyebrow: "NEW HERE?",
        title: "Create your account",
        intro: `Save your wishlist safely and use it everywhere. Password: at least ${MIN_PASSWORD_LENGTH} characters.`,
        submit: "Create account",
        links: [["login", "I already have an account"]]
    },
    forgot: {
        eyebrow: "RESET PASSWORD",
        title: "Forgot your password?",
        intro: "Enter your email and we will send you a link to set a new one.",
        submit: "Send link",
        links: [["login", "Back to log in"]]
    },
    newPassword: {
        eyebrow: "RESET PASSWORD",
        title: "Set a new password",
        intro: `Use at least ${MIN_PASSWORD_LENGTH} characters.`,
        submit: "Save password",
        links: []
    },
    account: {
        eyebrow: "YOUR ACCOUNT",
        title: "You are logged in",
        intro: "",
        links: []
    }
};

function setAccountMessage(text, isSuccess = false) {
    accountMessage.textContent = text;
    accountMessage.classList.toggle("is-success", isSuccess);
}

function setSyncStatus(text) {
    accountSyncStatus.textContent = text;
}

function setAccountMode(mode) {
    const config = accountModes[mode];
    accountMode = mode;

    accountEyebrow.textContent = config.eyebrow;
    accountTitle.textContent = config.title;
    accountIntro.textContent = config.intro;
    accountIntro.hidden = config.intro === "";

    const hasForm = config.submit !== undefined;
    accountForm.hidden = !hasForm;
    accountPanel.hidden = mode !== "account";
    accountEmailField.hidden = mode === "newPassword";
    accountPasswordField.hidden = mode === "forgot";
    accountPasswordInput.value = "";
    accountPasswordInput.type = "password";
    accountShowPassword.textContent = "Show";
    accountShowPassword.setAttribute("aria-pressed", "false");
    accountPasswordInput.autocomplete =
        mode === "login" ? "current-password" : "new-password";
    if (hasForm) {
        accountSubmit.textContent = config.submit;
    }
    setAccountMessage("");

    accountLinks.textContent = "";
    for (const [targetMode, label] of config.links) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "text-button";
        button.textContent = label;
        button.addEventListener("click", function () {
            setAccountMode(targetMode);
            accountEmailInput.focus();
        });
        accountLinks.append(button);
    }

    if (session) {
        accountUserEmail.textContent = session.email;
    }
}

function openAccountModal(mode) {
    setAccountMode(mode);
    if (!accountModal.open) {
        accountModal.showModal();
    }
    if (mode === "newPassword") {
        accountPasswordInput.focus();
    } else if (accountModes[mode].submit) {
        accountEmailInput.focus();
    }
}

function updateAccountUI() {
    if (!session) {
        showGiftCount(0);
    }
    accountToggle.textContent = "";
    accountToggle.classList.toggle("is-logged-in", Boolean(session));

    if (session) {
        accountToggle.textContent = (session.email.charAt(0) || "?").toUpperCase();
    } else {
        const icon = createSvgElement("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 24 24",
            "aria-hidden": "true"
        });
        icon.append(createSvgElement("path", {
            d: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.5 20a7.5 7.5 0 0 1 15 0",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round"
        }));
        accountToggle.append(icon);
    }

    const label = session ? `Account: ${session.email}` : "Log in or create an account";
    accountToggle.setAttribute("aria-label", label);
    accountToggle.title = label;
}

function setAccountBusy(isBusy) {
    isAccountBusy = isBusy;
    accountSubmit.disabled = isBusy;
    accountLogoutButton.disabled = isBusy;
    accountSyncButton.disabled = isBusy;
    if (accountModes[accountMode].submit) {
        accountSubmit.textContent = isBusy ? "Please wait..." : accountModes[accountMode].submit;
    }
}

function getEmailRedirectQuery() {
    return location.protocol === "http:" || location.protocol === "https:"
        ? `?redirect_to=${encodeURIComponent(location.origin + location.pathname)}`
        : "";
}

async function submitAccountForm(mode, email, password) {
    if (mode === "login") {
        await startSession(await apiRequest("/auth/v1/token?grant_type=password", {
            method: "POST",
            body: { email: email, password: password }
        }));
        accountModal.close();
        showAppMessage(`Logged in as ${email}.`);
        return;
    }

    if (mode === "signup") {
        const data = await apiRequest(`/auth/v1/signup${getEmailRedirectQuery()}`, {
            method: "POST",
            body: { email: email, password: password }
        });
        if (data && data.access_token) {
            await startSession(data);
            accountModal.close();
            showAppMessage("Your account is ready. Your wishlist is now saved online.");
            return;
        }
        setAccountMode("login");
        setAccountMessage(
            "Check your email and open the link to finish. Already have an account? Log in here.",
            true
        );
        return;
    }

    if (mode === "forgot") {
        await apiRequest(`/auth/v1/recover${getEmailRedirectQuery()}`, {
            method: "POST",
            body: { email: email }
        });
        setAccountMessage("If this email has an account, a reset link is on its way.", true);
        return;
    }

    await userRequest("/auth/v1/user", { method: "PUT", body: { password: password } });
    accountModal.close();
    showAppMessage("Your new password is saved.");
}

accountForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (isAccountBusy) {
        return;
    }

    const mode = accountMode;
    const email = accountEmailInput.value.trim();
    const password = accountPasswordInput.value;

    if (mode !== "newPassword" && (email === "" || !accountEmailInput.validity.valid)) {
        setAccountMessage("Enter a valid email address.");
        accountEmailInput.focus();
        return;
    }
    if (mode === "login" && password === "") {
        setAccountMessage("Enter your password.");
        accountPasswordInput.focus();
        return;
    }
    if (
        (mode === "signup" || mode === "newPassword") &&
        password.length < MIN_PASSWORD_LENGTH
    ) {
        setAccountMessage(`Use at least ${MIN_PASSWORD_LENGTH} characters for your password.`);
        accountPasswordInput.focus();
        return;
    }

    setAccountMessage("");
    setAccountBusy(true);
    try {
        await submitAccountForm(mode, email, password);
    } catch (error) {
        setAccountMessage(getAccountErrorText(error));
    } finally {
        setAccountBusy(false);
    }
});

accountShowPassword.addEventListener("click", function () {
    const show = accountPasswordInput.type === "password";
    accountPasswordInput.type = show ? "text" : "password";
    accountShowPassword.textContent = show ? "Hide" : "Show";
    accountShowPassword.setAttribute("aria-pressed", String(show));
});

accountToggle.addEventListener("click", function () {
    openAccountModal(!isAccountConfigured() ? "setup" : session ? "account" : "login");
});

accountModalClose.addEventListener("click", function () {
    accountModal.close();
});

accountModal.addEventListener("click", function (event) {
    if (event.target === accountModal) {
        accountModal.close();
    }
});

accountModal.addEventListener("close", function () {
    accountPasswordInput.value = "";
});

accountSyncButton.addEventListener("click", syncNow);

accountLogoutButton.addEventListener("click", async function () {
    if (isAccountBusy) {
        return;
    }
    setAccountBusy(true);
    try {
        if (await logOut()) {
            accountModal.close();
            showAppMessage("You are logged out.");
        }
    } finally {
        setAccountBusy(false);
    }
});

// ----- Start and stay up to date -----

// Email links come back with the login (or an error) after the # in the address.
async function handleEmailLink() {
    const params = new URLSearchParams(location.hash.slice(1));
    const hasLogin = params.has("access_token") && params.has("refresh_token");
    if (!hasLogin && !params.has("error_code") && !params.has("error_description")) {
        return false;
    }

    // Do not leave login details in the address bar or history
    history.replaceState(null, "", location.pathname + location.search);

    if (!hasLogin) {
        openAccountModal("login");
        setAccountMessage("That link has expired or was already used. Ask for a new one.");
        return true;
    }

    try {
        const user = await apiRequest("/auth/v1/user", { token: params.get("access_token") });
        if (session && session.userId !== user.id) {
            showAppMessage("That link is for another account. Log out first, then open it again.");
            return false;
        }
        await startSession({
            access_token: params.get("access_token"),
            refresh_token: params.get("refresh_token"),
            expires_in: params.get("expires_in"),
            user: user
        });
        if (params.get("type") === "recovery") {
            openAccountModal("newPassword");
        } else {
            showAppMessage(`Email confirmed. Logged in as ${user.email}.`);
        }
    } catch (error) {
        openAccountModal("login");
        setAccountMessage(getAccountErrorText(error));
    }
    return true;
}

async function startAccounts() {
    updateAccountUI();
    if (!isAccountConfigured()) {
        return;
    }

    session = readStoredSession();
    syncMeta = readSyncMeta();
    updateAccountUI();

    if (await handleEmailLink() || !session) {
        return;
    }

    try {
        await adoptAccountData();
        refreshGiftCount();
    } catch (error) {
        console.error("Unable to load the account wishlist:", error);
        showAppMessage(getAccountErrorText(error));
    }
}

function syncWhenBack() {
    if (session && !document.hidden && (syncMeta.dirty || Date.now() - lastSyncAt > 15000)) {
        syncNow();
        refreshGiftCount();
    }
}

document.addEventListener("visibilitychange", syncWhenBack);
window.addEventListener("online", syncWhenBack);

// Logging in or out in one tab updates the others
window.addEventListener("storage", function (event) {
    if (event.key !== sessionStorageKey || !isAccountConfigured() || sharedToken !== "") {
        return;
    }
    const stored = readStoredSession();
    const storedUserId = stored ? stored.userId : "";
    if (storedUserId !== (session ? session.userId : "")) {
        location.reload();
    } else if (stored) {
        session = stored;
    }
});

// ------------------------------------------
// 27e. QR CODE
// ------------------------------------------

// Small QR encoder: byte mode, error correction level M, versions 1 to 6
// (up to 106 characters, enough for a share link).
const qrVersions = [
    { total: 26, ecc: 10, blocks: 1 },
    { total: 44, ecc: 16, blocks: 1 },
    { total: 70, ecc: 26, blocks: 1 },
    { total: 100, ecc: 18, blocks: 2 },
    { total: 134, ecc: 24, blocks: 2 },
    { total: 172, ecc: 16, blocks: 4 }
];

const qrMasks = [
    function (x, y) { return (x + y) % 2 === 0; },
    function (x, y) { return y % 2 === 0; },
    function (x) { return x % 3 === 0; },
    function (x, y) { return (x + y) % 3 === 0; },
    function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; },
    function (x, y) { return (x * y) % 2 + (x * y) % 3 === 0; },
    function (x, y) { return ((x * y) % 2 + (x * y) % 3) % 2 === 0; },
    function (x, y) { return ((x + y) % 2 + (x * y) % 3) % 2 === 0; }
];

function multiplyQrField(a, b) {
    let result = 0;
    for (let bit = 7; bit >= 0; bit -= 1) {
        result = (result << 1) ^ ((result >>> 7) * 0x11D);
        result ^= ((b >>> bit) & 1) * a;
    }
    return result;
}

function getQrErrorCodewords(data, count) {
    const divisor = new Array(count).fill(0);
    divisor[count - 1] = 1;
    let root = 1;
    for (let i = 0; i < count; i += 1) {
        for (let j = 0; j < count; j += 1) {
            divisor[j] = multiplyQrField(divisor[j], root) ^ (divisor[j + 1] || 0);
        }
        root = multiplyQrField(root, 2);
    }

    const remainder = new Array(count).fill(0);
    for (const value of data) {
        const factor = value ^ remainder.shift();
        remainder.push(0);
        for (let i = 0; i < count; i += 1) {
            remainder[i] ^= multiplyQrField(divisor[i], factor);
        }
    }
    return remainder;
}

function getQrCodewords(bytes, version) {
    const dataLength = version.total - version.ecc * version.blocks;
    const bits = [];
    const addBits = function (value, length) {
        for (let i = length - 1; i >= 0; i -= 1) {
            bits.push((value >>> i) & 1);
        }
    };

    addBits(4, 4);
    addBits(bytes.length, 8);
    for (const byte of bytes) {
        addBits(byte, 8);
    }
    addBits(0, Math.min(4, dataLength * 8 - bits.length));
    addBits(0, (8 - bits.length % 8) % 8);
    for (let pad = 0xEC; bits.length < dataLength * 8; pad ^= 0xEC ^ 0x11) {
        addBits(pad, 8);
    }

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
        data.push(parseInt(bits.slice(i, i + 8).join(""), 2));
    }

    const blockLength = dataLength / version.blocks;
    const blocks = [];
    for (let i = 0; i < version.blocks; i += 1) {
        const block = data.slice(i * blockLength, (i + 1) * blockLength);
        blocks.push({ data: block, ecc: getQrErrorCodewords(block, version.ecc) });
    }

    const result = [];
    for (let i = 0; i < blockLength; i += 1) {
        for (const block of blocks) {
            result.push(block.data[i]);
        }
    }
    for (let i = 0; i < version.ecc; i += 1) {
        for (const block of blocks) {
            result.push(block.ecc[i]);
        }
    }
    return result;
}

// Lower is easier for a camera to read.
function getQrPenalty(modules) {
    const size = modules.length;
    let penalty = 0;
    let dark = 0;

    for (let line = 0; line < size; line += 1) {
        const row = modules[line].map(Number).join("");
        const column = modules.map(function (cells) { return Number(cells[line]); }).join("");
        for (const text of [row, column]) {
            for (const run of text.match(/0{5,}|1{5,}/g) || []) {
                penalty += run.length - 2;
            }
            penalty += 40 * (text.match(/(?=10111010000|00001011101)/g) || []).length;
        }
        dark += row.replaceAll("0", "").length;
    }

    for (let y = 0; y < size - 1; y += 1) {
        for (let x = 0; x < size - 1; x += 1) {
            const color = modules[y][x];
            if (
                color === modules[y][x + 1] &&
                color === modules[y + 1][x] &&
                color === modules[y + 1][x + 1]
            ) {
                penalty += 3;
            }
        }
    }

    return penalty + 10 * Math.floor(Math.abs(dark / (size * size) * 100 - 50) / 5);
}

// Returns rows of true (dark) and false (light) squares.
function createQrMatrix(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const versionIndex = qrVersions.findIndex(function (version) {
        return bytes.length + 2 <= version.total - version.ecc * version.blocks;
    });
    if (versionIndex === -1) {
        throw new Error("This link is too long for a QR code.");
    }

    const size = 21 + versionIndex * 4;
    const modules = Array.from({ length: size }, function () { return new Array(size).fill(false); });
    const reserved = Array.from({ length: size }, function () { return new Array(size).fill(false); });
    const setFixed = function (x, y, isDark) {
        if (x >= 0 && y >= 0 && x < size && y < size) {
            modules[y][x] = isDark;
            reserved[y][x] = true;
        }
    };

    for (let i = 0; i < size; i += 1) {
        setFixed(6, i, i % 2 === 0);
        setFixed(i, 6, i % 2 === 0);
    }
    for (const [centerX, centerY] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
        for (let dy = -4; dy <= 4; dy += 1) {
            for (let dx = -4; dx <= 4; dx += 1) {
                const distance = Math.max(Math.abs(dx), Math.abs(dy));
                setFixed(centerX + dx, centerY + dy, distance !== 2 && distance !== 4);
            }
        }
    }
    if (versionIndex > 0) {
        for (let dy = -2; dy <= 2; dy += 1) {
            for (let dx = -2; dx <= 2; dx += 1) {
                setFixed(size - 7 + dx, size - 7 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
            }
        }
    }

    const drawFormat = function (mask) {
        let remainder = mask;
        for (let i = 0; i < 10; i += 1) {
            remainder = (remainder << 1) ^ ((remainder >>> 9) * 0x537);
        }
        const format = ((mask << 10) | remainder) ^ 0x5412;
        for (let i = 0; i < 15; i += 1) {
            const isDark = ((format >>> i) & 1) === 1;
            if (i < 8) {
                setFixed(8, i < 6 ? i : i + 1, isDark);
                setFixed(size - 1 - i, 8, isDark);
            } else {
                setFixed(i === 8 ? 7 : 14 - i, 8, isDark);
                setFixed(8, size - 15 + i, isDark);
            }
        }
        setFixed(8, size - 8, true);
    };
    drawFormat(0);

    const codewords = getQrCodewords(bytes, qrVersions[versionIndex]);
    let bitIndex = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) {
            right = 5;
        }
        for (let step = 0; step < size; step += 1) {
            const isUpward = ((right + 1) & 2) === 0;
            const y = isUpward ? size - 1 - step : step;
            for (const x of [right, right - 1]) {
                if (!reserved[y][x] && bitIndex < codewords.length * 8) {
                    modules[y][x] = ((codewords[bitIndex >>> 3] >>> (7 - (bitIndex & 7))) & 1) === 1;
                    bitIndex += 1;
                }
            }
        }
    }

    const applyMask = function (mask) {
        for (let y = 0; y < size; y += 1) {
            for (let x = 0; x < size; x += 1) {
                if (!reserved[y][x] && qrMasks[mask](x, y)) {
                    modules[y][x] = !modules[y][x];
                }
            }
        }
    };

    let bestMask = 0;
    let lowestPenalty = Infinity;
    for (let mask = 0; mask < qrMasks.length; mask += 1) {
        applyMask(mask);
        drawFormat(mask);
        const penalty = getQrPenalty(modules);
        if (penalty < lowestPenalty) {
            lowestPenalty = penalty;
            bestMask = mask;
        }
        applyMask(mask);
    }
    applyMask(bestMask);
    drawFormat(bestMask);
    return modules;
}

// ------------------------------------------
// 27f. SHARE WISHLIST
// ------------------------------------------

const shareButton = document.querySelector("#share-wishlist");
const shareModal = document.querySelector("#share-modal");
const shareModalClose = document.querySelector("#share-modal-close");
const shareIntro = document.querySelector("#share-intro");
const shareLoginButton = document.querySelector("#share-login");
const shareForm = document.querySelector("#share-form");
const shareNameInput = document.querySelector("#share-name");
const shareSubmit = document.querySelector("#share-submit");
const shareMessage = document.querySelector("#share-message");
const shareResult = document.querySelector("#share-result");
const sharePoster = document.querySelector("#share-poster");
const shareLinkInput = document.querySelector("#share-link");
const shareCopyButton = document.querySelector("#share-copy");
const shareSendButton = document.querySelector("#share-send");
const shareDownloadButton = document.querySelector("#share-download");
const sharePreviewLink = document.querySelector("#share-preview");
const shareStopButton = document.querySelector("#share-stop");

const MAX_SHARE_NAME_LENGTH = 40;

// The saved share row ({ token, name }), or null when sharing is off
let activeShare = null;
let isShareBusy = false;
// Which list the open share window is for ("" = all items)
let shareListId = "";
// False when supabase-setup.sql was not run again yet: only all items can be shared
let hasListShares = true;

function getShareTitle(name, listName = "") {
    if (listName !== "") {
        return name ? `${name}: ${listName}` : listName;
    }
    return name ? `${name}'s wishlist` : "My wishlist";
}

function getShareListName() {
    const list = findList(shareListId);
    return list ? list.name : "";
}

function getShareLink(token) {
    return `${PUBLIC_SITE_URL}#share=${token}`;
}

function usesListShares() {
    return hasListShares || shareListId !== "";
}

function getSharePath() {
    const path = `/rest/v1/wishlist_shares?select=token,name&user_id=eq.${encodeURIComponent(session.userId)}`;
    return usesListShares() ? `${path}&list_id=eq.${encodeURIComponent(shareListId)}` : path;
}

async function fetchShares() {
    hasListShares = true;
    try {
        return await userRequest(getSharePath());
    } catch (error) {
        if (error.code !== "42703") {
            throw error;
        }
        hasListShares = false;
        if (shareListId !== "") {
            throw error;
        }
        return userRequest(getSharePath());
    }
}

function setShareMessage(text, isSuccess = false) {
    shareMessage.textContent = text;
    shareMessage.classList.toggle("is-success", isSuccess);
}

function setShareBusy(isBusy) {
    isShareBusy = isBusy;
    shareSubmit.disabled = isBusy;
    shareStopButton.disabled = isBusy;
}

// Draws the title and QR code as one picture, for the screen and the download.
function drawSharePoster(share) {
    const styles = getComputedStyle(document.documentElement);
    const ink = styles.getPropertyValue("--qr-ink").trim();
    const paper = styles.getPropertyValue("--qr-paper").trim();
    const font = getComputedStyle(document.body).fontFamily;
    const context = sharePoster.getContext("2d");
    const width = sharePoster.width;
    const title = getShareTitle(share.name, getShareListName());

    context.fillStyle = paper;
    context.fillRect(0, 0, width, sharePoster.height);
    context.fillStyle = ink;
    context.textAlign = "center";
    context.textBaseline = "middle";

    let fontSize = 52;
    do {
        context.font = `700 ${fontSize}px ${font}`;
        fontSize -= 2;
    } while (context.measureText(title).width > width - 80 && fontSize > 20);
    context.fillText(title, width / 2, 76);

    // Whole pixels per square and a wide empty border keep it easy to scan
    const modules = createQrMatrix(getShareLink(share.token));
    const scale = Math.floor((width - 40) / (modules.length + 8));
    const left = Math.floor((width - modules.length * scale) / 2);
    const top = 160;
    modules.forEach(function (row, y) {
        row.forEach(function (isDark, x) {
            if (isDark) {
                context.fillRect(left + x * scale, top + y * scale, scale, scale);
            }
        });
    });

    context.font = `500 28px ${font}`;
    context.fillText("Scan to see my wishlist", width / 2, sharePoster.height - 56);
}

function renderShareModal() {
    const isShared = Boolean(session && activeShare);

    shareIntro.textContent = !session
        ? "Log in first. Your QR code then always opens your latest wishlist."
        : `Anyone with this QR code or link can see the name, price, photo, category, priority and shop link of items you still want${shareListId === "" ? " in all your lists" : ` in "${getShareListName()}"`}. Your budget, income, savings, notes and email stay private.`;
    shareLoginButton.hidden = Boolean(session);
    shareForm.hidden = !session;
    shareResult.hidden = !isShared;
    shareSubmit.textContent = isShared ? "Save name" : "Create my QR code";

    if (!isShared) {
        return;
    }

    const link = getShareLink(activeShare.token);
    drawSharePoster(activeShare);
    sharePoster.setAttribute("aria-label", `QR code for ${getShareTitle(activeShare.name, getShareListName())}`);
    shareLinkInput.value = link;
    sharePreviewLink.href = link;
    shareSendButton.hidden = typeof navigator.share !== "function";
}

async function openShareModal() {
    activeShare = null;
    shareListId = findList(activeListId) ? activeListId : "";
    shareNameInput.value = "";
    setShareMessage("");
    renderShareModal();
    shareModal.showModal();
    if (!session) {
        return;
    }

    setShareBusy(true);
    setShareMessage("Loading...", true);
    try {
        const rows = await fetchShares();
        activeShare = Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
        shareNameInput.value = activeShare ? activeShare.name : "";
        setShareMessage("");
    } catch (error) {
        setShareMessage(
            hasListShares
                ? getAccountErrorText(error)
                : "Sharing a single list is not ready yet. Choose All items to share everything."
        );
    } finally {
        setShareBusy(false);
        renderShareModal();
        shareForm.hidden = shareForm.hidden || (!hasListShares && shareListId !== "");
    }
}

async function saveShare(name) {
    if (!activeShare) {
        // The link shows the online copy, so send the latest changes first
        await syncNow();
        try {
            const rows = await userRequest("/rest/v1/wishlist_shares?select=token,name", {
                method: "POST",
                body: Object.assign(
                    { user_id: session.userId, name: name },
                    usesListShares() ? { list_id: shareListId } : {}
                ),
                headers: { Prefer: "return=representation" }
            });
            return rows[0];
        } catch (error) {
            // Already created on another device: update that one instead
            if (error.status !== 409) {
                throw error;
            }
        }
    }

    const rows = await userRequest(getSharePath(), {
        method: "PATCH",
        body: { name: name },
        headers: { Prefer: "return=representation" }
    });
    if (!Array.isArray(rows) || rows.length === 0) {
        activeShare = null;
        return saveShare(name);
    }
    return rows[0];
}

shareButton.addEventListener("click", openShareModal);

shareModalClose.addEventListener("click", function () {
    shareModal.close();
});

shareModal.addEventListener("click", function (event) {
    if (event.target === shareModal) {
        shareModal.close();
    }
});

shareLoginButton.addEventListener("click", function () {
    shareModal.close();
    openAccountModal(isAccountConfigured() ? "login" : "setup");
});

shareForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (isShareBusy) {
        return;
    }

    const wasShared = activeShare !== null;
    setShareBusy(true);
    setShareMessage("");
    try {
        activeShare = await saveShare(
            shareNameInput.value.trim().slice(0, MAX_SHARE_NAME_LENGTH)
        );
        renderShareModal();
        setShareMessage(wasShared ? "Name saved." : "Your QR code is ready.", true);
        if (!wasShared) {
            shareResult.scrollIntoView({
                block: "nearest",
                behavior: prefersReducedMotion() ? "auto" : "smooth"
            });
        }
    } catch (error) {
        renderShareModal();
        setShareMessage(getAccountErrorText(error));
    } finally {
        setShareBusy(false);
    }
});

shareCopyButton.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(shareLinkInput.value);
        setShareMessage("Link copied.", true);
    } catch {
        shareLinkInput.focus();
        shareLinkInput.select();
        setShareMessage("Press Ctrl+C to copy the selected link.", true);
    }
});

shareSendButton.addEventListener("click", async function () {
    try {
        await navigator.share({
            title: getShareTitle(activeShare.name, getShareListName()),
            url: shareLinkInput.value
        });
    } catch (error) {
        if (error.name !== "AbortError") {
            setShareMessage("Could not open sharing. Copy the link instead.");
        }
    }
});

shareDownloadButton.addEventListener("click", function () {
    const link = document.createElement("a");
    link.href = sharePoster.toDataURL("image/png");
    link.download = "my-wishlist-qr.png";
    link.click();
});

shareStopButton.addEventListener("click", async function () {
    if (
        isShareBusy ||
        !window.confirm("Stop sharing? This QR code and link will stop working for everyone, and cannot be turned on again. If this is your last link, gifts booked by friends are also cleared. You can create a new one.")
    ) {
        return;
    }

    setShareBusy(true);
    try {
        await userRequest(getSharePath(), { method: "DELETE" });
        activeShare = null;
        renderShareModal();
        setShareMessage("Sharing is off. The old QR code no longer works.", true);
    } catch (error) {
        setShareMessage(getAccountErrorText(error));
    } finally {
        setShareBusy(false);
    }
});

// ----- The page people see after scanning -----

const sharedTitle = document.querySelector("#shared-title");
const sharedDescription = document.querySelector("#shared-description");
const sharedItems = document.querySelector("#shared-items");
const sharedCountdown = document.querySelector("#shared-countdown");
const sharedOwnButton = document.querySelector("#shared-own");
const sharedToken = readSharedToken();

function readSharedToken() {
    const token = new URLSearchParams(location.hash.slice(1)).get("share");
    return token === null ? "" : token.trim();
}

function openOwnWishlist() {
    location.assign(location.pathname);
}

function sanitizeSharedItems(rawItems) {
    return (Array.isArray(rawItems) ? rawItems : [])
        .filter(function (item) {
            return (
                item &&
                typeof item.name === "string" &&
                Number.isFinite(item.price) &&
                item.price > 0
            );
        })
        .map(function (item) {
            return {
                // Older items may have a number as id
                id: ["string", "number"].includes(typeof item.id) ? String(item.id) : "",
                bookedBy: typeof item.bookedBy === "string" ? item.bookedBy : "",
                pledged: Number.isFinite(item.pledged) && item.pledged > 0 ? item.pledged : 0,
                pledgedBy: (Array.isArray(item.pledgedBy) ? item.pledgedBy : [])
                    .filter(function (name) { return typeof name === "string"; }),
                photo: sanitizePhoto(item.photo),
                name: item.name,
                price: item.price,
                url: getSafeHttpUrl(item.url),
                category: getValidatedCategory(item.category),
                priority: Object.hasOwn(priorityRank, item.priority) ? item.priority : "Medium"
            };
        })
        .sort(function (a, b) {
            return priorityRank[a.priority] - priorityRank[b.priority];
        });
}

function createSharedCard(item, index, isOwner) {
    const card = document.createElement("article");
    card.className = "shared-card";
    card.dataset.itemId = item.id;
    card.style.setProperty("--card-index", String(Math.min(index, 12)));

    const name = document.createElement("h2");
    name.textContent = item.name;

    const category = document.createElement("p");
    category.className = "muted-copy";
    category.textContent = getCategoryLabel(item.category);

    const badge = document.createElement("span");
    badge.className = `priority-badge priority-${item.priority.toLowerCase()}`;
    badge.textContent = `${item.priority} priority`;

    const price = document.createElement("strong");
    price.className = "shared-card-price";
    price.textContent = formatRupees(item.price);

    addProductPhoto(card, item.photo);
    card.append(createCategoryIcon(item.category), badge, name, category, price);

    if (item.url !== "") {
        const link = document.createElement("a");
        link.className = "secondary-button shared-card-link";
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View in shop";
        link.setAttribute("aria-label", `View ${item.name} in shop`);
        card.append(link);
    }
    if (!isOwner && item.id !== "") {
        addGiftControls(card, item);
    }
    return card;
}

function showSharedNotice(title, text, canRetry) {
    sharedTitle.textContent = title;
    sharedDescription.textContent = text;
    sharedItems.textContent = "";
    sharedGiftNote.hidden = true;
    sharedCountdown.hidden = true;

    if (canRetry) {
        const retry = document.createElement("button");
        retry.type = "button";
        retry.className = "secondary-button";
        retry.textContent = "Try again";
        retry.addEventListener("click", loadSharedWishlist);
        sharedItems.append(retry);
    }
}

async function loadSharedWishlist() {
    showSharedNotice("Opening wishlist...", "", false);

    let shared;
    try {
        shared = await sharedRequest("get_shared_wishlist", {});
    } catch (error) {
        showSharedNotice("Could not open this wishlist", getAccountErrorText(error), true);
        return;
    }

    if (!shared) {
        showSharedNotice(
            "This wishlist is not available",
            "The owner may have stopped sharing it, or the link is not complete.",
            false
        );
        return;
    }

    const items = sanitizeSharedItems(shared.items);
    const ownerName = typeof shared.name === "string" ? shared.name : "";
    const listName = typeof shared.listName === "string" ? shared.listName : "";
    const title = ownerName !== "" || listName !== ""
        ? getShareTitle(ownerName, listName)
        : "A shared wishlist";
    const countdown = getCountdownText(
        getDaysUntilOccasion(getValidatedOccasion(shared.occasion), sanitizeTargetDate(shared.date))
    );
    const total = items.reduce(function (sum, item) { return sum + item.price; }, 0);

    document.title = title;
    showSharedNotice(
        title,
        items.length === 0
            ? "Nothing on this list right now. Check again later."
            : `${items.length} item${items.length === 1 ? "" : "s"} · ${formatRupees(total)} in total`,
        false
    );
    sharedCountdown.hidden = countdown === "";
    sharedCountdown.textContent = countdown;
    // Items only have an id once gift booking is set up in the database
    sharedGiftNote.hidden = !items.some(function (item) {
        return item.id !== "";
    });
    sharedGiftNote.textContent = shared.isOwner === true
        ? "This is your own list. Friends can book gifts here, but we hide that from you to keep the surprise."
        : "Want to give one of these? Book it, so nobody else buys the same gift. You can also share the cost with friends.";
    sharedItems.append(...items.map(function (item, index) {
        return createSharedCard(item, index, shared.isOwner === true);
    }));
}

sharedOwnButton.addEventListener("click", openOwnWishlist);

// ------------------------------------------
// 27g. GIFT BOOKING
// ------------------------------------------

const giftsStorageKey = "my-wishlist-gifts-v1";
const sharedGiftNote = document.querySelector("#shared-gift-note");
const giftCountNote = document.querySelector("#gift-count");
const giftModal = document.querySelector("#gift-modal");
const giftModalClose = document.querySelector("#gift-modal-close");
const giftItemName = document.querySelector("#gift-item-name");
const giftForm = document.querySelector("#gift-form");
const giftNameInput = document.querySelector("#gift-name");
const giftMessage = document.querySelector("#gift-message");
const giftSubmit = document.querySelector("#gift-submit");
const giftWholeLabel = document.querySelector("#gift-whole-label");
const giftWholeInput = document.querySelector("#gift-whole");
const giftPartInput = document.querySelector("#gift-part");
const giftAmountField = document.querySelector("#gift-amount-field");
const giftAmountInput = document.querySelector("#gift-amount");
const giftAmountHint = document.querySelector("#gift-amount-hint");

let giftItem = null;
let isGiftBusy = false;

// Sends the login along when there is one, so the server can recognise the
// owner and keep the bookings secret from them.
async function sharedRequest(functionName, body) {
    const path = `/rest/v1/rpc/${functionName}`;
    const options = {
        method: "POST",
        body: Object.assign({ share_token: sharedToken }, body)
    };

    session = session || readStoredSession();
    if (session) {
        try {
            return await userRequest(path, options);
        } catch (error) {
            if (error.code !== "session_missing") {
                throw error;
            }
        }
    }
    return apiRequest(path, options);
}

// Secrets of gifts booked on this device, needed to cancel them
function getGiftKey(itemId) {
    return `${sharedToken}:${itemId}`;
}

function readGiftSecret(itemId) {
    const saved = readStoredJson(giftsStorageKey) || {};
    const key = getGiftKey(itemId);
    return Object.hasOwn(saved, key) && typeof saved[key] === "string" ? saved[key] : "";
}

function saveGiftSecret(itemId, secret) {
    const saved = readStoredJson(giftsStorageKey) || {};
    if (secret === "") {
        delete saved[getGiftKey(itemId)];
    } else {
        saved[getGiftKey(itemId)] = secret;
    }
    writeStoredJson(giftsStorageKey, saved);
}

// The part of the price nobody has promised yet
function getGiftAmountLeft(item) {
    return Math.max(0, Math.round((item.price - item.pledged) * 100) / 100);
}

function createGiftProgress(item) {
    const wrap = document.createElement("div");
    wrap.className = "gift-progress";
    const bar = document.createElement("progress");
    bar.max = item.price;
    bar.value = item.pledged;
    bar.setAttribute("aria-label", `Promised for ${item.name}`);
    const text = document.createElement("p");
    text.textContent = `${formatRupees(item.pledged)} of ${formatRupees(item.price)} promised by ${item.pledgedBy.join(", ")}`;
    wrap.append(bar, text);
    return wrap;
}

function addGiftControls(card, item) {
    const secret = readGiftSecret(item.id);
    const isBooked = item.bookedBy !== "" || (item.pledged > 0 && getGiftAmountLeft(item) < 1);
    const isMine = secret !== "" && (item.bookedBy !== "" || item.pledged > 0);

    if (item.pledged > 0) {
        card.append(createGiftProgress(item));
    }
    if (isBooked || isMine) {
        card.classList.add("is-booked");
        const note = document.createElement("p");
        note.className = "gift-booked-note";
        if (item.bookedBy !== "") {
            note.textContent = isMine ? "You are gifting this" : `Booked by ${item.bookedBy}`;
        } else {
            note.textContent = isMine ? "You are part of this gift" : "Friends are giving this together";
        }
        card.append(note);
    }

    if (isMine) {
        const cancel = document.createElement("button");
        cancel.type = "button";
        cancel.className = "text-button shared-card-link";
        cancel.textContent = "Cancel my booking";
        cancel.setAttribute("aria-label", `Cancel my booking for ${item.name}`);
        cancel.addEventListener("click", function () {
            cancelGift(item, secret, cancel);
        });
        card.append(cancel);
    } else if (!isBooked) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "primary-button shared-card-link";
        button.textContent = item.pledged > 0 ? "Join this gift" : "I'll gift this";
        button.setAttribute("aria-label", `${button.textContent}: ${item.name}`);
        button.addEventListener("click", function () {
            openGiftModal(item);
        });
        card.append(button);
    }
}

function updateGiftChoice() {
    giftAmountField.hidden = !giftPartInput.checked;
}

giftWholeInput.addEventListener("change", updateGiftChoice);
giftPartInput.addEventListener("change", updateGiftChoice);

function setGiftMessage(text) {
    giftMessage.textContent = text;
}

function openGiftModal(item) {
    giftItem = item;
    giftItemName.textContent = `${item.name} · ${formatRupees(item.price)}`;
    // Once friends share a gift, only the missing part can be given
    giftWholeLabel.hidden = item.pledged > 0;
    giftWholeInput.checked = item.pledged === 0;
    giftPartInput.checked = item.pledged > 0;
    giftAmountInput.value = "";
    giftAmountHint.textContent = `${formatRupees(getGiftAmountLeft(item))} is still open. No money is paid here: agree with your friends who buys it.`;
    updateGiftChoice();
    setGiftMessage("");
    giftModal.showModal();
    giftNameInput.focus();
}

async function cancelGift(item, secret, button) {
    if (!window.confirm(`Cancel your booking for ${item.name}? Someone else can then book it.`)) {
        return;
    }

    button.disabled = true;
    try {
        await sharedRequest("cancel_gift", { gift_item: item.id, gift_secret: secret });
        saveGiftSecret(item.id, "");
        await loadSharedWishlist();
        showAppMessage("Your booking is cancelled.");
    } catch (error) {
        button.disabled = false;
        showAppMessage(getAccountErrorText(error));
    }
}

giftForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (isGiftBusy || !giftItem) {
        return;
    }

    const item = giftItem;
    const name = giftNameInput.value.trim().slice(0, MAX_SHARE_NAME_LENGTH);
    if (name === "") {
        setGiftMessage("Enter your name.");
        giftNameInput.focus();
        return;
    }

    const isPart = giftPartInput.checked;
    const amount = Number(giftAmountInput.value);
    if (isPart && !(amount >= 1 && amount <= getGiftAmountLeft(item))) {
        setGiftMessage(`Enter an amount from ₹1 to ${formatRupees(getGiftAmountLeft(item))}.`);
        giftAmountInput.focus();
        return;
    }

    isGiftBusy = true;
    giftSubmit.disabled = true;
    setGiftMessage("");
    try {
        const secret = await sharedRequest("claim_gift", {
            gift_item: item.id,
            gift_name: name,
            gift_amount: isPart ? amount : null
        });
        if (typeof secret === "string") {
            saveGiftSecret(item.id, secret);
        }
        giftModal.close();
        await loadSharedWishlist();
        if (typeof secret === "string") {
            const bookedCard = Array.from(sharedItems.children).find(function (card) {
                return card.dataset.itemId === item.id;
            });
            if (bookedCard) {
                burstHeart(bookedCard.getBoundingClientRect());
            }
        }
        showAppMessage(
            typeof secret === "string"
                ? `Booked! You are ${isPart ? "part of the gift" : "gifting"}: ${item.name}.`
                : "Someone was faster, so this is not available any more. The list is up to date now."
        );
    } catch (error) {
        setGiftMessage(getAccountErrorText(error));
    } finally {
        isGiftBusy = false;
        giftSubmit.disabled = false;
    }
});

giftModalClose.addEventListener("click", function () {
    giftModal.close();
});

giftModal.addEventListener("click", function (event) {
    if (event.target === giftModal) {
        giftModal.close();
    }
});

// ----- What the owner sees -----

function showGiftCount(count) {
    giftCountNote.hidden = count === 0;
    giftCountNote.textContent = count === 1
        ? "A surprise gift is on its way to you. We won't tell you which one!"
        : `${count} surprise gifts are on their way to you. We won't tell you which ones!`;
}

async function refreshGiftCount() {
    if (!session) {
        return;
    }
    const userId = session.userId;
    try {
        const count = await userRequest("/rest/v1/rpc/get_my_gift_count", {
            method: "POST",
            body: {}
        });
        if (session && session.userId === userId) {
            showGiftCount(Number.isInteger(count) && count > 0 ? count : 0);
        }
    } catch (error) {
        // Only a small extra note, so do not disturb the user
        console.error("Unable to check for booked gifts:", error);
    }
}

// Opening another share link in the same tab only changes the part after #
window.addEventListener("hashchange", function () {
    if (readSharedToken() !== sharedToken) {
        location.reload();
    } else if (sharedToken === "") {
        openIncomingProduct();
    }
});

// ------------------------------------------
// 27h. CATEGORY EFFECTS
// ------------------------------------------

const SCENE_MS = 2300;
const QUOTE_SCENE_MS = 5000;

const sceneIconPaths = {
    laptop: "M5 5h14v10H5zM2 19h20",
    bottle: "M9 10h6a2 2 0 0 1 2 2v9H7v-9a2 2 0 0 1 2-2zM10 10V7h4v3M10 7V4h7v3z",
    ball: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8l3.8 2.8-1.5 4.4H9.7l-1.5-4.4zM12 8V3M15.8 10.8l4.8-1.6M14.3 15.2l3 4M9.7 15.2l-3 4M8.2 10.8L3.4 9.2",
    camera: "M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z",
    star: "M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z",
    music: "M9 18V6l10-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
    heart: "M12 20.5C5.5 15.8 3 12.4 3 8.9A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 9 2.7c0 3.5-2.5 6.9-9 11.6z"
};

// Short lines from old books that are free to use
const bookQuotes = [
    ["There is no Frigate like a Book\nTo take us Lands away", "Emily Dickinson"],
    ["I declare after all there is no enjoyment like reading!", "Jane Austen, Pride and Prejudice"],
    ["Some books are to be tasted, others to be swallowed, and some few to be chewed and digested.", "Francis Bacon, Of Studies"],
    ["Books are the treasured wealth of the world.", "Henry David Thoreau, Walden"]
];

const sceneBuilders = {
    "electronics": buildLightningScene,
    "home-appliances": buildWashingScene,
    "home-living": buildLampScene,
    "fashion": buildCurtainScene,
    "books": buildQuoteScene,
    "beauty": buildPerfumeScene,
    "sports": buildBallScene,
    "other": buildGiftBoxScene
};

const playedScenes = new Set();
let activeScene = null;
let sceneTimers = [];
let nextQuoteIndex = Math.floor(Math.random() * bookQuotes.length);

function playCategoryScene(categoryValue) {
    if (
        !Object.hasOwn(sceneBuilders, categoryValue) ||
        playedScenes.has(categoryValue) ||
        !isFeatureEnabled("category-scenes") ||
        prefersReducedMotion() ||
        document.hidden
    ) {
        return;
    }

    playedScenes.add(categoryValue);
    removeCategoryScene();

    // The parts are placed around the middle of the screen
    const scene = document.createElement("div");
    scene.className = "category-scene";
    scene.setAttribute("aria-hidden", "true");
    const stage = document.createElement("div");
    stage.className = "scene-stage";
    scene.append(stage);
    scene.addEventListener("click", removeCategoryScene);
    document.body.append(scene);
    activeScene = scene;

    animateScenePart(scene, [{ opacity: 0 }, { opacity: 1 }], 180);
    sceneBuilders[categoryValue](scene, stage);

    const title = addScenePart(stage, "scene-title");
    title.textContent = getCategoryLabel(categoryValue);
    animateScenePart(title, [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" }
    ], 450, 1100);

    runInScene(function () {
        animateScenePart(scene, [{ opacity: 1 }, { opacity: 0 }], 260);
        runInScene(removeCategoryScene, 260);
    }, categoryValue === "books" ? QUOTE_SCENE_MS : SCENE_MS);
}

function removeCategoryScene() {
    sceneTimers.forEach(clearTimeout);
    sceneTimers = [];
    if (activeScene) {
        activeScene.remove();
        activeScene = null;
    }
}

function applyCategoryScenesFeature(isOn) {
    if (!isOn) {
        removeCategoryScene();
    }
}

function runInScene(callback, delay) {
    sceneTimers.push(setTimeout(callback, delay));
}

function addScenePart(parent, className, styles = {}) {
    const part = document.createElement("div");
    part.className = className;
    Object.assign(part.style, styles);
    parent.append(part);
    return part;
}

function addSceneIcon(parent, path, size, styles) {
    const part = addScenePart(parent, "scene-part", styles);
    const svg = createSvgElement("svg", {
        width: String(size),
        height: String(size),
        viewBox: "0 0 24 24"
    });
    svg.append(createSvgElement("path", {
        d: path,
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.3",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
    }));
    part.append(svg);
    return part;
}

function animateScenePart(part, keyframes, duration, delay = 0, easing = "cubic-bezier(0.22, 1, 0.36, 1)") {
    return part.animate(keyframes, { duration, delay, easing, fill: "both" });
}

function buildLightningScene(scene, stage) {
    const svg = createSvgElement("svg", {
        class: "scene-bolt",
        viewBox: "0 0 200 340",
        preserveAspectRatio: "xMidYMax meet"
    });
    const bolts = [
        ["120,0 80,95 112,105 66,200 104,206 90,330", 7],
        ["112,105 156,150 146,176 176,214", 3],
        ["66,200 34,226 40,250", 3]
    ];
    bolts.forEach(function ([points, width], index) {
        const line = createSvgElement("polyline", {
            points: points,
            fill: "none",
            stroke: "currentColor",
            "stroke-width": String(width),
            pathLength: "1",
            "stroke-dasharray": "1"
        });
        svg.append(line);
        animateScenePart(line, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 160, 180 + index * 70, "linear");
    });
    scene.append(svg);
    animateScenePart(svg, [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], 1200, 0, "linear");

    // One soft flash only: repeated bright flashes can harm some people
    const flash = addScenePart(scene, "scene-cover scene-light");
    animateScenePart(flash, [{ opacity: 0 }, { opacity: 0.45, offset: 0.15 }, { opacity: 0 }], 900, 320, "ease-out");

    const shake = [0, -8, 7, -4, 0].map(function (x, index) {
        return { translate: `${x}px ${index % 2 ? 4 : 0}px` };
    });
    animateScenePart(stage, shake, 380, 340);

    for (let index = 0; index < 16; index += 1) {
        const angle = -Math.PI * (index + 0.5) / 16;
        const spark = addScenePart(stage, `scene-part scene-dot scene-tone-${index % 3}`);
        animateScenePart(spark, [
            { transform: "none", opacity: 0 },
            { opacity: 1, offset: 0.1 },
            {
                transform: `translate(${Math.cos(angle) * (110 + index * 53 % 90)}px, ${Math.sin(angle) * (70 + index * 37 % 80) + 60}px)`,
                opacity: 0
            }
        ], 950, 350);
    }

    const laptop = addSceneIcon(stage, sceneIconPaths.laptop, 150, { color: "var(--accent)" });
    animateScenePart(laptop, [{ opacity: 0 }, { opacity: 1 }], 420, 850, "steps(4)");
}

function buildQuoteScene(scene, stage) {
    const book = addSceneIcon(stage, categoryIconPaths.books, 130, { color: "var(--accent)" });
    animateScenePart(book, [
        { transform: "scale(0.2)", opacity: 0 },
        { transform: "scale(1.2)", opacity: 1, offset: 0.6 },
        { transform: "translateY(60px) scale(0.75)", opacity: 1 }
    ], 900);

    const [text, author] = bookQuotes[nextQuoteIndex % bookQuotes.length];
    nextQuoteIndex += 1;
    const note = addScenePart(stage, "scene-part scene-note");
    const quote = document.createElement("p");
    quote.textContent = `“${text}”`;
    const by = document.createElement("p");
    by.className = "scene-note-author";
    by.textContent = author;
    note.append(quote, by);
    animateScenePart(note, [
        { transform: "translateY(150px) scale(0.1) rotate(25deg)", opacity: 0 },
        { transform: "translateY(-88px) scale(1.04) rotate(-5deg)", opacity: 1, offset: 0.7 },
        { transform: "translateY(-80px) rotate(-2deg)", opacity: 1 }
    ], 900, 700);
}

function buildCurtainScene(scene, stage) {
    const shirt = addSceneIcon(stage, categoryIconPaths.fashion, 160, {
        color: "var(--highlight)",
        transformOrigin: "50% 0"
    });
    animateScenePart(shirt, [14, -12, 9, -6, 3, 0].map(function (angle) {
        return { transform: `rotate(${angle}deg)` };
    }), 1700, 500, "ease-in-out");

    for (const side of ["left", "right"]) {
        const curtain = addScenePart(scene, "scene-curtain", { [side]: "0", transformOrigin: `${side} center` });
        animateScenePart(curtain, [{ transform: "none" }, { transform: "scaleX(0.1)" }], 1100, 250);
    }
}

function buildPerfumeScene(scene, stage) {
    const bottle = addSceneIcon(stage, sceneIconPaths.bottle, 140, { color: "var(--highlight)" });
    animateScenePart(bottle, [
        { transform: "translateX(-140px)", opacity: 0 },
        { transform: "translateX(-90px)", opacity: 1, offset: 0.35 },
        { transform: "translateX(-90px) rotate(-10deg)", opacity: 1, offset: 0.5 },
        { transform: "translateX(-90px)", opacity: 1 }
    ], 1000);

    for (let index = 0; index < 24; index += 1) {
        const sparkle = addSceneIcon(stage, categoryIconPaths.beauty, 16 + index % 4 * 7, {
            color: index % 3 ? "var(--highlight)" : "var(--warning)",
            left: "-40px",
            top: "-45px"
        });
        animateScenePart(sparkle, [
            { transform: "scale(0)", opacity: 0 },
            { opacity: 1, offset: 0.3 },
            {
                transform: `translate(${20 + index * 47 % 210}px, ${index * 61 % 220 - 90}px) rotate(90deg)`,
                opacity: index % 3 ? 0 : 1
            }
        ], 1300, 420 + index * 32);
    }
}

function buildBallScene(scene, stage) {
    const ball = addSceneIcon(stage, sceneIconPaths.ball, 130, { color: "var(--text)" });
    animateScenePart(ball, [
        { transform: "translate(-320px, 90px) scale(0.2) rotate(0deg)" },
        { transform: "scale(2) rotate(540deg)" }
    ], 550, 0, "ease-in");

    runInScene(function () {
        animateScenePart(stage, [{ translate: "0 0" }, { translate: "0 12px" }, { translate: "0 0" }], 260);
        animateScenePart(ball, [
            { transform: "scale(2) rotate(540deg)" },
            { transform: "translateY(70px) scale(0.8) rotate(620deg)", offset: 0.35 },
            { transform: "translateY(0) scale(0.8) rotate(680deg)", offset: 0.6 },
            { transform: "translateY(50px) scale(0.8) rotate(720deg)", offset: 0.82 },
            { transform: "translateY(30px) scale(0.8) rotate(740deg)" }
        ], 1200, 0, "ease-in-out");
        const ring = addScenePart(stage, "scene-part scene-ring");
        animateScenePart(ring, [
            { transform: "scale(1)", opacity: 1 },
            { transform: "scale(3.4)", opacity: 0 }
        ], 700);
    }, 550);

    const goal = addScenePart(stage, "scene-part scene-goal");
    goal.textContent = "GOAL!";
    animateScenePart(goal, [
        { transform: "scale(3)", opacity: 0 },
        { transform: "none", opacity: 1 }
    ], 420, 700);
}

function buildLampScene(scene, stage) {
    const glow = addScenePart(scene, "scene-cover scene-light");
    animateScenePart(glow, [{ opacity: 0 }, { opacity: 0.16 }], 250, 750);

    const beam = addScenePart(stage, "scene-part scene-beam");
    animateScenePart(beam, [{ opacity: 0 }, { opacity: 0.4 }], 250, 750);
    const lamp = addScenePart(stage, "scene-part scene-lamp");
    animateScenePart(lamp, [{ transform: "translateY(-420px)" }, { transform: "none" }], 650);
    const sofa = addSceneIcon(stage, categoryIconPaths["home-living"], 150, { top: "35px", color: "var(--text)" });
    animateScenePart(sofa, [{ opacity: 0.12 }, { opacity: 1 }], 350, 750);
}

function buildWashingScene(scene, stage) {
    const machine = addScenePart(stage, "scene-part scene-machine", { top: "-10px" });
    const drum = addScenePart(machine, "scene-drum");
    const clothes = addSceneIcon(drum, categoryIconPaths.fashion, 70, { color: "var(--highlight)" });
    animateScenePart(clothes, [{ transform: "none" }, { transform: "rotate(1440deg)" }], 2200, 150, "ease-in-out");
    animateScenePart(machine, Array.from({ length: 21 }, function (_, index) {
        return { transform: index === 20 ? "none" : `translateX(${index % 2 ? 2 : -2}px)` };
    }), 1700, 350, "linear");

    for (let index = 0; index < 18; index += 1) {
        const size = 12 + index % 5 * 8;
        const bubble = addScenePart(stage, "scene-part scene-bubble", {
            left: `${index * 37 % 260 - 130}px`,
            top: "90px",
            width: `${size}px`,
            height: `${size}px`
        });
        animateScenePart(bubble, [
            { transform: "none", opacity: 0 },
            { opacity: 1, offset: 0.2 },
            { transform: `translate(${index % 2 ? 26 : -26}px, -300px)`, opacity: 0 }
        ], 1600, 350 + index * 60, "ease-out");
    }
}

function buildGiftBoxScene(scene, stage) {
    const surprises = [
        sceneIconPaths.camera,
        sceneIconPaths.star,
        categoryIconPaths.electronics,
        sceneIconPaths.music,
        sceneIconPaths.heart,
        categoryIconPaths.books
    ];
    surprises.forEach(function (path, index) {
        const angle = -Math.PI * (index + 0.5) / surprises.length;
        const item = addSceneIcon(stage, path, 46, {
            top: "40px",
            color: ["var(--highlight)", "var(--warning)", "var(--accent)"][index % 3]
        });
        animateScenePart(item, [
            { transform: "scale(0)", opacity: 0 },
            { opacity: 1, offset: 0.2 },
            {
                transform: `translate(${Math.cos(angle) * 145}px, ${Math.sin(angle) * 150}px) rotate(${index * 20 - 50}deg)`,
                opacity: 1
            }
        ], 950, 600 + index * 55);
    });

    const box = addScenePart(stage, "scene-part scene-box");
    animateScenePart(box, [0, -5, 5, -4, 0].map(function (angle) {
        return { transform: `rotate(${angle}deg)` };
    }), 500);
    const lid = addScenePart(stage, "scene-part scene-lid");
    animateScenePart(lid, [
        { transform: "none", opacity: 1 },
        { transform: "translate(120px, -170px) rotate(80deg)", opacity: 0 }
    ], 750, 500);
}

categoryFilter.addEventListener("change", function () {
    playCategoryScene(categoryFilter.value);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        removeCategoryScene();
    }
});

// ------------------------------------------
// 27i. PRODUCT PHOTOS
// ------------------------------------------

const MAX_PHOTO_LINK_LENGTH = 2000;
const MAX_PHOTO_DATA_LENGTH = 60000;
const PHOTO_TARGET_LENGTH = 26000;
// The online copy may hold about 1 MB, so stop adding pictures before that
const MAX_STATE_BYTES = 900000;
const PHOTO_LINK_ERROR = "The photo link must start with https://.";

// Only https links and small pictures made by this site are allowed.
function sanitizePhoto(value) {
    if (typeof value !== "string") {
        return "";
    }
    if (
        value.length <= MAX_PHOTO_DATA_LENGTH &&
        /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)
    ) {
        return value;
    }
    if (value.length > MAX_PHOTO_LINK_LENGTH || !getSafeHttpUrl(value).startsWith("https://")) {
        return "";
    }
    const link = new URL(value.trim());
    return link.username === "" && link.password === "" ? link.href : "";
}

function createPhotoImage(photo) {
    const image = document.createElement("img");
    image.alt = "";
    image.decoding = "async";
    image.loading = "lazy";
    // The shop does not need to know which page shows its picture
    image.referrerPolicy = "no-referrer";
    image.src = photo;
    return image;
}

function addProductPhoto(card, photo) {
    if (photo === "") {
        return;
    }
    const wrap = document.createElement("div");
    wrap.className = "product-photo";
    const image = createPhotoImage(photo);
    // A picture that no longer exists should not leave an empty box
    image.addEventListener("error", function () {
        wrap.remove();
        card.classList.remove("has-photo");
    });
    wrap.append(image);
    card.classList.add("has-photo");
    card.append(wrap);
}

// Makes a small copy. Drawing it again also removes hidden details such as
// the place where the photo was taken.
async function shrinkPhoto(file) {
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    try {
        for (const size of [480, 400, 320, 240]) {
            const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
            canvas.width = Math.max(1, Math.round(bitmap.width * scale));
            canvas.height = Math.max(1, Math.round(bitmap.height * scale));
            const context = canvas.getContext("2d");
            context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--qr-paper").trim();
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

            for (const quality of [0.8, 0.65, 0.5]) {
                let result = canvas.toDataURL("image/webp", quality);
                if (!result.startsWith("data:image/webp")) {
                    result = canvas.toDataURL("image/jpeg", quality);
                }
                if (result.length <= PHOTO_TARGET_LENGTH) {
                    return result;
                }
            }
        }
    } finally {
        bitmap.close();
    }
    return sanitizePhoto(canvas.toDataURL("image/jpeg", 0.4));
}

function hasRoomForPhoto(photo) {
    return new Blob([JSON.stringify(buildStateSnapshot())]).size + photo.length <= MAX_STATE_BYTES;
}

// Controls one photo field: a link, or a picture from this device.
function createPhotoField(prefix, showMessage) {
    const input = document.querySelector(`#${prefix}-photo`);
    const preview = document.querySelector(`#${prefix}-photo-preview`);
    const chooseButton = document.querySelector(`#${prefix}-photo-choose`);
    const removeButton = document.querySelector(`#${prefix}-photo-remove`);
    const fileInput = document.querySelector(`#${prefix}-photo-file`);
    let devicePhoto = "";
    let latestChoice = 0;

    function update() {
        const photo = devicePhoto || sanitizePhoto(input.value);
        preview.textContent = "";
        if (photo !== "") {
            const image = createPhotoImage(photo);
            image.addEventListener("error", function () {
                preview.textContent = "No preview";
            });
            preview.append(image);
        }
        removeButton.hidden = devicePhoto === "" && input.value === "";
        input.placeholder = devicePhoto === ""
            ? "Photo link, starting with https://"
            : "Using the photo from your device";
    }

    function set(photo) {
        latestChoice += 1;
        devicePhoto = photo.startsWith("data:") ? photo : "";
        input.value = devicePhoto === "" ? photo : "";
        update();
    }

    input.addEventListener("input", function () {
        latestChoice += 1;
        devicePhoto = "";
        update();
    });
    chooseButton.addEventListener("click", function () {
        fileInput.value = "";
        fileInput.click();
    });
    removeButton.addEventListener("click", function () {
        set("");
        chooseButton.focus();
    });
    fileInput.addEventListener("change", async function () {
        const file = fileInput.files[0];
        if (!file) {
            return;
        }
        latestChoice += 1;
        const choice = latestChoice;
        showMessage("");
        try {
            const photo = await shrinkPhoto(file);
            if (choice !== latestChoice) {
                return;
            }
            if (!hasRoomForPhoto(photo)) {
                showMessage("There is no room for more photos from your device. Use a photo link instead.");
                return;
            }
            set(photo);
        } catch (error) {
            console.error("Unable to read the photo:", error);
            showMessage("This photo could not be opened. Choose a JPG, PNG or WebP picture.");
        }
    });

    return {
        set: set,
        focus: function () { input.focus(); },
        // "" = no photo, null = the link is not valid
        read: function () {
            if (devicePhoto !== "") {
                return devicePhoto;
            }
            return input.value.trim() === "" ? "" : sanitizePhoto(input.value) || null;
        }
    };
}

const productPhotoField = createPhotoField("product", showFormMessage);
const editPhotoField = createPhotoField("edit", function (text) {
    editFormMessage.textContent = text;
});

// ------------------------------------------
// 27j. QUICK ADD (LINKS, SHOP BUTTON, PHONE SHARE)
// ------------------------------------------

const MAX_FILLED_NAME_LENGTH = 120;
const bookmarkletLink = document.querySelector("#bookmarklet");
const installButton = document.querySelector("#install-app");

let autoFilledName = "";
let installPrompt = null;

function cleanProductName(value) {
    const text = String(value).replace(/\s+/g, " ").trim();
    if (text.length <= MAX_FILLED_NAME_LENGTH) {
        return text;
    }
    return text.slice(0, MAX_FILLED_NAME_LENGTH).replace(/\s+\S*$/, "");
}

// Most shops write the product name in the link: /blue-running-shoes/p/123
function getNameFromLink(rawUrl) {
    const safeUrl = getSafeHttpUrl(rawUrl);
    if (safeUrl === "") {
        return "";
    }
    let best = "";
    for (const part of new URL(safeUrl).pathname.split("/")) {
        if (part.includes("=")) {
            continue;
        }
        let words;
        try {
            words = decodeURIComponent(part);
        } catch {
            continue;
        }
        words = words
            .replace(/\.(html?|php|aspx?)$/i, "")
            .split(/[-_+\s]+/)
            .filter(function (word) {
                return word !== "" && !/^\d{5,}$/.test(word);
            });
        const isName = words.length >= 2 && words.some(function (word) {
            return /\p{L}{3}/u.test(word);
        });
        if (isName && words.join(" ").length > best.length) {
            best = words.join(" ");
        }
    }
    return cleanProductName(best.charAt(0).toUpperCase() + best.slice(1));
}

function setProductName(name) {
    productNameInput.value = name;
    autoFilledName = name;
    // Lets the category suggestion run as if the name was typed
    productNameInput.dispatchEvent(new Event("input", { bubbles: true }));
}

productLinkInput.addEventListener("input", function () {
    const name = getNameFromLink(productLinkInput.value);
    const canReplace =
        productNameInput.value.trim() === "" || productNameInput.value === autoFilledName;
    if (name !== "" && canReplace) {
        setProductName(name);
    }
});

// Runs on the shop's page, not on this site: it reads the product there and
// opens this site with the form filled in. It must not use anything from outside.
function collectProductFromPage(siteUrl) {
    let product = null;
    const search = function (value) {
        if (product || !value || typeof value !== "object") {
            return;
        }
        if ([].concat(value["@type"]).includes("Product")) {
            product = value;
            return;
        }
        Object.values(value).forEach(search);
    };
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function (script) {
        try {
            search(JSON.parse(script.textContent));
        } catch {
            // Some shops write broken data; the other places below still work
        }
    });
    product = product || {};

    const first = function (value) {
        return Array.isArray(value) ? value[0] : value;
    };
    const meta = function (names) {
        for (const name of names) {
            const tag = document.querySelector(`meta[property="${name}"],meta[name="${name}"],meta[itemprop="${name}"]`);
            if (tag && tag.content) {
                return tag.content;
            }
        }
        return "";
    };
    const textOf = function (selector) {
        const element = document.querySelector(selector);
        return element ? element.textContent.trim() : "";
    };

    const offer = first(product.offers) || {};
    const spec = first(offer.priceSpecification) || {};
    const currency = offer.priceCurrency || spec.priceCurrency ||
        meta(["product:price:currency", "og:price:currency"]) || "INR";
    let price = offer.price || offer.lowPrice || spec.price ||
        meta(["product:price:amount", "og:price:amount", "price"]) ||
        textOf(".a-price .a-offscreen");
    if (!price) {
        // The biggest amount in rupees on the page is almost always the price
        let biggest = 0;
        document.querySelectorAll("div,span,strong,b,p,h1,h2,h3").forEach(function (element) {
            const text = element.childElementCount < 3 ? element.textContent.trim() : "";
            if (text.length < 20 && /^(₹|Rs\.?)\s*\d[\d,]*(\.\d+)?$/.test(text)) {
                const size = parseFloat(getComputedStyle(element).fontSize);
                if (size > biggest) {
                    biggest = size;
                    price = text;
                }
            }
        });
    }

    const image = first(product.image) || meta(["og:image"]) ||
        (document.querySelector("#landingImage") || {}).src || "";
    const canonical = document.querySelector('link[rel="canonical"]');
    const item = {
        name: String(product.name || textOf("#productTitle") || meta(["og:title"]) || document.title).slice(0, 300),
        url: (canonical && canonical.href) || location.href,
        price: currency === "INR" ? String(price || "") : "",
        photo: String((image && (image.url || image.contentUrl)) || image)
    };
    window.open(`${siteUrl}#add=${encodeURIComponent(JSON.stringify(item))}`, "_blank", "noopener");
}

function parsePrice(value) {
    const match = String(value).replace(/,/g, "").match(/\d+(\.\d+)?/);
    const price = match ? Number(match[0]) : 0;
    return Number.isFinite(price) && price > 0 && price < 1e9 ? price : 0;
}

// Reads a product sent by the shop button (after #) or by the phone's Share
// menu (after ?). Everything in it comes from outside, so nothing is trusted.
function readIncomingProduct() {
    const added = new URLSearchParams(location.hash.slice(1)).get("add");
    if (added !== null) {
        try {
            const item = JSON.parse(added);
            return {
                name: cleanProductName(typeof item.name === "string" ? item.name : ""),
                url: getSafeHttpUrl(item.url),
                price: parsePrice(item.price),
                photo: sanitizePhoto(item.photo)
            };
        } catch {
            return { name: "", url: "", price: 0, photo: "" };
        }
    }

    const params = new URLSearchParams(location.search);
    const shared = ["url", "text", "title"].map(function (key) {
        return params.get(key) || "";
    });
    if (shared.every(function (text) { return text === ""; })) {
        return null;
    }
    const links = shared.join(" ").match(/https?:\/\/\S+/i);
    const url = links ? getSafeHttpUrl(links[0]) : "";
    const words = (shared[1].replace(/https?:\/\/\S+/gi, " ").trim() || shared[2])
        .replace(/^\s*(hey[,!]?\s*)?(take a look at|check out|look at)\s+(this\s+)?/i, "")
        .replace(/\s+(on|at|from)\s+(flipkart|amazon|myntra|ajio|meesho|nykaa)\b.*$/i, "");
    return {
        name: cleanProductName(words) || getNameFromLink(url),
        url: url,
        price: 0,
        photo: ""
    };
}

function openIncomingProduct() {
    const item = readIncomingProduct();
    if (!item) {
        return;
    }
    history.replaceState(null, "", location.pathname);

    if (item.name === "" && item.url === "") {
        showAppMessage("No product was found on that page. You can type it in yourself.");
    } else {
        showAppMessage("Check the details, then press Add to Wishlist.");
    }
    categoryTouched = false;
    productLinkInput.value = item.url;
    setProductName(item.name);
    productPriceInput.value = item.price > 0 ? String(item.price) : "";
    productPhotoField.set(item.photo);
    showFormMessage("");

    showView("dashboard");
    productForm.scrollIntoView({ block: "start" });
    const nextInput = [productNameInput, productLinkInput, productPriceInput].find(function (input) {
        return input.value === "";
    });
    (nextInput || productForm.querySelector(".primary-button")).focus({ preventScroll: true });
}

bookmarkletLink.setAttribute(
    "href",
    `javascript:${encodeURIComponent(`(${collectProductFromPage})(${JSON.stringify(location.origin + location.pathname)})`)}`
);
bookmarkletLink.addEventListener("click", function (event) {
    event.preventDefault();
    showAppMessage("Drag this button to your bookmarks bar, then click it on a shop's product page.");
});

// ----- Install as an app -----

window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
});

window.addEventListener("appinstalled", function () {
    installPrompt = null;
    installButton.hidden = true;
});

installButton.addEventListener("click", function () {
    if (installPrompt) {
        installPrompt.prompt();
        installPrompt = null;
        installButton.hidden = true;
    }
});

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function (error) {
        console.error("Unable to prepare offline use:", error);
    });
}

// ------------------------------------------
// 27k. LISTS AND OCCASIONS
// ------------------------------------------

const listOccasions = [
    { value: "birthday", label: "Birthday" },
    { value: "wedding", label: "Wedding" },
    { value: "festival", label: "Festival" },
    { value: "home", label: "New home" },
    { value: "travel", label: "Travel" },
    { value: "other", label: "Other" }
];
const MAX_LISTS = 20;
const MAX_LIST_NAME_LENGTH = 40;

const listBar = document.querySelector("#list-bar");
const listPanel = document.querySelector("#list-panel");
const listModal = document.querySelector("#list-modal");
const listModalTitle = document.querySelector("#list-modal-title");
const listModalClose = document.querySelector("#list-modal-close");
const listForm = document.querySelector("#list-form");
const listNameInput = document.querySelector("#list-name");
const listOccasionInput = document.querySelector("#list-occasion");
const listDateInput = document.querySelector("#list-date");
const listMessage = document.querySelector("#list-message");
const listSubmit = document.querySelector("#list-submit");
const listDeleteButton = document.querySelector("#list-delete");
const productListInput = document.querySelector("#product-list");
const editListInput = document.querySelector("#edit-list");

let editingListId = "";

function sanitizeListId(value) {
    return typeof value === "string" && /^[a-z0-9-]{1,40}$/i.test(value) ? value : "";
}

function getValidatedOccasion(value) {
    return listOccasions.some(function (occasion) { return occasion.value === value; })
        ? value
        : "other";
}

function sanitizeLists(rawLists) {
    const usedIds = new Set(["all"]);
    return (Array.isArray(rawLists) ? rawLists : [])
        .filter(function (list) {
            const id = list ? sanitizeListId(list.id) : "";
            if (id === "" || usedIds.has(id) || typeof list.name !== "string" || list.name.trim() === "") {
                return false;
            }
            usedIds.add(id);
            return true;
        })
        .slice(0, MAX_LISTS)
        .map(function (list) {
            return {
                id: list.id,
                name: list.name.trim().slice(0, MAX_LIST_NAME_LENGTH),
                occasion: getValidatedOccasion(list.occasion),
                date: sanitizeTargetDate(list.date)
            };
        });
}

function findList(listId) {
    return lists.find(function (list) { return list.id === listId; }) || null;
}

function isInActiveList(product) {
    return activeListId === "all" || product.listId === activeListId;
}

// Whole days until the date. Birthdays come back every year.
function getDaysUntilOccasion(occasion, date) {
    if (date === "") {
        return null;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const day = new Date(`${date}T00:00:00`);
    if (occasion === "birthday") {
        const month = day.getMonth();
        const dayOfMonth = day.getDate();
        day.setTime(new Date(today.getFullYear(), month, dayOfMonth).getTime());
        if (day < today) {
            day.setTime(new Date(today.getFullYear() + 1, month, dayOfMonth).getTime());
        }
    }
    return Math.round((day - today) / DAY_MS);
}

function getCountdownText(days) {
    if (days === null) {
        return "";
    }
    if (days === 0) {
        return "Today!";
    }
    if (days === 1) {
        return "Tomorrow";
    }
    return days > 0 ? `${days} days to go` : "This day has passed";
}

function fillListSelect(select, selectedId) {
    select.textContent = "";
    for (const list of [{ id: "", name: "No list" }, ...lists]) {
        const option = document.createElement("option");
        option.value = list.id;
        option.textContent = list.name;
        select.append(option);
    }
    select.value = findList(selectedId) ? selectedId : "";
}

function createListChip(id, label, count) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `list-chip${id === activeListId ? " is-active" : ""}`;
    chip.dataset.listId = id;
    chip.setAttribute("aria-pressed", String(id === activeListId));
    chip.textContent = `${label} (${count})`;
    chip.addEventListener("click", function () {
        activeListId = id;
        fillListSelect(productListInput, id);
        renderWishlist();
        const newChip = Array.from(listBar.children).find(function (element) {
            return element.dataset.listId === id;
        });
        if (newChip) {
            newChip.focus({ preventScroll: true });
        }
    });
    return chip;
}

function renderLists() {
    if (activeListId !== "all" && !findList(activeListId)) {
        activeListId = "all";
    }
    fillListSelect(productListInput, productListInput.value);

    listBar.textContent = "";
    listBar.append(createListChip("all", "All items", products.length));
    for (const list of lists) {
        listBar.append(createListChip(list.id, list.name, products.filter(function (product) {
            return product.listId === list.id;
        }).length));
    }

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "list-chip list-chip-new";
    addButton.textContent = "+ New list";
    addButton.setAttribute("aria-haspopup", "dialog");
    addButton.addEventListener("click", function () { openListModal(null); });
    listBar.append(addButton);

    renderListPanel(findList(activeListId));
}

function renderListPanel(list) {
    listPanel.textContent = "";
    listPanel.hidden = !list;
    shareButton.textContent = list ? "Share this list with QR code" : "Share with QR code";
    if (!list) {
        return;
    }

    const wanted = products.filter(function (product) {
        return product.listId === list.id && !product.purchased;
    });
    const amountLeft = wanted.reduce(function (sum, product) {
        return sum + getAmountLeft(product);
    }, 0);
    const days = getDaysUntilOccasion(list.occasion, list.date);

    const copy = document.createElement("div");
    const title = document.createElement("h2");
    title.textContent = list.name;
    const summary = document.createElement("p");
    summary.className = "muted-copy";
    summary.textContent = wanted.length === 0
        ? "Nothing left to buy on this list."
        : `${wanted.length} item${wanted.length === 1 ? "" : "s"} still wanted · ${formatRupees(amountLeft)} left to pay`;
    copy.append(title, summary);

    if (days !== null && days > 0 && amountLeft > 0) {
        const plan = document.createElement("p");
        plan.className = "list-plan";
        plan.textContent = `Save ${formatRupees(Math.ceil(amountLeft / days))} a day to buy everything in time.`;
        copy.append(plan);
    }

    const side = document.createElement("div");
    side.className = "list-panel-side";
    if (days !== null) {
        const countdown = document.createElement("p");
        countdown.className = "list-countdown";
        countdown.textContent = getCountdownText(days);
        side.append(countdown);
    }
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "secondary-button";
    edit.textContent = "Edit list";
    edit.addEventListener("click", function () { openListModal(list); });
    side.append(edit);

    listPanel.append(copy, side);
}

function openListModal(list) {
    if (!list && lists.length >= MAX_LISTS) {
        showAppMessage(`You can have up to ${MAX_LISTS} lists.`);
        return;
    }
    editingListId = list ? list.id : "";
    listModalTitle.textContent = list ? "Edit list" : "New list";
    listSubmit.textContent = list ? "Save list" : "Create list";
    listDeleteButton.hidden = !list;
    listNameInput.value = list ? list.name : "";
    listOccasionInput.value = list ? list.occasion : "birthday";
    listDateInput.value = list ? list.date : "";
    listMessage.textContent = "";
    listModal.showModal();
    listNameInput.focus();
}

function deleteList(list) {
    const index = lists.indexOf(list);
    const moved = products.filter(function (product) { return product.listId === list.id; });
    lists.splice(index, 1);
    moved.forEach(function (product) { product.listId = ""; });
    activeListId = "all";
    saveState();
    render();
    showUndoMessage(
        `"${list.name}" deleted. Its items are still in All items. `,
        `Undo deleting ${list.name}`,
        function () {
            lists.splice(index, 0, list);
            const ids = new Set(moved.map(function (product) { return product.id; }));
            products.forEach(function (product) {
                if (ids.has(product.id) && product.listId === "") {
                    product.listId = list.id;
                }
            });
            activeListId = list.id;
            saveState();
            render();
            showAppMessage(`"${list.name}" restored.`);
        }
    );
}

for (const occasion of listOccasions) {
    const option = document.createElement("option");
    option.value = occasion.value;
    option.textContent = occasion.label;
    listOccasionInput.append(option);
}

listForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = listNameInput.value.trim().slice(0, MAX_LIST_NAME_LENGTH);
    if (name === "") {
        listMessage.textContent = "Enter a name for the list.";
        listNameInput.focus();
        return;
    }
    const isTaken = lists.some(function (list) {
        return list.id !== editingListId && list.name.toLowerCase() === name.toLowerCase();
    });
    if (isTaken) {
        listMessage.textContent = "You already have a list with this name.";
        listNameInput.focus();
        return;
    }

    const values = {
        name: name,
        occasion: getValidatedOccasion(listOccasionInput.value),
        date: sanitizeTargetDate(listDateInput.value)
    };
    const existing = findList(editingListId);
    if (existing) {
        Object.assign(existing, values);
    } else {
        const list = Object.assign({ id: crypto.randomUUID() }, values);
        lists.push(list);
        activeListId = list.id;
        fillListSelect(productListInput, list.id);
    }
    saveState();
    render();
    listModal.close();
    showAppMessage(existing ? `"${name}" was updated.` : `"${name}" is ready. New items go into this list.`);
});

listDeleteButton.addEventListener("click", function () {
    const list = findList(editingListId);
    listModal.close();
    if (list) {
        deleteList(list);
    }
});

listModalClose.addEventListener("click", function () {
    listModal.close();
});

listModal.addEventListener("click", function (event) {
    if (event.target === listModal) {
        listModal.close();
    }
});

loadTheme();
readFeatureSettings();
buildFeaturesMenu();
readSavedState();
readCalcState();
initWishlistViewIcons();

render();
renderCalcHistory();
renderCalcDisplay();
applyAllFeatures();
showView(sharedToken === "" ? "dashboard" : "shared");

// Entrance animations play once on load, not on every tab change.
document.body.classList.add("is-booting");
setTimeout(function () {
    document.body.classList.remove("is-booting");
}, 900);

if (sharedToken === "") {
    openIncomingProduct();
    startAccounts();
} else {
    document.body.classList.add("is-shared-page");
    loadSharedWishlist();
}

setInterval(updateCoolOffTimers, 30000);
document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
        updateCoolOffTimers();
    }
});
