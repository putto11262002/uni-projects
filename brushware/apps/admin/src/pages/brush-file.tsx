import React from "react";
import { useParams } from "react-router-dom";

import BrushImageFileSection from "../components/brush-image-file-section";
import BrushModelFileSection from "../components/brush-model-file-section";

function BrushFilePage() {
  const params = useParams();

  return (
    <div className="flex flex-col gap-5">
      {params.slug && <BrushImageFileSection brushSlug={params.slug} />}


      {params.slug && <BrushModelFileSection brushSlug={params.slug} />}
    </div>
  );
}

export default BrushFilePage;
