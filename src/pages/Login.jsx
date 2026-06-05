
import React, { useState, } from 'react'
import axios from 'axios'
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';
import {
  HiOutlineUser,
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineIdentification,
  HiOutlineAcademicCap,
  HiOutlineArrowLeft,
  HiOutlineCheckCircle,
} from 'react-icons/hi';




const Login = ()=> {

     const [email, setEmail] = useState('')
     const [password, setPassword] = useState('')
     const [error, setError] = useState(null)
     const [showSignUp, setShowSignUp] = useState(false)
     const [signUpSuccess, setSignUpSuccess] = useState(false)
     const {login} = useAuth()
     const navigate = useNavigate()

     // Sign Up form state
     const [signUpData, setSignUpData] = useState({
       name: '',
       email: '',
       password: '',
       confirmPassword: '',
       registrationNo: '',
       university: '',
     })
     const [signUpError, setSignUpError] = useState(null)
     const [signUpLoading, setSignUpLoading] = useState(false)


     const handleSubmit = async (e)=>{
         e.preventDefault();
         setError(null)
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
            if(error.response && error.response.data){
                setError(error.response.data.error)
             } else{
                setError('Server Error');
              }
         }
     }

     const handleSignUpChange = (e) => {
       setSignUpData({ ...signUpData, [e.target.name]: e.target.value })
     }

     const handleSignUpSubmit = async (e) => {
       e.preventDefault()
       setSignUpError(null)

       // Validate
       if (signUpData.password !== signUpData.confirmPassword) {
         setSignUpError('Passwords do not match')
         return
       }
       if (signUpData.password.length < 6) {
         setSignUpError('Password must be at least 6 characters')
         return
       }

       setSignUpLoading(true)
       try {
         const response = await axios.post('http://localhost:3000/api/auth/register', {
           name: signUpData.name,
           email: signUpData.email,
           password: signUpData.password,
           registrationNo: signUpData.registrationNo,
           university: signUpData.university,
         })

         if (response.data.success) {
           setSignUpSuccess(true)
           setSignUpData({ name: '', email: '', password: '', confirmPassword: '', registrationNo: '', university: '' })
         }
       } catch (error) {
         if (error.response && error.response.data) {
           setSignUpError(error.response.data.error)
         } else {
           setSignUpError('Server Error')
         }
       } finally {
         setSignUpLoading(false)
       }
     }
    

    return(
        <div
        className="flex flex-col items-center min-h-screen justify-center
         bg-gradient-to-b from-teal-600 from-50% to-gray-100 to-50% space-y-6 px-4 py-8">

            <h2 className="font-sevillana text-3xl text-white text-center">University Complaint Management System</h2>
           
            {/* Sign Up Success Message */}
            {signUpSuccess ? (
              <div className="border shadow-lg p-8 w-full max-w-md bg-white rounded-2xl animate-fade-in">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <HiOutlineCheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Registration Submitted!</h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Your account is pending admin approval. You will be able to login once the admin approves your registration.
                  </p>
                  <button
                    onClick={() => { setShowSignUp(false); setSignUpSuccess(false); }}
                    className="w-full bg-teal-600 text-white py-2.5 rounded-xl font-semibold hover:bg-teal-700 transition-all"
                  >
                    Back to Login
                  </button>
                </div>
              </div>
            ) : !showSignUp ? (
              /* ===== LOGIN FORM ===== */
              <div className="border shadow-lg p-6 w-full max-w-sm bg-white rounded-2xl">

                <h3 className="text-2xl font-bold mb-4" >Login</h3>
                {error && <p className="text-red-500 text-sm mb-3 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

                {/* on click of submit button it will call handleSubmit function */}
                <form onSubmit= {handleSubmit}>
                <div className="mb-4">

                <label htmlFor="email" className="block text-gray-700 text-sm font-medium mb-1">Email</label>
                <input
                 type="email"
                 className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                 placeholder="Enter Email"
                 onChange={(e) => setEmail(e.target.value)}
                 required
                  ></input>
                </div> 

                 <div className="mb-4">
                <label htmlFor="password" className="block text-gray-700 text-sm font-medium mb-1">Password</label>
                <input
                 type="password"
                 className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                 placeholder="*********"
                 onChange={(e) => setPassword(e.target.value)}
                    required
                 ></input>
                </div> 
                <div className="mb-4 flex items-center justify-between">

                    <label className="inline-flex items-center">
                        <input type="checkbox" className="form-checkbox"></input>
                        <span className="ml-2 text-gray-700 text-sm">Remember Me</span>
                    </label>
                    <a href="#" className="text-teal-600 text-sm">Forgot Password?

                    </a>
                    </div> 
                    <div className="mb-4">
                        <button
                        type="submit"
                        className="w-full bg-teal-600 text-white py-2.5 rounded-xl font-semibold hover:bg-teal-700 transition-all">
                            Login
                        </button>
                        
                        </div>
                        </form>

                        {/* Sign Up Link */}
                        <div className="text-center mt-2 pt-4 border-t border-gray-100">
                          <p className="text-sm text-gray-500">Don't have an account?</p>
                          <button
                            onClick={() => { setShowSignUp(true); setError(null); }}
                            className="mt-2 w-full bg-white text-teal-600 py-2.5 rounded-xl font-semibold border-2 border-teal-600 hover:bg-teal-50 transition-all"
                            id="login-signup-btn"
                          >
                            Sign Up as Student
                          </button>
                        </div>
                </div>
            ) : (
              /* ===== SIGN UP FORM ===== */
              <div className="border shadow-lg p-6 w-full max-w-md bg-white rounded-2xl animate-fade-in">
                {/* Back button */}
                <button
                  onClick={() => { setShowSignUp(false); setSignUpError(null); }}
                  className="flex items-center gap-1 text-sm text-gray-500 hover:text-teal-600 transition-colors mb-4"
                >
                  <HiOutlineArrowLeft className="w-4 h-4" />
                  Back to Login
                </button>

                <h3 className="text-2xl font-bold mb-1">Student Registration</h3>
                <p className="text-sm text-gray-400 mb-5">Fill in the details to register for the portal</p>

                {signUpError && (
                  <p className="text-red-500 text-sm mb-3 bg-red-50 px-3 py-2 rounded-lg">{signUpError}</p>
                )}

                <form onSubmit={handleSignUpSubmit} id="signup-form">
                  {/* Name */}
                  <div className="mb-3">
                    <label className="block text-gray-700 text-sm font-medium mb-1">Full Name</label>
                    <div className="relative">
                      <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={signUpData.name}
                        onChange={handleSignUpChange}
                        className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label className="block text-gray-700 text-sm font-medium mb-1">Email</label>
                    <div className="relative">
                      <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={signUpData.email}
                        onChange={handleSignUpChange}
                        className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>

                  {/* Registration No */}
                  <div className="mb-3">
                    <label className="block text-gray-700 text-sm font-medium mb-1">Registration No</label>
                    <div className="relative">
                      <HiOutlineIdentification className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        name="registrationNo"
                        value={signUpData.registrationNo}
                        onChange={handleSignUpChange}
                        className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                        placeholder="e.g., 2024-CS-0156"
                        required
                      />
                    </div>
                  </div>

                  {/* University */}
                  <div className="mb-3">
                    <label className="block text-gray-700 text-sm font-medium mb-1">University</label>
                    <div className="relative">
                      <HiOutlineAcademicCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        name="university"
                        value={signUpData.university}
                        onChange={handleSignUpChange}
                        className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                        placeholder="Enter your university name"
                        required
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-1">Password</label>
                      <div className="relative">
                        <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="password"
                          name="password"
                          value={signUpData.password}
                          onChange={handleSignUpChange}
                          className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                          placeholder="Min 6 chars"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-1">Confirm Password</label>
                      <div className="relative">
                        <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="password"
                          name="confirmPassword"
                          value={signUpData.confirmPassword}
                          onChange={handleSignUpChange}
                          className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all"
                          placeholder="Confirm"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={signUpLoading}
                    className="w-full bg-teal-600 text-white py-2.5 rounded-xl font-semibold hover:bg-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    id="signup-submit-btn"
                  >
                    {signUpLoading ? 'Submitting...' : 'Submit Registration'}
                  </button>

                  <p className="text-center text-xs text-gray-400 mt-3">
                    Your registration will be reviewed by the admin before activation.
                  </p>
                </form>
              </div>
            )}
                
           
        </div>
                 
    )
}

export default Login