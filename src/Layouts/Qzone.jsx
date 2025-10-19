import React from 'react';
import swim from "../assets/swimming.png"
const Qzone = () => {
    return (
        <div>
            <h2 className='bg-amber-50'>Qzone</h2>
            <div className='grid grid-cols-1'>
                <img src={swim} alt="affd" />
                <img src="src/assets/class.png" alt="" />
                <img src="src/assets/playground.png" alt="" />
            </div >
        </div >
    );
};
export default Qzone;