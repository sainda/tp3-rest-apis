import axios from "axios";

const NASA_URL = "https://api.nasa.gov/planetary/apod";

axios.get(NASA_URL, {
  params: {
    api_key: "DEMO_KEY"
  }
})
.then((response) => {
  console.log("Titre :", response.data.title);
  console.log("Date :", response.data.date);
  console.log("Description :", response.data.explanation);
})
.catch((error) => {
  console.error("Erreur NASA :", error.message);
});
