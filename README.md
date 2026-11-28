# CRM Project

A basic Customer Relationship Management (CRM) REST API built with [Express 5](https://expressjs.com/). It manages customers and their purchases, and stores the data in JSON files under `data/`. You don't need a database.

## Prerequisites

- **Node.js 22.7 or newer**. The code uses ES module `import` syntax, and `package.json` does not set `"type": "module"`, so it relies on the automatic module detection that newer Node versions provide.
- **npm** (comes with Node.js)

Check your versions:

```bash
node -v
npm -v
```

## Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd CRMProject
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the server**

   ```bash
   node app.js
   ```

   You should see:

   ```
   Server is running at http://localhost:3000
   ```

4. **Check that it works**

   ```bash
   curl http://localhost:3000/
   # Hello. from the CRM API!
   ```

The server listens on port `3000`. To change the port, edit `PORT` in [app.js](app.js).

> **Tip:** To restart automatically when files change, run `node --watch app.js`.

## Project structure

```
CRMProject/
├── app.js               # Entry point: creates the Express app and mounts the routes
├── utils.js             # Helpers for reading and writing JSON data and generating IDs
├── routes/
│   ├── customers.js     # /customers endpoints
│   └── purchases.js     # /purchases endpoints
└── data/
    ├── customers.json   # Customer records
    └── purchases.json   # Purchase records
```

## Data storage

Data lives in `data/customers.json` and `data/purchases.json`. Each file must hold a JSON array (for an empty store, use `[]`). New records get an ID one higher than the highest existing ID.

## API reference

All request and response bodies are JSON. Send `Content-Type: application/json` with every `POST` and `PUT` request.

### Customers

| Method | Endpoint                                | Description                          |
| ------ | --------------------------------------- | ------------------------------------ |
| GET    | `/customers`                            | List all customers                   |
| GET    | `/customers/:id`                        | Get one customer by ID               |
| GET    | `/customers/customer/search?name=<text>`| Search customers by name (case-insensitive) |
| POST   | `/customers`                            | Create a customer                    |
| PUT    | `/customers/:id`                        | Update a customer                    |
| DELETE | `/customers/:id`                        | Delete a customer                    |

**Create a customer:**

```bash
curl -X POST http://localhost:3000/customers \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe", "email": "jane@email.com", "phone": "0241234567"}'
```

`name`, `email` and `phone` are required. The email must contain `@` and must not already be in use (a duplicate returns `409`).

### Purchases

| Method | Endpoint                  | Description                         |
| ------ | ------------------------- | ----------------------------------- |
| GET    | `/purchases`              | List all purchases                  |
| GET    | `/purchases/customer/:id` | List the purchases of one customer  |
| POST   | `/purchases`              | Record a purchase                   |

**Record a purchase:**

```bash
curl -X POST http://localhost:3000/purchases \
  -H "Content-Type: application/json" \
  -d '{"customerId": 2, "product": "65\" TCL TV", "quantity": 1, "price": 6500}'
```

`customerId` and `product` are required. `quantity` and `price` must be positive numbers, and the customer must exist. The server calculates `total` (`quantity × price`) and sets `date` itself.

## Troubleshooting

- **`EADDRINUSE: address already in use :::3000`**: another process is using port 3000. Stop it, or change `PORT` in `app.js`.
- **`SyntaxError: Cannot use import statement outside a module`**: your Node.js version is too old. Upgrade to Node 22.7 or newer, or add `"type": "module"` to `package.json`.
- **`SyntaxError: Unexpected end of JSON input`**: a file in `data/` is empty or malformed. Make sure it holds a valid JSON array, such as `[]`.
