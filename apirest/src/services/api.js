const getApiType = () => {
  return localStorage.getItem("api") || "DOG";
};

const getDogData = async () => {
  try {
    const res = await fetch("https://dog.ceo/api/breeds/image/random/6");
    const data = await res.json();

    return data.message.map((img, i) => ({
      id: i,
      titulo: "Visión Artificial",
      descripcion: "Ejemplo de reconocimiento de imágenes con IA",
      imagen: img
    }));
  } catch (error) {
    console.error("Error DOG API:", error);
    return [];
  }
};

const getCountriesData = async () => {
  try {
    const res = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,region,flags,cca3"
    );

    if (!res.ok) throw new Error("Error en la API");

    const data = await res.json();

    return data.slice(0, 6).map((c, i) => ({
      id: c.cca3 || i,
      titulo: c.name?.common || "País",
      descripcion: `Capital: ${c.capital?.[0] || "N/A"} - Región: ${c.region || "N/A"}`,
      imagen: c.flags?.png || ""
    }));
  } catch (error) {
    console.error("Error Countries API:", error);
    return [];
  }
};

const getNasaData = async () => {
  try {
    const res = await fetch(
      "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&count=6"
    );
    const data = await res.json();

    return data.map((item, i) => ({
      id: i,
      titulo: item.title,
      descripcion: item.explanation,
      imagen: item.url
    }));
  } catch (error) {
    console.error("Error NASA API:", error);
    return [];
  }
};

export const getUsuarios = async () => {
  try {
    const res = await fetch(
      "https://randomuser.me/api/?results=6&nat=es"
    );
    const data = await res.json();

    return data.results.map((u, i) => ({
      id: i,
      nombre: `${u.name.first} ${u.name.last}`,
      correo: u.email,
      ciudad: u.location.city,
      imagen: u.picture.medium
    }));
  } catch (error) {
    console.error("Error usuarios:", error);
    return [];
  }
};

export const getArticulosIA = async () => {
  const API_TYPE = getApiType();

  if (API_TYPE === "DOG") return await getDogData();
  if (API_TYPE === "COUNTRIES") return await getCountriesData();
  if (API_TYPE === "NASA") return await getNasaData();

  return [];
};