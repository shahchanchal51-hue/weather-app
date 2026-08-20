import axios from "axios";
import { BASE_URL, KEY } from "../config";

//get "/weather?q={city name"&appid={Api key}&units=metric
export async function getWeather(city) {
  const res = await axios.get(BASE_URL, {
    params: {
      q: city,
      appid: KEY,
      units: "metric",
    },
  });

  return res.data;
}