import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Mi App Móvil" />
            
            {/* Contenedor principal estilo Mobile (Fondo gris claro y centrado) */}
            <div className="flex min-h-screen flex-col items-center justify-start bg-gray-100 font-sans antialiased">
                
                {/* Navbar de la App Móvil */}
                <header className="w-full max-w-md bg-teal-800 p-4 text-white shadow-md flex justify-between items-center">
                    <span className="text-xl font-bold">Mi App</span>
                    <div className="space-x-4 text-sm">
                        <Link href={route('login')} className="hover:underline">Login</Link>
                        <Link href={route('register')} className="hover:underline">Registro</Link>
                    </div>
                </header>

                {/* Contenido de la pantalla del teléfono */}
                <main className="w-full max-w-md flex-1 bg-white p-6 shadow-sm flex flex-col justify-center items-center text-center">
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
                        ¡Bienvenida a tu App!
                    </h1>
                    <p className="text-gray-600 mb-6">
                        El logo de Laravel ya no está. Aquí empieza tu propio proyecto mobile.
                    </p>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold shadow-md active:bg-blue-700">
                        Comenzar
                    </button>
                </main>

            </div>
        </>
    );
}