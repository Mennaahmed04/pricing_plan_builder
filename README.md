# Rafiq | Mentorship Program

## Pricing Plan Builder

A responsive React application for comparing subscription plans, switching between monthly and yearly billing, adding optional services, and downloading a pricing-preview invoice.

This project is a front-end pricing demonstration. It does not create subscriptions, process payments, or send invoices or receipts.

## Features

- Compare starter, professional, and business plans.
- Switch between monthly and yearly billing.
- Select optional add-ons and calculate the total price.
- Keep selections in browser local storage.
- Review the selected plan and add-ons on a confirmation page.
- Download a pricing-preview PDF with jsPDF.
- Use a responsive layout across mobile, tablet, and desktop screens.

## Requirements

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- npm 10 or newer
- A current browser such as Chrome, Edge, Firefox, or Safari

Node.js includes npm. Using [nvm](https://github.com/nvm-sh/nvm) or [nvm-windows](https://github.com/coreybutler/nvm-windows) is recommended for managing Node.js versions.

## Getting Started

1. Clone the repository:

   ```sh
   git clone https://github.com/Mennaahmed04/pricing_plan_builder.git
   cd pricing_plan_builder
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173).

## Environment Variables

No environment variables are required for the current application.

If variables are added later, create a `.env.local` file in the project root and use Vite's `VITE_` prefix for values that must be available in the browser.

```dotenv
# Example
VITE_API_URL=https://api.example.com
```

Never commit secrets or credentials to `.env` or `.env.local` files.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement. |
| `npm run build` | Type-checks the project and creates an optimized production build in `dist/`. |
| `npm run lint` | Runs ESLint across the project. |
| `npm run preview` | Serves the production build locally for preview. |

## Folder Structure

```text
pricing_plan_builder/
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Images and SVG assets
│   ├── components/         # Reusable React UI components
│   ├── data/
│   │   └── pricing.json    # Plans and add-on pricing data
│   ├── types/
│   │   └── pricing.ts      # TypeScript pricing models
│   ├── utils/              # Total calculations and invoice generation
│   ├── App.tsx             # Routes and application state
│   ├── App.css             # Component-specific styles
│   ├── index.css           # Global styles and Tailwind setup
│   └── main.tsx            # React entry point
├── eslint.config.js        # ESLint configuration
├── package.json            # Dependencies and npm scripts
├── tsconfig*.json          # TypeScript configuration
└── vite.config.ts          # Vite and React plugin configuration
```

## Conventions

### Branches

- Create work from `main`.
- Use short, descriptive branch names, such as:
  - `feature/add-plan-filter`
  - `fix/invoice-download`
  - `docs/update-readme`

### Commits

Use clear, imperative commit messages. Conventional Commit prefixes are recommended:

```text
feat: add yearly billing savings
fix: preserve selected add-ons after refresh
docs: improve setup instructions
```

### Pull Requests

- Keep pull requests focused on one change.
- Describe the problem, implementation, and test steps.
- Run `npm run lint` and `npm run build` before requesting review.
- Include screenshots or a short recording for visible UI changes.
- Link the related issue or task when one exists.

## Useful Links

- [GitHub repository](https://github.com/Mennaahmed04/pricing_plan_builder)
- [Live Demo](https://pricing-plan-builder.vercel.app/)
- [Figma design](https://www.figma.com/design/h7F2UAhs142HblMojelv7y/Pricing-Plan-Builder-UI)
- [Vite documentation](https://vite.dev/)
- [React documentation](https://react.dev/)
- [TypeScript documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [jsPDF documentation](https://raw.githack.com/parallax/jsPDF/master/docs/)


## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- jsPDF
- ESLint
