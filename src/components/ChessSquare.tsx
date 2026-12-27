import type { Piece, Square } from "chess.js";

const names = { p:"pawn", r:"rook", b:"bishop", n:"knight", k:"king", q:"queen" };

const shapes = {
  p: <path d="M14 39Q14 33 20 29Q15 23 21 19A7 7 0 1 1 27 19Q33 23 28 29Q34 33 34 39Z"/>,
  r: <><path d="M11 8H17V13H21V8H27V13H31V8H37V18L33 22V33L37 39H11L15 33V22L11 18Z"/><path className="detail" d="M13 18H35M16 22H32M16 33H32"/></>,
  n: <><path d="M10 39Q11 32 19 27L23 20L14 26Q8 26 8 21L15 12L19 10L18 5L25 9Q38 11 38 39Z"/><path className="detail" d="M26 13Q34 17 33 34M17 16L19 15M12 22L13 21"/></>,
  b: <><circle cx="24" cy="8" r="3"/><path d="M11 39Q13 34 19 32L18 28Q8 21 24 10Q40 21 30 28L29 32Q35 34 37 39Z"/><path className="detail" d="M19 28H29M20 32H28M29 15L23 22"/></>,
  q: <><path d="M13 31L6 15L16 23L14 11L21 22L24 8L27 22L34 11L32 23L42 15L35 31L37 39H11Z"/>{[[6,14],[14,10],[24,7],[34,10],[42,14]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2.4"/>)}<path className="detail" d="M14 30Q24 27 34 30M14 34Q24 31 34 34"/></>,
  k: <><path d="M24 4V14M19 8H29M13 31Q0 13 18 18Q24 8 30 18Q48 13 35 31L37 39H11Z"/><path className="detail" d="M14 30Q24 26 34 30M14 34Q24 30 34 34M18 19Q22 21 24 26Q26 21 30 19"/></>
};

type Props = {
  square: Square;
  piece?: Piece;
  isLight: boolean;
  isSelected: boolean;
  isPossibleMove: boolean;
  last: boolean;
  check: boolean;
  rank: boolean;
  file: boolean;
  onClick: () => void;
};

export function ChessSquare({ square, piece, isLight, isSelected, isPossibleMove, last, check, rank, file, onClick }: Props) {
  const name = piece ? (piece.color === "w" ? "White " : "Black ") + names[piece.type] : "Empty";
  return (
    <button className={["square", isLight ? "light" : "dark", last && "last", check && "check", isSelected && "selected"].filter(Boolean).join(" ")}
      onClick={onClick} aria-label={square + " " + name} aria-pressed={isSelected}>
      {rank && <small>{square[1]}</small>}
      {file && <small className="file">{square[0]}</small>}
      {piece && <svg viewBox="0 0 48 48" className={piece.color} aria-hidden="true">
        {shapes[piece.type]}
        <path d={piece.type === "p" ? "M13 38H35L37 42H11Z" : "M10 38H38L40 42H8Z"}/>
      </svg>}
      {isPossibleMove && <span className={piece ? "capture" : "dot"}/>}
    </button>
  );
}
