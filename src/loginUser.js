import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("Logged in:", userCredential.user);
    return userCredential.user;
  } catch (error) {
    console.log("Error:", error.message);
  }
};

export default loginUser;