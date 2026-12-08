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

## Hub cache response times

Measure each `GET /api/v1/hubs` response time in Postman and record milliseconds:

| Request | Cache MISS (ms) | Cache HIT (ms) |
|---|---:|---:|
| 1 | TBD | TBD |
| 2 | TBD | TBD |
| 3 | TBD | TBD |
| Average | TBD | TBD |

A lower average HIT time would indicate that caching reduces latency by avoiding MongoDB reads.

## Scaling analysis

With three backend instances, each `node-cache` has separate data, so one instance can serve stale hubs after another updates them.
Redis provides a shared cache, keeping hub data consistent across all instances.
An in-process `EventEmitter` only reaches listeners in its own instance; RabbitMQ shares parcel events between instances.
Redis and RabbitMQ keep backend instances stateless by moving shared cache and messaging outside each process.

## Richardson Maturity Model

**Level 2:** The API uses resource URLs, HTTP methods, and status codes.
It returns JSON without hypermedia links or actions, so it does not reach Level 3.
