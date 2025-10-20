import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
    
    const {
    id,
    category_id,
    title,
    author,
    thumbnail_url,
    image_url,
    details,
    total_view,
    rating,
    tags,
  } = news;
    return (
        <div className='border border-gray-200 p-5 rounded-lg'>
            <img className='w-full object-cover rounded-lg' src={image_url} alt="" />
            <h2 className='text-2xl text-black font-semibold my-5'>{title}</h2>
            <p className='text-accent'>{details}</p>
            <Link className='btn bg-secondary text-base-100 mt-2' to={`/category/${category_id}`}>
            
            All news in this category </Link>
        </div>
    );
};

export default NewsDetailsCard;