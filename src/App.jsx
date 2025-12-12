import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import AuthLayout from "./shared/components/AuthLayout/AuthLayout";
import Login from "./AuthModule/components/Login/Login";
import Register from "./AuthModule/components/Register/Register";
import ForgetPass from "./AuthModule/components/ForgetPass/ForgetPass";
import ResetPass from "./AuthModule/components/ResetPass/ResetPass";
import VerifyAccount from "./AuthModule/components/VerifyAccount/VerifyAccount";
import MasterLayout from "./shared/components/MasterLayout/MasterLayout";
import UsersList from "./UsersModule/components/UsersList/UsersList";
import RecipesList from "./RecipeModule/components/RecipesList/RecipesList";
import RecipeData from "./RecipeModule/components/RecipeData/RecipeData";
import CategoryData from "./CategoriesModule/components/CategoryData/CategoryData";
import NotFound from "./shared/components/NotFound/NotFound";
import CategoriesList from "./CategoriesModule/components/CategoriesList/CategoriesList";
import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

function App() {
  const routes = createBrowserRouter([
    {
      path: "",
      element: <AuthLayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Login /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "forget-pass", element: <ForgetPass /> },
        { path: "reset-pass", element: <ResetPass /> },
        {
          path: "verify-account",
          element: <VerifyAccount />,
        },
      ],
    },
    {
      path: "dashboard",
      element: <MasterLayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <UsersList /> },
        { path: "recipes", element: <RecipesList /> },
        { path: "recipe-data", element: <RecipeData /> },
        { path: "categories", element: <CategoriesList /> },
        { path: "category-data", element: <CategoryData /> },
        { path: "users", element: <UsersList /> },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={routes} />
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;
