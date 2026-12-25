import { useState } from "react";
import "./lib/css/selectbar.scss";

export default function SelectBar(
  {
    choices,
    selectedIdx = 0,
    onChange
  }: {
    choices: string[],
    selectedIdx?: number,
    onChange?: (index: number) => void
  }
) {
  const [selectedIndex, chgSelIdx] = useState<number>(selectedIdx);

  return (
    <div className="selectbar">
      {choices.map((choice: string, index) => (
        <div
          className={"choice" + (selectedIndex == index ? " selected" : "")}
          key={index}
          onClick={() => {
            chgSelIdx(index);
            onChange?.(index);
          }}
        >
          {choice}
        </div>
      ))}
    </div>
  )
}
