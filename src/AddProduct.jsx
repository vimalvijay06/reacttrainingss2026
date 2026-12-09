import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddProduct() {

    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !address) { setMessage("Please fill in all fields."); return; }

        fetch("http://localhost:9090/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, address })
        })
            .then(res => res.json())
            .then(() => navigate('/'))
            .catch(() => setMessage("Failed to add product."));
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>Add Product</h2>

            {message && <p style={styles.error}>{message}</p>}

            <form onSubmit={handleSubmit} style={styles.form}>
                <label style={styles.label}>Name</label>
                <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={styles.input}
                />

                <label style={styles.label}>Address</label>
                <input
                    type="text"
                    placeholder="Enter address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    style={styles.input}
                />

                <div style={styles.btnRow}>
                    <button type="submit" style={styles.btnGreen}>Add Product</button>
                    <button type="button" onClick={() => navigate('/')} style={styles.btnGray}>Cancel</button>
                </div>
            </form>
        </div>
    );
}

const styles = {
    container: { maxWidth: "480px", margin: "40px auto", padding: "30px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#fff" },
    heading: { marginBottom: "20px", fontSize: "20px", color: "#222" },
    form: { display: "flex", flexDirection: "column" },
    label: { marginBottom: "5px", fontSize: "14px", fontWeight: "600", color: "#444" },
    input: { padding: "9px 12px", marginBottom: "16px", border: "1px solid #ccc", borderRadius: "5px", fontSize: "14px", outline: "none" },
    btnRow: { display: "flex", gap: "10px", marginTop: "4px" },
    btnGreen: { padding: "9px 20px", backgroundColor: "#4CAF50", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "14px", fontWeight: "600" },
    btnGray: { padding: "9px 20px", backgroundColor: "#9E9E9E", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "14px", fontWeight: "600" },
    error: { color: "red", marginBottom: "12px", fontSize: "14px" }
};

export default AddProduct;
