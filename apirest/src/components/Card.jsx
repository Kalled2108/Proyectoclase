const Card = ({ articulo }) => {
  const { titulo, descripcion, imagen } = articulo;
  return(
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow hover:scale-105 transition shadow-lg p-4">
      <h2 className="font-bold dark:text-white">{titulo}</h2>
      <p className="text-gray-600 dark:text-gray-400">
        {descripcion}
      </p>
      {imagen && (
        <img src={imagen} alt={titulo} className="mt-2 rounded-xl w-full object-cover" />
      )}
    </div>
  );
};

export default Card;