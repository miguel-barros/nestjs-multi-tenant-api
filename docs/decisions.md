# Decision notes

**Two layers of isolation, not one.** A filter in the service is easy to forget when you write a new query. RLS in the database is a pain to set up and to debug. Together, one covers for the other being forgotten. That's how I've done it in a real multi-tenant environment, and it's the pattern I keep repeating.

**Tenant from the header, for now.** In a real system the tenant would come from the auth token, never from a header the client just makes up. Here the header keeps the example readable without building a whole login flow. I know the risk, it's noted in the README as a loose end.

**In-memory repository in the demo.** I wanted `npm test` to run on any machine without spinning up a database. The cost is that the API persists nothing. Fine for a portfolio piece, not fine for anything else.

**Hand-written OpenAPI.** Nest can generate Swagger from decorators, but writing `openapi.yaml` by hand forces me to think about the contract before the code. On a team, that avoids the whole "wait, what does the API return again?" conversation.
