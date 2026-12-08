import { API_URL } from "../constants/constant";
import { fakeAPI } from "./fakeAPI";

export async function getDrivers() {
  await fakeAPI();
  const res = await fetch(`${API_URL}/drivers`);
  if (!res.ok) throw new Error("تعذر جلب السائقين");
  const data = await res.json();
  return data;
}
