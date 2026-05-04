import { useEffect, useState } from "react";
import {getArticulosIA} from "../services/api";
import Card from "../components/Card";
import Loader from "../components/Loader";

const Home = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getArticulosIA()
        .then((res) => {
            setData(res);
            setLoading(false);
        })
    }, []);

    return (
        <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
          <div className="bg-indigo-600 dark:bg-gray-700 p-6 rounded-xl mb-6">
            <h1 className="text-3xl font-bold text-white">Conectando a otras APIS</h1>
          </div>
            {loading ? 
            (<Loader/>):(
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.map((articulo) => (
                        <Card key={articulo.id} articulo={articulo} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
