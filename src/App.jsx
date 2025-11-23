import React, { useState } from 'react';

const appointmentLink = 'https://forms.gle/REPLACE_WITH_YOUR_GOOGLE_FORM';

const LANG = {
  EN: {
    hospitalName: "Om Multispeciality Hospital",
    tagline: "Comprehensive care. Local heart.",
    desc: "Om Multispeciality Hospital provides modern healthcare with experienced specialists and advanced diagnostics — CT, MRI, Cath lab, ICU and 24/7 emergency services.",
    btnAppointment: "Book Appointment",
    btnMap: "View on Map",
    departments: "Departments & Services",
    deptList: ["Orthopedic", "Dermatology", "General Surgery", "Medicine", "Cardiology", "Trauma", "ICU", "Pathology", "X-ray", "CT/MRI Scan", "USG & 2D Echo"],
    facilities: "Key Facilities",
    hours: "Opening Hours",
    ourDoctors: "Our Doctors",
    gallery: "Gallery",
    contact: "Contact",
    quickLinks: "Quick Links",
    bookNow: "Book Appointment",
    apptForm: "Appointment Form",
    apptMsg: "Click below to fill appointment form.",
  },
  HI: {
    hospitalName: "ओम मल्टीस्पेशलिटी हॉस्पिटल",
    tagline: "बेहतर इलाज — आपके शहर में।",
    desc: "ओम मल्टीस्पेशलिटी हॉस्पिटल में अनुभवी डॉक्टरों द्वारा आधुनिक चिकित्सा सुविधा उपलब्ध है — CT, MRI, कैथ लैब, ICU और 24×7 इमरजेंसी।",
    btnAppointment: "अपॉइंटमेंट बुक करें",
    btnMap: "मैप पर देखें",
    departments: "विभाग और सेवाएँ",
    deptList: ["ऑर्थोपेडिक", "त्वचा रोग", "जनरल सर्जरी", "मेडिसिन", "कार्डियोलॉजी", "ट्रॉमा", "ICU", "पैथोलॉजी", "एक्स-रे", "CT/MRI स्कैन", "USG और 2D इको"],
    facilities: "मुख्य सुविधाएँ",
    hours: "कार्य समय",
    ourDoctors: "हमारे डॉक्टर",
    gallery: "गैलरी",
    contact: "संपर्क करें",
    quickLinks: "क्विक लिंक",
    bookNow: "अपॉइंटमेंट बुक करें",
    apptForm: "अपॉइंटमेंट फॉर्म",
    apptMsg: "अपॉइंटमेंट फॉर्म भरने के लिए नीचे क्लिक करें।",
  },
  MR: {
    hospitalName: "ओम मल्टीस्पेशालिटी हॉस्पिटल",
    tagline: "उत्तम उपचार — आपल्या शहरात.",
    desc: "ओम मल्टीस्पेशालिटी हॉस्पिटल येथे अनुभवी डॉक्टर्सद्वारे आधुनिक सुविधा — CT, MRI, कॅथलॅब, ICU आणि 24×7 आपत्कालीन सेवा उपलब्ध आहेत.",
    btnAppointment: "अपॉइंटमेंट बुक करा",
    btnMap: "नकाशावर पहा",
    departments: "विभाग व सेवा",
    deptList: ["हाडरोग", "त्वचारोग", "जनरल सर्जरी", "मेडिसिन", "कार्डिओलॉजी", "ट्रॉमा", "ICU", "पॅथॉलॉजी", "एक्स-रे", "CT/MRI स्कॅन", "USG व 2D इको"],
    facilities: "मुख्य सुविधा",
    hours: "वेळापत्रक",
    ourDoctors: "आमचे डॉक्टर्स",
    gallery: "गॅलरी",
    contact: "संपर्क",
    quickLinks: "क्विक लिंक्स",
    bookNow: "अपॉइंटमेंट बुक करा",
    apptForm: "अपॉइंटमेंट फॉर्म",
    apptMsg: "अपॉइंटमेंट फॉर्म भरण्यासाठी खाली क्लिक करा.",
  }
};

export default function App() {
  const [lang, setLang] = useState('EN');
  const t = LANG[lang];
  const gallery = [
    '/images/CATHLAB.jpg',
    '/images/CT Scan.jpg',
    '/images/HOSPITAL BUILDING.jpg',
    '/images/ICU.jpeg',
    '/images/MEDICAL.jpg',
    '/images/MRI Scan.jpg',
    '/images/OT 3.jpg',
    '/images/RECEPTION.jpg'
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="bg-black text-white py-2 text-center text-sm flex gap-4 justify-center">
        <button onClick={() => setLang('EN')}>English</button>
        <button onClick={() => setLang('HI')}>हिन्दी</button>
        <button onClick={() => setLang('MR')}>मराठी</button>
      </div>

      <header className="bg-white shadow p-6 text-center">
        <h1 className="text-2xl font-bold">{t.hospitalName}</h1>
      </header>

      <section className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-3">{t.tagline}</h2>
          <p className="text-gray-700 mb-5">{t.desc}</p>
          <div className="flex gap-3">
            <a href={appointmentLink} className="px-4 py-2 bg-blue-600 text-white rounded">{t.btnAppointment}</a>
            <a href="https://maps.app.goo.gl/4wnU61GC8heGLA4k6" className="px-4 py-2 border rounded">{t.btnMap}</a>
          </div>
        </div>
        <img src={gallery[2]} className="rounded shadow object-cover h-72 w-full" alt="Hospital" />
      </section>

      <section className="max-w-6xl mx-auto p-6">
        <h3 className="text-2xl font-bold mb-4">{t.departments}</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {t.deptList.map((d, i) => (
            <div key={i} className="bg-white p-3 rounded shadow text-center">{d}</div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto p-6">
        <h3 className="text-2xl font-bold mb-4">{t.gallery}</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {gallery.map((g, i) => (
            <img key={i} src={g} className="rounded shadow h-48 w-full object-cover" alt={`g-${i}`} />
          ))}
        </div>
      </section>

      <footer className="bg-white p-6 text-center border-t">
        <h4 className="font-bold mb-2">{t.contact}</h4>
        <p>New Arogya Nagar, Omerga</p>
        <p>Maharashtra - 413606</p>
        <p className="mt-2">📞 06009460096</p>
        <a href={appointmentLink} className="mt-3 inline-block px-4 py-2 bg-green-600 text-white rounded">{t.bookNow}</a>
        <p className="text-xs text-gray-500 mt-3">© {new Date().getFullYear()} Om Multispeciality Hospital</p>
      </footer>
    </div>
  );
}