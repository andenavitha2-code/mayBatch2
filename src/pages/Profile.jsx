import { useRef } from "react";
function Profile(){
    const inputRef = useRef();
    function focusInput(){
        inputRef.current.focus();
    }
    return(
        <div>
            <h1>User Profile</h1>
            <h2>Name : Navitha</h2>
            <p>Frontend Developer</p>
            <input
            ref={inputRef}
            type="text"
            placeholder="Update Profile"
            />
            <br /><br />
            <button onClick={focusInput}>
                Edit Profile
            </button>
        </div>
    );
}
export default Profile;