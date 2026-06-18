import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react'; // 👈 Agregamos Link aquí

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 flex flex-col items-center">
                            
                            <span>Hola zorras</span>

                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="mt-6 w-full max-w-xs text-center bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-xl shadow transition duration-150 ease-in-out"
                            >
                                Cerrar Sesión
                            </Link>

                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}