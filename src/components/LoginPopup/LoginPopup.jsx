import React, { useContext, useState } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../Context/StoreContext';
import axios from "axios";

const LoginPopup = ({ setShowLogin }) => {

    const { url, setToken, loadCartData } = useContext(StoreContext); // ✅ loadCartData added
    const [currState, setCurrState] = useState("Login");
    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData((prevData) => ({ ...prevData, [name]: value }));
    };

    const onLogin = async (event) => {
        event.preventDefault();
        try {
            let new_url = url;
            if (currState === "Login") {
                new_url += "/api/user/login";
            } else {
                new_url += "/api/user/register";
            }

            const response = await axios.post(new_url, data);

            if (response.data.success) {
                const token = response.data.token;
                setToken(token);
                localStorage.setItem("token", token);

                // ✅ Load cart data after login
                await loadCartData(token);

                setShowLogin(false);
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error("Login error:", error);
            alert("Something went wrong. Please try again.");
        }
    };

    return (
        <div className='login-popup'>
            <form onSubmit={onLogin} className="login-popup-container">
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="close" />
                </div>

                <div className="login-popup-inputs">
                    {currState === "Sign Up" && (
                        <input
                            name='name'
                            onChange={onChangeHandler}
                            value={data.name}
                            type="text"
                            placeholder='Your name'
                            required
                        />
                    )}
                    <input
                        name='email'
                        onChange={onChangeHandler}
                        value={data.email}
                        type="email"
                        placeholder='Your email'
                        required
                    />
                    <input
                        name='password'
                        onChange={onChangeHandler}
                        value={data.password}
                        type="password"
                        placeholder='Password'
                        required
                    />
                </div>

                <button type='submit'>
                    {currState === "Sign Up" ? "Create account" : "Login"}
                </button>

                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By continuing, I agree to the terms of use & privacy policy.</p>
                </div>

                <div className="login-popup-footer">
                    <p>
                        {currState === "Login" ? "Don't have an account?" : "Already have an account?"}
                        <span
                            onClick={() =>
                                setCurrState(currState === "Login" ? "Sign Up" : "Login")
                            }
                        >
                            {currState === "Login" ? " Sign Up" : " Login"}
                        </span>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default LoginPopup;
