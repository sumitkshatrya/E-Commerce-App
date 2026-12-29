# E-Commerce Platform

Full-stack e-commerce project split into a customer storefront, administration UI and Express API. The backend mounts user, product, cart, order and support routes and includes integrations for media and payment providers.

## Project structure

- `admin/` — Administration interface
- `backend/` — Backend API
- `frontend/` — Customer-facing frontend

## Run locally

Install Node.js and npm. Use the repository's existing lockfiles and configure any required services before starting.


```bash
git clone https://github.com/sumitkshatrya/E-Commerce-App.git
cd E-Commerce-App
```
### backend


```bash
cd backend
npm install
npm run server
```
Run this component in its own terminal from the repository root.

Available checks: `npm run build`.

### frontend


```bash
cd frontend
npm install
npm run dev
```
Run this component in its own terminal from the repository root.

Available checks: `npm run build`, `npm run lint`, `npm run preview`.

### admin


```bash
cd admin
npm install
npm run dev
```
Run this component in its own terminal from the repository root.

Available checks: `npm run build`, `npm run lint`, `npm run preview`.

### Configuration

Configure the local backend environment based on the service initialization and configuration modules. Use a development MongoDB database, a unique local signing secret where JWT is used, and sandbox credentials for third-party integrations. Do not copy production credentials into the project or commit local `.env` files.

## Technology

`react` · `react-router-dom` · `vite` · `express` · `mongoose` · `cloudinary` · `tailwindcss` · `jsonwebtoken`

## Verification

Run the three components locally, test product browsing and cart interactions, and use sandbox payment credentials for order testing.

The commands above are defined by the repository. Build and runtime results should be checked in the target environment before deployment.

## Maintenance

Keep changes focused, document configuration requirements, and follow the [commit and review conventions](https://github.com/sumitkshatrya/sumitkshatrya/blob/main/CONTRIBUTING.md). Report reproducible bugs through the repository's issue tracker without including credentials or personal data.
