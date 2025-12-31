import { useState } from "react";

export function useSignUp() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    async function signUp(form: {
        username: string;
        email: string;
        password: string;
        first_name: string;
        last_name: string;
        role: string;
        phone: string;
        birthday: string;
        dui: string;
        gender: string;
    }) {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try {
            const res = await fetch("http://127.0.0.1:8000/api/auth/register/", {
            method: "POST",
            headers: {"Content-Type" : "Application/json"},
            body: JSON.stringify(form),
            });
            if (res.ok) {
                setSuccess(true);
            } else {
                const data = await res.json();
                setError(data?.detail || "Error al crear usuario");
            }
        } catch {
            setError("Error de red");
        } finally {
            setLoading(false);
        }
    }
    return { signUp, loading, error, success };
}