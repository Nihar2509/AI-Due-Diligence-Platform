@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Poppins',sans-serif;
}

:root{
    --primary:#0F172A;
    --secondary:#1E3A8A;
    --accent:#2563EB;
    --success:#16A34A;
    --danger:#DC2626;
    --warning:#F59E0B;
    --bg:#F8FAFC;
    --white:#FFFFFF;
    --text:#111827;
    --gray:#6B7280;
    --border:#E5E7EB;
}

body{
    background:var(--bg);
    color:var(--text);
}

/* =====================
   Topbar
===================== */

.topbar{
    background:var(--white);
    display:flex;
    justify-content:space-between;
    align-items:center;
    padding:20px 60px;
    box-shadow:0 2px 12px rgba(0,0,0,.08);
    position:sticky;
    top:0;
    z-index:100;
}

.logo h2{
    color:var(--primary);
}

.top-actions{
    display:flex;
    gap:15px;
}

.top-actions button{
    padding:10px 20px;
    border:none;
    border-radius:8px;
    cursor:pointer;
    color:white;
    background:linear-gradient(135deg,#2563EB,#1D4ED8);
    transition:.3s;
}

.top-actions button:hover{
    transform:translateY(-2px);
}

/* =====================
   Banner
===================== */

.banner img{
    width:100%;
    height:320px;
    object-fit:cover;
}

/* =====================
   Company
===================== */

.company{
    max-width:1200px;
    margin:-70px auto 30px;
    background:white;
    border-radius:18px;
    padding:30px;
    display:flex;
    align-items:center;
    gap:30px;
    box-shadow:0 12px 30px rgba(0,0,0,.08);
}

.company-logo{
    width:120px;
    height:120px;
    border-radius:50%;
    border:5px solid white;
    object-fit:cover;
}

.company h1{
    color:var(--primary);
    margin-bottom:10px;
}

.company p{
    color:var(--gray);
    margin-bottom:15px;
}

.score{
    display:inline-block;
    background:#DCFCE7;
    color:#15803D;
    padding:8px 16px;
    border-radius:20px;
    font-weight:600;
}

/* =====================
   Info Cards
===================== */

.info-grid{
    max-width:1200px;
    margin:30px auto;
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
    gap:20px;
}

.info-card{
    background:white;
    border-radius:15px;
    padding:25px;
    text-align:center;
    box-shadow:0 10px 25px rgba(0,0,0,.08);
}

.info-card h3{
    color:var(--gray);
    margin-bottom:10px;
}

.info-card h2{
    color:var(--primary);
}

/* =====================
   About & Report
===================== */

.about,
.report{
    max-width:1200px;
    margin:30px auto;
    background:white;
    padding:30px;
    border-radius:18px;
    box-shadow:0 10px 25px rgba(0,0,0,.08);
}

.about h2,
.report h2{
    color:var(--primary);
    margin-bottom:20px;
}

.about p{
    line-height:30px;
    color:var(--gray);
}

.report ul{
    list-style:none;
}

.report li{
    padding:12px 0;
    border-bottom:1px solid var(--border);
}

/* =====================
   Buttons
===================== */

.actions{
    max-width:1200px;
    margin:40px auto 60px;
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
    gap:20px;
}

.actions button{
    padding:15px;
    border:none;
    border-radius:10px;
    cursor:pointer;
    color:white;
    font-size:15px;
    font-weight:600;
    transition:.3s;
}

.actions button:hover{
    transform:translateY(-3px);
}

.approve{
    background:#16A34A;
}

.reject{
    background:#DC2626;
}

.meeting{
    background:#2563EB;
}

.message{
    background:#1E3A8A;
}

.download{
    background:#111827;
}

/* =====================
   Responsive
===================== */

@media(max-width:768px){

.topbar{
    flex-direction:column;
    gap:20px;
    padding:20px;
}

.company{
    flex-direction:column;
    text-align:center;
    margin:20px;
}

.info-grid,
.about,
.report,
.actions{
    margin:20px;
}

.banner img{
    height:220px;
}

}