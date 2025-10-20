import React, { useEffect, useState } from "react";
import { Link, useLoaderData, useParams } from "react-router";
import { FaEye, FaStar } from "react-icons/fa";
import Header from "./Header";
import RightAside from "./HomeLayout/RightAside";
import NewsDetailsCard from "./NewsDetailsCard";

const NewsDetails = () => {
    const [news, setNews] = useState({})
    const data = useLoaderData()
    const {id} = useParams()
    console.log(data, id, news);

   useEffect(()=>{
     const filteredNews = data.find(singleNews => singleNews.id == id)
    setNews(filteredNews);
   }, [data, id])
    
    
  return (
    <div>
      <header className="py-5">
        <Header></Header>
      </header>
      <main className="grid grid-cols-12 ">
        <section className="w-11/12 mx-auto col-span-9">
          <h1 className="text-2xl text-black font-semibold">Dragon News</h1>
          <NewsDetailsCard news={news}></NewsDetailsCard>
        </section>
        <aside className="col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
