import type { Difficulty, GameMode, PlayerColor } from "../types/game";

type Props = {
  mode: GameMode;
  difficulty: Difficulty;
  playerColor: PlayerColor;
  onModeChange: (mode: GameMode) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onPlayerColorChange: (color: PlayerColor) => void;
};

export function GameSetup({
  mode,
  difficulty,
  playerColor,
  onModeChange,
  onDifficultyChange,
  onPlayerColorChange,
}: Props) {
  return (
    <div className="setup-panel">
      <h2>Game mode</h2>

      <div className="button-group">
        <button
          aria-pressed={mode === "single"}
          onClick={() => onModeChange("single")}
        >
          Computer
        </button>

        <button
          aria-pressed={mode === "local"}
          onClick={() => onModeChange("local")}
        >
          Local
        </button>
      </div>

      {mode === "single" && (
        <>
          <h2>Play as</h2>

          <select
            aria-label="Play as"
            value={playerColor}
            onChange={(e) => onPlayerColorChange(e.target.value as PlayerColor)}
          >
            <option value="white">White</option>
            <option value="black">Black</option>
            <option value="random">Random</option>
          </select>

          <h2 className="difficulty-title">Difficulty</h2>

          <select
            aria-label="Difficulty"
            value={difficulty}
            onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
            <option value="expert">Expert</option>
          </select>
        </>
      )}
    </div>
  );
}
