import { Outlet } from "react-router-dom";
import BottomNavigation from "../components/ui/BottomNavigation/BottomNavigation";

export default function MainLayout() {

    return (

        <div className="main-layout">

            <div className="page-content">

                <Outlet />

            </div>

            <BottomNavigation />

        </div>

    );

}