import { useEffect, useState } from "react";
import "./CrudTable.css";
function CrudTable() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [editId, setEditId] = useState(null);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => setUsers(data));
}, []);
    const handleSubmit = () => {
        if(editId) {
            setUsers(
                users.map((user) =>
                user.id === editId
                ? {...user,name,email}
                : user
            )

            );
            setEditId(null);
        }else{
            const newUser = {
                id: users.length + 1,
                name,
                email
            };
            setUsers([...users, newUser]);
        }
        setName("");
        setEmail("");

    };
    const handleEdit = (user) => {
        setName(user.name);
        setEmail(user.email);
        setEditId(user.id);
    };
    const handDelete = (id) => {
        setUsers(users.filter((user) =>
        user.id !==id
    ));
    };
    return(
        <div className="container">
            <h1>CRUD Operation</h1>
            <div className="form">
                <input 
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e)=>
                    setName(e.target.value)}
                    />
                <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e)=>
                    setEmail(e.target.value)}
                    />
                <button onClick={handleSubmit}>
                    {editId ? "Update" : "Add"}
                </button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user)=>(
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <button
                                onClick={() =>
                                    handleEdit(user)}
                                >
                                    Edit
                                </button>
                                <button 
                                onClick={()=>
                                    handDelete(user.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
    }
    export default CrudTable;
