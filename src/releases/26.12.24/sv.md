---
title: "Användarbehörigheterna tillämpas nu på fler ställen"
description: "En säkerhetsuppdatering för företag med fler än en användare. På flera ställen förlitade sig Manager på att inte erbjuda en användare det som användaren inte får göra. Nu kontrollerar det de gränser du har satt en gång till när förfrågan kommer in."
labels:
  "Delete": "Radera"
  "Users": "Användare"
sourceHash: "097f54acedef"
---
Om du delar Manager med personal eller en redovisningskonsult bestämmer du vad var och en får se och göra. Den här versionen täpper till flera luckor där de gränserna höll på de skärmar som människor normalt använder, men inte mot en förfrågan som skickades direkt till Manager.

Ingenting ser annorlunda ut efter uppdateringen, och ingen förlorar åtkomst som de har fått.

::: action
Om du kör serverversionen och har användare med begränsad åtkomst, uppdatera till den här versionen. Molnversionen är redan uppdaterad. Skrivbordsversionen har en enda användare och berörs inte.
:::

## Vad som har skärpts

När en användare inte får göra något erbjuder Manager det inte: fliken saknas, eller knappen `Delete` finns inte där. Det fungerar för alla som använder Manager på vanligt sätt.

Men en målmedveten person med viss teknisk kunskap behöver inte använda knapparna. Den personen kunde skicka en förfrågan till Manager som den aldrig hade blivit erbjuden. På flera ställen litade Manager på den saknade knappen och frågade inte en gång till om användaren hade lov.

På de ställena frågar det nu. Tänk på det som att biljetten kontrolleras både i kassan och vid ingången.

## Vad som nu kontrolleras

- **Radera.** Bara användare som du har gett lov att radera kan radera. Det gäller enskilda poster, radering av flera på en gång och borttagning av bifogade filer.
- **Skapa.** En användare som får redigera befintliga poster, men inte skapa nya, kan inte skapa en post bakvägen.
- **Var och en på sitt område.** Behörighet för en sorts post kan inte användas för att ändra en annan sort. En användare som bara får redigera fakturor kommer inte åt kunder, inställningar eller något annat via fakturaskärmen.
- **Visa.** En skärm som en användare inte får visa nekas nu även när bara en del av den begärs, till exempel de delar av en sida som Manager läser in separat.
- **Rätt företag.** En användare kan bara arbeta i de företag som du har tilldelat den.

Samma regler gäller för åtkomsttoken som används av andra program.

## Behöver du göra något?

För nästan alla: uppdatera, och det är allt.

Det är ändå ett bra tillfälle att öppna `Users` och se över vem som får göra vad. Guiden om [användare och behörigheter](https://guides.manager.io/admin/users-and-permissions/) går igenom alternativen.

::: note För utvecklare
Ett program som ansluter till Manager med en åtkomsttoken fortsätter att fungera så länge det håller sig inom den tokens behörigheter. Om det slutar fungera efter den här uppdateringen skapade eller raderade det poster utan att ha fått den behörigheten. Ge din token den behörighet den behöver. Se [API-guiden](https://guides.manager.io/admin/api/).
:::
