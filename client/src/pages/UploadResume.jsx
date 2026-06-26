import {useState} from "react";
import {useNavigate} from "react-router-dom";
import API from "../services/api";
import { toast } from "react-toastify";

function UploadResume(){

const [file,setFile]=useState();

const navigate=useNavigate();

const uploadResume=async()=>{

const formData=new FormData();

formData.append("resume",file);

try {

    const { data } = await API.post(
        "/resume/upload",
        formData
    );

    toast.success("Resume Uploaded Successfully");

    navigate("/result", {
        state: data
    });

} catch (err) {

    toast.error(
        err.response?.data?.message ||
        "Upload Failed"
    );

}

};

return(

<div className="container mx-auto mt-20">

<h1 className="text-3xl mb-8">
Upload Resume
</h1>

<input
type="file"
onChange={(e)=>
setFile(e.target.files[0])}
/>

<button
onClick={uploadResume}
className="bg-blue-600 text-white px-5 py-2 ml-5">

Analyze Resume

</button>

</div>

)

}

export default UploadResume;