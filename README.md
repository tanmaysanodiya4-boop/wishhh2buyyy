# My Wishlist

A wishlist that also helps you plan the purchase. Save things you want from any shop, see when they fit your budget, and share your list with friends so nobody buys the same gift twice.

**Live site:** https://wishh2buyyy.vercel.app/

It works without an account. Log in only if you want your list on more than one device or want to share it.

## Features

### Save items
- Add products with a price, photo, category, priority, notes and target date
- Paste a product link and the name fills in for many shops
- Drag the **Save to My Wishlist** button to your bookmarks bar to fill in the name, price and photo from a product page
- Install the site as an app on Android, then add items from the Share menu of a shopping app

### Plan your budget
- Monthly budget, spending chart and category breakdown
- Purchase planner that spreads items over the coming months
- Savings progress, target prices and price history you enter yourself
- Cooling-off timer (24 hours, 7 days or 30 days) to avoid impulse buys
- Prices shown as hours of work, based on your income (optional)
- Compare up to three products side by side

### Lists and gifts
- Separate lists for birthdays, weddings, festivals and more
- A countdown and the amount to save each day to buy everything in time
- Share all items or a single list with a link and QR code
- Friends can book a gift without an account, or share the cost of one
- Logged-in owners only see how many surprises are coming, not which ones

### Extras
- Themed effects when you open a category, which can be turned off
- Dark and light mode, a wishlist map, a calculator, and JSON export and import
- Opens offline and respects the reduced motion setting

## Built with

- HTML, CSS and vanilla JavaScript, with no frameworks or build step
- [Supabase](https://supabase.com/) for accounts, sync and sharing
- [Vercel](https://vercel.com/) for hosting

## Run it locally

You need [Git](https://git-scm.com/) and [Python 3](https://www.python.org/), or any other static file server.

```bash
git clone https://github.com/tanmaysanodiya4-boop/wishhh2buyyy.git
cd wishhh2buyyy
python -m http.server 8000
```

Then open http://localhost:8000. You can also open `index.html` directly, but installing the app and offline use need a server.

## Use your own database

Only needed for accounts, sync and sharing.

1. Create a Supabase project.
2. Run all of `supabase-setup.sql` in the SQL Editor. It is safe to run again after an update.
3. In `script.js`, change `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `PUBLIC_SITE_URL`.
4. In `index.html`, change the Supabase address in the `Content-Security-Policy` tag.
5. In Supabase, open **Authentication > URL Configuration** and set your site's address as the Site URL and as a redirect URL.
6. Set up custom SMTP so that people outside your Supabase team can receive sign-up emails.

Use only the publishable key. Never put a `secret` or `service_role` key in this project.

## Privacy and security

- Without an account, your list stays in your browser.
- Row Level Security means each user can only open their own saved data.
- A shared link never shows your budget, income, savings, notes or email.
- Photos from your device are made smaller, which also removes hidden details such as location.
- Photos added as a link load from the original website.

## Project files

| File | What it does |
|---|---|
| `index.html` | Page structure |
| `style.css` | Design, themes and animations |
| `script.js` | All site features |
| `supabase-setup.sql` | Database tables, access rules and functions |
| `sw.js` | Offline use |
| `manifest.webmanifest`, `icon-*.png` | App install and phone sharing |
| `vercel.json` | Security headers |
| `AGENTS.md` | Rules for AI coding tools |

## Ideas for later

- Welcome page for new visitors
- Page with the gifts you have booked for friends
- Occasion reminders
- Secret gift ideas from friends

Made as a learning project.
