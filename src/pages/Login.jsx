
import React, { useState, } from 'react'
import axios from 'axios'
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';




const Login = ()=> {

     const [email, setEmail] = useState('')
     const [password, setPassword] = useState('')
     const [error, setError] = useState(null)
     const {login} = useAuth()
     const navigate = useNavigate()


     const handleSubmit = async (e)=>{
         e.preventDefault();
         try{
            const response = await axios.post('http://localhost:3000/api/auth/login', 
                {email, password}
            );
            if(response.data.success){
               login(response.data.user)
               localStorage.setItem('token', response.data.token)

               if(response.data.user.role === 'admin'){
                navigate('/admin-dashboard')
               }else{
                navigate('/student-dashboard')
               }
               


            }

         }  catch(error){
            if(error.response && !error.response.data.success){
                setError(error.response.data.error)
             } else{
                setError('server Error');
              }
         }
     }
    

    return(
        <div
        className="flex flex-col items-center h-screen justify-center
         bg-gradient-to-b from-teal-600 from-50% to-gray-100 to-50% space-y-6 ">

            <h2 className="font-sevillana text-3xl text-white">University Compliant Management System</h2>
           
                <div className="boarder shadow p-6 w-80 bg-white">

                <h3 className="text-2xl font-bold mb-4" >Login</h3>
                {error && <p className="text-red-500">{error}</p>}

                {/* on click of submit button it will call handleSubmit function */}
                <form onSubmit= {handleSubmit}>
                <div className="mb-4">

                <label htmlFor="email" className="block text-gray-700">Email</label>
                <input
                 type="email"
                 className="w-full px-3 py-2 border"
                 placeholder="Enter Email"
                 onChange={(e) => setEmail(e.target.value)}
                 required
                  ></input>
                </div> 

                 <div className="mb-4">
                <label htmlFor="password" className="block text-gray-700">Password</label>
                <input
                 type="password"
                 className="w-full px-3 py-2 border"
                 placeholder="*********"
                 onChange={(e) => setPassword(e.target.value)}
                    required
                 ></input>
                </div> 
                <div className="mb-4 flex items-center justify-between">

                    <label className="inline-flex items-center">
                        <input type="checkbox" className="form-checkbox"></input>
                        <span className="ml-2 text-gray-700">Remember Me</span>
                    </label>
                    <a href="#" className="text-teal-600">Forgot Password?

                    </a>
                    </div> 
                    <div className="mb-4">
                        <button
                        type="submit"
                        className="w-full bg-teal-600 text-white py-2">
                            Login
                        </button>
                        
                        </div>
                        </form> </div>
                
           
        </div>
                 
    )
}

export default Login