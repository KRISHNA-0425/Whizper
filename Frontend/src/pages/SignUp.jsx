import { useState } from "react";
import { Link } from "react-router-dom";
import {
    AiOutlineUser,
    AiOutlineMail,
    AiOutlineLock,
    AiOutlineEye,
    AiOutlineEyeInvisible,
} from "react-icons/ai";
import logo from "../assets/favicon.png";
import { useAuthStore } from "../store/useAuthStore";

const SignUp = () => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);

    const { signup, isSigningUp } = useAuthStore();

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        signup(formData);
    };

    return (
        <div className="h-screen overflow-hidden flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 p-4">
            <div className="w-full max-w-[400px] bg-white shadow-lg rounded-2xl p-8">
                {/* Logo + Title */}
                <div className="flex flex-col items-center mb-6">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl mb-3 text-xl font-semibold">
                        <img src={logo} alt="Whizper Logo" />
                    </div>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-1">
                        Join Whizper
                    </h2>
                    <p className="text-gray-500 text-sm text-center">
                        Start connecting with friends and family through secure messaging
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                        </label>
                        <div className="flex items-center border rounded-lg px-3 py-2 bg-white focus-within:ring-2 focus-within:ring-blue-500 transition">
                            <AiOutlineUser className="text-gray-400 mr-2" />
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={(e) =>
                                    setFormData({ ...formData, fullName: e.target.value })
                                }
                                className="w-full outline-none text-gray-700 bg-transparent"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                        </label>
                        <div className="flex items-center border rounded-lg px-3 py-2 bg-white focus-within:ring-2 focus-within:ring-blue-500 transition">
                            <AiOutlineMail className="text-gray-400 mr-2" />
                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({ ...formData, email: e.target.value })
                                }
                                className="w-full outline-none text-gray-700 bg-transparent"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <div className="flex items-center border rounded-lg px-3 py-2 bg-white focus-within:ring-2 focus-within:ring-blue-500 transition">
                            <AiOutlineLock className="text-gray-400 mr-2" />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Create a strong password"
                                value={formData.password}
                                onChange={(e) =>
                                    setFormData({ ...formData, password: e.target.value })
                                }
                                className="w-full outline-none text-gray-700 focus:bg-transparent"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-gray-500 hover:text-gray-700 ml-2 focus:outline-none "
                            >
                                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 transition disabled:opacity-60"
                        disabled={isSigningUp}
                    >
                        {isSigningUp ? "Signing up..." : "Create account"}
                    </button>

                    {/* Divider */}
                    <div className="flex items-center justify-center my-2">
                        <hr className="flex-grow border-gray-300" />
                    </div>

                    {/* Sign In Link */}
                    <p className="text-center text-sm text-gray-600">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-blue-600 font-medium hover:underline"
                        >
                            login In Instead
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default SignUp;
