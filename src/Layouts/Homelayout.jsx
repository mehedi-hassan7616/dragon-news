import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Component/Header';
const Homelayout = () => {
    return (
        <div>
            <header>
                <Header></Header>
            </header>
            <main>
                <section className='left_nav'></section>
                <section className='main_nav'>
                    <Outlet></Outlet>
                </section>
                <section className='right-nav'></section>
            </main>
        </div>
    );
};
export default Homelayout;