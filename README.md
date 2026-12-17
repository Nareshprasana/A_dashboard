# Pulse · Service operations

A morning operations dashboard for scanning usage, reliability, spend, and service coverage across the supplied 30-day dataset.

## Run

Requires Node.js 20+.

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The API is available at `/api/usage`; `/api/health` returns a small health check. `npm run build` creates a production build and `npm start` serves it.

## Data handling

- Service labels are trimmed and lowercased, so `Payments-API` and `payments-api` aggregate as one service.
- Missing `p95_ms` values remain unavailable and are excluded from latency averages; they are never converted to zero.
- Error rate uses total errors divided by total requests, not an unweighted average of daily rates.
- Coverage counts the distinct days with records in the selected date range. Missing service-day rows are not interpreted as zero usage.

## Checks

Run `npm test` for data handling checks, then `npm run build` to verify the Next.js application.

## One thing to improve

Add configurable service level objectives and compare the selected period with the previous equivalent period, so callouts reflect each service’s operating targets rather than a fixed heuristic.
