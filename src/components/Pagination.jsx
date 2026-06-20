import { useSearchParams } from "react-router-dom";
import "./Pagination.css";
function Pagination(){
    const users = [
        {id:1,name:"Navitha",email:"navitha@gmail.com",phone:"9876543210",city:"Rajampet",role:"Frontend Developer"},
        {id:2,name:"Joshna",email:"joshna@gmail.com",phone:"9765481230",city:"Kalikiri",role:"Tester"},
        {id:3,name:"priya",email:"priya@gmail.com",phone:"7865432012",city:"Tirupathi",role:"Backend Developer"},
        {id:4,name:"Anjali",email:"anjali@gmail.com",phone:"8765409124",city:"Hyderbad",role:"Data Analyst"},
        {id:5,name:"Divya",email:"divya@gmail.com", phone:"9652634678",city:"Kadapa",role:"Data Science"},
        {id:6,name:"Harika",email:"harika@gmail.com",phone:"9587120982",city:"Chittor",role:"HR"},
        {id:7,name:"Deepthi",email:"deepthi@gmail.com",phone:"8765091234",city:"Kadapa",role:"Data Science"},
        {id:8,name:"Lasya",email:"lasya@gmail.com",phone:"7890654321",city:"Kurnool",role:"Data Science"},
        {id:9,name:"Deekshi",email:"deekshi@gmail.com",phone:"8688890123",city:"Rajamandary",role:"SAP"},
        {id:10,name:"Radha",email:"radha@gmail.com",phone:"9651234087",city:"Kadapa",role:"Data Science"},
        {id:11,name:"Kanchana",email:"kanchana@gmail.com", phone:"9234165788",city:"Bangalore",role:"Python Developer"},
        {id:12,name:"Niharika",email:"niharika@gmail.com",phone:"7331126054",city:"Chennai",role:"Cloud Engineer"},
        {id:13,name:"Vineeth",email:"vineeth@gmail.com",phone:"9673109818",city:"Salem",role:"Service Desk"},
        {id:14,name:"Dileep",email:"dileep@gmail.com",phone:"9977654321",city:"Kerala",role:"AI Engineer"},
        {id:15,name:"Gopal Krishna",email:"gopalkrishna@gmail.com",phone:"9865120945",city:"Tirupathi",role:"Data Science"},
        {id:16,name:"Gayathri",email:"gayathri@gmail.com",phone:"7654321098",city:"Puttur",role:"Full Stack"},
        {id:17,name:"Santhu",email:"santhu@gmail.com",phone:"7650432198",city:"Chennai",role:"Developer"},
        {id:18,name:"Krupa",email:"krupa@gmail.com",phone:"9876432150",city:"Kadapa",role:"Data Science"},
        {id:19,name:"Madhavi",email:"madhavi@gmail.com",phone:"8606432184",city:"Chennai",role:"Tester"},
        {id:20,name:"Lokesh",email:"lokesh@gmail.com",phone:"8106465318",city:"Rajampet",role:"Data Science"},
    
    ];
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const records = 5;
    const start = (page - 1) * records;
    const currentUsers = users.slice(start, start + records);
    const totalPages = Math.ceil(users.length / records);
    return(
        <div className="container">
            <h1>User Pagination</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Role</th>
                    </tr>
                </thead>
                <tbody>
                    {currentUsers.map((user) =>(
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.city}</td>
                            <td>{user.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="buttons">
                <button
                disabled={page === 1}
                onClick={() =>
                setSearchParams({
                    page: page - 1,
                })
                }
                >
                Previous
                </button>
                <span>
                Page {page}
                </span>
                <button
                disabled={
                page === totalPages
                }
                onClick={() =>
                setSearchParams({
                page: page + 1,
                })
                }
                >
                Next
                </button>
            </div>
        </div>
    );
        
}
export default Pagination;