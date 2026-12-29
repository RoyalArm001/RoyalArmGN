# cPanel Setup & 30s Auto-Update Guide (`RoyalArmGN`)

Այս ուղեցույցը բացատրում է՝ ինչպես միացնել `https://github.com/RoyalArm001/RoyalArmGN`-ը **cPanel**-ին՝ **ավտոմատ թարմացմամբ, 30-վայրկյանանոց զգուշացմամբ և տվյալների պահպանմամբ**։

## 1. Նախապատրաստում cPanel-ում
1. Բացեք **Git™ Version Control** կամ SSH-ով clone արեք․
   ```bash
   git clone https://github.com/RoyalArm001/RoyalArmGN.git ~/royalarm-gen
   cd ~/royalarm-gen
   chmod +x scripts/tag.sh scripts/cpanel-auto-update.sh
   ```
2. **Setup Node.js App** բաժնում ստեղծեք ծրագիր․
   - **Node.js version:** `22` կամ ավելի նոր
   - **Application mode:** `Production`
   - **Application root:** `royalarm-gen`
   - **Application startup file:** `server.js`
3. Ստեղծեք `~/royalarm-gen/.env.local` (տե՛ս `.env.example`)․
   - `MAIN_DB_API_URL=https://db.royalarm.uk/bridge.php`
   - `MAIN_DB_API_TOKEN=...`
   - `GEN_SESSION_SECRET=...` (առնվազն 32 պատահական նիշ)
   - `GEN_UPDATE_TOKEN=...` (ըստ ցանկության՝ HTTP ծանուցման համար)
   - `GEN_APP_URL=https://gen.royalarm.uk`
4. Առաջին անգամ կատարեք․
   ```bash
   npm ci --no-audit --no-fund
   npm run build
   git tag -l 'v*' --sort=-v:refname | head -n1 > .last-deployed-tag
   ```
5. Համակարգում թարմացրեք `database/mysql/bridge.php`-ն (ավելացված է `rate_limits` 1% մաքրում և ինդեքսային `find_user`)։

## 2. Ավտոմատ Git թարմացում (Cron Job)
cPanel → **Cron Jobs** → ավելացրեք ամեն րոպե ստուգում (փոխարինեք `USER`-ը ձեր cPanel օգտանունով)․
```cron
* * * * * flock -n /tmp/royalarm-gen-update.lock bash /home/USER/royalarm-gen/scripts/cpanel-auto-update.sh >> /home/USER/royalarm-gen/logs/update.log 2>&1
```

## 3. Ինչպես է աշխատում թողարկումը (`tag.sh`)
Երբ ցանկանում եք թարմացում ուղարկել cPanel․
```bash
./scripts/tag.sh
# կամ կոնկրետ տարբերակով․
./scripts/tag.sh v11.0.1
```
Աշխատանքի հերթականությունը․
1. `tag.sh`-ը նախ անցկացնում է `npm test`, ապա ստեղծում նոր tag և push անում GitHub։
2. cPanel cron-ը հայտնաբերում է նոր tag-ը և գրում `data/update-notice.json` (`0` DB հարցում)։
3. Բոլոր բացված user-ների մոտ անմիջապես հայտնվում է **30 վայրկյանանոց հետհաշվարկ**, իսկ `update-watch.js`-ը ավտոմատ պահպանում է չպահպանված տվյալները (`FTGenSync.pushNow()`)։
4. Սերվերը պահպանում է հին `.next`-ը `backups/rollback-*`-ում, կառուցում նոր տարբերակը (սխալի դեպքում **ավտոմատ rollback**), մաքրում notice-ը և դիպչում `tmp/restart.txt`-ին։
5. Passenger-ը վերագործարկում է կայքը, իսկ user-ների բրաուզերները տեսնում են նոր `buildId`-ն ու հարթ թարմացվում։
