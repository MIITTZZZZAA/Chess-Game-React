# Chess

Joacă șah în browser împotriva motorului Stockfish 19 sau cu un prieten pe același dispozitiv. Interfața este în engleză.

## Pornire pe Windows

Ai nevoie de Node.js cu npm. Proiectul a fost testat cu Node.js 24.

Deschide PowerShell în folderul `chess-game`, lângă acest README. La prima instalare rulează `npm.cmd ci`. Pentru a porni jocul rulează `npm.cmd run dev` și deschide adresa Local afișată în terminal. Oprește serverul cu Ctrl+C.

## Cum joci

- **Computer** — alege White, Black sau Random și nivelul Easy, Medium, Hard sau Expert. Dacă joci cu negrele, tabla se întoarce și Stockfish mută primul.
- **Local** — doi jucători mută pe rând pe aceeași tablă.
- Apasă pe o piesă, apoi pe destinație. Punctele marchează mutările disponibile, iar cercurile marchează piesele pe care le poți captura. Apasă din nou pe piesa selectată pentru a renunța la selecție.
- Ultima mutare este evidențiată pe ambele câmpuri. Roșul indică regele aflat în șah. Pionii jucătorului se promovează automat în damă.
- **Board** schimbă culorile tablei fără a întrerupe partida. **New game**, schimbarea modului sau a culorii jucătorului încep o partidă nouă. Partida nu se salvează la reîncărcarea paginii.

## Dezvoltare

React și TypeScript gestionează interfața. Regulile sunt implementate cu chess.js. Stockfish rulează într-un Web Worker și folosește fișierele JS și WASM din `public/stockfish`.

| Comandă | Rezultat |
| --- | --- |
| `npm.cmd run lint` | Verifică sursele cu ESLint |
| `npm.cmd run build` | Verifică tipurile și generează aplicația în dist |
| `npm.cmd run preview` | Servește local ultima versiune generată |

Deschide jocul prin serverul local pentru ca browserul să poată încărca motorul de șah.
