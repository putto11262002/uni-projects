import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query";
import React, { useRef, useState } from "react";
import { IBrushFile } from "../types/brush-file";
import api from "../utils/api";
import { ArrowClockwise, ThreeDots } from "react-bootstrap-icons";
import {
  NotificationStatus,
  useNotification,
} from "../contexts/notification-context";
import axios from "axios";
const allowedFileExtension = ["mtl", "obj", "glb", "gltf"];

interface IProps {
  brushSlug: string;
}
function BrushModelFileSection({ brushSlug }: IProps) {
  const fileInputRef = useRef<HTMLInputElement>(null!!);
  const queryCleint = useQueryClient();
  const { addNotification } = useNotification();
  const { data: brushFiles, isLoading } = useQuery(
    ["/brushes/files", brushSlug, "model"],
    async () => {
      const res = await api.get("/brushes/files", {
        params: { brush: brushSlug, mimetype: "^model/" },
      });
      return (res.data?.data || []) as IBrushFile[];
    },
    {
      enabled: !!brushSlug,
    }
  );

  const [selectedFile, setSelectedFile] = useState<Blob | undefined>(undefined);
  const [errorMessage, setErrorMessage] = useState<string | undefined>(
    undefined
  );

  const handleOnFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let file = e.target.files?.[0];
    if (!file) {
      return;
    }

    const fileExtension = file.name.substring(file.name.lastIndexOf(".") + 1);
    // Check mimetype
    if (!allowedFileExtension.includes(fileExtension)) {
      setErrorMessage("Invalid file types.");
      setSelectedFile(undefined);
      resetInputFile();
      return;
    }

    file = new File([file], file.name, {
      type: `model/${
        ["glb", "gltf"].includes(fileExtension) ? "gltf-binary" : fileExtension
      }`,
    });

    // Check size
    if (file.size > 50 * 1024 * 1024) {
      setErrorMessage("File size exceeds 50 MB.");
      setSelectedFile(undefined);
      resetInputFile();
      return;
    }

    setSelectedFile(file);
    setErrorMessage(undefined);
  };

  const { mutate: handleUploadFile, isLoading: isUploading } = useMutation({
    mutationFn: async () => {
      if (!selectedFile || !brushSlug) {
        return;
      }
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("brush", brushSlug);

      await api.post("/brushes/files", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: () => {
      setSelectedFile(undefined)
      queryCleint.invalidateQueries(["/brushes/files"]);
      resetInputFile();
    },
    onError: (err) => {
      let errorMessage = "Something went wrong. Please try again later";
      if (axios.isAxiosError<{ message: string }>(err) && err.response) {
        errorMessage = err.response.data.message;
      }
      resetInputFile();
      addNotification({
        status: NotificationStatus.ERROR,
        message: errorMessage,
      });
    },
  });

  const { mutate: handleDeleteFile } = useMutation({
    mutationFn: async (key: string) => {
      await api.delete(`/brushes/files/${key}`);
    },
    onSuccess() {
      queryCleint.invalidateQueries(["/brushes/files"]);
    },
    onError: (err) => {
      let errorMessage = "Something went wrong. Please try again later";
      if (axios.isAxiosError<{ message: string }>(err) && err.response) {
        errorMessage = err.response.data.message;
      }

      addNotification({
        status: NotificationStatus.ERROR,
        message: errorMessage,
      });
    },
  });

  const resetInputFile = () => {
    fileInputRef.current.value = "";
  };


  if(isLoading){
    return <div className='flex justify-center py-5'><ArrowClockwise className='h-4 w-4 animate-spin'/></div>
  }

  return (
    <div className="pb-3">
      <h2 className="text-lg font-bold">3D Models</h2>

      <div className="py-4 grid grid-col-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          brushFiles?.map((file) => (
            <div
              key={file.key}
              className={`shadow-md relative w-full py-3 px-3  ${
                file.main ? "border-2 border-primary " : ""
              }`}
            >
              <p>{file.key}</p>
              <div className="dropdown dropdown-left absolute top-2 right-2">
                <label tabIndex={0} className="btn btn-sm">
                  <ThreeDots />
                </label>
                <ul
                  className=" dropdown-content z-[1] menu p-1 shadow-md bg-white rounded-md w-48"
                  tabIndex={0}
                >
                  <li>
                    <button onClick={() => handleDeleteFile(file.key)}>
                      Delete
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-3">
        <div>
          <input
            ref={fileInputRef}
            onChange={handleOnFileChange}
            type="file"
            className="file-input w-full"
          />
          {errorMessage && (
            <label className="label text-error">{errorMessage}</label>
          )}
        </div>

        <button
          onClick={() => handleUploadFile()}
          disabled={!selectedFile || isUploading}
          className="btn btn-primary mt-3"
        >
          Upload
          {isUploading &&  <ArrowClockwise className='w-4 h-4 animate-spin'/>}
        </button>
       {isUploading && <p className="mt-2">Due to the size of the file, this may take up to a few minutes</p>}
      </div>
    </div>
  );
}

export default BrushModelFileSection;
