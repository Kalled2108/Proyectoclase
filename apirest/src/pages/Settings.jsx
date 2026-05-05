import {useState, useEffect} from 'react';

const Settings = () => {
    const [api, setApi]= useState("DOG");
    useEffect(()=>{
        const saved= localStorage.getItem("api");
        if(saved){
            setApi(saved);
        }
    },[]);

    const handleChange = (value) => {
        setApi(value);
        localStorage.setItem("api", value);
    };

    const opciones = [
        { value: "DOG", label: "Perros" },
        { value: "COUNTRIES", label: "Paises" },
        { value: "NASA", label: "NASA" },
        { value: "SUPERHERO", label: "Superhéroes" },
        { value: "POKEMON", label: "Pokémon" },
        { value: "COVID", label: "COVID-19" },
        { value: "JSONPLACEHOLDER", label: "JSONPlaceholder" },
        { value: "MARVEL", label: "Marvel" },
    ];

    return (
        <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
            <h1 className="text-3xl font-bold mb-2 dark:text-white">Configuración de la API</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Selecciona el tipo de API que deseas utilizar:</p>
            <div className="flex gap-4 flex-wrap">
                {opciones.map((op) => (
                    <button
                        key={op.value}
                        onClick={() => handleChange(op.value)}
                        className={`px-5 py-2 rounded-xl font-semibold transition ${
                            api === op.value
                                ? "bg-indigo-600 text-white shadow-lg scale-105"
                                : "bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-indigo-100 dark:hover:bg-gray-600"
                        }`}
                    >
                        {op.label}
                    </button>
                ))}
            </div>
            <p className="mt-6 text-sm text-indigo-500 font-medium">API activa: <span className="font-bold">{api}</span></p>
        </div>
    );
};

export default Settings;