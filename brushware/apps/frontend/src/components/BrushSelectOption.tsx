import React from "react";
import { clsx } from "clsx";
export type BaseBrushType = {
  slug: string;
  name: string;
  image: string;
};

type PropsType = {
  selected?: boolean;
  onSelect?: (baseBrush: BaseBrushType) => any;
  baseBrush: BaseBrushType;
};

function BrushSelectOption({ baseBrush, onSelect, selected }: PropsType) {

  return (
    <div
    onClick={() => onSelect && onSelect(baseBrush)}

      className={clsx(
        "flex flex-col gap-1.5 items-center justify-center py-2 px-0 rounded-md shadow-md ",
        "hover:scale-[1.02] transition-transform",
        selected && "border-2 border-secondary"
      )}
    >
      <img
        className="w-[6em] h-[4em] object-cover"
        src={baseBrush.image}
        alt={`${baseBrush.name}`}
      />

      <p className="font-bold text-primary">{baseBrush.name}</p>
    </div>
  );
}

export default BrushSelectOption;
