import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const AdminLogin = () => {
    const [form, setForm] = useState({email:'', password:''});
    const navigate = useNavigate()
//Handle input change 
const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
};

//Handle form submit
const handleSubmit = async (e) => {
    e.preventDefault();

    try{
        //send login data to backend
        const res = await axios.post('http://localhost:8000/api/admin/login',form);

        // if login successful (backend sends token)
        if (res.data.token) {
            //store token for later use 
            localStorage.setItem('adminToken', res.data.token);

            alert(res.data.message); // "Login succesfull"
            navigate('/admin/addProduct'); // Go to admin page
        }
   } catch (err) {
    // Handle invalid crendentials or other errors
    const msg = err.response?.data?.message || 'Login failed';
    alert(msg);
    console.error(err);
   }
};

return (
    <form onSubmit={handleSubmit}>
        <h2>Admin Login</h2>

        <input
        type="email"
        name="email"
        placeholder="Admin Email"
        value={form.email}
        onChange={handleChange}
        required
        />
        <input  
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
        />

        <button type="submit">Login</button> 
        </form>
);
};
export default AdminLogin;