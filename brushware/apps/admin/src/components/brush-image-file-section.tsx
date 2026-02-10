import React, { useRef, useState } from 'react'
import api from '../utils/api';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { IBrushFile } from '../types/brush-file';
import { ArrowClockwise, ThreeDots } from 'react-bootstrap-icons';
import axios from "axios"
import { NotificationStatus, useNotification } from '../contexts/notification-context';
const allowedMimetype = ["image/png", "image/jpeg"];

interface IProps {
    brushSlug: string
}
function BrushImageFileSection({brushSlug}: IProps) {
  const inputRef = useRef<HTMLInputElement>(null!!);
  const {addNotification} = useNotification()
    const queryCleint = useQueryClient();
    const { data: brushFiles, isLoading } = useQuery(
        ["/brushes/files", brushSlug, 'image'],
        async () => {
          const res = await api.get("/brushes/files", {
            params: { brush: brushSlug, mimetype: '^image/' },
          });
          return (res.data?.data || []) as IBrushFile[];
        },
        {
          enabled: !!brushSlug
        }
      );
    
      const [selectedFile, setSelectedFile] = useState<File | undefined>(undefined);
      const [errorMessage, setErrorMessage] = useState<string | undefined>(
        undefined
      );
    
      const handleOnFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) {
          return;
        }
    
        // Check mimetype
        if (!allowedMimetype.includes(file.type)) {
          setErrorMessage("Invalid file types.");
          setSelectedFile(undefined);
          resetFileInput()
          return;
        }
        // Check size
        if (file.size > 5 * 1024 * 1024) {
          setErrorMessage("File size exceeds 5 MB.");
          setSelectedFile(undefined);
          resetFileInput()
          return;
        }
    
        setSelectedFile(file);
        setErrorMessage(undefined)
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
          queryCleint.invalidateQueries(["/brushes/files"]);
          resetFileInput()
          setSelectedFile(undefined)
        },
        onError: (err) => {
          let errorMessage = "Something went wrong. Please try again later"
          if (axios.isAxiosError<{message: string}>(err) && err.response){
            errorMessage = err.response.data.message
          }

          resetFileInput()
          addNotification({status: NotificationStatus.ERROR, message: errorMessage})
        }
      });

      const resetFileInput = () => {
        inputRef.current.value = ""
      }
    
      const {mutate: handleDeleteFile} = useMutation({
        mutationFn: async (key: string) => {
          await api.delete(`/brushes/files/${key}`)
        },
        onSuccess() {
            queryCleint.invalidateQueries(["/brushes/files"])
        },
        onError: (err) => {
          let errorMessage = "Something went wrong. Please try again later"
          if (axios.isAxiosError<{message: string}>(err) && err.response){
            errorMessage = err.response.data.message
          }

          addNotification({status: NotificationStatus.ERROR, message: errorMessage})
        }
        
      })
    
      const {mutate: handleSetMainFile} = useMutation({
        mutationFn: async (key: string) => {
          await api.post(`/brushes/files/${key}/main`)
        },
        onSuccess: () =>{
          queryCleint.invalidateQueries(['/brushes/files'])
        },
        onError: (err) => {
          let errorMessage = "Something went wrong. Please try again later"
          if (axios.isAxiosError<{message: string}>(err) && err.response){
            errorMessage = err.response.data.message
          }

          addNotification({status: NotificationStatus.ERROR, message: errorMessage})
        }
      })

      if(isLoading){
        return <div className='flex justify-center py-5'><ArrowClockwise className='h-4 w-4 animate-spin'/></div>
      }

  return (
    <div className="pb-3">
    <h2 className="text-lg font-bold">Images</h2>

    <div className="py-4 grid grid-col-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {isLoading ? <p>Loading...</p> : brushFiles
        ?.filter((file) => file.mimetype.split("/")[0] === "image")
        .map((file) => (
          <div key={file.key} className={`shadow-md relative w-full h-[20em] overflow-hidden  ${file.main ? 'border-2 border-primary ' : ''}`}>
            <img
              className="object-cover w-full h-full"
              src={file.url || "/placeholder.png"}
              alt="Brush"
            />

            <div className="dropdown dropdown-left absolute top-2 right-2">
              <label tabIndex={0} className="btn btn-sm">
                <ThreeDots />
              </label>
              <ul
                className=" dropdown-content z-[1] menu p-1 shadow-md bg-white rounded-md w-48"
                tabIndex={0}
              >
                <li>
                  <button onClick={() => handleDeleteFile(file.key)}>Delete</button>
                </li>
                <li>
                  <button onClick={() => handleSetMainFile(file.key)}>Set as main image</button>
                </li>
              </ul>
            </div>
          </div>
        ))}
    </div>

    <div className="mt-3">
      <div>
        <input
          ref={inputRef}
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
        disabled={isUploading || !selectedFile}
        className="btn btn-primary mt-3"
        
      >
        Upload
        {isUploading &&  <ArrowClockwise className='w-4 h-4 animate-spin'/>}
      </button>
    </div>
  </div>
  )
}

export default BrushImageFileSection