import React from "react";

const UserItem = ({ user, deleteUser, setEditingUser }) => {
  return (
    <div className="flex justify-between items-center border-b py-2">
      <div>
        <p className="font-medium">{user.name}</p>
        <p className="text-sm text-gray-600">{user.role}</p>
      </div>
      <div className="flex gap-2">
        <button
          className="bg-yellow-500 text-white px-3 py-1 rounded"
          onClick={() => setEditingUser(user)}
        >
          Edit
        </button>
        <button
          className="bg-red-600 text-white px-3 py-1 rounded"
          onClick={() => deleteUser(user.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserItem;
