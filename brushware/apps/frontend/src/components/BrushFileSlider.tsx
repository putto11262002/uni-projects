import React, { useEffect, useState } from 'react'
import { ArrowClockwise, CaretLeftFill, CaretRightFill } from 'react-bootstrap-icons';
import { RollerBrushCanvas } from '../3DModel/RollerBrush';
import { IBrushFile } from '../types/brush-file';
import api from '../utils/api';
import { MetalBackedStripBrushCanvas } from '../3DModel/MetalBackedStripBrush';
import { PlasticRollerBrushCanvas } from '../3DModel/PlasticRollerBrush';
import { StripBrushCanvas } from '../3DModel/StripBrush';
import {TubeBrushCanvas} from '../3DModel/TubeBrush'

interface IProps {
  brushSlug: string
}

function get3DCanvas(brushSlug: string) {
  switch (brushSlug) {
    case "roller-brush":
      return (fileUrl: string) => <RollerBrushCanvas fileUrl={fileUrl} />
    case "metal-backed-strip-brush":
      return (fileUrl: string) => <MetalBackedStripBrushCanvas fileUrl={fileUrl} />
    case "plastic-core-roller-brush":
      return (fileUrl: string) => <PlasticRollerBrushCanvas fileUrl={fileUrl} />
    case "strip-brush":
      return (fileUrl: string) => <StripBrushCanvas fileUrl={fileUrl} />
    case "tube-brush":
      return (fileUrl: string) => <TubeBrushCanvas fileUrl={fileUrl} />
    default:
      return () => null
  }
}
function BrushFileSlider({ brushSlug }: IProps) {
 
  const [brushFiles, setBushFiles] = useState<IBrushFile[]>([]);
  const [currentImgIndex, setCurrentImgIndex] = useState<number>(0);
  const [isLoading, setLoading] = useState(true)
  const getBrushFiles = async () => {
    setLoading(true)
    const res = await api.get(`/brushes/files`, {
      params: { brush: brushSlug },
    });
    const brushFiles = (res.data?.data || []) as IBrushFile[];

    brushFiles.sort((a, b) => {
      const aType = a.mimetype.split("/")[0]
      const bType = b.mimetype.split("/")[0]
      if (aType === "model" && bType === "image") {
        return -1;
      } else if (aType === "image" && bType === "model") {
        return 1;
      } else {
        return 0;
      }
    })
    setBushFiles(brushFiles);
    setLoading(false)
  };

  useEffect(() => {

    getBrushFiles();
  }, []);

  const handleNext = () => {
    if (currentImgIndex === brushFiles.length - 1) {
      return;
    }

    setCurrentImgIndex(currentImgIndex + 1);
  };

  const handleBack = () => {
    if (currentImgIndex === 0) {
      return;
    }

    setCurrentImgIndex(currentImgIndex - 1);
  };

  const renderFile = () => {
    const currentFile = brushFiles[currentImgIndex];
    if (!currentFile) {
      return null;
    }
    if (currentFile.mimetype.split("/")[0] === "image") {
      return (
        <img
          className="h-full w-full object-contain"
          src={brushFiles[currentImgIndex]?.url}
          alt="Brush"
        />
      );
    }
    return (
      <div className="w-full rounded h-full flex justify-center items-center">
        {/* <RollerBrushCanvas fileUrl={currentFile.url} /> */}
        {get3DCanvas(brushSlug)(currentFile.url)}
      </div>
    );
  };

  if (isLoading){
    return <div className='h-full w-full flex justify-center items-center'>
      <ArrowClockwise className='animate-spin'/>
    </div>
  }
  return (
    <div className='h-full w-full relative'>
      {currentImgIndex > 0 && (
        <button
          onClick={handleBack}
          className="absolute  z-10 top-1/2 left-2 flex justify-center items-center bg-slate-100 shadow-md rounded-full h-8 w-8"
        >
          <CaretLeftFill />
        </button>
      )}
      {currentImgIndex < brushFiles.length - 1 && (
        <button
          onClick={handleNext}
          className="absolute z-10  top-1/2 right-2 flex justify-center items-center bg-slate-100 shadow-md rounded-full h-8 w-8"
        >
          <CaretRightFill />
        </button>
      )}
      <div className="flex justify-center items-center w-full h-full p-16">
        {renderFile()}
      </div>
    </div>
  )
}

export default BrushFileSlider