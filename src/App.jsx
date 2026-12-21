// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App



import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // Authentication state
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users") || "[]");
  });

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  });

  const [page, setPage] = useState("login");
  const [error, setError] = useState("");

  // Authentication form
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Student CRUD state
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("students") || "[]");
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
  });

  const [editId, setEditId] = useState(null);

  // Save data
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Authentication input
  const handleAuthChange = (e) => {
    setAuthForm({
      ...authForm,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  // Registration
  const handleRegister = (e) => {
    e.preventDefault();

    const name = authForm.name.trim();
    const email = authForm.email.trim().toLowerCase();

    if (!name || !email || !authForm.password || !authForm.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (authForm.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (authForm.password !== authForm.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const exists = users.some((user) => user.email === email);

    if (exists) {
      setError("This email is already registered.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password: authForm.password,
    };

    setUsers([...users, newUser]);
    setAuthForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setError("");
    setPage("login");
    alert("Registration successful! Please log in.");
  };

  // Login
  const handleLogin = (e) => {
    e.preventDefault();

    const email = authForm.email.trim().toLowerCase();

    const user = users.find(
      (item) =>
        item.email === email && item.password === authForm.password
    );

    if (!user) {
      setError("Invalid email or password.");
      return;
    }

    setCurrentUser({
      id: user.id,
      name: user.name,
      email: user.email,
    });

    setAuthForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setError("");
  };

  // Logout
  const handleLogout = () => {
    setCurrentUser(null);
    setPage("login");
    setForm({ name: "", email: "", course: "" });
    setEditId(null);
  };

  // Student form inputs
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // CREATE and UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.course.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    if (editId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...student, ...form }
            : student
        )
      );
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        ...form,
        userId: currentUser.id,
      };

      setStudents([...students, newStudent]);
    }

    setForm({ name: "", email: "", course: "" });
  };

  // EDIT
  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
    });

    setEditId(student.id);
  };

  // DELETE
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setForm({ name: "", email: "", course: "" });
    setEditId(null);
  };

  // Show only current user's students
  const myStudents = students.filter(
    (student) => student.userId === currentUser?.id
  );

  // LOGIN PAGE
  if (!currentUser && page === "login") {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-icon">🎓</div>
          <h1>Welcome Back!</h1>
          <p className="auth-subtitle">Login to your student dashboard</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={authForm.email}
              onChange={handleAuthChange}
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={authForm.password}
              onChange={handleAuthChange}
            />

            <button className="auth-btn" type="submit">
              Login
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <button type="button" onClick={() => {
              setError("");
              setPage("register");
            }}>
              Register
            </button>
          </p>
        </div>
      </div>
    );
  }

  // REGISTRATION PAGE
  if (!currentUser && page === "register") {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-icon">👤</div>
          <h1>Create Account</h1>
          <p className="auth-subtitle">Register to get started</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleRegister}>
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={authForm.name}
              onChange={handleAuthChange}
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={authForm.email}
              onChange={handleAuthChange}
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Minimum 6 characters"
              value={authForm.password}
              onChange={handleAuthChange}
            />

            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={authForm.confirmPassword}
              onChange={handleAuthChange}
            />

            <button className="auth-btn" type="submit">
              Create Account
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <button type="button" onClick={() => {
              setError("");
              setPage("login");
            }}>
              Login
            </button>
          </p>
        </div>
      </div>
    );
  }

  // STUDENT DASHBOARD
  return (
    <div className="container">
      <header className="dashboard-header">
        <div>
          <h1>Student Management System</h1>
          <p>Welcome, {currentUser.name}!</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <div className="card">
        <h2>{editId !== null ? "Edit Student" : "Add New Student"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={form.course}
            onChange={handleChange}
          />

          <button className="add-btn" type="submit">
            {editId !== null ? "Update Student" : "Add Student"}
          </button>

          {editId !== null && (
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h2>My Student Records ({myStudents.length})</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {myStudents.length === 0 ? (
                <tr>
                  <td colSpan="5">No students found. Add a student!</td>
                </tr>
              ) : (
                myStudents.map((student, index) => (
                  <tr key={student.id}>
                    <td>{index + 1}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
