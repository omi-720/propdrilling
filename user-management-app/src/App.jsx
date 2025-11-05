import React, { useState } from "react";
import AddUserForm from "./components/AddUserForm";
import EditUserForm from "./components/EditUserForm";
import UserList from "./components/UserList";

const App = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Alice", role: "Admin" },
    { id: 2, name: "Bob", role: "Editor" },
  ]);

  const [editingUser, setEditingUser] = useState(null);

  // Add new user
  const addUser = (name, role) => {
    const newUser = { id: Date.now(), name, role };
    setUsers([...users, newUser]);
  };

  // Delete user
  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // Update user
  const updateUser = (id, name, role) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, name, role } : u)));
    setEditingUser(null);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">User Management App</h1>

      {editingUser ? (
        <EditUserForm user={editingUser} updateUser={updateUser} />
      ) : (
        <AddUserForm addUser={addUser} />
      )}

      <UserList
        users={users}
        deleteUser={deleteUser}
        setEditingUser={setEditingUser}
      />
    </div>
  );
};

export default App;
