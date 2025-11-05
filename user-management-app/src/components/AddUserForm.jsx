import React, { useState } from "react";

const AddUserForm = ({ addUser }) => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !role) return alert("Please fill all fields!");
    addUser(name, role);
    setName("");
    setRole("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
      <input
        type="text"
        placeholder="Name"
        className="border p-2 rounded"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Role"
        className="border p-2 rounded"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Add User
      </button>
    </form>
  );
};

export default AddUserForm;
