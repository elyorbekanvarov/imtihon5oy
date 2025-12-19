import { UpdateUi } from "./index.js";

export async function getAll(params) {
  try {
    let res = await fetch(params);
    if (!res.ok) {
      throw new Error("apida muammo");
    }
    let data = await res.json();
    let getData = data.data

  UpdateUi(getData)
    
    
  } catch (error) {
    console.log(error);
  }
}
getAll("http://localhost:5000/api/books");
