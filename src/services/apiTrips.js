import { API_URL } from "../constants/constant";
import { fakeAPI } from "./fakeAPI";

export async function getTrips() {
  await fakeAPI();
  const res = await fetch(`${API_URL}/trips`);
  if (!res.ok) throw new Error("تعذر جلب الرحلات");
  const data = await res.json();
  return data;
}

export async function assignDeriver(id, newTrip) {
  await fakeAPI();
  const res = await fetch(`${API_URL}/trips/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTrip),
  });

  if (!res.ok) throw new Error("تعذر تعيين السائق");
}

export async function removeDriver(id, updatedTrip) {
  await fakeAPI();
  const res = await fetch(`${API_URL}/trips/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedTrip),
  });

  if (!res.ok) throw new Error("تعذر إزالة السائق");
}

export async function startTrip(id, updatedTrip) {
  await fakeAPI();
  const res = await fetch(`${API_URL}/trips/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedTrip),
  });

  if (!res.ok) throw new Error("تعذر بدء الرحلة");
}

export async function completeTrip(id, updatedTrip) {
  await fakeAPI();
  const res = await fetch(`${API_URL}/trips/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedTrip),
  });

  if (!res.ok) throw new Error("تعذر إكمال الرحلة");
}

export async function cancelTrip(id, updatedTrip) {
  await fakeAPI();
  const res = await fetch(`${API_URL}/trips/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedTrip),
  });

  if (!res.ok) throw new Error("تعذر إلغاء الرحلة");
}
