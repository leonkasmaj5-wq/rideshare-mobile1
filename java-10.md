# Raporti i Javës 10 - Kërkimi dhe Filtrimi i Udhëtimeve

## Çfarë ndërtova
Në këtë javë shtova kërkim dhe filtrim në faqen kryesore të RideShare. Përdoruesi mund të kërkojë udhëtime sipas nisjes, destinacionit ose vendtakimit, si dhe të shfaqë vetëm udhëtimet me vende të lira.

## Provat që bëra
### Prova 1: Kërkimi i udhëtimit
Hapat: Shtova fushën e kërkimit në `app/page.tsx` dhe kontrollova që filtrimi përfshin nisjen, destinacionin dhe vendtakimin.

Rezultati real: Lista filtrohet në anën e klientit ndërsa përdoruesi shkruan. Kur nuk ka përputhje, shfaqet një mesazh informues.

### Prova 2: Filtri i vendeve të lira
Hapat: Shtova opsionin “Shfaq vetëm udhëtimet me vende të lira”.

Rezultati real: Kur opsioni është aktiv, shfaqen vetëm udhëtimet me më shumë se zero vende të lira.

### Prova 3: Cilësia dhe build-i
Hapat: Ekzekutova `npm run lint` dhe `npm run build`.

Rezultati real: ESLint përfundoi pa gabime. Build-i i Next.js 16.5.2 dhe kontrolli i TypeScript përfunduan me sukses.

### Prova 4: Deploy
Hapat: Kontrollova autorizimin e Vercel me `vercel whoami`.

Rezultati real: Deploy-i nuk mund të nisej sepse sesioni Vercel nuk është i kyçur. Për më tepër, API-ja e udhëtimeve ka nevojë për një `DATABASE_URL` të vlefshëm për t'u përdorur në mjedisin e deploy-t.

## Ku gjendet puna
Linku i repository-t: https://github.com/leonkasmaj5-wq/rideshare-mobile1

Skedarët kryesorë:
- `java-10.md`
- `aplikacioni/app/page.tsx`

## Çfarë mbetet për përmirësim
Për publikimin në Vercel duhet të autorizohet Vercel dhe të vendosen `DATABASE_URL` dhe variablat e GitHub OAuth në settings e projektit.

## Ndihma nga AI (Artificial Intelligence - inteligjencë artificiale)
Implementimi i kërkimit dhe filtrimit, si dhe ekzekutimi i kontrolleve të lint/build, u realizuan me ndihmën e AI. Deploy-i kërkon autorizim të llogarisë dhe konfigurim të variablave të mjedisit.
