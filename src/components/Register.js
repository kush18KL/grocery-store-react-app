import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register({ onLogin }) {  // Add onLogin prop
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.email === email)) {
      setError("User already exists with this email");
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    
    // Automatically log in the user after registration
    onLogin(newUser);
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.formSection}>
        <div style={styles.card}>
          <h2 style={styles.title}>Create Account</h2>
          <form style={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
            <button type="submit" style={styles.button}>
              Register
            </button>
          </form>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <div style={styles.login}>
            <p>Already have an account? <Link to="/" style={styles.link}>Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5" },
  formSection: { flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "40px" },
  card: { width: "100%", maxWidth: "400px", background: "#fff", padding: "40px", borderRadius: "16px", boxShadow: "0 8px 24px rgba(0,0,0,0.1)", textAlign: "center" },
  title: { marginBottom: "20px", color: "#2c3e50", fontSize: "28px" },
  form: { display: "flex", flexDirection: "column" },
  input: { marginBottom: "15px", padding: "14px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "16px" },
  button: { padding: "14px", backgroundColor: "green", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "16px" },
  login: { marginTop: "20px" },
  link: { color: "green", textDecoration: "none", fontWeight: "500" },
};

export default Register;