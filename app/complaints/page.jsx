'use client';
import { useState, useEffect } from 'react';
import './complaints.css';

export default function AdminComplaints() {
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const access = window.prompt("Enter Admin Password:");
        if (access === "econova123") {
            setIsAdmin(true);
        } else {
            alert("Unauthorized access. Redirecting...");
            window.location.href = "/";
        }
    }, []);

    const [complaints, setComplaints] = useState([
        { name: 'John', contact: '12345', area: 'Sector A', complaintType: 'Plastic Waste', description: 'Garbage dumped', date: '2025-07-14' },
        { name: 'Sara', contact: '67890', area: 'Sector B', complaintType: 'Water Leakage', description: 'Pipeline broken', date: '2025-07-13' }
    ]);

    if (!isAdmin) return null; // Don't show anything until verified

    return (
        <div className="admin-container">
            <h1 className="admin-title">Admin Complaints Dashboard</h1>
            <table className="complaint-table">
                <thead>
                    <tr>
                        <th>Name</th><th>Contact</th><th>Area</th><th>Type</th><th>Description</th><th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {complaints.map((c, index) => (
                        <tr key={index}>
                            <td>{c.name}</td>
                            <td>{c.contact}</td>
                            <td>{c.area}</td>
                            <td>{c.complaintType}</td>
                            <td>{c.description}</td>
                            <td>{c.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
