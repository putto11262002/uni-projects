import React, { useEffect, useState } from "react";
import BrushSelectOption from "./components/BrushSelectOption";
import { useNavigate } from "react-router-dom";
import { FormActionType, useFormContext } from "./contexts/BrushFormContext";
import api from "./utils/api";
import { IBrushFile } from "./types/brush-file";
import { ArrowClockwise } from "react-bootstrap-icons";

export type BaseBrushType = {
  slug: string;
  name: string;
  image: string;
};

const baseBrushOptions = [
  {
    slug: "tube-brush",
    name: "Tube Brush",
    image: "./images/tubeBrush.png",
  },
  {
    slug: "strip-brush",
    name: "Strip Brush",
    image: "./images/stripBrush2.jpeg",
  },
  {
    slug: "roller-brush",
    name: "Roller Brush",
    image: "./images/rollerBrush.jpeg",
  },
  {
    slug: "plastic-core-roller-brush",
    name: "Plastic Core Roller Brush",
    image: "./images/plasticCoreRollerBrush.jpeg",
  },
  {
    slug: "metal-backed-strip-brush",
    name: "Metal Backed Strip Brush",
    image: "/images/stripBrush.png",
  },
];

function BrushSelection({}) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true)
  const [selectedBrush, setSelectedBrush] = useState<BaseBrushType | undefined>(
    undefined
  );

  const [brushFiles, setBrushFiles] = useState<{[key: string]: IBrushFile}>({})
  const { dispatch, state } = useFormContext();

  function handleSelectBaseBrush(brush: BaseBrushType) {
    setSelectedBrush(brush);
  }

  function handleNext() {
    if (!selectedBrush) {
      return;
    }

    dispatch({
      type: FormActionType.UPDATE,
      payload: { baseBrush: selectedBrush.slug },
    });
    navigate("/form", {
      state: {
        selectedBrush: selectedBrush.name,
        selectedBrushID: selectedBrush.slug,
      },
    });
  }

  useEffect(() => {
    getBrushFiles()
  }, [])

  async function getBrushFiles(){
    setIsLoading(true)
    const res = await api.get("/brushes/files", {params: {main: true}})
    const brushFiles = (res.data?.data || []) as IBrushFile[];
    const brushFilesMap: {[key: string]: IBrushFile} = {}
    brushFiles.forEach(file => brushFilesMap[file.brush]  = file)
    setBrushFiles(brushFilesMap)
    setIsLoading(false)
  }

  if (isLoading){
    return <div className="flex justify-center">
      <ArrowClockwise className="h-6 w-6 animate-spin"/>
    </div>
  }

  return (
    <>
      <h2 className="text-primary text-center font-bold mb-4 text-lg">
        Select a brush to customise
      </h2>
      <div className="flex flex-col gap-2 items-center">
        {baseBrushOptions.map((baseBrush, idx) => {
          baseBrush.image  = brushFiles[baseBrush.slug]?.url || "/placeholder.png"
         return  <div className="min-w-[12em] max-w-[20em] w-full" key={idx}>
            <BrushSelectOption
              selected={selectedBrush?.slug === baseBrush.slug}
              onSelect={handleSelectBaseBrush}
              baseBrush={baseBrush}
            />
          </div>
        })}
      </div>

      <div className="flex justify-center mt-5">
        <button
          onClick={handleNext}
          disabled={typeof selectedBrush === "undefined"}
          className="btn btn-primary btn-md"
        >
          Next
        </button>
      </div>
    </>
  );
}

export default BrushSelection;
