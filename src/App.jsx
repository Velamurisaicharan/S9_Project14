import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) =>
        setProducts(data.users.filter((p) => p.age >= 18))
      )
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="dashboard">
      <h2 className="title">Users Dashboard</h2>

      <div className="table-container">
        <table className="modern-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th>Address</th>
            </tr>
          </thead>

          <tbody>
            {products.map((prod) => (
              <tr key={prod.id}>
                <td>{prod.id}</td>

                <td className="user-cell">
                  <img
                    src={prod.image}
                    alt={prod.firstName}
                    className="avatar"
                  />
                  <div>
                    <div className="name">
                      {prod.firstName} {prod.lastName}
                    </div>
                  </div>
                </td>

                <td>
                  {prod.age}
                  {prod.age >= 30 && (
                    <span className="age-badge">30+</span>
                  )}
                </td>

                <td>{prod.gender}</td>
                <td className="email">{prod.email}</td>
                <td>{prod.phone}</td>
                <td>{prod.address.city}</td>
                <td>{prod.address.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;