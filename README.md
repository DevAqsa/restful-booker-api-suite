# Restful Booker API Suite

API tests for the [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) practice API, written with Playwright + TypeScript.

## Coverage

| Spec | What it checks |
| --- | --- |
| `healthcheck.spec.ts` | `GET /ping` |
| `auth.spec.ts` | Token creation, bad credentials |
| `booking.create.spec.ts` | `POST /booking`, missing fields |
| `booking.read.spec.ts` | List, get by id, filter by name, 404 |
| `booking.update.spec.ts` | `PUT`, `PATCH`, missing token |
| `booking.delete.spec.ts` | `DELETE`, missing token |

Each test creates its own booking through a fixture and deletes it afterwards.

## Run

```powershell
npm install
npm test            # all tests
npm run test:smoke  # tests tagged @smoke
npm run report      # open the HTML report
```

Override the target or credentials with environment variables (see `.env.example`): `BASE_URL`, `RB_USERNAME`, `RB_PASSWORD`.
