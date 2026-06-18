import { Link } from '@inertiajs/react';

export default function BottomNavigation() {
    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg px-8 py-3 flex justify-around items-center max-w-md mx-auto rounded-t-2xl">
            
            {/* Botón Inicio: Nos lleva siempre al Dashboard */}
            <Link 
                href={route('dashboard')} 
                className="flex flex-col items-center text-blue-600 font-medium"
            >
                {/* Icono de Casa (Inicio) */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
                <span className="text-xs mt-1">Inicio</span>
            </Link>

            {/* Botón Perfil: Por ahora no lleva a ningún lado (#), luego crearemos su pantalla */}
            <Link 
                href="#" 
                className="flex flex-col items-center text-gray-500 hover:text-blue-600 transition"
            >
                {/* Icono de Usuario (Perfil) */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>
                <span className="text-xs mt-1">Perfil</span>
            </Link>

        </nav>
    );
}