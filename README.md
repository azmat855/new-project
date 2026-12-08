ISCC kaise kaam karta hai (Roman Urdu mein)
Pehle bunyadi idea

Ye app 3 hisson se milkar chalti hai:

Browser (React)  →  Backend (Express API)  →  MongoDB
   Frontend            Backend                Database
Frontend woh screen hai jo aap dekhte hain (buttons, forms, charts).
Backend dimagh hai. Saara hisaab (compliance score, risk, findings) yahin hota hai.
MongoDB mein saara data save hota hai.

Frontend khud kuch nahi karta. Har button dabane par Axios backend ko request bhejta hai, backend MongoDB se data le kar jawab deta hai, aur frontend usay screen par dikha deta hai.

Step 0: Pehli dafa setup
cd Backend
npm install
npm run seed     ← demo data banata hai
npm run dev      ← backend start

npm run seed ye cheezein banata hai:

Admin account (email/password .env se)
Auditor account
SMIU University organization
10 security policies

Dusre terminal mein cd Frontend, npm install, npm run dev chalayen. Phir browser mein http://localhost:5173 kholein.

Step 1: Login kaise hota hai
Aap email aur password likh kar Login dabate hain.
Frontend POST /api/auth/login bhejta hai.
Backend MongoDB mein email dhoondta hai.
Backend aap ka password bcrypt se compare karta hai. Password database mein asli shakal mein nahi hota, sirf hash hota hai.
Sahi hone par backend ek JWT token wapas deta hai.
Frontend ye token local storage mein rakh leta hai.
Is ke baad har request ke saath ye token khud lag jata hai: Authorization: Bearer <token>.
Backend ka protect middleware har request par token check karta hai. Token na ho ya galat ho to 401 milta hai.

Role check: authorize("admin") middleware dekhta hai ke aap admin hain ya nahi. Auditor admin ke routes khole to 403 Forbidden milta hai.

Step 2: Admin ka kaam

Admin login karke ye cheezein manage karta hai:

Module	Admin kya karta hai
Organizations	Naya organization banata hai (naam, employees, servers, contact)
Policies	Security policies add/edit/delete karta hai
Auditors	Auditor ke account banata hai aur organization assign karta hai
Settings	App ki settings switches se on/off karta hai

Misal: Admin "Add Organization" dabata hai, form bharta hai, frontend POST /api/organizations bhejta hai, backend validate karke MongoDB mein save kar deta hai, aur table mein naya organization nazar aata hai.

Step 3: Assessment banana

Auditor "Create Assessment" dabata hai aur title, organization, dates, audit type bharta hai.

Backend ye khud karta hai:

Assessment record banata hai.
15 sawalon wali checklist automatically bana deta hai (5 categories, har ek mein 3 sawal).
Auditor ko notification bhejta hai ke naya assessment mila hai.

Auditor sirf apne assigned assessments dekh sakta hai. Admin sab dekh sakta hai.

Step 4: Security Checklist (sab se zaroori hissa)

15 sawal 5 categories mein hain: Password, Antivirus, Firewall, Backup, Access Control.

Har sawal par auditor ye karta hai:

Yes / No / Not Applicable chunta hai
Comments likhta hai
Zaroorat ho to evidence upload karta hai

Do option hain:

Save Draft: adhoora jawab save hota hai (PUT .../assessment/:id). Baad mein wapas aa sakte hain.
Submit: poora checklist bhar kar final submit hota hai (POST .../submit). Agar koi sawal baqi ho to backend submit rok deta hai.
Step 5: Submit karte hi backend kya karta hai

Ye sab automatically hota hai:

(a) Compliance score nikalta hai
Score = (Yes ki ginti / (Yes + No)) × 100
Yes = compliant
No = non-compliant
Not Applicable = hisaab se bahar

Misal: 15 mein se 10 Yes, 3 No, 2 Not Applicable ho to hisaab 10 / 13 × 100 = 76.9%.

Ye hisaab sirf backend mein hota hai. Frontend ke bheje hue number par bharosa nahi kiya jata.

(b) Findings banata hai

Har No jawab ke liye ek finding banti hai. Misal: "Firewall enabled nahi hai". Dobara submit karne par duplicate findings nahi banti, purani wali update hoti hai.

(c) Risk nikalta hai

Har finding ke liye risk banta hai:

Risk Score = Likelihood × Impact   (dono 1 se 5)
Score	Level
1–4	Low
5–9	Medium
10–16	High
17–25	Critical
(d) Recommendations banata hai

Har finding ke liye ek corrective action banta hai, jis mein priority, due date aur status (Pending) hota hai.

(e) Notification bhejta hai

Assessment complete hone ki notification aati hai. Navbar ki bell mein unread count dikhta hai.

Step 5 ka poora flow ek nazar mein
Auditor "Submit" dabata hai
        ↓
Backend: kya sab sawal answered hain?  (nahi → error)
        ↓
Compliance % calculate
        ↓
Har "No" par → Finding banao
        ↓
Har Finding par → Risk score nikalo
        ↓
Har Finding par → Recommendation banao
        ↓
Assessment status = Completed
        ↓
Notification bhejo
Step 6: Evidence upload

Auditor title aur assessment chun kar file upload karta hai (PDF, DOCX, JPG, PNG).

Multer file ko Backend/uploads/ folder mein rakhta hai.
MongoDB mein sirf file ki details save hoti hain (naam, type, kisne upload ki, kab).
Sirf login shuda user hi evidence dekh sakta hai.
Step 7: Report banana aur PDF download
Auditor "Generate Report" dabata hai.
Backend MongoDB se actual data jama karta hai: organization, compliance %, findings, risks, recommendations.
Report ka record save hota hai.
"Download PDF" dabane par jsPDF browser mein hi PDF bana kar download kar deta hai.
Step 8: Follow-up tracking

Recommendations ka status ye ho sakta hai: Pending → In Progress → Completed. Agar due date guzar jaye aur kaam Completed na ho, to system use Overdue dikhata hai. Admin aur auditor yahan dekhte hain ke organization ne kaam kiya ya nahi.

Step 9: Dashboard

Dashboard ke saare numbers MongoDB se aate hain:

Cards: total organizations, policies, assessments, compliant/non-compliant, critical risks
Risk chart: /api/dashboard/charts MongoDB aggregation se count karta hai
Monthly chart: pichle 6 mahine ke assessments gin kar deta hai
Recent findings aur recommendations ki list

Kuch bhi hardcoded nahi hai. Naya data aate hi chart khud badal jata hai.

Step 10: Forgot Password
User email likhta hai (/forgot-password).
Backend ek random token banata hai, lekin database mein sirf uska hash rakhta hai.
Token 15 minute mein expire ho jata hai.
Development mein reset link backend ke console mein print hota hai. SMTP set ho to email se jata hai.
User link kholta hai (/reset-password/:token) aur naya password daalta hai.
Backend token verify karke password badal deta hai aur token mita deta hai.
Email maujood ho ya na ho, backend hamesha ek hi jaisa jawab deta hai, taake koi andaza na laga sake ke kaun sa email registered hai.
Poora scenario ek jagah
Admin login
  → SMIU organization + policies + auditor banata hai
  → Auditor ko organization assign karta hai

Auditor login
  → Assessment banata hai (15 sawal auto ban jate hain)
  → Checklist bharta hai, evidence lagata hai
  → Submit karta hai

Backend (khud)
  → Score nikalta hai
  → Findings + Risks + Recommendations banata hai
  → Notification bhejta hai

Auditor
  → PDF report download karta hai

Admin + Auditor
  → Recommendations ka follow-up karte hain
  → Overdue wale nazar aate hain
Yaad rakhne wali 3 baatein
Business logic backend mein hai: score, risk, findings. Frontend sirf dikhata hai.
Do layers ki hifazat hai: frontend sidebar role ke hisaab se links chhupata hai, aur backend middleware asli rok-tok karta hai.
Config .env mein hai: passwords, JWT secret, database URL, kuch bhi code mein likha nahi hota.

Agar kisi ek hisse (jaise checklist ya risk calculation) ko aur gehrai se samajhna ho, to bata dein, main us ka code-level explanation bhi de dunga. Presentation ya viva ke liye is ka chhota summary chahiye ho to wo bhi bata dein.

Claude works directly with your codebase