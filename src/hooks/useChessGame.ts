import { useCallback, useMemo, useState } from "react";

import { Chess, type Square } from "chess.js";

export function useChessGame() {
  const [game, setGame] = useState(() => new Chess());

  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);

  const possibleMoves = useMemo(() => {
    if (!selectedSquare) {
      return [];
    }

    return game.moves({
      square: selectedSquare,
      verbose: true,
    });
  }, [game, selectedSquare]);

  const move = useCallback(
    (from: Square, to: Square, promotion = "q") => {
      try {
        const nextGame = new Chess(game.fen());

        nextGame.move({
          from,
          to,
          promotion,
        });

        setGame(nextGame);
        setSelectedSquare(null);

        return nextGame;
      } catch {
        return null;
      }
    },
    [game],
  );

  const selectSquare = (square: Square) => {
    const piece = game.get(square);

    if (!selectedSquare) {
      if (!piece) {
        return null;
      }

      if (piece.color !== game.turn()) {
        return null;
      }

      setSelectedSquare(square);
      return null;
    }

    if (selectedSquare === square) {
      setSelectedSquare(null);
      return null;
    }

    const selectedPiece = game.get(selectedSquare);

    if (piece && selectedPiece && piece.color === selectedPiece.color) {
      setSelectedSquare(square);
      return null;
    }

    return move(selectedSquare, square);
  };

  const makeUciMove = useCallback(
    (uciMove: string) => {
      const from = uciMove.slice(0, 2) as Square;

      const to = uciMove.slice(2, 4) as Square;

      const promotion = uciMove.slice(4, 5) || "q";

      try {
        const nextGame = new Chess(game.fen());

        nextGame.move({
          from,
          to,
          promotion,
        });

        setGame(nextGame);
        setSelectedSquare(null);

        return nextGame;
      } catch {
        return null;
      }
    },
    [game],
  );

  const resetGame = () => {
    setGame(new Chess());
    setSelectedSquare(null);
  };

  return {
    game,
    selectedSquare,
    possibleMoves,
    selectSquare,
    makeUciMove,
    resetGame,
  };
}
