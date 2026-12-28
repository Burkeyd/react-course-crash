import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import User from "../components/User.jsx";

function Users() {
  const { id } = useParams()
  const [users, setUsers] = useState([]);

  return (
    <User
      id={id.id}
      name={id.name}
      email={id.email}
      username={id.username}
       />
  )
}

export default Users