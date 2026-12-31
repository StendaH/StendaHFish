# StendaHFish
A chess engine written from scratch in TypeScript, with a live eval bar and best lines in React.

## Run it locally

You need Node 22.18 or newer.

```
git clone https://github.com/StendaH/StendaHFish.git
cd StendaHFish
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

## About the engine

I'm writing the engine myself, including the move generation, evaluation and search, without using a chess library.

Stockfish is only used in testing, to compare my engine's results against a trusted answer.

## Scope

Version 1 is done when:

- the engine passes its perft tests, which count legal moves and compare them with known correct totals
- an evaluation bar shows which player is ahead after each move
- at least three possible lines are shown after each move

Not in version 1:

- board and piece themes
- beating Stockfish
- user accounts or online play
- a neural network

New ideas become a ticket at the bottom of the backlog.
