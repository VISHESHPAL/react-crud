import React, { useEffect, useState } from "react";
import axios from "axios";
import EditUser from "./components/EditUser";
import UserForm from "./components/UserForm";

const API_URL = "http://localhost:5000/users";

const App = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Create user
  const addUser = async (user) => {
    try {
      const res = await axios.post(API_URL, user);
      setUsers([...users, res.data]);
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  // Update user
  const updateUser = async (updatedUser) => {
    try {
      await axios.put(`${API_URL}/${updatedUser.id}`, updatedUser);
      setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
      setEditUser(null);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setUsers(users.filter((u) => u.id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          React CRUD Operations
        </h1>

        {/* Show Edit Form or Add Form */}
        {editUser ? (
          <EditUser
            updateUser={updateUser}
            currentUser={editUser}
            cancelEdit={() => setEditUser(null)}
          />
        ) : (
          <UserForm addUser={addUser} />
        )}

        {/* User List */}
        <ul className="mt-10 space-y-4">
          {users.map((user) => (
            <li
              key={user.id}
              className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm"
            >
              <div>
                <p className="text-lg font-semibold text-gray-800">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setEditUser(user)}
                  className="bg-yellow-400 text-gray-800 px-4 py-1 rounded-lg hover:bg-yellow-500 transition duration-300"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteUser(user.id)}
                  className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition duration-300"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
