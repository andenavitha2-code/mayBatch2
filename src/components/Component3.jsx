import { useContext, useState } from "react";
import { ThemeContext } from "../App";
function Component3() {
    const {theme, toggleTheme } = useContext(ThemeContext);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [errors,setErrors] = useState({});
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };
    const validate = () => {
        let newErrors = {};
        if(!form.name)
            newErrors.name = "Name Required";
        if(!form.email.includes("@"))
            newErrors.email = "Enter Valid Email";
        if(form.password.length < 6)
            newErrors.password = "Minimum 6 Characters";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = (e) =>{
        e.preventDefault();
        if(validate()){
            alert("Form Submitted");
        }
    };
    return(
        <div className="container">
            <button onClick={toggleTheme}>
                {theme === "light" ? "Dark Theme" : "Light Theme"}
            </button>
            <form onSubmit={handleSubmit}>
                <input 
                name="name"
                placeholder="Name"
                onChange={handleChange}/>
                <p>{errors.name}</p>

                <input
                name="email"
                placeholder="Email"
                onChange={handleChange}/>
                <p>{errors.email}</p>

                <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}/>
                <p>{errors.password}</p>
                <button type = "submit">
                    Submit
                </button>
            </form>
        </div>
    );
    
}
export default Component3;