"use client";

import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const { login } = useContext(AuthContext);
    const router = useRouter();

    const handleLogin = () => {
        login();
        router.push("/products");
    };

    return (
        <div className="card">
            <h1>Login</h1>
            <button className="button" onClick={handleLogin}>
                Login
            </button>
        </div>
    );
}
