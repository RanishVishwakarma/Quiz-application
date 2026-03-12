import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import Quiz from "./Quiz";
import Result from "./Result";
import CreateQuiz from "./CreateQuiz";
import AdminLogin from "./AdminLogin";
import CheckUserExist from "./CheckUserExist";
import AdminRoute from "./AdminRoute"; // ✅ NEW

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },

      { path: "/admin", element: <AdminLogin /> },

      {
        path: "/create",
        element: (
          <AdminRoute>
            <CreateQuiz />
          </AdminRoute>
        ),
      },

      {
        path: "/quiz",
        element: (
          <CheckUserExist>
            <Quiz />
          </CheckUserExist>
        ),
      },

      {
        path: "/result",
        element: (
          <CheckUserExist>
            <Result />
          </CheckUserExist>
        ),
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
