# TODO - Debug & Fix Backend Module Errors

- [x] Convert `backend/routes/eventRoutes.js` from CommonJS to ESM to match `server.js` (backend is `type: module`).
- [x] Convert `backend/routes/bookingRoutes.js` from CommonJS to ESM to match `server.js`.
- [x] Convert `backend/models/Event.js` from CommonJS to ESM (or adjust imports) so route code can import it consistently.

- [x] Run backend (`node backend/server.js` or `npm run dev`) and verify server boots without module/export errors.
- [x] Verify endpoints `/api/events` and POST `/api/bookings` work (basic smoke test).


