# Raporti i Javës 11 - Renditja e Udhëtimeve

## Çfarë ndërtova
Në këtë javë shtova mundësi për renditjen e udhëtimeve në RideShare. Përveç kërkimit dhe filtrit për vende të lira nga Java 10, përdoruesi tani mund t'i renditë rezultatet sipas orës së nisjes ose numrit të vendeve të lira.

## Provat që bëra
### Prova 1: Renditja sipas orës
Hapat: Shtova përzgjedhësin “Rendit sipas” në faqen kryesore dhe zgjodha “Orës së nisjes”.

Rezultati real: Udhëtimet renditen sipas orës së nisjes në rend rritës.

### Prova 2: Renditja sipas vendeve të lira
Hapat: Nga e njëjta listë zgjodha “Vendeve të lira”.

Rezultati real: Udhëtimet me numrin më të madh të vendeve të lira shfaqen të parat. Numri i udhëtimeve që përputhen me kërkimin dhe filtrat shfaqet mbi listë.

### Prova 3: Cilësia dhe build-i
Hapat: Ekzekutova `npm run lint` dhe `npm run build`.

Rezultati real: ESLint përfundoi pa gabime. Build-i i Next.js 16.5.2 dhe kontrolli i TypeScript përfunduan me sukses.

### Prova 4: Deploy
Hapat: Kontrollova sesionin me `vercel whoami`.

Rezultati real: Deploy-i nuk u krye sepse Vercel CLI raporton se nuk është i kyçur. Për publikim duhet autorizimi i llogarisë dhe konfigurimi i variablave të nevojshëm në Vercel.

## Ku gjendet puna
Linku i repository-t: https://github.com/leonkasmaj5-wq/rideshare-mobile1

Skedarët kryesorë:
- `java-11.md`
- `aplikacioni/app/page.tsx`

## Çfarë mbetet për përmirësim
Për deploy në Vercel duhet të autorizohet llogaria dhe të konfigurohen `DATABASE_URL`, `GITHUB_ID`, `GITHUB_SECRET`, `NEXTAUTH_URL` dhe `NEXTAUTH_SECRET`.

## Ndihma nga AI (Artificial Intelligence - inteligjencë artificiale)
Implementimi i renditjes dhe numrit të rezultateve, si dhe kontrollet e lint/build, u realizuan me ndihmën e AI. Deploy-i kërkon autorizim të llogarisë Vercel dhe variablat e mjedisit.
