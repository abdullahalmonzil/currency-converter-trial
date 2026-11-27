# Currency Converter

A simple currency converter built with HTML, CSS, and JavaScript. It displays country flags, lets users choose source and target currencies, and retrieves current exchange rates from an online API.

## Features

- Convert amounts between multiple currencies
- Select currencies from dropdown menus
- Update country flags when currencies change
- Retrieve live exchange rates
- Validate empty or invalid amounts
- Display API or network errors

## Technologies

- HTML5
- CSS3
- JavaScript
- [Currency API](https://github.com/fawazahmed0/exchange-api)
- [Flags API](https://flagsapi.com/)
- [Font Awesome](https://fontawesome.com/)

## Getting Started

No build tools or package installation are required.

1. Clone or download this repository.
2. Open `index.html` in a web browser.

Alternatively, serve the project locally:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Usage

1. Enter an amount in the amount field.
2. Choose the source currency from **From**.
3. Choose the target currency from **To**.
4. Click **Convert**.

The converted amount will appear below the currency selectors.

## Project Files

- `index.html` - Application structure and controls
- `style.css` - Page layout and styling
- `script.js` - Conversion logic and API requests
- `codes.js` - Currency codes and corresponding country codes
- `LICENSE` - License information

## License

This project is licensed under the [MIT License](LICENSE).
