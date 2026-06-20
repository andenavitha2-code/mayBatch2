import {useParams} from "react-router-dom";
import users from "./Users";
function UserDetails(){
    const {id} = useParams();
    const user = users.find(
    (user) => user.id === parseInt(id)
    );
    if(!user){
        return<h2>User Not Found</h2>
    }
    return(
        <div className="box">
            <h2>User Details</h2>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Address: {user.address}</p>
            <p>City: {user.city}</p>
        </div>
    );
}
export default UserDetails;