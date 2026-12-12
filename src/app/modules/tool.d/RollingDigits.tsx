import { memo } from "react";
import "../css/rolling_digits.scss";

interface RollingDigitsProps {
  value: string;
  padTo?: number;
}

const Digit = memo(function Digit({ char }: { char: string }) {
  if (!/\d/.test(char)) {
    return <span className="rolling-digits__sep">{char}</span>;
  }
  const n = Number(char);
  return (
    <span className="rolling-digits__digit" aria-hidden="true">
      <span
        className="rolling-digits__digit-strip"
        style={{ transform: `translateY(-${n}em)` }}
      >
        {["0","1","2","3","4","5","6","7","8","9"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </span>
    </span>
  );
});

const RollingDigits = memo(function RollingDigits({
  value,
  padTo,
}: RollingDigitsProps) {
  let str = value;
  if (padTo && /^\d+$/.test(str)) {
    str = str.padStart(padTo, "0");
  }
  return (
    <span className="rolling-digits" role="timer" aria-label={value}>
      {str.split("").map((c, i) => (
        <Digit key={i} char={c} />
      ))}
    </span>
  );
});

export default RollingDigits;
