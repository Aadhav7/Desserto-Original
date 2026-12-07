# DESERTO backend setup

The backend is an Express API backed by MongoDB Atlas. The project includes a non-empty `backend/.env` template with the Atlas username, cluster hostname, database name, local frontend origin, port, and a newly generated JWT secret. The database password is deliberately not stored in the archive because the previously shared password must be rotated.

## 1. Configure the Atlas database user securely (Windows)

1. Open [MongoDB Atlas](https://cloud.mongodb.com/).
2. Select your project and open **Security → Database Access**.
3. Select `visbike098_db_user` and reset its password. Use a new password because the previous password was exposed in chat.
4. Confirm the database user has **readWrite** access to the `desserto` database (or readWriteAnyDatabase if your existing deployment policy requires it).
5. From the project root, right-click `configure-atlas.ps1` and run it in PowerShell, or run:

   ```powershell
   Set-ExecutionPolicy -Scope Process Bypass
   .\configure-atlas.ps1
   ```

   Enter the new database password at the secure prompt. The script URL-encodes special characters, generates a new 48-byte JWT secret, and writes `backend/.env` automatically. The password is not echoed to the screen.

## 2. Allow the computer to connect to Atlas

In Atlas, open **Security → Network Access → Add IP Address → Add Current IP Address**. Wait until the entry is active. Do not leave `0.0.0.0/0` enabled for normal use. The project cannot change Atlas Network Access rules on your behalf; this is an account-level security setting.

Also confirm that the cluster `cluster0.8yablrw.mongodb.net` is running.

## 3. Start the application

Open two terminals in the extracted project folder.

Backend terminal:

```powershell
cd backend
npm install
npm run dev
```

Frontend terminal:

```powershell
npm install
npm run dev
```

Open the Vite URL printed in the frontend terminal (normally `http://localhost:5173`). The API runs at `http://localhost:5000`.

## 4. Verify the database connection before signing up

Open `http://localhost:5000/api/health`. A successful response looks like:

```json
{"ok":true,"database":"desserto"}
```

If it returns an error, read the returned diagnostic message and check the backend terminal. The API now distinguishes authentication failures, invalid cluster hostnames, IP/network access problems, and database permission problems.

## 5. Included API functionality

- `POST /api/auth/user/register` and `/api/auth/vendor/register` — create customer/vendor accounts with bcrypt-hashed passwords.
- `POST /api/auth/user/login` and `/api/auth/vendor/login` — authenticate and issue a JWT.
- `GET /api/auth/me` — restore the current account from its JWT.
- `GET /api/vendor/customers` — vendor-only list of registered customers, including names and email addresses.
- `GET /api/products` — list active products.
- `GET/POST/PATCH/DELETE /api/vendor/products` — vendor product management.
- `POST/GET /api/orders` — create and list authenticated orders.
- `PATCH /api/vendor/orders/:orderId` — update order status.

MongoDB collections (`users`, `vendors`, `products`, and `orders`) and indexes are initialized automatically. The frontend uses `VITE_API_URL=http://localhost:5000/api` in local development. For deployment, set `VITE_API_URL` to the deployed API URL ending in `/api`, and set the backend `CLIENT_ORIGIN` to the exact deployed frontend origin.

Never commit `backend/.env`, expose credentials in frontend variables, or share the JWT secret.
