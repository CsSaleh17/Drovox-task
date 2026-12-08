export const API_URL = "http://localhost:3001";

export const delay = () =>
  new Promise((resolve) =>
    setTimeout(resolve, Math.floor(Math.random() * (800 - 300 + 1) + 300)),
  );

export const CURRENT_TIME = new Date("2026-12-15T09:30:00+03:00");

export const CONST_PRICE = (distance_km) => 10 + distance_km * 1.75;
