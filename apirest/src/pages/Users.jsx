import { useEffect, useState } from "react";
import { getUsuarios } from "../services/api";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsuarios().then(setUsers);
  }, []);

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 dark:text-white">
        Usuarios del Peru (Simulados)
      </h1>

      <div className="grid md:grid-cols-2 gap-4">
        {users.map(u => (
          <div
            key={u.id}
            className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow flex gap-4 items-center"
          >
            <img
              src={u.imagen}
              className="rounded-full w-16 h-16"
            />

            <div>
              <p className="font-bold dark:text-white">
                {u.nombre}
              </p>
              <p className="text-gray-500">{u.correo}</p>
              <p className="text-indigo-500 text-sm">
                {u.ciudad}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;