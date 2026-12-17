 <div align="center">

# Shoprom – E-Commerce Store

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.x-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

<br/>

## 🎥 Project Demo

<p align="center">

Watch the complete working demonstration of the **Shoprom E-Commerce Store** by clicking the button below.

<a href="https://drive.google.com/file/d/1y6wghJuQiQty_09Mss1TwQJ2321AehtY/view?usp=sharing" target="_blank">
<img src="https://img.shields.io/badge/▶️%20Watch%20Project%20Demo-Click%20Here-red?style=for-the-badge&logo=googleplay&logoColor=white">
</a>

</p>

**A Modern, Responsive & Full-Stack E-Commerce Experience**

A full-stack e-commerce web application built with React, Vite, Node.js, Express.js and MongoDB Atlas. Explore product collections, browse categories, manage products and experience customer authentication through a modern web interface.

<br/>

[🖼️ Screenshots](#-project-screenshots) &nbsp;·&nbsp; [🚀 Quick Start](#-getting-started) &nbsp;·&nbsp; [📁 Project Structure](#-project-structure) &nbsp;·&nbsp; [📡 API Reference](#-api-reference) &nbsp;·&nbsp; [🔗 GitHub Repository](#-github-repository)

</div>

---

## 📖 Table of Contents

<details open>
<summary><b>Explore Documentation</b></summary>

- [✨ Features](#-features)
- [🖼️ Project Screenshots](#-project-screenshots)
- [🛠️ Technology Stack](#️-technology-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [🔐 Environment Variables](#-environment-variables)
- [📡 API Reference](#-api-reference)
- [🗄️ Data Models](#️-data-models)
- [🧭 Frontend Routes](#-frontend-routes)
- [⚙️ Available Scripts](#️-available-scripts)
- [🩺 Troubleshooting](#-troubleshooting)
- [🗺️ Known Issues & Roadmap](#️-known-issues--roadmap)
- [🎥 Project Demo](#-project-demo)
- [🔗 GitHub Repository](#-github-repository)
- [📄 License](#-license)

</details>

---

## ✨ Features

### 🛍️ Storefront

- Home page with hero slider, today's deals, collections, gift section, bestsellers, most viewed products, shop-by-brand and a newsletter bar.
- Collections page (categories loaded from the database).
- Collection pages (`/collections/...`) that list products from the database with grid/list view, sorting and pagination.
- Catalog and Sale pages with sidebar filters, sorting, pagination and quick view.
- Blog and About Us pages.
- Responsive layout (desktop, tablet and mobile).

### 🔐 Customer Accounts

- Register and sign in with email and password.
- Passwords hashed with bcrypt, sessions handled with JWT (valid for 1 day).
- Protected profile endpoint.

### ⚙️ Admin

- Add Product page (`/admin/addproduct`) with validation, a category dropdown loaded from the database and a request to the backend.

---

## 🖼️ Project Screenshots

Explore the user interface and different sections of the Shoprom E-Commerce Store.

> Add your actual project screenshots in the locations below and update the image paths according to your screenshot filenames.

<details open>
<summary><b>🏠 Home Page & Storefront</b></summary>
<br/>

<p align="center">
<img src="frontend\screenshots\home.png" alt="Shoprom Home Page" width="90%"/>
<br/>
<sub><b>Home Page</b> — Main storefront interface</sub>
</p>

</details>

<details open>
<summary><b>📦 Collections & Products</b></summary>
<br/>

<p align="center">
<img src="frontend/screenshots/collections.png" alt="Shoprom Collections Page" width="90%"/>
<br/>
<sub><b>Collections Page</b> — Product categories</sub>
</p>

<p align="center">
<img src="frontend/screenshots/catalog.png" alt="Shoprom Catalog Page" width="90%"/>
<br/>
<sub><b>Catalog Page</b> — Product browsing</sub>
</p>

</details>

<details open>
<summary><b>🏷️ Sale & Product Sections</b></summary>
<br/>

<p align="center">
<img src="frontend/screenshots/sale.png" alt="Shoprom Sale Page" width="90%"/>
<br/>
<sub><b>Sale Page</b> — Sale products and filtering</sub>
</p>

</details>

<details open>
<summary><b>👤 Account & Authentication</b></summary>
<br/>

<p align="center">
<img src="frontend/screenshots/account.png" alt="Shoprom Account Page" width="90%"/>
<br/>
<sub><b>Account Page</b> — Registration and sign in</sub>
</p>

</details>

<details open>
<summary><b>⚙️ Admin Product Management</b></summary>
<br/>

<p align="center">
<img src="frontend/screenshots/add-product.png" alt="Shoprom Add Product Page" width="90%"/>
<br/>
<sub><b>Add Product</b> — Product entry form</sub>
</p>

</details>

---

## 🛠️ Technology Stack

### Frontend Technologies

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| Vite | Frontend development and build tool |
| React Router 7 | Client-side navigation |
| Bootstrap 5 | Responsive layouts |
| React Bootstrap | Bootstrap components for React |
| React Icons | UI icons |
| Axios | HTTP requests |
| React Compiler | React optimization |

### Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js (ES modules) | JavaScript runtime |
| Express 5 | Backend web framework |
| Mongoose 9 | MongoDB object modeling |
| MongoDB Atlas | Cloud database |
| jsonwebtoken | JWT authentication |
| bcryptjs | Password hashing |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |
| Nodemon | Automatic server restart |
| ESLint | Code linting |

---

## 📁 Project Structure

```text
Final Project/
├── backend/
│   ├── Middleware/
│   │   └── auth.js              # JWT verification middleware
│   ├── server.js                # Express app, Mongoose models and all routes
│   ├── package.json
│   └── .env                     # Local secrets (not committed)
│
└── frontend/
    ├── public/
    │   └── images/              # Hero, deals, gift, bestsellers, collection, catalog, sale images
    ├── src/
    │   ├── Admin/
    │   │   └── pages/
    │   │       └── Addproduct.jsx
    │   ├── components/          # Header, Footer, Herosection, Dealstoday, Collection,
    │   │   └── ui/              #   Gift, Bestseller, Mostview, Brand (+ their .css files)
    │   ├── pages/               # Home, Collection, Catalog, Cardlayout, Sale,
    │   │   └── ui/              #   Blog, About, Account (+ Account.css)
    │   ├── App.jsx              # Routes and product fetching
    │   └── main.jsx             # Entry point (BrowserRouter, Bootstrap)
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Getting Started

### 📋 Prerequisites

Make sure the following tools are installed:

| Requirement | Description |
|---|---|
| Node.js | Recent LTS version (20.19+ or 22.12+ recommended for Vite) |
| npm | Comes with Node.js |
| MongoDB Atlas | Cluster and connection string |

### 1. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder (see [Environment Variables](#-environment-variables)), then start the server:

```bash
npm run dev
```

You should see `DB Connected` and `Server Running` in the terminal.

> The frontend calls the API at `http://localhost:3000`, so set `PORT=3000` in your `.env`.

### 2. Set Up the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local address, usually:

```text
http://localhost:5173
```

### 3. Add Categories

Products need a category, and the Add Product dropdown is filled from the database.

The route `GET /add-cat` creates one category from the values hard-coded in `server.js`.

To add each category:

1. Edit the `categoryname`, `img` and `description` values in the `/add-cat` route.
2. Open `http://localhost:3000/add-cat` in your browser once.
3. Repeat with the next category.

Category names are unique, so opening the route twice with the same name returns a duplicate key error (see [Troubleshooting](#-troubleshooting)).

### 4. Add a Product

Open:

```text
http://localhost:5173/Admin/Addproduct
```

Fill in the form and submit. The new product appears on the collection pages after a refresh.

---

## 🔐 Environment Variables

Create a `.env` file inside the `backend` directory.

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
PORT=3000
JWT_SECRET=replace-with-a-long-random-string
```

### Variable Reference

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string. Include a database name before the `?`, otherwise MongoDB uses `test`. |
| `PORT` | Port the API listens on. Use `3000` to match the frontend. |
| `JWT_SECRET` | Secret used to sign and verify login tokens. Use a long random value. |

<blockquote>

**🔒 Security Reminder**

- `.env` is listed in `backend/.gitignore`.
- Never commit `.env` or share it publicly.
- Keep your database credentials and JWT secret private.

</blockquote>

---

## 📡 API Reference

**Base URL**

```text
http://localhost:3000
```

### API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/add-cat` | – | Creates one hard-coded category (used for seeding) |
| `GET` | `/all-cat` | – | Returns all categories |
| `POST` | `/add-product` | – | Creates a product |
| `GET` | `/get-products` | – | Returns all products with their category populated |
| `POST` | `/register` | – | Creates a customer account |
| `POST` | `/login` | – | Signs in and returns a JWT |
| `GET` | `/profile` | Bearer token | Returns the signed-in user |

### 📝 API Examples

<details>
<summary><b>📂 GET /all-cat</b></summary>

**Request**

```http
GET /all-cat
```

**Example Response**

```json
{
  "msg": "All Categories",
  "categories": [
    {
      "_id": "…",
      "categoryname": "Home and Decor",
      "img": "…",
      "description": "home-and-decor"
    }
  ]
}
```

</details>

<details>
<summary><b>📦 POST /add-product</b></summary>

**Request**

```http
POST /add-product
Content-Type: application/json
```

```json
{
  "productname": "Silver Cufflinks",
  "price": 7,
  "stock": 25,
  "img": "https://example.com/cufflinks.jpg",
  "category": "<category _id>"
}
```

**Response `201`**

```json
{
  "message": "Success",
  "data": {
    "_id": "…",
    "productname": "Silver Cufflinks",
    "…": "…"
  }
}
```

</details>

<details>
<summary><b>👤 POST /register</b></summary>

**Request**

```http
POST /register
Content-Type: application/json
```

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123"
}
```

</details>

<details>
<summary><b>🔑 POST /login</b></summary>

**Request**

```http
POST /login
Content-Type: application/json
```

```json
{
  "email": "jane@example.com",
  "password": "secret123"
}
```

**Response `200`**

```json
{
  "message": "Login successful",
  "token": "<jwt>",
  "user": {
    "id": "…",
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
}
```

</details>

<details>
<summary><b>🛡️ GET /profile</b></summary>

Send the token in the request header:

```http
GET /profile
Authorization: Bearer <jwt>
```

A missing, invalid or expired token returns `401`.

</details>

---

## 🗄️ Data Models

The project uses MongoDB Atlas with Mongoose.

### Category Model

| Field | Type | Notes |
|---|---|---|
| `categoryname` | String | Unique |
| `img` | String | Image URL |
| `description` | String | Slug-style text, for example `home-and-decor` |

### Product Model

| Field | Type | Notes |
|---|---|---|
| `productname` | String | Unique |
| `price` | Number | Product price |
| `stock` | Number | Available stock |
| `img` | String | Image URL or path |
| `category` | ObjectId → `Category` | Populated by `/get-products` |

### User Model

| Field | Type | Notes |
|---|---|---|
| `name` | String | Required |
| `email` | String | Required, unique, lowercased |
| `password` | String | bcrypt hash, never returned by the API |
| `createdAt`, `updatedAt` | Date | Added by Mongoose |

---

## 🧭 Frontend Routes

| Path | Page |
|---|---|
| `/`, `/home` | Home |
| `/collection` | All collections (categories from the API) |
| `/collections/clothing-and-accessories` | Product list for the category |
| `/collections/computers-and-printers` | Product list for the category |
| `/collections/food-and-gift-baskets` | Product list for the category |
| `/catalog` | Catalog |
| `/sale` | Sale |
| `/blog` | Blog |
| `/about-us` | About Us |
| `/account` | Register / sign in / profile |
| `/Admin/Addproduct` | Add Product form |

The login token and user are stored in the browser's `localStorage` (`token`, `user`) and removed on logout.

---

## ⚙️ Available Scripts

### Backend (`backend/`)

| Command | Description |
|---|---|
| `npm run dev` | Starts the API with Nodemon (auto-restart on changes) |

### Frontend (`frontend/`)

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite dev server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

---

## 🩺 Troubleshooting

<details>
<summary><b>❌ MongooseError: Operation buffering timed out after 10000ms</b></summary>

The backend cannot reach MongoDB. Check, in this order:

1. Atlas → **Network Access** – add your current IP address (it changes when you switch networks).
2. Atlas → **Database** – resume the cluster if it is paused.
3. `MONGODB_URI` in `.env` – correct username and password (URL-encode special characters).
4. Your network or VPN may block the connection – try another network.

</details>

<details>
<summary><b>❌ E11000 duplicate key error: categoryname</b></summary>

That category already exists. `/add-cat` creates the same hard-coded category every time it is opened. Change the values in the route before opening it again.

</details>

<details>
<summary><b>❌ ERR_CONNECTION_REFUSED or the form stays on "Adding…"</b></summary>

The backend is not running, or it is restarting. Check the backend terminal for `Server Running`. Nodemon restarts the server every time you save a file.

</details>

<details>
<summary><b>❌ Products are saved but do not appear on the page</b></summary>

Refresh the page, and make sure the category exists. The product list is loaded once when the app starts.

</details>

<details>
<summary><b>❌ CORS errors in the browser console</b></summary>

Make sure `app.use(cors())` is in `server.js` before the routes, and that the backend is running on the port used by the frontend (`3000`).

</details>

---

## 🗺️ Known Issues & Roadmap

### ⚠️ Known Issues

- Schema options are misspelled: `require` should be `required`, and the product schema uses `{ timestamp: true }` instead of `{ timestamps: true }`. As a result, required-field validation and `createdAt` / `updatedAt` are not applied.
- `POST /add-product` and the `/Admin/Addproduct` page have no authentication. The `auth` middleware exists but is only used by `/profile`.
- `/add-cat` is a `GET` route with hard-coded data. `/all-cat` and `/get-products` have no `try/catch`.
- The API address (`http://localhost:3000`) is hard-coded in `App.jsx`, `Account.jsx`, `Collection.jsx` and `Addproduct.jsx`. Move it to a Vite environment variable (`VITE_API_URL`) before deploying.
- Only three collection routes are defined in `App.jsx`. The remaining categories have no page yet.
- `nodemon` is listed under `dependencies` in the backend. It belongs in `devDependencies`.
- The cart counter in the header is a placeholder, and the Catalog, Sale, Blog and About pages use static data.

### 🚀 Roadmap Ideas

- Admin role and protected admin routes.
- Product detail page, cart, checkout and orders.
- Edit and delete products.
- Image upload instead of image URLs.
- Server-side search, filtering and pagination.
- A `.env.example` file, tests and deployment configuration.

---

## 🎥 Project Demo

<p align="center">

**Watch the complete working demonstration of Shoprom.**

<a href="https://drive.google.com/file/d/1y6wghJuQiQty_09Mss1TwQJ2321AehtY/view?usp=sharing" target="_blank">
<img src="https://img.shields.io/badge/▶️%20Watch%20Project%20Demo-Click%20Here-red?style=for-the-badge&logo=googleplay&logoColor=white" alt="Watch Project Demo"/>
</a>

</p>

---

## 🔗 GitHub Repository

<p align="center">

Explore the complete source code of the **Shoprom E-Commerce Store**.

<a href="https://github.com/shivangpandya1515-code/Shoprom-E-Commerce-Application.git" target="_blank">
<img src="https://img.shields.io/badge/GitHub-View%20Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"/>
</a>

</p>

---

## 📄 License

The backend `package.json` declares the ISC license. Add a `LICENSE` file if you plan to publish the project.

---

<div align="center">

**Shoprom – E-Commerce Store**

*Built with React, Node.js, Express.js and MongoDB Atlas.*

</div>