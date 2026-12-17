import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user, loading, signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  if (!loading && user) return <Navigate to="/home" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);
    const { error } = await signIn(email.trim(), password);
    setSending(false);
    if (error) setError("Correo o contraseña incorrectos.");
    else navigate("/home");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="container mx-auto p-4 flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm mt-8 bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-2xl font-bold">Iniciar sesión</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Solo el dueño de la colección puede editarla.
        </p>

        <div>
          <label htmlFor="email" className="block text-sm mb-1">Correo</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm mb-1">Contraseña</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}

        <button
          type="submit"
          disabled={sending}
          className="w-full px-4 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-60"
        >
          {sending ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
