import { useAuth } from "../../hooks/useAuth";

const Navbar = () => {

    const { user, logout } = useAuth();

    return (

        <div className="bg-white shadow px-8 py-4 flex justify-between">

            <h1 className="text-2xl font-semibold">

                Dashboard

            </h1>

            <div className="flex items-center gap-5">

                <span>

                    {user?.name}

                </span>

                <button

                    onClick={logout}

                    className="bg-red-500 px-4 py-2 rounded text-white"

                >

                    Logout

                </button>

            </div>

        </div>

    );

};

export default Navbar;