const express = require('express');
const { MessagingResponse } = require('twilio').twiml;

const app = express();

// Middleware to parse incoming XML/URL-encoded data from Twilio
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Root route for Railway health check
app.get('/', (req, res) => {
    res.send('Twilio Auto-Reply Server is Running Successfully!');
});

// Main webhook route to handle incoming Twilio messages
app.post('/sms-reply', (req, res) => {
    try {
        const twiml = new MessagingResponse();

        // Official English notification message
        const officialMessage = "Hello, I am your assistant. Due to an inconvenience on your end, your parcel has been returned to us. You must visit the Edmand Office at Wellawatte, Colombo 6 to collect it. Thank you!";

        // Set the message body inside TwiML response
        twiml.message(officialMessage);

        // Send the response back to Twilio as XML
        res.type('text/xml');
        res.send(twiml.toString());
        
    } catch (error) {
        console.error("Error processing Twilio request:", error);
        res.status(500).send("Internal Server Error");
    }
});

// Dynamically bind to the port provided by Railway or fallback to 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is live and running on port ${PORT}`);
});
