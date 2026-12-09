import React, { useState, useEffect } from 'react';

function App() {

    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [products, setProducts] = useState([]);
    const [editId, setEditId] = useState(null);

    const baseUrl = "http://localhost:9090/products";

    useEffect(() => { fetchProducts(); }, []);

    const fetchProducts = () => {
        fetch(baseUrl)
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error(err));
    };

    const handlePost = () => {
        if (!name || !address) return alert("Fill in both fields.");
        fetch(baseUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, address })
        })
            .then(res => res.json())
            .then(() => { setName(''); setAddress(''); fetchProducts(); });
    };

    const handleUpdate = () => {
        if (!name || !address) return alert("Fill in both fields.");
        fetch(`${baseUrl}/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, address })
        })
            .then(res => res.json())
            .then(() => { setName(''); setAddress(''); setEditId(null); fetchProducts(); });
    };

    const handleEdit = (p) => {
        setEditId(p.id);
        setName(p.name);
        setAddress(p.address);
    };

    const handleDelete = (id) => {
        fetch(`${baseUrl}/${id}`, { method: "DELETE" })
            .then(() => fetchProducts());
    };

    const handleCancel = () => {
        setEditId(null);
        setName('');
        setAddress('');
    };

    return (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
            <h2>Product Manager</h2>

            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            &nbsp;
            <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
            />
            &nbsp;

            {editId ? (
                <>
                    <button onClick={handleUpdate}>Update</button>
                    &nbsp;
                    <button onClick={handleCancel}>Cancel</button>
                </>
            ) : (
                <button onClick={handlePost}>Add</button>
            )}

            <br /><br />

            <table border="0" cellPadding="8" cellSpacing="0" style={{ margin: "0 auto", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Address</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.address}</td>
                            <td>
                                <button onClick={() => handleEdit(p)}>Edit</button>
                                &nbsp;
                                <button onClick={() => handleDelete(p.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;
