'use client';
import './page.css';
import { useState } from 'react';

export default function ComplaintForm() {
    const [form, setForm] = useState({
        name: '', contact: '', area: '', complaintType: '', description: ''
    });
    const [showSuccess, setShowSuccess] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitted:', form);
        setShowSuccess(true);
        setForm({ name: '', contact: '', area: '', complaintType: '', description: '' });

        setTimeout(() => setShowSuccess(false), 3000); // Hide success popup after 3 seconds
    };

    return (
        <div className="form-container">
            <h1 className="form-title">EcoNova Complaint Form</h1>
            <form onSubmit={handleSubmit}>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" className="form-input" required />
                <input name="contact" value={form.contact} onChange={handleChange} placeholder="Contact Info" className="form-input" required />
                <input name="area" value={form.area} onChange={handleChange} placeholder="Area / Locality" className="form-input" required />
                <input name="complaintType" value={form.complaintType} onChange={handleChange} placeholder="Complaint Type" className="form-input" required />
                <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe the issue" className="form-textarea" required />
                <button type="submit" className="form-button">Submit Complaint</button>
            </form>

            {showSuccess && (
                <>
                    <div className="backdrop"></div>
                    <div className="success-popup">
                        <h2>🎉 Complaint Submitted!</h2>
                        <p>Thank you for reporting the issue. We'll take action soon!</p>
                    </div>
                </>
            )}
        </div>
    );
}
