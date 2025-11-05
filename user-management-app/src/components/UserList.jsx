import React from "react";
import UserItem from "./UserItem";

const UserList = ({ users, deleteUser, setEditingUser }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">User List</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => (
          <UserItem
            key={user.id}
            user={user}
            deleteUser={deleteUser}
            setEditingUser={setEditingUser}
          />
        ))
      )}
    </div>
  );
};

export default UserList;
