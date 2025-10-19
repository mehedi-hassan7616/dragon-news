import React from 'react';
import Marquee from 'react-fast-marquee';
const LatestNews = () => {
    return (
        <div className='flex items-center'>
            <p className='text-[] p-4 bg-red-400'> Latest</p>
            <Marquee pauseOnHover={true} speed={60}>
                <p className=''>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolor facilis hic,</p>
            </Marquee>
        </div>
    );
};
export default LatestNews;