import {useState} from "react";
function FormValidation() {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        dob: "",
        address: "",
        city: "",
        country: ""
    });
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };
    const validate = () => {
        let newErrors = {};
        if(!form.firstName)
            newErrors.firstName = "First Name Required";
        if(!form.lastName)
            newErrors.lastName = "Last Name Requires";
        if(!form.email.includes("@"))
            newErrors.email = "Enter Valid Email";
        if(form.phone.length !== 10)
            newErrors.phone = "Phone must be 10 digits";
        if(form.password.length < 6)
            newErrors.password = "Password minimum 6 characters";
        if(form.password !== form.confirmPassword)
            newErrors.confirmPassword = "Password not matching";
        if(!form.dob)
            newErrors.dob = "Date of birth Required";
        if(form.address.length < 5)
            newErrors.address = " Address Minimum 5 characters";
        if(!form.city)
            newErrors.city = "City Required";
        if(!form.country)
            newErrors.country  = "Country Required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            alert("Form Submitted Successfully");
        }
    };
    return (
    <div className="container">
        <h1>Registration Form</h1>
        <form onSubmit = {handleSubmit}>
            <input 
            name="firstName"
            placeholder="First Name"
            onChange={handleChange}/>
            <p>{errors.firstName}</p>

            <input 
            name="lastName"
            placeholder="Last Name"
            onChange={handleChange}/>
            <p>{errors.lastName}</p>

            <input 
            name="email"
            placeholder="Email"
            onChange={handleChange}/>
            <p>{errors.email}</p>

            <input 
            name="phone"
            placeholder="Phone number"
            onChange={handleChange}/>
            <p>{errors.phone}</p>

            <input 
            type="password" name="password"
            placeholder="Password"
            onChange={handleChange}/>
            <p>{errors.password}</p>

            <input 
            type="password" name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}/>
            <p>{errors.confirmPassword}</p>

            <input 
            type="date" name="dob"
            onChange={handleChange}/>
            <p>{errors.dob}</p>

            <input 
            name="address"
            placeholder="Address"
            onChange={handleChange}/>
            <p>{errors.address}</p>

            <input
            name="city"
            placeholder="City"
            onChange={handleChange}/>
            <p>{errors.city}</p>

            <input
            name="country"
            placeholder="Country"
            onChange={handleChange}/>
            <p>{errors.country}</p>

            <button type="submit">
                Submit
            </button>
        </form>
      
    </div>
  );
}
export default FormValidation;
