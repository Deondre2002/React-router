import { useState } from "react";
import { useAuth } from "./AuthContext";
import { Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const [error, setError] = useState(null);

  const tryRegister = async (formData) => {
    setError(null);

    const username = formData.get("username");
    const password = formData.get("password");
    const name = formData.get("name");

    try {
      await register({ username, password, name });
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h1>Create an account</h1>
      <form action={tryRegister}>
        <label>
          Name
          <input type="text" name="name" required />
        </label>
        <label>
          Username
          <input type="text" name="username" required />
        </label>
        <label>
          Password
          <input type="password" name="password" required />
        </label>
        <button>Register</button>
        {error && <p role="alert">{error}</p>}
      </form>

      <Link to="/login">Already have an account? Log in here.</Link>
    </>
  );
}
