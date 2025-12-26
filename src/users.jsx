import { useEffect, useState } from "react";

const Users = () => {
const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
        setUsers(data);
        setLoading(false);
    })
    .catch(error => {
        console.error('Error fetching users:', error);
        setLoading(false);
    });
}, []);

if (loading) return <p>Loading...</p>;

return (
    <div className="users-container">
        <h2>Daftar Pengguna</h2>
        <div className="users-grid">
            {users.map((user, index) => (
                <div
                key={user.id}
                className="user-card"
                >
                <div className="user-card-header">
                    <h3>Data ke-{index + 1}</h3>
                </div>
                <div className="user-card-body">
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Address:</strong> {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode} (lat: {user.address.geo.lat}, lng: {user.address.geo.lng})</p>
                    <p><strong>Phone:</strong> {user.phone}</p>
                    <p><strong>Website:</strong> {user.website}</p>
                    <p><strong>Perusahaan:</strong></p>
                    <p style={{ marginLeft: '10px' }}><strong>Nama:</strong> {user.company.name}</p>
                    <p style={{ marginLeft: '10px' }}><strong>Catch Phrase:</strong> {user.company.catchPhrase}</p>
                    <p style={{ marginLeft: '10px' }}><strong>Bidang:</strong> {user.company.bs}</p>
                </div>
                </div>
            ))}
        </div>
    </div>
);
};

export default Users;
