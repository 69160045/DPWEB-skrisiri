# BKK Street Bites — 42 Bangkok Discovery Piscine Rush

A responsive street-food discovery website made with HTML, CSS and vanilla JavaScript.

## 1. Run the website
1. Keep the `index.html`, `style.css`, `script.js`, and `assets/` folder together.
2. Open `index.html` in a modern web browser.
3. Internet is only needed for the optional Google Fonts import. The page and illustrations work locally without it.

## 2. Features
- Sticky navigation with working section links.
- Responsive layout for desktop, tablet and mobile.
- Food cards with locally stored SVG illustrations.
- Live search by dish name or description.
- Category filters: All, Savory, Sweet and Spicy.
- Favourite buttons with an accessible pressed state.
- Dark/light theme toggle; remembers the selection in localStorage.
- Mobile navigation menu.

## 3. Project structure
```text
rush/
├── index.html
├── style.css
├── script.js
├── auteur
├── README.md
└── assets/
    ├── hero-food.svg
    ├── pad-thai.svg
    ├── mango-sticky-rice.svg
    ├── boat-noodles.svg
    └── street-market.svg
```

## 4. Teamwork suggestion (two members)
Agree on the design and review each other's work. Suggested split:
- **Member 1 — HTML/content:** page structure, semantic sections, navigation, food-card content, accessibility labels, README and final checks.
- **Member 2 — CSS/visual design:** colour system, typography, layout, responsive breakpoints, hover/focus states and SVG assets.
- **Both members — JavaScript and testing:** read through `script.js` together, test search/filter/favourites/theme/mobile menu, fix bugs, and prepare the defense. If one member writes the JavaScript, the other should still be able to explain it.

Both members must participate and be able to explain the submitted code.

## 5. Defense preparation

### Short project introduction
“Our project is BKK Street Bites, a website that introduces visitors to popular Bangkok street-food dishes. We chose this topic because street food is an important part of Bangkok's identity. The site helps users explore dishes, search by name, and filter by food type.”

### Explain the technologies
- **HTML:** creates the page structure, including the header, navigation, sections, food cards and footer. Semantic elements such as `header`, `nav`, `main`, `section`, `article` and `footer` make the content easier to understand.
- **CSS:** controls the visual identity, colours, typography, card layout, sticky header, hover states and responsive breakpoints. Media queries adapt the layout to smaller screens.
- **JavaScript:** listens for user actions. It filters cards based on the selected category and search text, toggles favourites, switches dark mode and opens/closes the mobile menu.

### Likely evaluator questions
1. **What does `position: sticky` do?** It keeps the navigation in view after the page reaches its top offset while scrolling.
2. **How does the search work?** The input event reads the text, compares it with each card's name/content, and hides cards that do not match.
3. **How does the filter work?** Each card has `data-category`; JavaScript checks whether the selected category is included.
4. **What is a media query?** A CSS rule that applies styles only at certain screen widths, helping the page adapt to mobile.
5. **What is `localStorage` used for?** It stores the theme choice in the browser so the theme remains after refreshing.
6. **Why use `defer` on the script?** It lets the browser parse the HTML before executing the JavaScript file.
7. **How did you divide the work?** Explain the real contributions of each member. Do not claim work that was not done by that person.

## 6. Final submission checklist
- [ ] Replace both placeholder logins in `auteur` with the actual 42 logins, one per line.
- [ ] Confirm both members' logins are spelled correctly.
- [ ] Keep `auteur` at the root of the `rush` submission folder.
- [ ] Test `index.html` in a browser.
- [ ] Test all navigation links, filters, search, favourite buttons, theme toggle and mobile menu.
- [ ] Test at desktop and mobile widths.
- [ ] Make sure all assets are inside the submitted folder.
- [ ] Both members can explain the code and their contributions.

## 7. Before submission
The dish prices and descriptions are sample editorial content, not live vendor listings. Update the content if your team wants to use verified current information. Replace the two values in `auteur` before submitting.
