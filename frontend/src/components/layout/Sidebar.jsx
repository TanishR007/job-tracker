import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {

    const location = useLocation();

    const menu = [

        {
            name: "Dashboard",
            path: "/dashboard"
        },

        {
            name: "Applications",
            path: "/applications"
        },

        {
            name: "Analytics",
            path: "/analytics"
        },

        {
            name: "Resume Match",
            path: "/resume-match"
        },

        {
            name: "Kanban",
            path: "/kanban"
        }

    ];

    return (

        <div className="w-64 bg-white shadow-lg">

            <div className="text-2xl font-bold p-6">

                CareerPilot

            </div>

            <nav className="mt-8">

                {

                    menu.map((item) => (

                        <Link

                            key={item.path}

                            to={item.path}

                            className={`block px-6 py-3 transition

                            ${location.pathname === item.path

                                ? "bg-blue-600 text-white"

                                : "hover:bg-gray-100"

                                }`}

                        >

                            {item.name}

                        </Link>

                    ))

                }

            </nav>

        </div>

    );

};

export default Sidebar;