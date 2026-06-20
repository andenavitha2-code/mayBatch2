import { useState } from "react";
function Contact(){
    const [form, setForm] = useState({
        name:"",
        email:""
    });
    const [message, setMessage] = useState("");
    function handleChange(e){
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }
    function handleSubmit(e){
        e.preventDefault();
    if(form.name==="" || form.email===""){
    setMessage("please fill all fields");
    }
    else{
        setMessage("Form Submitted Successfully");
    }
    }
    return(
        <div>
            <h1>Contact Page</h1>
            <form onSubmit={handleSubmit}>
                <input
                type="text"
                name="name"
                placeholder="Enter Name"
                onChange={handleChange}
                />
                <br /><br />
                <input 
                type="email"
                name="email"
                placeholder="Enter Email"
                onChange={handleChange}
                />
                <br /><br />
                <button type="submit">
                    Submit
                </button>
            </form>
            <h3>{message}</h3>
        </div>
    );
}
export default Contact;