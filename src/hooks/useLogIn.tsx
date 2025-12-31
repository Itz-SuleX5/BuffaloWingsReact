import { useState } from "react";

export function UseLogIn() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    async function LogIn(form: {
        email: string;
        password: string;
    }) {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try {
            const res = await fetch("http://127.0.0.1:8000/api/auth/token/", {
                method: "POST",
                headers: {"Content-Type" : "application/json"},
                body: JSON.stringify(form),
            });
            if (res.ok) {
                const data = await res.json();
                if (data.access) {
                    localStorage.setItem("access_token", data.access);
                    if (data.refresh) {
                        localStorage.setItem("refresh_token", data.refresh)
                    }
                }
                if (data.refresh) {
                    localStorage.setItem("refresh_token", data.refresh);
                }
                const userRes = await fetch("http://127.0.0.1:8000/api/users/me/", {
                    headers: {"Authorization": `Bearer ${data.access}`,"Content-Type": "application/json"}
                });
                if (userRes.ok) {
                    const userData = await userRes.json();
                    localStorage.setItem("user", JSON.stringify(userData));
                }
                setSuccess(true);
                return data.access;
            } else {
                const data = await res.json();
                setError(data?.detail || "Error al iniciar sesión")
            }
        } catch{
            setError("Error de red");
        } finally {
            setLoading(false);
        }
    }
    return { LogIn, loading, error, success };
}