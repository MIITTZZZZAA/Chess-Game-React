import { useCallback, useEffect, useRef } from "react";

import type { Difficulty } from "../types/game";

type Props = {
  difficulty: Difficulty;
  onMove: (move: string) => void;
};

const difficultyConfig = {
  easy: {
    skill: 2,
    depth: 5,
  },

  medium: {
    skill: 8,
    depth: 8,
  },

  hard: {
    skill: 15,
    depth: 12,
  },

  expert: {
    skill: 20,
    depth: 18,
  },
};

export function useStockfish({ difficulty, onMove }: Props) {
  const workerRef = useRef<Worker | null>(null);

  const readyRef = useRef(false);

  useEffect(() => {
    const worker = new Worker(
      "/stockfish/stockfish-19-lite-single.js#/stockfish/stockfish-19-lite-single.wasm",
    );

    workerRef.current = worker;

    worker.onmessage = (event) => {
      const message = String(event.data);

      console.log("STOCKFISH:", message);

      if (message === "uciok") {
        worker.postMessage("isready");
      }

      if (message === "readyok") {
        readyRef.current = true;
      }

      if (message.startsWith("bestmove")) {
        const move = message.split(" ")[1];

        if (move && move !== "(none)") {
          onMove(move);
        }
      }
    };

    worker.onerror = (error) => {
      console.error("Stockfish error:", error);
    };

    worker.postMessage("uci");

    return () => {
      worker.terminate();
      workerRef.current = null;
      readyRef.current = false;
    };
  }, [onMove, difficulty]);

  useEffect(() => {
    const worker = workerRef.current;

    if (!worker) {
      return;
    }

    const config = difficultyConfig[difficulty];

    worker.postMessage(`setoption name Skill Level value ${config.skill}`);
  }, [difficulty, onMove]);

  const requestMove = useCallback((fen: string) => {
    const worker = workerRef.current;

    if (!worker) {
      return;
    }

    const config = difficultyConfig[difficulty];

    const run = () => {
      worker.postMessage("stop");

      worker.postMessage(`position fen ${fen}`);

      worker.postMessage(`go depth ${config.depth}`);
    };

    if (readyRef.current) {
      run();
      return;
    }

    const waitForReady = (event: MessageEvent) => {
      const message = String(event.data);

      if (message === "readyok") {
        readyRef.current = true;

        worker.removeEventListener("message", waitForReady);

        run();
      }
    };

    worker.addEventListener("message", waitForReady);

    worker.postMessage("isready");
  }, [difficulty]);

  return {
    requestMove,
  };
}
