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

const getSuperheroData = async () => {
  try {
    const TOKEN = "TU_TOKEN_SUPERHERO_AQUI"; // REEMPLAZAR CON TU TOKEN REAL
    const res = await fetch(`https://superheroapi.com/api.php/${TOKEN}/search/batman`);
    const data = await res.json();
    if(data.response === "error") throw new Error("Requiere Token válido");
    return data.results.slice(0, 6).map((hero, i) => ({
      id: hero.id || i,
      titulo: hero.name,
      descripcion: `Inteligencia: ${hero.powerstats.intelligence} - Fuerza: ${hero.powerstats.strength}`,
      imagen: hero.image.url
    }));
  } catch (error) {
    console.error("Error Superhero API:", error);
    return [];
  }
};

const getPokemonData = async () => {
  try {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=6");
    const data = await res.json();
    
    // PokeAPI requires a second fetch to get the image for each pokemon
    const detailedData = await Promise.all(
      data.results.map(async (poke, i) => {
        const pokeRes = await fetch(poke.url);
        const pokeDetails = await pokeRes.json();
        return {
          id: pokeDetails.id || i,
          titulo: poke.name.toUpperCase(),
          descripcion: `Experiencia base: ${pokeDetails.base_experience}`,
          imagen: pokeDetails.sprites.front_default
        };
      })
    );
    return detailedData;
  } catch (error) {
    console.error("Error PokeAPI:", error);
    return [];
  }
};

const getCovidData = async () => {
  try {
    const res = await fetch("https://api.covidtracking.com/v1/us/daily.json");
    const data = await res.json();
    
    return data.slice(0, 6).map((day, i) => ({
      id: day.date || i,
      titulo: `Datos COVID US - ${day.date}`,
      descripcion: `Casos Positivos: ${day.positive || 0} - Hospitalizados: ${day.hospitalizedCurrently || 0}`,
      imagen: "https://via.placeholder.com/400x300.png?text=COVID+Data"
    }));
  } catch (error) {
    console.error("Error COVID API:", error);
    return [];
  }
};

const getJsonPlaceholderData = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=6");
    const data = await res.json();
    
    return data.map((item, i) => ({
      id: item.id || i,
      titulo: item.title,
      descripcion: `ID de Álbum: ${item.albumId} - Ejemplo de JSONPlaceholder`,
      imagen: item.url
    }));
  } catch (error) {
    console.error("Error JSONPlaceholder API:", error);
    return [];
  }
};

const getMarvelData = async () => {
  try {
    const PUBLIC_KEY = "0104ba7cf854d22cb752c2329d4d6cee"; 

    // Al ejecutarse desde el navegador (localhost), Marvel puede permitir
    // la petición solo con la Public Key si 'localhost' está en tus dominios permitidos.
    const res = await fetch(`https://gateway.marvel.com/v1/public/characters?apikey=${PUBLIC_KEY}&limit=6`);
    const data = await res.json();
    
    if(data.code !== 200) throw new Error(data.status || "Requiere API Keys válidas");
    
    return data.data.results.map((char, i) => ({
      id: char.id || i,
      titulo: char.name,
      descripcion: char.description || "Personaje de Marvel sin descripción",
      imagen: `${char.thumbnail.path}.${char.thumbnail.extension}`
    }));
  } catch (error) {
    console.error("Error Marvel API:", error);
    return [];
  }
};

export const getArticulosIA = async () => {
  const API_TYPE = getApiType();

  if (API_TYPE === "DOG") return await getDogData();
  if (API_TYPE === "COUNTRIES") return await getCountriesData();
  if (API_TYPE === "NASA") return await getNasaData();
  if (API_TYPE === "SUPERHERO") return await getSuperheroData();
  if (API_TYPE === "POKEMON") return await getPokemonData();
  if (API_TYPE === "COVID") return await getCovidData();
  if (API_TYPE === "JSONPLACEHOLDER") return await getJsonPlaceholderData();
  if (API_TYPE === "MARVEL") return await getMarvelData();

  return [];
};