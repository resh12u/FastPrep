import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import DSA from "./pages/DSA";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Companies from "./pages/Companies";
import CompanyDetail from "./pages/CompanyDetail";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dsa" element={<DSA />} />
              </Routes>
            </Layout>
          }
        />

        <Route path="/companies" element={<Companies />} />
<Route path="/company/:id" element={<CompanyDetail />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;