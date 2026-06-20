import React, { useReducer } from "react";
const initialState = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dob: "",
    address: "",
    city: "",
    country: "",
};
function reducer(state, action) {
    switch(action.type){
        case "INPUT":
            return{
                ...state,
                [action.field]: action.value
            };
        case "RESET":
            return initialState;
        default:
            return state;
    }
}
export default function FormReducer() {
    const [form, dispatch]=useReducer(reducer, initialState);
    const handleChange = (e) => {
        dispatch({
            type: "INPUT",
            field: e.target.name,
            value: e.target.value
        });
    };
    const validate = () => {
        if(!form.firstName)
            return alert("First Name Required");
        if(!form.lastName)
            return alert("Last Name Required");
        if(!form.email.includes("@"))
            return alert("Enter Valid Email");
        if(form.phone.length !==10)
            return alert("Phone Number must be 10 digits");
        if(form.password.length < 6)
            return alert("Password minimum 6 Characters");
        if(form.password !== form.confirmPassword)
            return alert("Password mismatch");
        if(!form.address)
            return alert("Address Required");
        return true;
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if(validate()){
            alert("Form Submitted");
            dispatch({
                type: "RESET"
            });
        }
    };
    return(
        <div className="container">
            <h1>Registration Form</h1>
            <form onSubmit={handleSubmit}>
                <input
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}/>
                <input
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}/>
                <input
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}/>
                <input
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}/>
                <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}/>
                <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}/>
                <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}/>
                <input
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}/>
                <input
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}/>
                <input
                name="country"
                placeholder="Country"
                value={form.country}
                onChange={handleChange}/>
                <button type="submit">
                    Submit
                </button>
            </form>
        </div>
    );
    
}