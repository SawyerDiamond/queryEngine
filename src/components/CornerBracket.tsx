type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const CORNER_POSITION_CLASSES: Record<CornerPosition, string> = {
  "top-left": "top-5 left-5 border-r-0 border-b-0",
  "top-right": "top-5 right-5 border-l-0 border-b-0",
  "bottom-left": "bottom-5 left-5 border-r-0 border-t-0",
  "bottom-right": "bottom-5 right-5 border-l-0 border-t-0",
};

export const CornerBracket = ({ position }: { position: CornerPosition }) => (
  <div
    className={`absolute w-2 h-2 border border-starlight ${CORNER_POSITION_CLASSES[position]}`}
  />
);
