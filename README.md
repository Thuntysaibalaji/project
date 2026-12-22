# Sundic Serves

A responsive, client-side South Indian food-ordering prototype. It began as a static HTML/CSS interface and has been expanded with a searchable menu, a working cart and testable JavaScript pricing logic.

## Run locally

Clone/download the repository and open [project.html](project.html) with the asset files in the same folder. No build step or backend is required.

## Features

- Browse and filter three demo dishes using the included images.
- Add, reduce and remove items; quantities and INR totals update from the menu prices.
- Review a sample order without making a payment.
- Validate a feedback form locally without transmitting or saving personal data.
- Responsive layout, keyboard-friendly controls and accessible cart button labels.

## Project structure

- `project.html`: semantic page layout.
- `style.css`: responsive styling.
- `cart.js`: menu data and pure cart operations.
- `app.js`: interactive UI.
- `cart.test.js`: cart unit tests (Node.js 20+).

Run the tests with `node --test cart.test.js`.

This is a demo: menu prices are illustrative, no real orders are placed, no payment provider is connected, and the cart is in-memory.
