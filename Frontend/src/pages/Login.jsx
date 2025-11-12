import { useState } from "react";
import logo from "../assets/favicon.png";
import { Eye, EyeOff } from "lucide-react"; // 👁️ icons (install: npm i lucide-react)
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const { isLoggingIn, login } = useAuthStore()

    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login Data:", formData);
        login(formData)
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f5f8fb]">
            <div className="bg-white shadow-lg rounded-2xl w-[400px] h-[550px] p-10">
                <div className="text-center mb-6">
                    <div className="flex justify-center mb-3">
                        <img src={logo} alt="Logo" className="w-12 h-12" />
                    </div>
                    <h2 className="text-2xl font-semibold text-gray-800">
                        Welcome Back!
                    </h2>
                    <p className="text-sm text-gray-500">
                        Start connecting with friends and family through secure messaging
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <div className="flex items-center border rounded-lg px-3 py-2">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full outline-none text-sm text-gray-700"
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <div className="flex items-center border rounded-lg px-3 py-2">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full outline-none text-sm text-gray-700"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="ml-2 text-gray-500 hover:text-gray-700 focus:outline-none"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-[#0d1321] text-white py-2.5 rounded-lg font-medium hover:bg-[#151c2b] transition-colors duration-200 flex items-center justify-center"
                        disabled={isLoggingIn}
                    >
                        {isLoggingIn && <Loader className="mr-2" />} {/* Loader ke saath margin */}
                        {isLoggingIn ? "Logging in..." : "Login"}
                    </button>


                    {/* Divider */}
                    <div className="flex items-center justify-center my-2">
                        <hr className="flex-grow border-gray-300" />
                    </div>

                    {/* Sign In Link */}
                    <p className="text-center text-sm text-gray-600">
                        Didn't have an account?{" "}
                        <Link
                            to="/signup"
                            className="text-blue-600 font-medium hover:underline"
                        >
                            Sign Up Instead
                        </Link>
                    </p>

                </form>
            </div>
        </div>
    );
};

export default Login;
