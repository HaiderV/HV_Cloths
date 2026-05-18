import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    console.log("Logged in:", userCredential.user);

    return {
      user: userCredential.user,
    };

  } catch (error) {
    console.log("Error:", error.code);

    return {
      error: error.code,
    };
  }
};

export default loginUser;