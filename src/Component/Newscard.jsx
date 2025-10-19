import React from 'react';
import { MdOutlineBookmarkBorder } from "react-icons/md";
import { FaEye, FaStar } from "react-icons/fa";
import { CiShare2 } from "react-icons/ci";
import { MdVerified } from "react-icons/md";
const Newscard = ({ news }) => {
    return (
        <div className="card bg-base-100 shadow-xl border my-4">
            {/* Thumbnail */}
            <div className='p-4 flex justify-between bg-gray-200'>
                <div><p className="font-medium">{news.author?.name}</p>
                    <p className="text-sm text-gray-500">
                        {new Date(news.author?.published_date).toLocaleDateString("en-GB")}
                    </p></div>
                <div className='flex p-3 gap-4'><CiShare2 /><MdOutlineBookmarkBorder /></div>
            </div>
            <figure>
                <img
                    src={news.thumbnail_url}
                    alt={news.title}
                    className="w-full h-64 object-cover"
                />
            </figure>
            {/* Body */}
            <div className="card-body">
                {/*  */}
                <h2 className="card- text-lg font-bold">{ }</h2>
                {/* Author & Publish info */}
                <div className="flex items-center gap-3 my-2">
                    {/* <img
                    // src={news.author?.img}
                    alt={news.author?.name}
                    className="w-10 h-10 rounded-full"
                /> */}
                </div>
                {/* Rating and views */}
                <div className="flex justify-between items-center my-2 text-sm">
                    <div className="flex items-center gap-1 text-yellow-500">
                        <FaStar /> <span>{news.rating?.number} / 5</span>
                        {news.rating?.badge === "trending" && (
                            <span className="badge badge-warning badge-sm ml-2">🔥 Trending</span>
                        )}
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                        <FaEye /> <span>{news.total_view}</span>
                    </div>
                </div>
                {/* Details */}
                <p className="text-gray-700">
                    {news.details.length > 200 ? news.details.slice(0, 200) + "..." : news.details}
                </p>
                {/* Read More */}
                <div className="card-actions justify-end mt-4">
                    <button className="btn btn-outline btn-primary btn-sm">
                        Read More
                    </button>
                </div>
            </div>
        </div>
    );
};
export default Newscard;