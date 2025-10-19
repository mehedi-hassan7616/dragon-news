import { createBrowserRouter } from "react-router";
import Homelayout from "./Layouts/Homelayout";
import Home from "./pages/Home";
import CategoryNews from "./pages/CategoryNews"
const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <Homelayout></Homelayout>,
            children: [
                {
                    path: "/",
                    element: <Home></Home>,
                },
                {
                    path: "/category/:id",
                    element: <CategoryNews></CategoryNews>,
                    loader: () => fetch("/news.json"),
                },
            ]
        },
        {
            path: '/auth',
            element: <h2>Authentication</h2>
        },
        {
            path: '/news',
            element: <h2>news</h2>
        },
        {
            path: '/*',
            element: <h2>error404</h2>
        },
    ]
);
export default router;