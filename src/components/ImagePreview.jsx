import{useRef, useState} from "react";
function ImagePreview(){
    const inputRef = useRef(null);
    const [image, setImage] = useState("");
    const handleUpload = () => {
        const file = inputRef.current.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setImage(imageUrl);
        }
    };
    return(
        <div className="container">
            <h1>Image Upload</h1>
            <div className="image-box">
                {image ? (
                    <img src={image} alt="Preview" />
                ) :(
                    <p>No Image Selected</p>
                )}
            </div>
            <input
            type="file"
            ref={inputRef}
            accept="image/*"
            onChange={handleUpload}
            />
        </div>
    );
}
export default ImagePreview;