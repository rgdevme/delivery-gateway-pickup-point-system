# Delivery Gateway Pickup Point System Test

React + TypeScript + Vite app for displaying Delivery Gateway pickup points on a Mapbox map.

## Requirements

- Node.js
- npm
- A Mapbox public access token (provided by email)
- Delivery Gateway merchant and session IDs

## Setup

Install dependencies:

```bash
npm install
```

Create `.env.local` in the project root:

```bash
VITE_MAPBOX_TOKEN=<map_box_key_provided_by_email>
VITE_DGW_MERCHANT_ID=<your_merchant_id>
VITE_DGW_SESSION_ID=<your_session_id>
```

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```
