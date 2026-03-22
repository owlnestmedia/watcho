import axios from "axios";
import { useSubmit } from "react-router-dom";



const API=axios.create({

    
    baseURL:"http://localhost/wp-json/wc/v3",
    auth:{
        username:import.meta.env.VITE_WC_KEY,
        password:import.meta.env.VITE_WC_SECRET
        
    }
});

API.get("/products").then(res => console.log(res.data));


export default API