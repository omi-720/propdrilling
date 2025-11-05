import React, { useState } from "react";

const EditUserForm = ({ user, updateUser }) => {
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState(user.role);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(user.id, name, role);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
      <input
        type="text"
        value={name}
        className="border p-2 rounded"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        value={role}
        className="border p-2 rounded"
        onChange={(e) => setRole(e.target.value)}
      />
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
        Update
      </button>
    </form>
  );
};

export default EditUserForm;
