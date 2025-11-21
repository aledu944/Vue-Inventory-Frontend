import axios from "axios";



export const uploadProductImage = async (image: File) => {
    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", 'vue-inventory');

    const { data } = await axios.post("https://api.cloudinary.com/v1_1/mattiasduarte/image/upload", formData); 

    return data.secure_url;
}