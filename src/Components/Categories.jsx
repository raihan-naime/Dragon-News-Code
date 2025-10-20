import React, { use } from "react";
import { NavLink } from "react-router";

const categoriesPromise = fetch("/categories.json").then((res) => res.json());

const Categories = () => {
  const categories = use(categoriesPromise);
  // console.log(categories);

  return (
    <div>
      <h2 className="text-2xl font-bold">
        All Categories ({categories.length})
      </h2>
      <div className="flex flex-col mt-5 gap-3">
        {categories.map((category) => (
          <NavLink
            key={category.id}
            className={"btn bg-base-100 border-none hover:bg-base-200 font-semibold text-accent"}
            to={`/category/${category.id}`}
          >
            {category?.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
