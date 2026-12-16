# Raporti i Javës 12 - Ndarja e Udhëtimeve

## Çfarë ndërtova
Në këtë javë shtova mundësinë për të ndarë udhëtimet nga kartat në faqen kryesore. Në shfletuesit që e mbështesin, përdoret menuja e ndarjes së pajisjes; në të tjerët provohet kopjimi i tekstit dhe lidhjes në clipboard.

## Provat që bëra
### Prova 1: Ndaj udhëtimin
Hapat: Shtova komponentin `components/NdarjaUdhetimit.tsx` në kartën e udhëtimit me nisjen, destinacionin, orën dhe lidhjen përkatëse.

Rezultati real: Butoni përdor Web Share API kur është i disponueshëm dhe clipboard si alternativë. Përdoruesi merr status të qartë për ndarjen, kopjimin ose gabimin.

### Prova 2: Cilësia dhe build-i
Hapat: Ekzekutova `npm run lint` dhe `npm run build`.

Rezultati real: ESLint përfundoi pa gabime. Build-i i Next.js 16.5.2 dhe kontrolli i TypeScript përfunduan me sukses.

### Prova 3: Deploy
Hapat: Kontrollova sesionin e Vercel me `vercel whoami`.

Rezultati real: Deploy-i nuk u krye sepse Vercel CLI raporton se nuk është i kyçur. Për publikim duhet autorizimi i llogarisë dhe konfigurimi i variablave të mjedisit.

## Ku gjendet puna
Linku i repository-t: https://github.com/leonkasmaj5-wq/rideshare-mobile1

Skedarët kryesorë:
- `java-12.md`
- `aplikacioni/components/NdarjaUdhetimit.tsx`
- `aplikacioni/components/KartaUdhetimi.tsx`

## Çfarë mbetet për përmirësim
Për deploy në Vercel duhet të autorizohet llogaria dhe të konfigurohen `DATABASE_URL`, `GITHUB_ID`, `GITHUB_SECRET`, `NEXTAUTH_URL` dhe `NEXTAUTH_SECRET`. Funksioni i ndarjes duhet të provohet në shfletues real dhe në pajisje mobile për të verifikuar sjelljen e Web Share API dhe clipboard.

## Ndihma nga AI (Artificial Intelligence - inteligjencë artificiale)
Implementimi i ndarjes së udhëtimit dhe kontrollet e lint/build u realizuan me ndihmën e AI. Deploy-i kërkon autorizim të llogarisë Vercel dhe variablat e mjedisit.
