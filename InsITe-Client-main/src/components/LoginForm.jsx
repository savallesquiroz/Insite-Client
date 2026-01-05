import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function LoginForm() {
    const { login } = useAuth();
    const [form, setForm] = useState({ email: "", password: ""});
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    // Handle any changes in the Login Form
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Handle the submission of the Login Form
    const handleSubmit = async(e) => {
        e.preventDefault();

        if(!validateForm()) return;

        setIsLoading(true);
        setErrors({});

        try {
            await login(form);
        } catch(err) {
            setErrors({ general: err.message });
        } finally {
            setIsLoading(false);
        }
    };

    // Validate the Login Form
    const validateForm = () => {
        const newErrors = {};

        if (!form.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(form.email)) {  // <-- use form.email
            newErrors.email = 'Please enter a valid email address';
        }

        if (!form.password.trim()) {
            newErrors.password = 'Password is required';
        } else if (form.password.length < 6) {  // <-- use form.password
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; // <-- check length
    }

    // Return the HTML for the Login Form
    return(
        <div className="min-h-screen w-full flex items-center justify-center bg-background">
            <div className="max-w-md mx-auto mt-10 p-6 bg-platform text-foreground shadow-md rounded-md">
                <h2 className="text-2xl font-semibold mb-6 text-center">Sign In to InsITe</h2>

                {errors.general && (
                    <p className="text-error text-sm mb-4 text-center">
                    {errors.general}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-1">
                            Email Address
                        </label>
                        <input 
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Email"
                            className="text-gray-900 w-full mb-2 p-2 border border-muted rounded"
                            required
                        />
                        {errors.email && (
                            <p className="text-error text-xs mt-1">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium mb-1">
                            Password
                        </label>
                        <input 
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Password"
                            className="text-gray-900 w-full mb-4 p-2 border border-muted rounded"
                            required
                        />
                        {errors.password && (
                            <p className="text-error text-xs mt-1">{errors.password}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-button text-button_text py-2 rounded-md hover:bg-button_hover transition disabled:opacity-50"
                        >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-foreground">
                    Need help? Contact your IT administrator
                    <br />
                    <span className="text-xs block mt-1">
                    New users must be added by an administrator
                    </span>
                </div>
            </div>
        </div>
    );
}