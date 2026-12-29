# RoyalArm GEN (Standalone)

Առանձնացված **RoyalArm GEN** ինտերակտիվ տոհմածառի վեբ-հավելվածը՝ պատրաստ առանձին Git պահոցի և առանձին տեղադրման համար։

## Կառուցվածք
- `public/gen/` — Desktop և Mobile UI (Քարտ, Ծառ 2.5D կաղնի, Արմատ, Հովհար, օրացույցային ամսաթվեր, պահուստ, վիճակագրություն)
- `features/gen/account.html` — Մուտքի էջ (ետնաֆոնային անիմացիա, գրանցման pop-up մոդալ, browser credential save)
- `features/privacy.html` — Գաղտնիության և օգտագործման կանոններ
- `app/api/gen/` — Ավտորիզացիա, տոհմածառի CRUD, backup, համատեղ օգտագործողներ, share հղումներ, version ծանուցում, MCP
- `lib/` — `gen-*`, `main-db.js`, `gen-local.cjs`, `security.ts`
- `database/mysql/` — `bridge.php` և `schema.sql` (առանց գաղտնաբառերի/config-ի)
- `tests/gen-*.test.mjs` — Ամբողջական GEN թեստեր

## Տեղական գործարկում
```bash
npm install
# ստեղծիր .env.development.local -> GEN_LOCAL_STORE=1 և GEN_SESSION_SECRET=...
npm run dev
```

## Թեստ և Build
```bash
npm test
npm run build
```

## Միացում նոր Git պահոցին
```bash
git remote add origin <NEW_REPO_URL>
git push -u origin main
```

> Ոչ մի գաղտնիք (`.env`, `royalarm-db-config.php`, backups) այս պահոցում ներառված չէ։
