# Supabase opzetten voor Cloud Save

Dit hoort bij de Cloud Save-feature (Premium-sectie op het homescreen). De app-code
staat al klaar (`src/constants/supabase.ts`, `src/hooks/use-auth.tsx`,
`src/data/cloud-sync.ts`, `src/app/cloud-save.tsx`) — deze stappen zijn wat jij zelf
in het Supabase-dashboard moet doen voordat het écht werkt.

## 1. Project aanmaken

1. Ga naar [supabase.com](https://supabase.com) → account aanmaken (kan met het
   Google-account waarmee je ook bij AdMob zit, hoeft niet).
2. "New project" → kies een naam (bv. `heartopia-guide`) en een wachtwoord voor de
   database (bewaar dit ergens veilig, niet nodig voor de app zelf).
3. Wacht tot het project klaar is (paar minuten).

## 2. E-mail/wachtwoord-login aanzetten

Authentication → Providers → **Email** staat standaard al aan. Je kan onder
Authentication → Settings desgewenst "Confirm email" uitzetten tijdens het testen
(anders moet elk test-account eerst een bevestigingsmail aanklikken).

## 3. Tabel + beveiliging aanmaken

Ga naar **SQL Editor** → New query, en plak dit:

```sql
create table cloud_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table cloud_saves enable row level security;

create policy "Users can read their own save"
  on cloud_saves for select
  using (auth.uid() = user_id);

create policy "Users can insert their own save"
  on cloud_saves for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own save"
  on cloud_saves for update
  using (auth.uid() = user_id);
```

Dit zorgt ervoor dat elke gebruiker alleen zijn/haar eigen rij kan lezen/schrijven —
niemand kan bij andermans voortgang, ook niet via de anon key.

## 3b. Feedback-tabel toevoegen (gedeeld feedback-scherm)

Het Feedback-scherm (`src/app/feedback.tsx`) sloeg feedback aanvankelijk alleen lokaal
op (alleen de inzender zag het). Om feedback van alle gebruikers binnen te krijgen, nog
een tweede tabel aanmaken — zelfde SQL Editor, nieuwe query:

```sql
create table feedback (
  id uuid primary key default gen_random_uuid(),
  name text,
  idea text not null check (char_length(idea) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table feedback enable row level security;

create policy "Anyone can submit feedback"
  on feedback for insert
  with check (char_length(idea) > 0);

create policy "Anyone can read feedback"
  on feedback for select
  using (true);
```

In tegenstelling tot `cloud_saves` is dit **geen** per-gebruiker-beveiligde tabel —
iedereen (ook zonder in te loggen, via de anon key) kan feedback toevoegen én de hele
lijst lezen. Dat is bewust: feedback geven moet laagdrempelig zijn (geen account
nodig), en het idee is een gedeeld ideeënbord zoals in het originele prototype. Let
op: de anon key is publiek (zit in de app), dus iedereen die dat weet kan in theorie
rechtstreeks (buiten de app om) naar deze tabel schrijven — voor een klein
fan-gids-project is dat een acceptabel risico, maar het is geen spamfilter/moderatie.

### 3b.1 Verwijderen van losse feedback-items (beheerderscode in de app)

Het Feedback-scherm heeft een verborgen "Beheerder"-knop onderaan de lijst: na het
invoeren van de code (`ADMIN_CODE` in `src/constants/admin.ts`) verschijnt bij elk
item een prullenbak-icoon om dat ene idee te verwijderen zodra het verwerkt is —
de rest van de lijst blijft gewoon staan. Hiervoor is een extra policy nodig, want
zonder een delete-policy weigert Supabase elk verwijderverzoek:

```sql
create policy "Anyone can delete feedback"
  on feedback for delete
  using (true);
```

Let op: net als bij de insert/select-policies hierboven is dit geen
per-gebruiker-beveiliging — de beheerderscode is alleen een drempel in de
app-interface zelf (zie het commentaar in `src/constants/admin.ts`), geen
echte authenticatie op databaseniveau. Voor een klein fan-gids-project is dat
een acceptabel risico, net als bij de bestaande insert/select-policies.

### 3b.2 Kolom `idea_en` toevoegen (automatische Engelse vertaling)

Feedback wordt bij het versturen automatisch naar het Engels vertaald (via een gratis
vertaal-endpoint, geen API-key nodig) en in een aparte kolom opgeslagen, zodat iedereen
de lijst kan lezen ongeacht in welke taal iemand 'm heeft getypt. Als de tabel hierboven
al bestond vóór deze wijziging, voer je dit eenmalig uit in de SQL Editor:

```sql
alter table feedback add column idea_en text;
```

Nieuwe kolom is nullable — bestaande rijen blijven gewoon werken (de app valt terug op
de originele `idea`-tekst als `idea_en` leeg is, bijvoorbeeld bij oude feedback of als
de vertaling een keer mislukt).

### 3b.3 Meldknop voor gebruikers (`feedback_reports`-tabel)

Apple eist voor apps met user-generated content (zoals dit gedeelde ideeënbord) een
manier voor gebruikers om ongepaste content te melden (naast de bestaande
beheerderscode om het dan te verwijderen, zie 3b.1). Elk feedback-item heeft nu een
🚩 Melden-link; dat schrijft een rij naar een aparte tabel, zonder de bestaande
`feedback`-tabel te hoeven aanpassen:

```sql
create table feedback_reports (
  id uuid primary key default gen_random_uuid(),
  feedback_id uuid not null references feedback(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table feedback_reports enable row level security;

create policy "Anyone can report feedback"
  on feedback_reports for insert
  with check (true);

create policy "Anyone can read report counts"
  on feedback_reports for select
  using (true);
```

Net als bij `feedback` zelf is dit geen echte authenticatie — de meldknop is
laagdrempelig en zonder account, passend bij de rest van dit scherm. Als beheerder
zie je bij elk item met 1+ melding(en) een rood 🚩-teller-label; de rest van de
afhandeling (bekijken en zo nodig verwijderen) doe je zoals al kon via de
beheerderscode.

## 3c. Premium herstellen voor migratie vanaf de oude app (`premium_grants`)

Na de Play Store-migratie (nieuw Android package-ID, zie `app.json`) kan de nieuwe
app een Google Play-abonnement uit de oude app niet automatisch herkennen —
"Aankopen herstellen" zoekt alleen binnen de aankoopgeschiedenis van de huidige
app/package. Voor spelers die al Premium hadden in de oude app, geef je Premium
daarom handmatig terug via hun Cloud Save-account (werkt op elk toestel waarop ze
inloggen, ongeacht welke app).

Eenmalig aanmaken — SQL Editor → New query:

```sql
create table premium_grants (
  user_id uuid primary key references auth.users(id) on delete cascade,
  reason text,
  created_at timestamptz not null default now()
);

alter table premium_grants enable row level security;

create policy "Users can read their own premium grant"
  on premium_grants for select
  using (auth.uid() = user_id);
```

Bewust **geen** insert/update-policy voor gewone gebruikers — alleen jijzelf (via
de SQL Editor, met je eigen Supabase-login) zet hier rijen in, een gebruiker kan
zichzelf dus nooit stiekem Premium geven.

**Een of meerdere spelers Premium teruggeven**, op basis van hun e-mailadres (het
e-mailadres waarmee ze in de oude app op Cloud Save zijn ingelogd — zonder
Cloud Save-account is er niets om aan te koppelen):

```sql
insert into premium_grants (user_id, reason)
select id, 'migratie oude app'
from auth.users
where email = any (array['speler1@voorbeeld.com', 'speler2@voorbeeld.com'])
on conflict (user_id) do nothing;
```

Vul de e-mailadressen in (uit je RevenueCat/Play Console-export van oude
Premium-abonnees) en voer uit. Iedereen die daarna met dat account inlogt in de
nieuwe app krijgt automatisch Premium, zonder nieuwe aankoop — zie `cloudPremium`
in `src/hooks/use-premium.tsx`. Een rij weer verwijderen (bv. bij een vergissing)
kan gewoon met `delete from premium_grants where user_id = '...';`.

## 4. App koppelen

Project Settings → API, en kopieer:
- **Project URL**
- **anon public** key (niet de `service_role`-key, die hoort nooit in de app)

Vul die twee in bij `SUPABASE_URL` en `SUPABASE_ANON_KEY` in
`src/constants/supabase.ts`. Zodra beide ingevuld zijn, schakelt de app
automatisch van "Cloud save wordt nog opgezet" naar het echte login-scherm.

## 5. Account verwijderen (Apple-verplichting)

Apple eist dat een app met account aanmaken ook account **verwijderen** aanbiedt,
vanuit de app zelf (Guideline 5.1.1(v)). De normale Supabase-client (met de publieke
`anon`-key) mag een gebruiker niet zelf uit `auth.users` verwijderen — dat vereist
normaal de geheime `service_role`-key, die nooit in de app mag staan. Oplossing:
een database-functie die als eigenaar (`security definer`) wél die rechten heeft,
maar vanbinnen alleen het eigen account (`auth.uid()`) mag verwijderen — dus precies
zo veilig als de rest van deze tabellen, geen extra server/Edge Function nodig.

Plak dit in de SQL Editor:

```sql
create or replace function delete_own_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from cloud_saves where user_id = auth.uid();
  delete from auth.users where id = auth.uid();
end;
$$;

grant execute on function delete_own_account() to authenticated;
```

De app roept dit aan via `supabase.rpc('delete_own_account')` (zie
`deleteAccount` in `src/hooks/use-auth.tsx`), gevolgd door automatisch uitloggen.
Op het Cloud Save-scherm staat nu een "Account verwijderen"-link onder "Uitloggen",
met een bevestigingsstap omdat dit onomkeerbaar is.

## Wat de app al doet

- **Login**: e-mail + wachtwoord (aanmaken/inloggen), via Supabase Auth.
- **Back-up**: verzamelt alle lokale voortgang (`AsyncStorage`-sleutels die met
  `heartopia:` beginnen, met uitzondering van device-lokale instellingen zoals de
  premium-test-toggle) en zet die als één JSON-blob in `cloud_saves.data`.
- **Herstellen**: haalt die JSON-blob op en zet 'm terug in `AsyncStorage` op het
  huidige toestel (met bevestigingsdialoog, want dit overschrijft lokale voortgang).

Er is geen automatische/achtergrond-sync — de gebruiker moet zelf op "Nu
back-uppen" / "Herstellen vanaf cloud" tikken. Dat kan later uitgebreid worden
(bv. automatisch back-uppen bij het sluiten van de app) zodra dit basisstuk
getest is.

- **Feedback**: iedereen kan zonder in te loggen een idee versturen (naam optioneel)
  en ziet de laatst toegevoegde ideeën van alle gebruikers — geen aparte login nodig,
  werkt zodra de `feedback`-tabel hierboven is aangemaakt.
