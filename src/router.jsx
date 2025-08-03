import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import StudentId from "./Pages/StudentId";



const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        // path: "/",
        index: true,
        element: <Home />,
      },
      {
        path: '/about',
        element: <About/>
      }, 
      {
        path: "/contact",
        element: <Contact />
      },
      {
        path: "/student",
        children: [
          {
            index: true,
            element: "Hello STudent",
          },
          {
            path: "details",
            element: "students details",
          },
          {
            path: ":id",
            element: <StudentId/>,
          }
        ]
      }
    ]
  },
]);

export default router;