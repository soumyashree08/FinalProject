import React, { useState } from "react";
import axios from "axios";
import { toast } from 'react-toastify';

const FileUpload = () => {
    const[file,setFile]=useState(null)

    // get the selected file
    const handleFileChange=(e)=>{
        const selectedFile=e.target.files[0]
        console.log(selectedFile)
        setFile(selectedFile)
    }

    // send the file to backend
    const handleSubmit=async(e)=>{
        e.preventDefault();

        if(!file){
            alert("Please select file")
            return;
        }
        const formData=new FormData();
        formData.append("profilepic",file);
        try {
            const {data}=await axios.post("http://localhost:8085/public/upload",formData)
            // const {data}=await axios.post("http://localhost:8085/public/upload",formData)
        console.log(data)
        toast.success("File Uploaded Sucessfully",{position:"top-center"})
        } catch (error) {
            console.log(error)
            toast.error("Filed to upload",{position:"top-center"})
        }
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8 border">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Upload Your File
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Upload a PDF file up to <span className="font-semibold">5 MB</span>
        </p>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            Select PDF File
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full border border-gray-300 rounded-lg p-2 cursor-pointer
            file:mr-4 file:py-2 file:px-4 file:rounded-md
            file:border-0 file:bg-blue-600 file:text-white
            file:cursor-pointer hover:file:bg-blue-700"
          />
        </div>

        <button
        onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Upload File
        </button>
      </div>
    </div>
  );
};

export default FileUpload;