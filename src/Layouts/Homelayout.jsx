import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Component/Header';
import LatestNews from '../Component/LatestNews';
import Navbar from '../Component/Navbar';
import LeftAside from './LeftAside';
import RightAside from './RightAside';
import Home from '../pages/Home';
import CategoryNews from '../pages/CategoryNews';
const Homelayout = () => {
    return (
        <div>
            <header>
                <Header ></Header>
                <section className='w-11/12 mx-auto my-3'>
                    <LatestNews></LatestNews>
                </section>
                <nav className='w-11/12 mx-auto my-3'>
                    <Navbar></Navbar>
                </nav>
            </header>
            <main className='grid md:grid-cols-4  w-11/12 mx-auto my-5 gap-4'>
                <aside>
                    <LeftAside></LeftAside>
                </aside>
                <section className='main col col-span-2'>
                    <Outlet></Outlet>
                </section>
                <aside>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};
export default Homelayout;