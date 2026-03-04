import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/board";
import Home from "./Home/home";

const wilayahLoader = async () => {
  const [provincesRes, regenciesRes, districtsRes] = await Promise.all([
    fetch("/data/provinces.json"),
    fetch("/data/regencies.json"),
    fetch("/data/districts.json"),
  ]);

  const provinces = await provincesRes.json();
  const regencies = await regenciesRes.json();
  const districts = await districtsRes.json();

  return {
    provinces,
    regencies,
    districts,
  };
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    loader: wilayahLoader,
    children: [
      {
        path: "/",
        element: <Home />,
      },
    ],
  },
]);

export default router;