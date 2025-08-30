import express from 'express';
import { PrismaClient } from '@prisma/client';
import cors from 'cors';

const app = express();
const prisma = new PrismaClient();

// Configure CORS for a specific origin
app.use(cors({
    origin: 'http://localhost:3000', // Change this to your frontend's domain
}));

app.use(express.json());

// POST endpoint to save admission form data
app.post('/submit-admission', async (req, res) => {
    const { name, email, phone, course } = req.body;

    // --- Input Validation ---
    if (!name || !email || !phone || !course) {
        return res.status(400).json({ error: 'All fields are required.' });
    }
    
    // Simple email format validation
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        return res.status(400).json({ error: 'Invalid email format.' });
    }

    // Simple phone number validation (e.g., 10 digits)
    if (!/^\d{10}$/.test(phone)) {
        return res.status(400).json({ error: 'Invalid phone number format.' });
    }

    try {
        const form = await prisma.admissionForm.create({
            data: { name, email, phone, course },
        });
        
        // Success response
        res.status(200).json({ message: 'Form submitted successfully', data: form });
    } catch (error) {
        // --- Improved Error Handling ---
        console.error('Failed to submit form:', error); // Log full error on the server
        res.status(500).json({ error: 'An internal server error occurred.' }); // Send a generic message to the client
    }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});