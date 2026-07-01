import { useState } from "react";
import { login } from "../services/auth.service";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();

    const { login: saveAuth } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setError("");

        try {

            const data = await login(formData);

            saveAuth(data.user, data.token);

            navigate("/dashboard");

        } catch (err) {

            setError(
                err.response?.data?.error ||
                "Login failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 flex items-center justify-center">

            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

                <h1 className="text-3xl font-bold text-center mb-6">

                    CareerPilot

                </h1>

                <h2 className="text-xl text-center mb-6">

                    Login

                </h2>

                {error && (

                    <p className="text-red-500 mb-4 text-center">

                        {error}

                    </p>

                )}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input

                        type="email"

                        name="email"

                        placeholder="Email"

                        value={formData.email}

                        onChange={handleChange}

                        className="w-full border rounded-lg px-4 py-3"

                        required

                    />

                    <input

                        type="password"

                        name="password"

                        placeholder="Password"

                        value={formData.password}

                        onChange={handleChange}

                        className="w-full border rounded-lg px-4 py-3"

                        required

                    />

                    <button

                        type="submit"

                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"

                    >

                        {loading ? "Logging in..." : "Login"}

                    </button>

                </form>

                <p className="mt-6 text-center">

                    Don't have an account?

                    <Link

                        to="/register"

                        className="text-blue-600 ml-2"

                    >

                        Register

                    </Link>

                </p>

            </div>

        </div>

    );

};

export default Login;