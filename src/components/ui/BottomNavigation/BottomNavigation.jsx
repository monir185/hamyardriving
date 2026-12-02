import { NavLink } from "react-router-dom";

import {
    FiHome,
    FiSearch,
    FiUser,
    FiInfo,
} from "react-icons/fi";

import "../../../assets/scss/components/BottomNavigation.scss";

export default function BottomNavigation() {

    const items = [
        {
            title: "خانه",
            icon: <FiHome />,
            to: "/home",
        },

        {
            title: "جستجو",
            icon: <FiSearch />,
            to: "/search",
        },

        {
            title: "پروفایل",
            icon: <FiUser />,
            to: "/profile",
        },

        {
            title: "درباره ما",
            icon: <FiInfo />,
            to: "/about",
        },
    ];

    return (
        <nav className="bottom-nav">

            {items.map((item) => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                        isActive
                            ? "bottom-nav-item active"
                            : "bottom-nav-item"
                    }
                >
                    <span className="icon">
                        {item.icon}
                    </span>

                    <span className="title">
                        {item.title}
                    </span>
                </NavLink>
            ))}

        </nav>
    );
}