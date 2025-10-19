import { createBrowserRouter } from "react-router";
import Homelayout from "./Layouts/Homelayout";
const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <Homelayout></Homelayout>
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