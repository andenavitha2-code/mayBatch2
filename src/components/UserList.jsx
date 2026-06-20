import { Link } from "react-router-dom";
import users from "./Users";
function UserList(){
    return(
        <div className="box">
            <h1>User List</h1>
            {users.map((user) =>(
                <div key={user.id}>
                    <Link to={`/user/${user.id}`}>
                    {user.name}
                    </Link>
                    </div>
            ))}
        </div>
    );
}
export default UserList;