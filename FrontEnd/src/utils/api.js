export const API_URL =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5001'
    : 'http://13.127.101.153:5000'; // <-- your EC2 IP + Backend PORT 5000

// If you have a domain like www.arunai.edu.in, use that instead:
// : 'https://your-domain.com';