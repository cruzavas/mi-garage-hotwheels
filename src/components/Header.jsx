import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, LogIn, LogOut } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";
import { useAuth } from "../context/AuthContext";

export default function Header({ activo, setActivo }) {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const { user, signOut } = useAuth();

    const links = [
        { texto: "Mi colección", href: "home" },
        { texto: "Estadísticas", href: "estadisticas" },
        { texto: "Favoritos", href: "favoritos" },
        { texto: "Vendidos", href: "vendidos" },
    ];

    return (
        <header className="bg-blue-700 dark:bg-blue-900 text-white shadow-md sticky top-0 z-50">
            {/*bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">*/}
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-wide">🚗 Mi Garage Hot Wheels</h1>
                {/* text-xl font-bold text-gray-800 dark:text-white */}
                <nav className="hidden md:flex gap-6 items-center">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-white dark:text-gray-200 hover:text-blue-200 dark:hover:text-blue-400 transition"
                        >
                            {link.texto}
                        </a>
                    ))}
                    {user ? (
                        <button
                            onClick={signOut}
                            className="inline-flex items-center gap-1 hover:text-blue-200 transition"
                        >
                            <LogOut size={16} /> Salir
                        </button>
                    ) : (
                        <Link
                            to="/login"
                            className="inline-flex items-center gap-1 hover:text-blue-200 transition"
                        >
                            <LogIn size={16} /> Admin
                        </Link>
                    )}
                    <DarkModeToggle activo={activo} setActivo={setActivo} />
                </nav>

                {/* Menú móvil */}
                <button
                    className="md:hidden text-white"
                    aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={menuAbierto}
                    onClick={() => setMenuAbierto(!menuAbierto)}
                >
                    {menuAbierto ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Menú desplegable en móvil */}
            {menuAbierto && (
                <div className="md:hidden bg-white dark:bg-gray-800 px-4 pb-4">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="block py-2 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition"
                            onClick={() => setMenuAbierto(false)}
                        >
                            {link.texto}
                        </a>
                    ))}
                    {user ? (
                        <button
                            onClick={() => { signOut(); setMenuAbierto(false); }}
                            className="flex items-center gap-2 py-2 text-gray-700 dark:text-gray-200"
                        >
                            <LogOut size={16} /> Salir
                        </button>
                    ) : (
                        <Link
                            to="/login"
                            onClick={() => setMenuAbierto(false)}
                            className="flex items-center gap-2 py-2 text-gray-700 dark:text-gray-200"
                        >
                            <LogIn size={16} /> Admin
                        </Link>
                    )}
                    <div className="pt-3">
                        <DarkModeToggle activo={activo} setActivo={setActivo} />
                    </div>
                </div>
            )}
        </header>
    );
}
