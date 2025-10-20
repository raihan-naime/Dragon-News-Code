import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import CategoryNews from "../Pages/CategoryNews";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../Layouts/AuthLayout";
import Profile from "../Components/Test/Profile";
import Editorial from "../Components/Test/Editorial";
import PrivateRouter from "./PrivateRouter";
import About from "../Components/Test/About";
import Career from "../Components/Test/Career";
import NewsDetails from "../Components/NewsDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "category/:id",
        Component: CategoryNews,
        loader: () => fetch("/news.json"),
      },
      {
        path: "/profile",
        element: (
          <PrivateRouter>
            <Profile></Profile>
          </PrivateRouter>
        ),
      },
      {
        path: "/editorial",
        element: (
          <PrivateRouter>
            {" "}
            <Editorial></Editorial>{" "}
          </PrivateRouter>
        ),
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "career",
        Component: Career,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: "/news-details/:id",
    loader: () => fetch('/news.json'),
    element: <PrivateRouter><NewsDetails></NewsDetails></PrivateRouter>,
  },
  {
    path: "/profile",
    element: <h2>profile</h2>,
  },
  {
    path: "/*",
    element: <h2>Error 404</h2>,
  },
]);

export default router;
