import React from "react";
import { ArrowClockwise } from "react-bootstrap-icons";

function Loader({
  className,
}: {
  className?: React.HTMLAttributes<HTMLDivElement>["className"];
}) {
  return (
    <div className="flex justify-center">
      <ArrowClockwise className="animate-spin h-5 w-5" />
    </div>
  );
}

export default Loader;
