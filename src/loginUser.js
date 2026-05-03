import { signInWithEmailAndPassword } from "firebase/auth";

export const loginUser = async (email, password) => {
  try {
    const user = await signInWithEmailAndPassword(auth, email, password);
    console.log("Logged in:", user);
  } catch (error) {
    console.log(error.message);
  }
};