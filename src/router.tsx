import { createBrowserRouter } from "react-router-dom";
import FilterPage, { loader } from "./pages/FilterPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader,
  },
]);

export default router;