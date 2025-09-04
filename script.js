// Simple client-side behaviour: download a lightweight resume as text

document.addEventListener('DOMContentLoaded', function(){

  const downloadBtn = document.getElementById('downloadBtn');

  if(!downloadBtn) return;

  downloadBtn.addEventListener('click', function(e){

    e.preventDefault();

    const resume = `Poongkavya C\n\nCAREER OBJECTIVE\nLooking for an entry-level opportunity where I can apply my academic knowledge, adapt to new challenges, and contribute to organisational growth.\n\nEDUCATION & CERTIFICATIONS\n- PGDCA (Post Graduate Diploma in Computer Applications)\n- Chat GPT for Microsoft PowerPoint and Excel\n- Employability Skill Program — Mahindra Pride Classroom\n- Digital training on Microsoft Excel, Word, PowerPoint\n- Centum scorer award in Corporate Accounting\n\nPROJECTS\n- Fabric Order System (University project): Designed a basic inventory and sales tracking system for fabric management using SQL and Excel sheets.\n- Expense Tracker (PGDCA Mini project): Developed a system to track personal expenses using Excel formulas and charts.\n\nSKILLS\nMS Word, MS Excel, PowerPoint, Tally Prime (basic), Canva, English, Tamil\n\nCONTACT\nEmail: put-your-email@example.com\n\n(Replace contact details before sharing)\n`;

    const blob = new Blob([resume], {type: 'text/plain;charset=utf-8'});

    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');

    a.href = url;

    a.download = 'Poongkavya_C_Resume.txt';

    document.body.appendChild(a);

    a.click();

    a.remove();

    URL.revokeObjectURL(url);

  });

});