# SwiftParcel Backend

## Install and start

```powershell
cd backend
npm install
npm start
```

## Environment variables

Set these in `backend/.env`:

| Variable | Example |
|---|---|
| `PORT` | `5000` |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/swiftparcel` |
| `JWT_SECRET` | `replace_with_a_private_secret` |

## API endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/register` | Public; creates a customer |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/hubs` | Public |
| PATCH | `/api/v1/hubs/:id` | Agent |
| POST | `/api/v1/parcels` | Authenticated customer |
| GET | `/api/v1/parcels/my` | Authenticated customer; own parcels |
| PATCH | `/api/v1/parcels/:id/cancel` | Authenticated parcel owner |
| PATCH | `/api/v1/parcels/:id/status` | Agent |

## Richardson Maturity Model

**Level 2:** The API uses resource URLs, HTTP methods, and status codes.
It returns JSON without hypermedia links or actions, so it does not reach Level 3.
