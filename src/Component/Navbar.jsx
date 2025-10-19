import React from 'react';
import { NavLink } from 'react-router';
// import user from "src/assets/user.png"
const Navbar = () => {
    return (
        <div className="flex justify-between">
            <div className="flex justify-between"></div>
            <div className="nav flex gap-5">
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className="flex gap-4 login bg-black text-white">
                <img src='src/assets/user.png' alt="" />
                <button>Login</button>
            </div>
        </div>
    );
};
export default Navbar;