import React from "react";
import { FaEye, FaShareAlt } from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";
import { PiBookmarkSimple } from "react-icons/pi";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    rating,
    total_view,
    thumbnail_url,
    details,
    
  } = news;

  return (
    <div className="card bg-base-100 shadow-xl border border-gray-200 mb-6">
      {/* Author Info */}
      <div className="flex justify-between items-center p-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toLocaleDateString("en-GB", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
        <button className="text-gray-500 flex gap-2 hover:text-primary">
            <PiBookmarkSimple size={30} />
          <FaShareAlt size={25} />
        </button>
      </div>

      {/* Title & Image */}
      <div className="p-4">
        <h2 className="font-bold text-lg mb-3">{title}</h2>
        <figure className="mb-4">
          <img
            src={thumbnail_url}
            alt={title}
            className="w-full rounded-xl object-cover"
          />
        </figure>

        {/* Details */}
        <p className="text-gray-700 text-sm">
          {details.slice(0, 200)}...
          <Link to={`/news-details/${id}`} className="text-primary font-medium cursor-pointer hover:underline">
            Read More
          </Link>
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 py-4  border-t border-gray-200">
        <div className="flex items-center text-orange-500">

          {
            Array.from({length: rating.number}).map((_, i) => <AiFillStar key={i}></AiFillStar>)
          }
         
          <span className="ml-1 text-sm font-semibold">{rating.number}</span>
        </div>
        <div className="flex items-center text-gray-500 text-sm">
          <FaEye className="mr-1" /> {total_view}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
