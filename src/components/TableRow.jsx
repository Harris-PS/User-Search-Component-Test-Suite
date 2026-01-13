import React from "react";

function TableRow({ user }) {
  return (
    <tr>
      <td>{user.name.first} {user.name.last}</td>
      <td>{user.email}</td>
      <td>{user.location.country}</td>
    </tr>
  );
}

export default React.memo(TableRow);