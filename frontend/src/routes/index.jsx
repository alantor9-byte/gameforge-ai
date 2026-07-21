import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";
import Settings from "../pages/Settings";


function AppRoutes(){

    return (

        <BrowserRouter>

            <MainLayout>

                <Routes>

                    <Route 
                        path="/" 
                        element={<Home/>}
                    />

                    <Route 
                        path="/dashboard" 
                        element={<Dashboard/>}
                    />

                    <Route 
                        path="/settings" 
                        element={<Settings/>}
                    />

                </Routes>

            </MainLayout>

        </BrowserRouter>

    );

}


export default AppRoutes;