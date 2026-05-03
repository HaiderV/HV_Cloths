import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";


export const registerUser = async (email, password) => {
  try {
    const user = await createUserWithEmailAndPassword(auth, email, password);
    console.log("User created:", user);
  } catch (error) {
    console.log(error.message);
  }
};