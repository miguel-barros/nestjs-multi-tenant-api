# Multi-tenant API with NestJS

Anyone who has worked on a system that serves several companies from the same database knows the fear: leaking one customer's data to another. This project is how I keep a record of the way I handle that. It's a small orders API with fake data, but with tenant isolation taken seriously.

It works like this: every request has to send the `x-tenant-id` header. A guard blocks anyone who shows up without it (400, no ceremony), and the service only ever sees orders belonging to that tenant. That's the first layer. The second one lives in `db/rls.sql`: Row Level Security policies in PostgreSQL, so even if some query slips past the filter in the application, the database still holds the line. On a real project I use both together, never just one.

I also left the contract in `openapi.yaml`, a Postman collection for poking at it by hand, and a `docker-compose.yml` that brings up the API plus Postgres. The in-memory repository is only there so the demo runs without a database; the module structure is the same one I'd use with TypeORM for real.

## Running it

```bash
npm install
npm test
docker compose up --build
```

The API comes up on port 3000. Quick example:

```bash
curl -H "x-tenant-id: tenant-a" http://localhost:3000/orders
```

## Loose ends I know about

- Wire the service up to Postgres for real (compose starts the database today, but the API still reads from memory)
- Real authentication instead of a loose header (anyone can forge a header, this is only here to show the isolation)
- Pagination on the listing, which currently returns everything

More context in [docs/decisions.md](docs/decisions.md).
