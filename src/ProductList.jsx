import React, { useState, useEffect } from 'react';

function ProductList() {

    const [products, setProducts] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState('');
    const [editAddress, setEditAddress] = useState('');
    const [message, setMessage] = useState('');

    const baseUrl = "http://localhost:9090/products";

    useEffect(() => { fetchProducts(); }, []);

    const notify = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(''), 3000);
    };

    const fetchProducts = () => {
        fetch(baseUrl)
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(() => notify("Failed to load products."));
    };

    const startEdit = (p) => {
        setEditId(p.id);
        setEditName(p.name);
        setEditAddress(p.address);
    };

    const cancelEdit = () => {
        setEditId(null);
        setEditName('');
        setEditAddress('');
    };

    const putProduct = (id) => {
        fetch(`${baseUrl}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: editName, address: editAddress })
        })
            .then(res => res.json())
            .then(() => {
                notify("Product updated successfully.");
                cancelEdit();
                fetchProducts();
            })
            .catch(() => notify("Update failed."));
    };

    const deleteProduct = (id) => {
        fetch(`${baseUrl}/${id}`, { method: "DELETE" })
            .then(() => {
                notify("Product deleted.");
                fetchProducts();
            })
            .catch(() => notify("Delete failed."));
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>All Products</h2>

            {message && <p style={styles.msg}>{message}</p>}

            {products.length === 0 ? (
                <p style={styles.empty}>No products found.</p>
            ) : (
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.thead}>
                            <th style={styles.th}>ID</th>
                            <th style={styles.th}>Name</th>
                            <th style={styles.th}>Address</th>
                            <th style={{ ...styles.th, textAlign: "center" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p, i) => (
                            <tr key={p.id} style={{ backgroundColor: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                                <td style={styles.td}>{p.id}</td>
                                <td style={styles.td}>
                                    {editId === p.id
                                        ? <input value={editName} onChange={(e) => setEditName(e.target.value)} style={styles.inlineInput} />
                                        : p.name}
                                </td>
                                <td style={styles.td}>
                                    {editId === p.id
                                        ? <input value={editAddress} onChange={(e) => setEditAddress(e.target.value)} style={styles.inlineInput} />
                                        : p.address}
                                </td>
                                <td style={{ ...styles.td, textAlign: "center" }}>
                                    {editId === p.id ? (
                                        <>
                                            <button onClick={() => putProduct(p.id)} style={btn("#2196F3")}>Save</button>
                                            <button onClick={cancelEdit} style={btn("#9E9E9E")}>Cancel</button>
                                        </>
                                    ) : (
                                        <>
                                            <button onClick={() => startEdit(p)} style={btn("#FF9800")}>Edit</button>
                                            <button onClick={() => deleteProduct(p.id)} style={btn("#f44336")}>Delete</button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

const btn = (color) => ({
    padding: "5px 14px",
    marginRight: "6px",
    backgroundColor: color,
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600"
});

const styles = {
    container: { maxWidth: "720px", margin: "40px auto", padding: "0 16px" },
    heading: { fontSize: "20px", color: "#222", marginBottom: "16px" },
    msg: { color: "green", marginBottom: "12px", fontSize: "14px" },
    empty: { color: "#999", textAlign: "center", marginTop: "30px" },
    table: { width: "100%", borderCollapse: "collapse", border: "1px solid #ddd", borderRadius: "8px", overflow: "hidden" },
    thead: { backgroundColor: "#2196F3" },
    th: { padding: "12px 14px", color: "#fff", fontWeight: "600", fontSize: "14px", textAlign: "left" },
    td: { padding: "11px 14px", fontSize: "14px", color: "#333", borderBottom: "1px solid #eee", verticalAlign: "middle" },
    inlineInput: { padding: "6px 8px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "13px", width: "100%", boxSizing: "border-box" }
};

export default ProductList;
