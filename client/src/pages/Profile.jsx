import { useState } from "react";
import API from "../services/api";

function Profile() {

    const [image, setImage] = useState();

    const uploadImage = async () => {

        const formData = new FormData();

        formData.append("image", image);

        await API.post(

            "/user/upload-profile",

            formData

        );

        alert("Image Uploaded");
    };

    return (

        <div className="p-10">

            <h1 className="text-4xl">
                Profile
            </h1>

            <input
                type="file"
                onChange={(e)=>
                    setImage(e.target.files[0])
                }
            />

            <button
                onClick={uploadImage}
                className="bg-blue-600 text-white px-4 py-2 ml-5"
            >

                Upload

            </button>

        </div>

    );
}

export default Profile;