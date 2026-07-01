import { useState } from "react";
import { register } from "../services/auth.service";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {

    const navigate = useNavigate();

    const { login: saveAuth } = useAuth();

    const [formData, setFormData] = useState({

        name: "",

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

            const data = await register(formData);

            saveAuth(data.user, data.token);

            navigate("/dashboard");

        } catch (err) {

            setError(

                err.response?.data?.error ||

                "Registration failed"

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

                    Register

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

                        type="text"

                        name="name"

                        placeholder="Name"

                        value={formData.name}

                        onChange={handleChange}

                        className="w-full border rounded-lg px-4 py-3"

                        required

                    />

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

                        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"

                    >

                        {loading ? "Creating Account..." : "Register"}

                    </button>

                </form>

                <p className="mt-6 text-center">

                    Already have an account?

                    <Link

                        to="/login"

                        className="text-blue-600 ml-2"

                    >

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

};

export default Register;