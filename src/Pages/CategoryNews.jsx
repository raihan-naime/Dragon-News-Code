import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../Components/NewsCard";

const CategoryNews = () => {
  const [categoryNews, setCategoryNews] = useState([]);
  const { id } = useParams();
  const data = useLoaderData();
    // console.log(data, id);
    // console.log(categoryNews);
    

  useEffect(() => {
    if (id == "0") {
      setCategoryNews(data);
      return;
    } else if (id == "1") {
      const filteredData = data.filter(
        (news) => news.others.is_today_pick == true
      );
      setCategoryNews(filteredData);
    }else{
        const filteredData = data.filter(
        (news) => news.category_id == id
      );
      setCategoryNews(filteredData);
    }
  }, [data, id]);

  return <div>
    <h2 className="font-semibold text-2xl mb-5">
        Total <span className="text-secondary">{categoryNews.length}</span> News Found
    </h2>

    <div>
        {
            categoryNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
        }
    </div>
  </div>;
};

export default CategoryNews;
