import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

const registerUser = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    console.log("User registered:", userCredential.user);
    return userCredential.user;

  } catch (error) {
    console.log("Error:", error.message);
  }
};

export default registerUser;