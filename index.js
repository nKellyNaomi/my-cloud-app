const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// The perfect simple web application UI
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Cloud Deployment | Status</title>
        <style>
            :root {
                --primary: #4f46e5;
                --success: #22c55e;
                --bg: #f8fafc;
            }
            body {
                font-family: 'Inter', -apple-system, sans-serif;
                background-color: var(--bg);
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
            }
            .container {
                background: white;
                padding: 40px;
                border-radius: 20px;
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
                text-align: center;
                max-width: 450px;
                border: 1px solid #e2e8f0;
            }
            .status-blob {
                height: 12px;
                width: 12px;
                background-color: var(--success);
                border-radius: 50%;
                display: inline-block;
                margin-right: 8px;
                box-shadow: 0 0 0 4px #dcfce7;
            }
            .badge {
                display: inline-flex;
                align-items: center;
                background: #f1f5f9;
                padding: 6px 16px;
                border-radius: 99px;
                font-size: 0.85rem;
                font-weight: 600;
                color: #475569;
                margin-bottom: 20px;
            }
            h1 {
                color: #1e293b;
                font-size: 1.8rem;
                margin: 0 0 15px 0;
            }
            p {
                color: #64748b;
                line-height: 1.6;
                margin-bottom: 30px;
            }
            .stack {
                display: flex;
                justify-content: center;
                gap: 10px;
                border-top: 1px solid #f1f5f9;
                padding-top: 25px;
            }
            .tag {
                font-size: 0.75rem;
                background: #eef2ff;
                color: var(--primary);
                padding: 4px 10px;
                border-radius: 6px;
                font-weight: 700;
                text-transform: uppercase;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="badge">
                <span class="status-blob"></span>
                System Healthy
            </div>
            <h1>Cloud App Verified</h1>
            <p>This application was automatically built, tested, and deployed using a professional CI/CD pipeline.</p>
            
            <div class="stack">
                <span class="tag">Docker</span>
                <span class="tag">GitHub Actions</span>
                <span class="tag">Render Cloud</span>
            </div>
        </div>
    </body>
    </html>
    `);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
