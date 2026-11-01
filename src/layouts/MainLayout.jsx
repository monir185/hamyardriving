import { Outlet } from "react-router-dom";
import BottomNavigation from "../components/ui/BottomNavigation/BottomNavigation";
import NoIndex from "../components/NoIndex";

export default function MainLayout() {

    return (

        <div className="main-layout">

            <NoIndex />

            <div className="page-content">

                <Outlet />

            </div>

            <BottomNavigation />

        </div>

    );

}