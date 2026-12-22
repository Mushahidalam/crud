import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard({ setIsLogin }) {
  const API = "http://localhost:4000"; // backend port

  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    image: null
  });

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("login");
    setIsLogin(false);
  };

  // READ USERS
  const getUsers = async () => {
    try {
      const res = await axios.get(`${API}/read`);
      setUsers(res.data);
    } catch (err) {
      console.error("Get Users Error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // CREATE USER
  const addUser = async () => {
    if (!form.name || !form.email) {
      alert("Name & Email required");
      return;
    }

    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("email", form.email);
      fd.append("phone", form.phone);
      fd.append("address", form.address);
      if (form.image) fd.append("image", form.image);

      await axios.post(`${API}/create`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setForm({ name: "", email: "", phone: "", address: "", image: null });
      getUsers();
    } catch (err) {
      console.error("Add User Error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Add User Failed");
    }
  };

  // UPDATE USER
  const updateUser = async () => {
    if (!editUser.name || !editUser.email) {
      alert("Name & Email required");
      return;
    }

    try {
      const fd = new FormData();
      fd.append("name", editUser.name);
      fd.append("email", editUser.email);
      fd.append("phone", editUser.phone);
      fd.append("address", editUser.address);
      if (editUser.newImage) fd.append("image", editUser.newImage);

      await axios.put(`${API}/update/${editUser._id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setEditUser(null);
      getUsers();
    } catch (err) {
      console.error("Update User Error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Update Failed");
    }
  };

  // DELETE USER
  const deleteUser = async (id) => {
    if (!window.confirm("Delete user?")) return;

    try {
      await axios.delete(`${API}/delete/${id}`);
      getUsers();
    } catch (err) {
      console.error("Delete Error:", err.response?.data || err.message);
      alert("Delete Failed");
    }
  };

  return (
    <div className="container">

      {/* TOP BAR */}
      <div className="top">
        <h2 style={{textAlign :"center"}}> Mushahid  User Dashboard</h2>
        <button className="logout" onClick={logout}>Logout</button>
      </div>

      {/* ADD USER FORM */}
      <div className="form">
        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />
        <input
          placeholder="Address"
          value={form.address}
          onChange={e => setForm({ ...form, address: e.target.value })}
        />
        <input
          type="file"
          onChange={e => setForm({ ...form, image: e.target.files[0] })}
        />
        <button type="button" onClick={addUser}>Add User</button>
      </div>

      {/* USER CARDS */}
      <div className="user-list">
        {users.map(u => (
          <div className="card" key={u._id}>
            {u.image && <img src={`${API}/uploads/${u.image}`} alt="" />}
            <p><b>Name:</b> {u.name}</p>
            <p><b>Email:</b> {u.email}</p>
            <p><b>Phone:</b> {u.phone || "—"}</p>
            <p><b>Address:</b> {u.address || "—"}</p>

            <div className="actions">
              <button onClick={() => setEditUser(u)}>Edit</button>
              <button className="del" onClick={() => deleteUser(u._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {editUser && (
        <div className="modal">
          <div className="modal-box">
            <h3>Edit User</h3>

            <input
              value={editUser.name}
              onChange={e => setEditUser({ ...editUser, name: e.target.value })}
            />
            <input
              value={editUser.email}
              onChange={e => setEditUser({ ...editUser, email: e.target.value })}
            />
            <input
              value={editUser.phone}
              onChange={e => setEditUser({ ...editUser, phone: e.target.value })}
            />
            <input
              value={editUser.address}
              onChange={e => setEditUser({ ...editUser, address: e.target.value })}
            />
            <input
              type="file"
              onChange={e => setEditUser({ ...editUser, newImage: e.target.files[0] })}
            />

            <button onClick={updateUser}>Update</button>
            <button className="del" onClick={() => setEditUser(null)}>Cancel</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;
