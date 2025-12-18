import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./layouts/Index";
import Login from "./pages/login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import ProtectedRoute from "./pages/ProtectedRoutes/ProtectedRoutes";
import AuthRoute from "./pages/AuthRoutes/AuthRoutes";
import Setting from "./pages/Dashboard/Setting";
import CreateProfile from "./pages/Dashboard/Profile/CreateProfile";
import UpdateProfile from "./pages/Dashboard/Profile/UpdateProfile";
import CreatedUser from "./pages/Users/CreatedUser";
import LoginUser from "./pages/Users/LoginUser";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />

      <Route
        path="/login"
        element={
          <AuthRoute>
            <Login />
          </AuthRoute>
        }
      />

      <Route
        path="/register"
        element={
          <AuthRoute>
            <Register />
          </AuthRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        {/* ✅ Nested routes */}
        <Route path="profile">
          <Route index element={<CreateProfile />} />
          <Route path="create" element={<CreateProfile />} />
          <Route path="update" element={<UpdateProfile />} />
        </Route>
        <Route path="users">
          <Route index element={<CreatedUser />} />
          <Route path="created_user" element={<CreatedUser />} />
          <Route path="login_user" element={<LoginUser />} />
        </Route>

        <Route path="settings" element={<Setting />} />
      </Route>
    </Routes>
  );
}

export default App;
