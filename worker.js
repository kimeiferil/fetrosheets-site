// Cloudflare Worker script - FetroSheets Site
export default {
  async fetch(request) {
    const url = new URL(request.url);
    
    // Serve the main HTML page directly (no external fetch needed)
    if (url.pathname === "/" || url.pathname === "/index.html") {
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FetroSheets — for Kenyan Chamas</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background: #f8fafc;
            color: #1e293b;
            line-height: 1.5;
        }
        
        .container {
            max-width: 1100px;
            margin: 0 auto;
            padding: 2rem 1.5rem;
        }
        
        .header {
            margin-bottom: 3rem;
        }
        
        .header h1 {
            font-size: 2.5rem;
            font-weight: 600;
            letter-spacing: -0.02em;
            margin-bottom: 0.5rem;
            color: #0f172a;
        }
        
        .header p {
            font-size: 1.2rem;
            color: #475569;
            max-width: 650px;
        }
        
        .trust-note {
            margin: 2rem 0 3rem;
            padding: 1rem 0;
            border-top: 1px solid #e2e8f0;
            border-bottom: 1px solid #e2e8f0;
            color: #64748b;
            font-size: 0.95rem;
            display: flex;
            flex-wrap: wrap;
            gap: 2rem;
        }
        
        .pricing-section h2 {
            font-size: 2rem;
            font-weight: 500;
            margin-bottom: 2rem;
            color: #0f172a;
        }
        
        .pricing-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
            margin: 2rem 0 3rem;
        }
        
        .pricing-card {
            background: white;
            border-radius: 20px;
            padding: 2rem 1.8rem;
            border: 1px solid #e9eef2;
            transition: all 0.2s ease;
        }
        
        .pricing-card:hover {
            border-color: #94a3b8;
            background: #ffffff;
            box-shadow: 0 4px 12px rgba(0,0,0,0.02);
        }
        
        .pricing-card.popular {
            border: 1px solid #2563eb;
            background: #f8fafc;
            box-shadow: 0 4px 12px rgba(37,99,235,0.08);
        }
        
        .popular-tag {
            display: inline-block;
            background: #2563eb;
            color: white;
            font-size: 0.75rem;
            padding: 0.25rem 0.75rem;
            border-radius: 30px;
            margin-bottom: 1rem;
            font-weight: 500;
        }
        
        .package-name {
            font-size: 1.5rem;
            font-weight: 500;
            margin-bottom: 1rem;
            color: #0f172a;
        }
        
        .price {
            font-size: 2.2rem;
            font-weight: 500;
            margin-bottom: 1rem;
            color: #0f172a;
        }
        
        .price small {
            font-size: 0.9rem;
            font-weight: 400;
            color: #64748b;
        }
        
        .member-limit {
            color: #475569;
            font-size: 0.95rem;
            margin-bottom: 1.5rem;
            padding-bottom: 1.2rem;
            border-bottom: 1px solid #e9eef2;
        }
        
        .features {
            list-style: none;
            margin: 1.5rem 0 2rem;
        }
        
        .features li {
            margin: 0.8rem 0;
            color: #334155;
            font-size: 0.95rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .features li::before {
            content: "✓";
            color: #2563eb;
            font-weight: 500;
        }
        
        .btn {
            background: none;
            border: 1px solid #94a3b8;
            color: #1e293b;
            padding: 0.8rem 1.5rem;
            border-radius: 40px;
            font-size: 0.95rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.15s ease;
            text-decoration: none;
            display: inline-block;
            width: 100%;
            text-align: center;
        }
        
        .btn:hover {
            background: #f1f5f9;
            border-color: #64748b;
        }
        
        .btn-primary {
            background: #0f172a;
            border-color: #0f172a;
            color: white;
        }
        
        .btn-primary:hover {
            background: #1e293b;
            border-color: #1e293b;
        }
        
        .download-section {
            background: white;
            border-radius: 24px;
            padding: 3rem 2.5rem;
            margin: 4rem 0;
            border: 1px solid #e2e8f0;
        }
        
        .download-section h3 {
            font-size: 1.8rem;
            font-weight: 500;
            margin-bottom: 1rem;
            color: #0f172a;
        }
        
        .download-section p {
            color: #475569;
            max-width: 600px;
            margin-bottom: 2rem;
        }
        
        .download-btn {
            background: #0f172a;
            border-color: #0f172a;
            padding: 1rem 2.5rem;
            font-size: 1.1rem;
            width: auto;
            min-width: 240px;
        }
        
        .file-info {
            margin-top: 1rem;
            color: #64748b;
            font-size: 0.9rem;
        }
        
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 2rem;
            margin: 4rem 0;
        }
        
        .feature-item {
            background: white;
            padding: 2rem;
            border-radius: 20px;
            border: 1px solid #e2e8f0;
        }
        
        .feature-item h4 {
            font-size: 1.2rem;
            font-weight: 500;
            margin-bottom: 0.75rem;
            color: #0f172a;
        }
        
        .feature-item p {
            color: #475569;
            font-size: 0.95rem;
        }
        
        .testimonials {
            margin: 4rem 0;
        }
        
        .testimonials h2 {
            font-size: 1.8rem;
            font-weight: 500;
            margin-bottom: 2rem;
            color: #0f172a;
        }
        
        .testimonial-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
        }
        
        .testimonial-card {
            background: white;
            padding: 2rem;
            border-radius: 20px;
            border: 1px solid #e2e8f0;
        }
        
        .testimonial-text {
            color: #334155;
            margin-bottom: 1.5rem;
            font-style: normal;
        }
        
        .testimonial-author {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .author-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #e2e8f0;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #475569;
            font-weight: 500;
        }
        
        .author-info h5 {
            font-weight: 500;
            color: #0f172a;
            margin-bottom: 0.2rem;
        }
        
        .author-info p {
            color: #64748b;
            font-size: 0.85rem;
        }
        
        .faq-section {
            background: white;
            border-radius: 24px;
            padding: 3rem 2.5rem;
            margin: 4rem 0;
            border: 1px solid #e2e8f0;
        }
        
        .faq-section h3 {
            font-size: 1.8rem;
            font-weight: 500;
            margin-bottom: 2rem;
            color: #0f172a;
        }
        
        .faq-item {
            margin-bottom: 1.8rem;
        }
        
        .faq-question {
            font-weight: 500;
            margin-bottom: 0.5rem;
            color: #0f172a;
        }
        
        .faq-answer {
            color: #475569;
        }
        
        .footer {
            margin-top: 4rem;
            padding-top: 2rem;
            border-top: 1px solid #d4dce4;
            color: #64748b;
            font-size: 0.9rem;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
        }
        
        .footer-links {
            display: flex;
            gap: 2rem;
            flex-wrap: wrap;
        }
        
        .footer-links a {
            color: #475569;
            text-decoration: none;
        }
        
        .footer-links a:hover {
            color: #0f172a;
        }
        
        #licenseModal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            align-items: center;
            justify-content: center;
            z-index: 1000;
        }
        
        .modal-content {
            background: white;
            padding: 2.5rem;
            border-radius: 24px;
            max-width: 420px;
            margin: 1.5rem;
            position: relative;
        }
        
        .close-btn {
            position: absolute;
            top: 1.2rem;
            right: 1.5rem;
            font-size: 1.5rem;
            color: #94a3b8;
            cursor: pointer;
        }
        
        .license-code {
            background: #f1f5f9;
            padding: 1.5rem;
            border-radius: 12px;
            font-family: monospace;
            font-size: 1.1rem;
            margin: 1.5rem 0;
            word-break: break-all;
            color: #0f172a;
        }
        
        @media (max-width: 700px) {
            .container { padding: 1.5rem; }
            .header h1 { font-size: 2rem; }
            .download-section { padding: 2rem 1.5rem; }
            .footer { flex-direction: column; gap: 1rem; text-align: center; }
            .footer-links { justify-content: center; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>FetroSheets</h1>
            <p>For Kenyan chamas and small businesses — tracks contributions, loans, and syncs with M-PESA.</p>
        </div>
        
        <div class="trust-note">
            <span>🔒 used by 40+ chamas</span>
            <span>⚡ works with M-PESA SMS</span>
            <span>📱 Windows & Android</span>
        </div>
        
        <div class="pricing-section">
            <h2>Plans</h2>
            <div class="pricing-grid">
                <div class="pricing-card">
                    <div class="package-name">Basic</div>
                    <div class="price">KES 500 <small>one‑time</small></div>
                    <div class="member-limit">up to 15 members</div>
                    <ul class="features">
                        <li>manual contributions</li>
                        <li>digital ledger</li>
                        <li>PDF guide</li>
                        <li>basic reports</li>
                    </ul>
                    <button class="btn" onclick="showLicense('basic')">select</button>
                </div>
                
                <div class="pricing-card popular">
                    <div class="popular-tag">most chosen</div>
                    <div class="package-name">Pro</div>
                    <div class="price">KES 1,500 <small>one‑time</small></div>
                    <div class="member-limit">unlimited members</div>
                    <ul class="features">
                        <li>M-PESA SMS sync</li>
                        <li>growth charts</li>
                        <li>loan interest calculator</li>
                        <li>member statements</li>
                        <li>export to Excel/PDF</li>
                    </ul>
                    <button class="btn btn-primary" onclick="showLicense('pro')">select</button>
                </div>
                
                <div class="pricing-card">
                    <div class="package-name">Premium</div>
                    <div class="price">KES 2,500 <small>one‑time</small></div>
                    <div class="member-limit">unlimited members</div>
                    <ul class="features">
                        <li>all Pro features</li>
                        <li>advanced analytics</li>
                        <li>priority support</li>
                        <li>custom reports</li>
                        <li>backup & restore</li>
                        <li>multi‑device sync</li>
                    </ul>
                    <button class="btn" onclick="showLicense('premium')">select</button>
                </div>
            </div>
        </div>
        
        <div class="download-section">
            <h3>Download the app</h3>
            <p>Works on Windows 10 and 11. After installing, enter your license key.</p>
            <a href="https://drive.google.com/uc?export=download&id=1bkQ6iqEGvgtfI1-XMa8x2rN3gJ0EDcuD" 
               class="btn btn-primary download-btn" 
               onclick="trackDownload()">
                Download installer (18.5 MB)
            </a>
            <div class="file-info">version 2.0 • 64‑bit • virus‑checked</div>
        </div>
        
        <div class="features-grid">
            <div class="feature-item">
                <h4>Dashboard</h4>
                <p>See total savings, loans, and member activity at a glance.</p>
            </div>
            <div class="feature-item">
                <h4>M-PESA sync</h4>
                <p>Reads contribution SMS – no manual entry.</p>
            </div>
            <div class="feature-item">
                <h4>Loans</h4>
                <p>Simple or compound interest, tracks repayments.</p>
            </div>
            <div class="feature-item">
                <h4>Reports</h4>
                <p>Member statements and group summaries.</p>
            </div>
        </div>
        
        <div class="testimonials">
            <h2>From people using it</h2>
            <div class="testimonial-grid">
                <div class="testimonial-card">
                    <p class="testimonial-text">“We were using Excel before – this is much simpler. The M-PESA sync actually works.”</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">JK</div>
                        <div class="author-info">
                            <h5>James K.</h5>
                            <p>Umoja Welfare, 32 members</p>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <p class="testimonial-text">“Saves me hours every month. Loan tracking with interest is exactly what we needed.”</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">MA</div>
                        <div class="author-info">
                            <h5>Mary A.</h5>
                            <p>Pamoja Sisters, 25 members</p>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <p class="testimonial-text">“Support helped us set up quickly. Feels like it was built for Kenyan chamas.”</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">PO</div>
                        <div class="author-info">
                            <h5>Peter O.</h5>
                            <p>Westlands Business Group</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="faq-section">
            <h3>Common questions</h3>
            <div class="faq-item">
                <div class="faq-question">How does M-PESA sync work?</div>
                <div class="faq-answer">The app reads SMS notifications from M-PESA and records contributions automatically. You just grant permission once.</div>
            </div>
            <div class="faq-item">
                <div class="faq-question">Can I use it on more than one computer?</div>
                <div class="faq-answer">Yes – Pro and Premium include cloud sync. Install on multiple devices, data stays in sync.</div>
            </div>
            <div class="faq-item">
                <div class="faq-question">Is my data backed up?</div>
                <div class="faq-answer">Data is stored locally and synced to the cloud if you choose Pro or Premium. You can also export backups anytime.</div>
            </div>
            <div class="faq-item">
                <div class="faq-question">What if I need help?</div>
                <div class="faq-answer">Email us – we usually reply within a few hours. Premium includes priority support.</div>
            </div>
        </div>
        
        <div class="footer">
            <div class="footer-links">
                <a href="#">email</a>
                <a href="#">whatsapp</a>
                <a href="#">privacy</a>
            </div>
            <div>© 2026 · FetroSheets</div>
        </div>
    </div>
    
    <div id="licenseModal">
        <div class="modal-content">
            <span class="close-btn" onclick="closeModal()">&times;</span>
            <h3 style="font-size: 1.5rem; font-weight: 500;">Your license key</h3>
            <div class="license-code" id="licenseKey">FETRO-XXXX-XXXX</div>
            <p style="color: #475569; margin-bottom: 1.5rem;">Use this key when you open the app.</p>
            <a href="https://drive.google.com/uc?export=download&id=1bkQ6iqEGvgtfI1-XMa8x2rN3gJ0EDcuD" 
               class="btn btn-primary" 
               style="width: 100%; margin-bottom: 0.5rem;">
                Download app
            </a>
            <button onclick="closeModal()" style="background: none; border: none; color: #64748b; cursor: pointer; margin-top: 0.5rem;">close</button>
        </div>
    </div>
    
    <script>
        function showLicense(plan) {
            const codes = {
                basic: 'FETRO-BASIC-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
                pro: 'FETRO-PRO-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
                premium: 'FETRO-PREM-' + Math.random().toString(36).substring(2, 8).toUpperCase()
            };
            document.getElementById('licenseKey').innerText = codes[plan];
            document.getElementById('licenseModal').style.display = 'flex';
        }
        
        function closeModal() {
            document.getElementById('licenseModal').style.display = 'none';
        }
        
        function trackDownload() {
            return true;
        }
        
        window.onclick = function(e) {
            const modal = document.getElementById('licenseModal');
            if (e.target === modal) modal.style.display = 'none';
        };
    </script>
</body>
</html>`;
      
      return new Response(html, {
        headers: { "content-type": "text/html;charset=UTF-8" },
      });
    }
    
    // Handle license generation API
    if (url.pathname === "/api/generate-license" && request.method === "POST") {
      try {
        const { plan } = await request.json();
        const license = generateLicense(plan);
        return new Response(JSON.stringify({ license }), {
          headers: { "content-type": "application/json" },
        });
      } catch (error) {
        return new Response(JSON.stringify({ error: "Invalid request" }), {
          status: 400,
          headers: { "content-type": "application/json" },
        });
      }
    }
    
    // Serve other static files (if any)
    return new Response("Not found", { status: 404 });
  },
};

function generateLicense(plan) {
  const prefix = plan === 'basic' ? 'BASIC' : plan === 'pro' ? 'PRO' : 'PREMIUM';
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `FETRO-${prefix}-${random}`;
}