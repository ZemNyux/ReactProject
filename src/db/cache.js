import Dexie from "dexie";

export const db = new Dexie("cityMorgueShop");
db.version(1).stores({
  products: "id, categoryId, kind",
});
