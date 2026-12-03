# E-Pharmacy (franchise)

A franchise web platform for online pharmacies. A pharmacy owner can register, create and manage a shop, build a medicine catalogue (own products or products copied from other shops), browse reviews, and follow customer and income statistics.

The repository contains two applications:

- `frontend` - the React single-page application
- `backend` - the REST API (Node.js, Express, MongoDB)

## Live demo

- **Application:** https://e-pharmacy-franchise-2.onrender.com
- **API:** https://e-pharmacy-franchise-1.onrender.com

> Both parts run on Render's free plan. The API goes to sleep after a period of inactivity, so the first request (for example, the first login) can take around a minute while it wakes up.

## Design

Figma layouts (mobile, tablet and desktop):
[E-PHARMACY (franchise)](<https://www.figma.com/file/Y63xRRr90KDcrpYTznH2yf/E-PHARMACY-(franchise)?type=design&node-id=0-1&mode=design&t=Yh5dYOXny0SqK2WD-0>)

Breakpoints: flexible from 320px, fully responsive from 375px, tablet from 768px, desktop from 1440px. Styles are written mobile first.

## Features

**Authentication**

- Register and log in with validated forms and clear error messages
- JWT-based sessions, kept across page reloads
- Log out invalidates the token on the server
- Private routes for logged-in users, restricted routes for visitors

**Shop**

- Create a shop (name, owner, contact data, address, delivery option, optional logo, password confirmation)
- Edit shop data
- Shop page with the shop details and two lists: **Drug store** (own products) and **All medicine** (catalogue of other shops)

**Medicine catalogue**

- Add a medicine with an image, edit it, delete it with a confirmation
- Add a catalogue medicine to your own shop
- Filter by category and search by name, with pagination (URL-driven: filters and pages survive reloads and the Back button)
- Medicine details page with Description and Reviews tabs and review pagination

**Statistics**

- Counters for products, suppliers and customers
- Recent customers table with a popup showing the customer's purchases
- Income and expenses list, colour-coded by type

**Quality**

- Accessible modals (native `<dialog>`), labelled form fields, keyboard-friendly controls
- Optimised images (`srcset` for retina screens, lazy loading), icons from an SVG sprite, self-hosted font

## Tech stack

**Frontend**

- React (Vite)
- React Router
- Redux Toolkit and redux-persist
- Axios
- React Hook Form and Yup
- React Hot Toast
- CSS Modules
- Inter font (`@fontsource/inter`)

**Backend**

- Node.js and Express
- MongoDB with Mongoose
- JSON Web Tokens and bcrypt
- Joi (validation)
- Multer and Cloudinary (image uploads)

**Hosting:** Render (web service for the API, static site for the frontend), MongoDB Atlas, Cloudinary.

## Project structure

```
.
├── backend
│   ├── data                 JSON files used by the seed scripts
│   └── src
│       ├── constants
│       ├── controllers
│       ├── db               MongoDB connection
│       ├── middlewares      auth, validation, uploads, error handling
│       ├── models
│       ├── routers
│       ├── scripts          database seed scripts
│       ├── services
│       ├── utils
│       ├── validation       Joi schemas
│       └── server.js
└── frontend
    └── src
        ├── api              Axios instance and request helpers
        ├── assets           images and the SVG sprite
        ├── components
        ├── constants
        ├── hooks
        ├── pages
        ├── redux            store, slices, operations, selectors
        ├── routes           route guards
        ├── utils
        └── validation       Yup schemas
```

## Getting started

### Prerequisites

- Node.js 20 or newer
- A MongoDB database (for example, a free MongoDB Atlas cluster)
- A Cloudinary account (for shop logos and product images)

### 1. Clone the repository

```bash
git clone https://github.com/hllverel/E-Pharmacy-franchise.git
cd E-Pharmacy-franchise
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

| Variable                | Description                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------- |
| `PORT`                  | Port the API listens on (for example, `3000`)                                                       |
| `MONGODB_URL`           | MongoDB connection string, including the database name                                              |
| `JWT_SECRET`            | Long random string used to sign tokens                                                              |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name                                                                               |
| `CLOUDINARY_API_KEY`    | Cloudinary API key                                                                                  |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret                                                                               |
| `CLIENT_URL`            | Allowed frontend origins, comma-separated, no trailing slash (for example, `http://localhost:5173`) |
| `USE_PUBLIC_DNS`        | Optional. Set to `true` only if your network cannot resolve MongoDB SRV records                     |

Seed the database (run in this order, since the last two need the products):

```bash
npm run seed:products
npm run seed:statistics
npm run seed:reviews
```

Start the API:

```bash
npm run dev
```

### 3. Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

| Variable       | Description                                                                      |
| -------------- | -------------------------------------------------------------------------------- |
| `VITE_API_URL` | Base URL of the API, including `/api` (for example, `http://localhost:3000/api`) |

Start the app:

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

### Scripts

| Where    | Script                                                       | Purpose                            |
| -------- | ------------------------------------------------------------ | ---------------------------------- |
| backend  | `npm run dev`                                                | Start the API with nodemon         |
| backend  | `npm start`                                                  | Start the API                      |
| backend  | `npm run seed:products` / `seed:statistics` / `seed:reviews` | Fill the database with sample data |
| backend  | `npm run lint`                                               | Lint the code                      |
| frontend | `npm run dev`                                                | Start the dev server               |
| frontend | `npm run build`                                              | Create the production build        |
| frontend | `npm run preview`                                            | Preview the production build       |
| frontend | `npm run lint`                                               | Lint the code                      |

## API overview

All routes are prefixed with `/api`. Routes marked **private** need the header `Authorization: Bearer <token>`.

| Method | Route                                          | Access  | Description                                                                            |
| ------ | ---------------------------------------------- | ------- | -------------------------------------------------------------------------------------- |
| POST   | `/user/register`                               | public  | Create a user                                                                          |
| POST   | `/user/login`                                  | public  | Log in, returns a token                                                                |
| GET    | `/user/logout`                                 | private | Invalidate the token                                                                   |
| GET    | `/user/user-info`                              | private | Name, email and shop id                                                                |
| POST   | `/shop/create`                                 | private | Create a shop (`multipart/form-data`, optional `logo`)                                 |
| GET    | `/shop/:shopId`                                | private | Get the shop                                                                           |
| PUT    | `/shop/:shopId/update`                         | private | Update the shop                                                                        |
| GET    | `/shop/:shopId/product`                        | private | List products. Query: `scope` (`shop` or `all`), `category`, `search`, `page`, `limit` |
| POST   | `/shop/:shopId/product/add`                    | private | Add a product (`multipart/form-data`, optional `photo`)                                |
| GET    | `/shop/:shopId/product/:productId`             | private | Get a product                                                                          |
| POST   | `/shop/:shopId/product/:productId/add-to-shop` | private | Copy a catalogue product to the shop                                                   |
| PUT    | `/shop/:shopId/product/:productId/edit`        | private | Edit a product                                                                         |
| DELETE | `/shop/:shopId/product/:productId/delete`      | private | Delete a product                                                                       |
| GET    | `/shop/:shopId/product/:productId/reviews`     | private | Product reviews. Query: `page`, `limit`                                                |
| GET    | `/statistics`                                  | private | Totals, recent customers, income and expenses                                          |
| GET    | `/statistics/:clientId/goods`                  | private | Products bought by a customer                                                          |

Errors are returned as `{ "message": "..." }` with a matching HTTP status (400, 401, 404, 409, 500).

## Frontend routes

| Route                  | Access                 | Page                                    |
| ---------------------- | ---------------------- | --------------------------------------- |
| `/register`            | visitors only          | Register                                |
| `/login`               | visitors only          | Log in                                  |
| `/create-shop`         | logged in              | Create shop                             |
| `/edit-shop`           | logged in, with a shop | Edit shop                               |
| `/shop`                | logged in, with a shop | Shop (Drug store and All medicine tabs) |
| `/medicine/:productId` | logged in, with a shop | Medicine details                        |
| `/statistics`          | logged in, with a shop | Statistics                              |

## Deployment

- **API:** Render web service, root directory `backend`, build command `npm install`, start command `npm start`. Environment variables as listed above.
- **Frontend:** Render static site, root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`, environment variable `VITE_API_URL`. A rewrite rule `/*` to `/index.html` makes client-side routes work after a reload.

## Implementation notes

- The Figma wording was followed where it differs from the written text, for example in the edit medicine modal ("Edit medicine" and "Save medicine") and in the footer year.
- The medicine details page lives at `/medicine/:productId`, because the page needs to know which product to show.
- The income and expenses block shows the most recent day with records, labelled "Today", "Yesterday" or the date.
- Review ratings are stored and returned by the API, but they are not displayed, because the design has no place for them.
- The "Privacy Policy" and "Terms & Conditions" footer links are placeholders.
- Sample data (products, customers, suppliers, transactions, reviews) is generated from the JSON files in `backend/data`. Customers, suppliers and transactions are shared demo data visible to every shop.

## Author

Hilal Verel - [hllverel](https://github.com/hllverel)
