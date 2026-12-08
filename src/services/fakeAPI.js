import { delay } from "../constants/constant";

export async function fakeAPI() {
  await delay();

  if (Math.random() < 0.1) {
    throw new Error("حدث خطأ، حاول مرة أخرى");
  }
}
