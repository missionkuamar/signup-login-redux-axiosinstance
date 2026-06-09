import React, { useState } from 'react'
import { Link } from "react-router-dom"
import { login, } from '../slice/authslice'
import { useDispatch } from 'react-redux'
const Login = () => {
    const [input, setInput] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    })

    const dispatch = useDispatch();
    const handleSubmit = (e) => {
        e.preventDefault();
        if ( !input.email || !input.password) {
            alert('Please fill all the fields');
            return;
        }
        // if (input.password !== input.confirmPassword) {
        //     alert('password does not match');
        //     return;
        // }
        dispatch(login({
            
            email: input.email,
            password: input.password,
        }))
        console.log(input);
    }
    return (
        <div className="flex justify-center items-center min-h-screen">
            <form className="bg-gray-100 p-4 shadow-md w-[350px] flex flex-col gap-4 items-center justify-center" onSubmit={handleSubmit}>
                <div>
                    <h1 className='text-center font-bold text-xl'>LOGO</h1>
                    <p className="text-sm text-center">Login to see photos & videos from your friends</p>
                </div>
                {/* <div className="flex flex-col gap-2 ml-5 ">
                    <label className="font-bold">Username</label>
                    <input type="text"
                        name="username"
                        className="focus:ring-2
        focus:ring-blue-400
        focus:outline-none
        border
        border-gray-400
        rounded-md
        py-1
        px-
        w-[250px]"
                        value={input.username}
                        onChange={(e) => setInput({
                            ...input, [e.target.name]: e.target.value,
                        })}
                    />
                </div> */}

                <div className="flex flex-col gap-2 ml-5 ">
                    <label className="font-bold">Email</label>
                    <input type="email"
                        name="email"
                        className="focus:ring-2
        focus:ring-blue-400
        focus:outline-none
        border
        border-gray-400
        rounded-md
        py-1
        px-
        w-[250px]"
                        value={input.email}
                        onChange={(e) => setInput({
                            ...input, [e.target.name]: e.target.value,
                        })}
                    />
                </div>

                <div className="flex flex-col gap-2 ml-5 ">
                    <label className="font-bold">Password</label>
                    <input type="password"
                        name="password"
                        className="focus:ring-2
        focus:ring-blue-400
        focus:outline-none
        border
        border-gray-400
        rounded-md
        py-1
        px-
        w-[250px]"
                        value={input.password}
                        onChange={(e) => setInput({
                            ...input,
                            [e.target.name]: e.target.value
                        })}
                    />
                </div>

                {/* <div className="flex flex-col gap-2 ml-5 ">
                    <label className="font-bold">Confirm Password</label>
                    <input type="password"
                        name="confirmPassword"
                        className="focus:ring-2
        focus:ring-blue-400
        focus:outline-none
        border
        border-gray-400
        rounded-md
        py-1
        px-
        w-[250px]"
                        value={input.confirmPassword}
                        onChange={(e) => setInput({
                            ...input,
                            [e.target.name]: e.target.value
                        })}
                    />
                </div> */}
                <button type='submit' className="bg-blue-500 text-white py-2 px-4 rounded">Singup</button>
                <span>Already have an account? <Link to='/singup' className='hover:text-blue-500 hover:underline'>Signup</Link></span>
            </form>
        </div>
    )
}

export default Login
