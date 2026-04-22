const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Cloud App Status</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background-color: #f4f7f9;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
            }
            .card {
                background: white;
                padding: 2rem;
                border-radius: 12px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                text-align: center;
                max-width: 400px;
                width: 90%;
            }
            .status-icon {
                font-size: 50px;
                color: #2ecc71;
                margin-bottom: 1rem;
            }
            h1 {
                color: #2c3e50;
                margin-bottom: 0.5rem;
            }
            p {
                color: #7f8c8d;
                line-height: 1.6;
            }
            .badge {
                display: inline-block;
                background: #e8f5e9;
                color: #2e7d32;
                padding: 5px 15px;
                border-radius: 20px;
                font-weight: bold;
                font-size: 0.9rem;
                margin-top: 1rem;
            }
        </style>
    </head>
    <body>
        <div class="card">
            <div class="status-icon">✔</div>
            <h1>Cloud Deployment</h1>
            <p>Your application has been successfully containerized and deployed to the cloud environment.</p>
            <div class="badge">STATUS: HEALTHY</div>
        </div>
    </body>
    </html>
    `);
});

app.listen(port, () => console.log(`Server running on port ${port}`));
