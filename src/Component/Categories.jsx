import React, { use } from 'react';
import { NavLink } from 'react-router';
const categoryPromise = fetch("/categories.json").then((res) => res.json());
const Categories = () => {
    console.log(categoryPromise)
    const categories = use(categoryPromise);
    return (
        <div>
            <h2 className='font-bold'>All categories ({categories.length})</h2>
            <div className='grid grid-cols-1'>
                {
                    categories.map(category => <NavLink key={category.id} className={"btn bg-white border-0 hover:bg-gray-300"}
                        to={`/category/${category.id}`}>{category.name}</NavLink>)
                }
            </div>
        </div>
    );
};
export default Categories;