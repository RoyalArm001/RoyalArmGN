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

## 4. Նոր տարբերակի թողարկում (`tag.sh`)
```bash
./scripts/tag.sh
```
1. `tag.sh`-ը ստուգում է `npm test`, ստեղծում նոր tag (`v11.0.2`…) և push անում GitHub։
2. cPanel cron-ը տեսնում է նոր tag-ը և բոլոր user-ներին ցույց տալիս **30-վայրկյանանոց հետհաշվարկ** (`data/update-notice.json`, `0` DB հարցում)։
3. User-ների բրաուզերները ավտոմատ պահպանում են չպահպանված փոփոխությունները (`FTGenSync.pushNow()`)։
4. Սերվերը backup է անում `.next`-ը, build անում նոր տարբերակը (սխալի դեպքում **ավտոմատ rollback**) և restart անում `tmp/restart.txt`-ով։
