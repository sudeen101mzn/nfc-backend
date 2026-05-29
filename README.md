# NFC Bus Fare Backend

A backend server for an NFC-based bus fare system. Handles authentication, user management, and fare processing via a RESTful API.

>  **Work in progress** — more features coming soon.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js v5
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcryptjs
- **Other:** Morgan (logging), CORS, dotenv

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB instance (local or Atlas)

### Installation

```bash
git clone https://github.com/sudeen101mzn/nfc-backend.git
cd nfc-backend
npm install
```

### Environment Variables

Create a `.env.local` file for development:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### Run

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

## Project Structure
nfc-backend/
├── src/
├── server.js
├── .env.local
├── .env.production
└── package.json

## Author

**Sudin** — [@sudeen101mzn](https://github.com/sudeen101mzn)

## License

ISC
