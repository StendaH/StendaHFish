# TypeScript

**What it is:** JavaScript with labels that say what kind of value goes where. It checks my code while I type, and the labels are removed before the app runs.

**Why I'm using it here:** it catches typos that would otherwise fail silently. If I compare a colour to `'whte'`, TypeScript tells me it can never match. Without it, a white pawn would be treated as a black one.

**Definitions:**
- FEN (Forsyth-Edwards Notation) is a standard one-line text format used by chess engines and websites to describe a specific board position. While a PGN (Portable Game Notation) file records the full history of moves in a game, a FEN string captures a single snapshot with all the information needed to resume play.
- PGN (Portable Game Notation), the universal plain-text file format (.pgn) used to record, share, and analyze chess games across websites and chess engines.

**How to use it:**

```ts
type Colour = 'white' | 'black'

type Piece = {

    type: 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king',
    colour: Colour

}

type Square = Piece | null
```

`|` means "or". A `Square` can be `null`, so I have to check for an empty square before I use the piece.

**Watch out for:**

- `any` turns the checking off, so I avoid it.
- TypeScript checks my code, but my code has to check the user's input. A pasted FEN is just a `string`, even if it says `hello`.

**Where it's used:** every `.ts` and `.tsx` file in `src/`.

**Ticket:** SDF-44
