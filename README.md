# Chess

Play against Stockfish 19 in your browser or take turns with a friend on the same device.

![Chess after 1. e4 e6, with the white knight on g1 selected and its three legal moves marked](docs/chess.png)

## Quick start

Install Node.js and npm. The project has been tested with Node.js 24.

From the `chess-game` directory, run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Press Ctrl+C in the terminal to stop the server.

## How to play

- **Computer** — Choose White, Black, or Random and set the difficulty to Easy, Medium, Hard, or Expert. If you play Black, the board flips and Stockfish moves first.
- **Local** — Two players take turns on the same board. White moves first.
- **Board** — Switch between Forest, Walnut, and Ocean without interrupting the game.

Click or tap a piece to see its legal moves. Dots mark empty destinations and rings mark captures. Select a destination to move or select the same piece again to cancel. Pawns you move to the last rank automatically promote to queens.

The board highlights both squares of the last move and marks a king in check in red. The status panel announces checkmate or a draw.

**New game** resets the board. Changing the game mode or your color also starts a new game. Refreshing the page clears the current game.

## Development

The interface uses React and TypeScript. The `chess.js` library validates moves and detects game outcomes. Stockfish runs in a Web Worker using the JavaScript and WebAssembly files in `public/stockfish/`.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source files with ESLint. |
| `npm run build` | Run TypeScript checks and build the app into `dist/`. |
| `npm run preview` | Serve the most recent production build locally. |

Use the development or preview server so the browser can load the Stockfish worker and its WebAssembly module.
