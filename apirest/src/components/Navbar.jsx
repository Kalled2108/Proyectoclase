import{Link} from 'react-router-dom';
const Navbar = ({ toggleDark, dark }) => {
    return (
        <nav className="flex justify-between p-4 bg-indigo-600 dark:bg-gray-800 text-white">
        <h1 className="font-bold">API REST</h1>
        <div className="flex gap-4 items-center">
            <Link to="/">Home</Link>
            <Link to="/users">Usuarios</Link>
            <Link to="/settings">Configuracion</Link>
            <Link to="/chat">ChatGPT</Link>
            <button
                onClick={toggleDark}
                className="bg-white text-black px-3 py-1 rounded-xl">
                { dark ? "Modo Claro" : "Modo Oscuro"}
            </button>
        </div>
        </nav>
    );
};

export default Navbar;