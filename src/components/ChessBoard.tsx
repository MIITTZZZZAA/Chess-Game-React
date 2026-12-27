import { useEffect, useMemo, useState } from "react";

import type { Square } from "chess.js";

import { ChessSquare } from "./ChessSquare";

import { GameSetup } from "./GameSetup";

import { useChessGame } from "../hooks/useChessGame";

import { useStockfish } from "../hooks/useStockfish";

import type { Difficulty, GameMode, PlayerColor } from "../types/game";

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];

const ranks = [8, 7, 6, 5, 4, 3, 2, 1];

function resolveColor(color: PlayerColor): "w" | "b" {
  if (color === "white") {
    return "w";
  }

  if (color === "black") {
    return "b";
  }

  return Math.random() < 0.5 ? "w" : "b";
}

export function ChessBoard() {
  const [mode, setMode] = useState<GameMode>("single");

  const [difficulty, setDifficulty] = useState<Difficulty>("medium");

  const [playerColor, setPlayerColor] = useState<PlayerColor>("white");

  const [resolvedPlayerColor, setResolvedPlayerColor] = useState<"w" | "b">(
    "w",
  );

  const [theme, setTheme] = useState("Forest");

  const {
    game,
    selectedSquare,
    possibleMoves,
    selectSquare,
    makeUciMove,
    resetGame,
  } = useChessGame();

  const aiColor = resolvedPlayerColor === "w" ? "b" : "w";

  const aiThinking = mode === "single" && !game.isGameOver() && game.turn() === aiColor;

  const { requestMove } = useStockfish({
    difficulty,
    onMove: makeUciMove,
  });

  useEffect(() => {
    if (mode !== "single") {
      return;
    }

    if (game.isGameOver()) {
      return;
    }

    if (game.turn() !== aiColor) {
      return;
    }

    const timeout = setTimeout(() => {
      requestMove(game.fen());
    }, 400);

    return () => {
      clearTimeout(timeout);
    };
  }, [game, mode, aiColor, requestMove]);

  const possibleMoveSquares = useMemo(
    () => possibleMoves.map((move) => move.to),
    [possibleMoves],
  );

  const displayedFiles =
    mode === "single" && resolvedPlayerColor === "b"
      ? [...files].reverse()
      : files;

  const displayedRanks =
    mode === "single" && resolvedPlayerColor === "b"
      ? [...ranks].reverse()
      : ranks;

  const handleSquareClick = (square: Square) => {
    if (game.isGameOver()) {
      return;
    }

    if (aiThinking) {
      return;
    }

    if (mode === "single" && game.turn() !== resolvedPlayerColor) {
      return;
    }

    selectSquare(square);
  };

  const restart = (color: PlayerColor = playerColor) => {

    const resolved = resolveColor(color);

    setResolvedPlayerColor(resolved);

    resetGame();
  };

  const handleModeChange = (newMode: GameMode) => {
    setMode(newMode);

    if (newMode === "single") {
      const resolved = resolveColor(playerColor);

      setResolvedPlayerColor(resolved);
    }

    resetGame();
  };

  const handlePlayerColorChange = (color: PlayerColor) => {
    setPlayerColor(color);

    const resolved = resolveColor(color);

    setResolvedPlayerColor(resolved);

    resetGame();
  };

  const last = useMemo(() => game.history({ verbose: true }).at(-1), [game]);
  const check = game.isCheck();
  const turn = game.turn() === "w" ? "White" : "Black";
  const status = game.isCheckmate() ? `Checkmate · ${turn === "White" ? "Black" : "White"} wins`
    : game.isDraw() ? "Draw"
    : (check ? "Check · " : "") + (aiThinking ? "Stockfish is thinking…" : turn + " to move");

  const player = (color: "w" | "b") => {
    const computer = mode === "single" && color === aiColor;
    const label = color === "w" ? "White" : "Black";
    return (
      <div className="player">
        <i className={color}/>
        <strong>{mode === "local" ? label : computer ? "Stockfish" : "You"}</strong>
        {mode === "single" && <span>{label}</span>}
        {game.turn() === color && !game.isGameOver() && <b>To move</b>}
      </div>
    );
  };
  const bottom = mode === "local" ? "w" : resolvedPlayerColor;

  return (
    <div className="game-layout" data-theme={theme}>
      <section>
        {player(bottom === "w" ? "b" : "w")}
        <div className="board">
          {displayedRanks.map((rank, rowIndex) =>
            displayedFiles.map((file, columnIndex) => {
              const square = `${file}${rank}` as Square;

              const piece = game.get(square);

              const isLight = (rowIndex + columnIndex) % 2 === 0;

              return (
                <ChessSquare
                  key={square}
                  square={square}
                  piece={piece}
                  rank={columnIndex === 0}
                  file={rowIndex === 7}
                  last={last?.from === square || last?.to === square}
                  check={check && piece?.type === "k" && piece.color === game.turn()}
                  isLight={isLight}
                  isSelected={selectedSquare === square}
                  isPossibleMove={possibleMoveSquares.includes(square)}
                  onClick={() => handleSquareClick(square)}
                />
              );
            }),
          )}
        </div>
        {player(bottom)}
      </section>
      <aside>
        <h1><img src="/knight.svg" alt="" />Chess</h1>
        <div role="status" className={check ? "alert" : ""}>{status}</div>
        <GameSetup
          mode={mode}
          difficulty={difficulty}
          playerColor={playerColor}
          onModeChange={handleModeChange}
          onDifficultyChange={setDifficulty}
          onPlayerColorChange={handlePlayerColorChange}
        />
        <div className="themes">
          <h2>Board</h2>
          {["Forest", "Walnut", "Ocean"].map(name =>
            <button key={name} data-theme={name} title={name} aria-label={name}
              aria-pressed={name === theme} onClick={() => setTheme(name)}/>
          )}
        </div>
        <button className="reset" onClick={() => restart()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg>
          New game
        </button>
      </aside>
    </div>
  );
}
