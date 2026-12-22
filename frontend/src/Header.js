import { useEffect, useState } from "react";
import axios from "axios"
import "./App.css";

function App() {
  const API = "http://localhost:4000";

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  // READ
  const getUsers = async () => {
    const res = await axios.get(`${API}/read`);
    setUsers(res.data);
  };

  useEffect(() => {
    getUsers();
  }, []);

  // CREATE
  const addUser = async () => {
    if (!form.name || !form.email || !form.phone) {
      return alert("All fields required");
    }

    await axios.post(`${API}/create`, form);
    setForm({ name: "", email: "", phone: "" });
    getUsers();
  };

  // UPDATE (NAME + EMAIL + PHONE)
  const updateUser = async (id, old) => {
    const name = prompt("Enter name", old.name);
    const email = prompt("Enter email", old.email);
    const phone = prompt("Enter phone", old.phone);

    if (!name || !email || !phone) return;

    await axios.put(`${API}/update/${id}`, {
      name,
      email,
      phone
    });

    getUsers();
  };

  // DELETE
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await axios.delete(`${API}/delete/${id}`);
    getUsers();
  };

  return (
    <div className="container">
      <h2 className="m1">User Management</h2>

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <button onClick={addUser}>Add User</button>
      </div>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td>
                <button
                  className="edit"
                  onClick={() => updateUser(u._id, u)}
                >
                  Edit
                </button>
                <button
                  className="delete"
                  onClick={() => deleteUser(u._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
