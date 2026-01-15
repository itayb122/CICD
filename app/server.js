// ============================================
// CI/CD Demo Application
// Author: Itay Benhamou
// ============================================

const http = require('http');
const config = require('./config');

const PORT = 3000;

// Get environment variables from Jenkins
const BUILD_NUMBER = process.env.BUILD_NUMBER || 'Local';
const BUILD_TIMESTAMP = process.env.BUILD_TIMESTAMP || new Date().toISOString();
const HOSTNAME = require('os').hostname();

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'healthy', timestamp: new Date().toISOString() }));
    return;
  }

  if (req.url === '/api/info') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      buildNumber: BUILD_NUMBER,
      buildTimestamp: BUILD_TIMESTAMP,
      hostname: HOSTNAME,
      config: config
    }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(generateHTML());
});

function generateHTML() {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${config.title} - CI/CD Dashboard</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Poppins', sans-serif;
            min-height: 100vh;
            background: linear-gradient(135deg, ${config.backgroundColor} 0%, ${config.secondaryColor} 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .container {
            background: white;
            border-radius: 24px;
            box-shadow: 0 25px 80px rgba(0, 0, 0, 0.3);
            max-width: 600px;
            width: 100%;
            overflow: hidden;
            animation: slideUp 0.6s ease-out;
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .header {
            background: linear-gradient(135deg, ${config.primaryColor} 0%, ${config.secondaryColor} 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
        }

        .header h1 {
            font-size: 1.8rem;
            font-weight: 700;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }

        .rocket {
            animation: bounce 2s infinite;
        }

        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }

        .status-badge {
            background: rgba(255, 255, 255, 0.2);
            padding: 15px 30px;
            border-radius: 50px;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-top: 20px;
            font-weight: 600;
            font-size: 1.1rem;
        }

        .status-dot {
            width: 12px;
            height: 12px;
            background: #4ade80;
            border-radius: 50%;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(1.2); }
        }

        .content {
            padding: 30px;
        }

        .info-grid {
            display: grid;
            gap: 15px;
        }

        .info-card {
            background: #f8fafc;
            border-radius: 12px;
            padding: 20px;
            display: flex;
            align-items: center;
            gap: 15px;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .info-card:hover {
            transform: translateX(5px);
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }

        .info-icon {
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, ${config.primaryColor} 0%, ${config.secondaryColor} 100%);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            flex-shrink: 0;
        }

        .info-content h3 {
            color: #64748b;
            font-size: 0.85rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .info-content p {
            color: #1e293b;
            font-size: 1.1rem;
            font-weight: 600;
            margin-top: 3px;
        }

        .message-box {
            background: linear-gradient(135deg, ${config.primaryColor}15 0%, ${config.secondaryColor}15 100%);
            border: 2px solid ${config.primaryColor}30;
            border-radius: 16px;
            padding: 25px;
            margin-top: 20px;
            text-align: center;
        }

        .message-box .emoji {
            font-size: 2.5rem;
            margin-bottom: 10px;
        }

        .message-box .message {
            color: ${config.primaryColor};
            font-size: 1.3rem;
            font-weight: 700;
        }

        .footer {
            background: #f8fafc;
            padding: 20px 30px;
            text-align: center;
            border-top: 1px solid #e2e8f0;
        }

        .tech-stack {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
        }

        .tech-item {
            display: flex;
            align-items: center;
            gap: 5px;
            color: #64748b;
            font-size: 0.9rem;
            font-weight: 600;
        }

        .author {
            margin-top: 15px;
            color: #94a3b8;
            font-size: 0.85rem;
        }

        .author a {
            color: ${config.primaryColor};
            text-decoration: none;
            font-weight: 600;
        }

        .author a:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1><span class="rocket">🚀</span> ${config.title}</h1>
            <p>CI/CD Deployment Dashboard</p>
            <div class="status-badge">
                <span class="status-dot"></span>
                ✅ DEPLOYED SUCCESSFULLY
            </div>
        </div>

        <div class="content">
            <div class="info-grid">
                <div class="info-card">
                    <div class="info-icon">📅</div>
                    <div class="info-content">
                        <h3>Deploy Time</h3>
                        <p>${BUILD_TIMESTAMP}</p>
                    </div>
                </div>

                <div class="info-card">
                    <div class="info-icon">🔢</div>
                    <div class="info-content">
                        <h3>Build Number</h3>
                        <p>#${BUILD_NUMBER}</p>
                    </div>
                </div>

                <div class="info-card">
                    <div class="info-icon">🐳</div>
                    <div class="info-content">
                        <h3>Container ID</h3>
                        <p>${HOSTNAME.substring(0, 12)}</p>
                    </div>
                </div>

                <div class="info-card">
                    <div class="info-icon">🌍</div>
                    <div class="info-content">
                        <h3>Environment</h3>
                        <p>${config.environment}</p>
                    </div>
                </div>
            </div>

            <div class="message-box">
                <div class="emoji">${config.emoji}</div>
                <div class="message">${config.message}</div>
            </div>
        </div>

        <div class="footer">
            <div class="tech-stack">
                <span class="tech-item">🔧 Jenkins</span>
                <span class="tech-item">🐳 Docker</span>
                <span class="tech-item">📦 ECR</span>
                <span class="tech-item">☁️ AWS</span>
                <span class="tech-item">🏗️ Terraform</span>
            </div>
            <p class="author">
                Built by <a href="https://www.linkedin.com/in/itay-benhamou-3194501b8" target="_blank">Itay Benhamou</a>
            </p>
        </div>
    </div>
</body>
</html>
  `;
}

server.listen(PORT, () => {
  console.log(\`
╔════════════════════════════════════════════╗
║     🚀 CI/CD Demo App Running!             ║
╠════════════════════════════════════════════╣
║  URL:    http://localhost:\${PORT}           ║
║  Build:  #\${BUILD_NUMBER}                   ║
║  Time:   \${BUILD_TIMESTAMP}                 ║
╚════════════════════════════════════════════╝
  \`);
});
