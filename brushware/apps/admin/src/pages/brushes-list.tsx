import React from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";
import { IBrushFile } from "../types/brush-file";
import { ArrowClockwise, PencilSquare } from "react-bootstrap-icons";

const brushes = [
  {
    name: "Roller Brush",
    slug: "roller-brush",
  },
  {
    name: "Strip Brush",
    slug: "strip-brush",
  },
  {
    name: "Tube Brush",
    slug: "tube-brush",
  },
  {
    name: "Metal Backed Strip Brush",
    slug: "metal-backed-strip-brush",
  },
  {
    name: "Plastic Core Roller Brush",
    slug: "plastic-core-roller-brush",
  },
];

export default function BrushList() {
  const navigate = useNavigate();

  const { data: brushFiles, isLoading } = useQuery(["/brushes/files"], async () => {
    const res = await api.get("/brushes/files");
    const brushFiles = (res.data?.data || []) as IBrushFile[];
    const brushFilesMap = new Map<string, IBrushFile>();

    brushFiles
      .filter((brushFile) => brushFile.main)
      .forEach((brushFile) => {
        brushFilesMap.set(brushFile.brush, brushFile);
      });
    return brushFilesMap;
  });

  if (isLoading){
    return <div className="justify-center flex"><ArrowClockwise className="w-6 h-6 animate-spin"/></div>
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {brushes.map((brush) => (
        <div className="shadow-md rounded-md" key={brush.slug}>
          <img
            className="h-[12em] lg:h-[16em] object-cover w-full"
            src={brushFiles?.get(brush.slug)?.url || "/placeholder.png"}
            alt={brush.name}
          />
          <div className="py-4 px-4 flex justify-between items-center">
            <p>{brush.name}</p>
            <button
              onClick={() => navigate(`/brush/${brush.slug}/file`)}
              className="btn btn-sm "
            >
              <PencilSquare />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
