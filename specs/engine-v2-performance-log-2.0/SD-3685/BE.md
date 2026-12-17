# BE — Manager-dashboard visibility and permissions
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.


Backend specification for **SD-3685**. One scoping function, applied by every Manager-dashboard endpoint.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md` (PL-BE-10, PL-BE-10a).

Blocks every Manager-dashboard story (SD-3699 – SD-3706) and SD-3720.

---

## 1. The function

```ts
visibleBenchIds(account): Set<BenchId> {
  const clients = account.role === 'admin'
    ? [account.clientId, ...descendants(account.clientId)]       // channel lineage, transitive, never ancestors
    : [account.clientId];
  return benches
    .filter(b => clients.includes(b.clientId))
    .filter(b => account.role === 'admin' || hasBenchRole(account, b.id, ['manager', 'viewer']))
    .map(b => b.id);
}
```

- `descendants` walks the Channel & Billing parent → child links to any depth; cycles are impossible by data rule but guard with a visited set.
- Viewer = read-only, same scope as Manager. Viewers never see Create Review / Approve / Request to Add.
- Computed per request (cheap) or cached per session with invalidation on role / lineage change.

## 2. Where it applies — every endpoint

| Endpoint family | Effect |
|---|---|
| Performance engineer list, filters, counts | engineers with ≥1 visible bench only |
| Profile: bench dropdown, bench cards, review cards, Find a review | visible benches only |
| Skills, rated by clients | visible reviews only (SD-3682) |
| Analytics (graph, search, bench rows, criteria) | visible benches only |
| Awaiting your approval | addressed to me **and** on a visible bench |
| Engineer Finder bench context, Request to Add bench list | own active visible benches |

- **Trust Rating** is the exception: always global (PL-BE-03).
- **Never** return out-of-scope data and filter it in the client.
- No counts, totals or "+n more" that reveal hidden benches.
- Ended benches: included for history; excluded from "active" lists.
- Direct request for an out-of-scope engineer / review → `404` (not `403`, so existence is not revealed).

## 3. Test cases worth writing first
1. Amazon Admin with lineage Amazon → TD SYNNEX sees both clients' benches; TD SYNNEX Admin sees only TD SYNNEX.
2. Manager on 1 of 3 benches of their client sees only that bench.
3. Viewer sees same scope as Manager, no write actions (`403` on POST).
4. Engineer on visible bench A and hidden bench B: profile lists A only, review count counts A only, Trust Rating identical to Internal.
5. `GET /api/manager/reviews/{idOnHiddenBench}` → `404`.
6. Lineage three levels deep resolves.

## Reference
- Jira: SD-3685 · Brief: PL-BE-10, PL-BE-10a · Prototype: `myClients()`, `myBenches(e)`, `visibleBenches(e)`; personas Rachel Ortiz, James Whitmore
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §3a

## Change log
- **2026-12-11:** Rewritten to full depth.
