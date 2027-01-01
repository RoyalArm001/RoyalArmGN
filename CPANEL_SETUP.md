# cPanel Setup & 30s Auto-Update Guide (`RoyalArmGN`)

Այս ուղեցույցով **RoyalArm GEN**-ը աշխատում է անմիջապես նույն cPanel սերվերում՝ **ուղիղ MySQL կապով (`localhost:3306`, առանց `bridge.php`-ի)**, **30-վայրկյանանոց զգուշացմամբ** և ավտոմատ Git թարմացմամբ։

## 1. `.env` կարգավորում cPanel-ում
Տեղադրեք `.env` ֆայլը հավելվածի արմատում (լրացնելով ձեր իրական `DB_PASSWORD` և `SESSION_SECRET`-ը)․
```env
NODE_ENV=production
APP_URL=https://gen.royalarm.uk
DB_HOST=localhost
DB_PORT=3306
DB_NAME=mdvovqwqjkwglcdq_Database001
DB_USER=mdvovqwqjkwglcdq_Database001
DB_PASSWORD=ՁԵՐ_ԲԱԶԱՅԻ_ԳԱՂՏՆԱԲԱՌԸ
SESSION_SECRET=openssl_rand_hex_32_արժեք
```
- `SESSION_SECRET` ստեղծեք cPanel Terminal-ում՝ `openssl rand -hex 32`։
- Բոլոր 4 աղյուսակները (`genealogy_users`, `genealogy_trees`, `rate_limits`, `app_settings`) **ստեղծվում են ավտոմատ** առաջին հարցման ժամանակ։

## 2. Setup Node.js App (cPanel)
- **Node.js version:** `22` կամ ավելի նոր
- **Application mode:** `Production`
- **Application root:** ձեր Git repo-ի թղթապանակը (օր․ `repositories/RoyalArmGN`)
- **Application startup file:** `server.js`

Առաջին անգամ Terminal-ում․
```bash
npm ci --no-audit --no-fund
npm run build
git tag -l 'v*' --sort=-v:refname | head -n1 > .last-deployed-tag
chmod +x scripts/tag.sh scripts/cpanel-auto-update.sh
```
Հետո cPanel-ում սեղմեք **Restart**։

## 3. Ավտոմատ Git թարմացում (Cron Job)
cPanel → **Cron Jobs** (փոխարինեք path-ը ձեր իրական repo path-ով)․
```cron
* * * * * flock -n /tmp/royalarm-gen-update.lock bash /home/mdvovqwqjkwglcdq/repositories/RoyalArmGN/scripts/cpanel-auto-update.sh >> /home/mdvovqwqjkwglcdq/repositories/RoyalArmGN/logs/update.log 2>&1
```

## 4. Ավտոմատ թողարկում

1. GitHub Actions-ի «GEN release» գործընթացը գործարկվում է ամեն անգամ, երբ փոփոխությունները հասնում են `main` ճյուղին։ Այն կատարում է `npm ci`, `npm test` և `npm run build`։
2. Հաջող ստուգումից հետո, եթե նույն commit-ը դեռ `main`-ի վերջինն է, ստեղծվում է հաջորդ պիտակը (օրինակ՝ `v11.0.5` → `v11.0.6`)։ Կրկնակի գործարկումը նույն տարբերակը նորից չի թողարկում։ Պահանջվում են միացված GitHub Actions և պիտակ ստեղծելու թույլտվություն։
3. Սերվերի Cron-ը պետք է միացված լինի ըստ 3-րդ բաժնի։ Այն նկատում է նոր պիտակը, նախազգուշացնում օգտատերերին, պահուստավորում նախորդ տարբերակը, հավաքում նորը և վերագործարկում Passenger-ը։ Հավաքման ձախողման դեպքում վերականգնում է նախորդ տարբերակը։
4. Տեղադրումը հաստատելու համար համեմատեք `/api/gen/version` հասցեի `buildId`-ն GitHub-ի նոր պիտակի հետ։ Եթե տարբերվում են, ստուգեք `logs/update.log` և Cron-ի գործարկումները։
5. Բաց էջերը ստուգում են տարբերակը յուրաքանչյուր 10 վայրկյանը մեկ։ Եթե պահպանման փորձը ձախողվի, վերականգնեք կապն ու կրկին սեղմեք թարմացման կոճակը։

Ձեռքով թողարկելու պահուստային տարբերակն է `bash scripts/tag.sh`։ Այն մեկ գործողությամբ ուղարկում է `main`-ը և պիտակը։ Սովորական թարմացման համար առանձին հրաման պետք չէ։
