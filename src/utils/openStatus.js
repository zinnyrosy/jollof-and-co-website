import { BUSINESS } from "../data/config";

export function isOpenNow() {
  const now = new Date();
  const today = BUSINESS.schedule[now.getDay()];
  const hour = now.getHours() + now.getMinutes() / 60;
  return hour >= today.open && hour < today.close;
}
