// src/data/doctors.js
// Frontend Fake API - Pretends to be a Server
// Later we can replace this with real backend fetch()

export const SPEC_MAP = {
  "General Physician": "General Physician",
  "Women's Health": "Gynaecology",
  "Skin Specialist": "Dermatology",
  "Pediatrician": "Pediatrics",
  "Dentist": "Dentistry",
  "Eye Specialist": "Ophthalmology",
  "Ear, Nose & Throat": "ENT",
  "Ear Nose Throat": "ENT",
  "ENT Specialist": "ENT",
  "Cardiologist": "Cardiology",
  "Neurologist": "Neurology",
  "Orthopedic": "Orthopedics",
  "Psychiatrist": "Psychiatry",
  "Oncologist": "Oncology",
};

export const normalizeSpec = (raw) => SPEC_MAP[raw] || raw;

export const doctors = [
  // ========== 1. GENERAL PHYSICIAN ==========
  { id: 1, name: "Dr. Ravishankar Reddy C R", spec: "General Physician", exp: 33, rating: 86, stories: 1179, patients: 25000, feesPhysical: 1000, feesVideo: 649, city: "Bangalore", area: "Sarjapur", languages: ["English", "Kannada", "Hindi"], physical: true, video: true, online: true, nextAvailable: "03:30 PM Today", clinic: "Sarjapur Clinic and Diagnostic Zone", tag: "AD",
    clinics: [
      { area: "Sarjapur", clinic: "Sarjapur Clinic and Diagnostic Zone", feesPhysical: 1000, distance: "1.0 km" },
      { area: "Whitefield", clinic: "Sarjapur Clinic - Whitefield Branch", feesPhysical: 900, distance: "4.2 km" },
      { area: "HSR Layout", clinic: "Sarjapur Clinic - HSR Branch", feesPhysical: 950, distance: "3.5 km" },
    ] },
  { id: 2, name: "Dr. Ranga Naik", spec: "General Physician", exp: 49, rating: 90, stories: 890, patients: 18000, feesPhysical: 800, feesVideo: 599, city: "Bangalore", area: "HSR Layout", languages: ["English", "Kannada"], physical: true, video: false, online: false, nextAvailable: "03:30 PM Today", clinic: "Naik Clinic", tag: "",
    clinics: [
      { area: "HSR Layout", clinic: "Naik Clinic", feesPhysical: 800, distance: "0.9 km" },
      { area: "JP Nagar", clinic: "Naik Clinic - JP Nagar", feesPhysical: 750, distance: "4.8 km" },
    ] },
  { id: 3, name: "Dr. Aditya Pradhan", spec: "General Physician", exp: 20, rating: 95, stories: 2100, patients: 32000, feesPhysical: 900, feesVideo: 499, city: "Bangalore", area: "Indiranagar", languages: ["English", "Hindi"], physical: true, video: true, online: true, nextAvailable: "04:00 PM Today", clinic: "CareOne Clinic", tag: "CareOne Assured",
    clinics: [
      { area: "Indiranagar", clinic: "CareOne Clinic", feesPhysical: 900, distance: "1.1 km" },
      { area: "Whitefield", clinic: "CareOne Clinic - Whitefield", feesPhysical: 850, distance: "5.2 km" },
    ] },
  { id: 4, name: "Dr. Raka Sengupta", spec: "General Physician", exp: 9, rating: 93.86, stories: 3200, patients: 15474, feesPhysical: 700, feesVideo: 649, city: "Online", area: "All India", languages: ["Hindi", "Bengali", "English"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },
  { id: 5, name: "Dr. Gauri Hood", spec: "General Physician", exp: 18, rating: 92.61, stories: 4100, patients: 25743, feesPhysical: 800, feesVideo: 599, city: "Online", area: "All India", languages: ["Hindi", "English"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },

  // ========== 2. WOMEN'S HEALTH / GYNAECOLOGY ==========
  { id: 6, name: "Dr. Pasupuleti Mounika", spec: "Gynaecology", dept: "Women's Health", exp: 7, rating: 94, stories: 1200, patients: 9506, feesPhysical: 800, feesVideo: 594, city: "Bangalore", area: "Whitefield", languages: ["English", "Telugu"], physical: true, video: true, online: true, nextAvailable: "05:00 PM Today", clinic: "Mounika Women's Clinic", tag: "",
    clinics: [
      { area: "Whitefield", clinic: "Mounika Women's Clinic", feesPhysical: 800, distance: "1.2 km" },
      { area: "JP Nagar", clinic: "Mounika Women's Clinic - JP Nagar", feesPhysical: 700, distance: "5.0 km" },
    ] },
  { id: 7, name: "Dr. Aastha Jain", spec: "Gynaecology", dept: "Women's Health", exp: 10, rating: 96, stories: 1800, patients: 14500, feesPhysical: 900, feesVideo: 649, city: "Online", area: "All India", languages: ["Hindi", "English"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },
  { id: 8, name: "Dr. Suman Singh", spec: "Gynaecology", dept: "Women's Health", exp: 15, rating: 92, stories: 2100, patients: 21000, feesPhysical: 1000, feesVideo: 699, city: "Bangalore", area: "JP Nagar", languages: ["English", "Hindi"], physical: true, video: true, online: false, nextAvailable: "Tomorrow 10:00 AM", clinic: "Suman Women's Care", tag: "",
    clinics: [
      { area: "JP Nagar", clinic: "Suman Women's Care", feesPhysical: 1000, distance: "1.0 km" },
      { area: "Whitefield", clinic: "Suman Women's Care - Whitefield", feesPhysical: 900, distance: "6.1 km" },
    ] },
  { id: 9, name: "Dr. Rutuja Kulkarni", spec: "Gynaecology", dept: "Women's Health", exp: 8, rating: 91, stories: 950, patients: 8900, feesPhysical: 700, feesVideo: 549, city: "Online", area: "All India", languages: ["English", "Marathi", "Hindi"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },

  // ========== 3. SKIN SPECIALIST / DERMATOLOGY ==========
  { id: 10, name: "Dr. Ankit Singh", spec: "Dermatology", dept: "Skin Specialist", exp: 14, rating: 95, stories: 3200, patients: 42731, feesPhysical: 900, feesVideo: 649, city: "Bangalore", area: "Koramangala", languages: ["English", "Hindi"], physical: true, video: true, online: true, nextAvailable: "Available Now", clinic: "SkinGlow Clinic", tag: "",
    clinics: [
      { area: "Koramangala", clinic: "SkinGlow Clinic", feesPhysical: 900, distance: "1.3 km" },
      { area: "HSR Layout", clinic: "SkinGlow Clinic - HSR", feesPhysical: 850, distance: "2.8 km" },
    ] },
  { id: 11, name: "Dr. Priya Sharma", spec: "Dermatology", dept: "Skin Specialist", exp: 12, rating: 93, stories: 2100, patients: 19800, feesPhysical: 850, feesVideo: 599, city: "Bangalore", area: "HSR Layout", languages: ["English", "Hindi"], physical: true, video: true, online: false, nextAvailable: "06:00 PM Today", clinic: "Glow Skin Clinic", tag: "",
    clinics: [
      { area: "HSR Layout", clinic: "Glow Skin Clinic", feesPhysical: 850, distance: "1.0 km" },
      { area: "JP Nagar", clinic: "Glow Skin Clinic - JP Nagar", feesPhysical: 800, distance: "3.9 km" },
    ] },
  { id: 12, name: "Dr. Harshavardhana R", spec: "Dermatology", dept: "Skin Specialist", exp: 11, rating: 90, stories: 1100, patients: 12500, feesPhysical: 750, feesVideo: 549, city: "Online", area: "All India", languages: ["English", "Kannada"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },

  // ========== 4. PEDIATRICIAN / CHILD SPECIALIST ==========
  { id: 13, name: "Dr. B Rajashekar", spec: "Pediatrics", dept: "Pediatrician", exp: 16, rating: 94, stories: 2800, patients: 22000, feesPhysical: 800, feesVideo: 549, city: "Bangalore", area: "Malleshwaram", languages: ["English", "Kannada"], physical: true, video: true, online: true, nextAvailable: "04:30 PM Today", clinic: "Little Smiles Clinic", tag: "",
    clinics: [
      { area: "Malleshwaram", clinic: "Little Smiles Clinic", feesPhysical: 800, distance: "1.1 km" },
      { area: "Rajajinagar", clinic: "Little Smiles Clinic - Rajajinagar", feesPhysical: 750, distance: "2.5 km" },
    ] },
  { id: 14, name: "Dr. Navdeep Singh Gill", spec: "Pediatrics", dept: "Pediatrician", exp: 12, rating: 95.10, stories: 1900, patients: 11280, feesPhysical: 750, feesVideo: 499, city: "Online", area: "All India", languages: ["Hindi", "English", "Punjabi"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },
  { id: 15, name: "Dr. Meera Nair", spec: "Pediatrics", dept: "Pediatrician", exp: 9, rating: 92, stories: 1300, patients: 9800, feesPhysical: 700, feesVideo: 499, city: "Bangalore", area: "Bellandur", languages: ["English", "Malayalam"], physical: true, video: false, online: false, nextAvailable: "Tomorrow 09:00 AM", clinic: "Kids Care Clinic", tag: "",
    clinics: [
      { area: "Bellandur", clinic: "Kids Care Clinic", feesPhysical: 700, distance: "1.0 km" },
      { area: "Whitefield", clinic: "Kids Care Clinic - Whitefield", feesPhysical: 650, distance: "4.0 km" },
    ] },

  // ========== 5. ORTHOPEDIC / BONE & JOINT ==========
  { id: 16, name: "Dr. Vikram Rao", spec: "Orthopedics", dept: "Orthopedic", exp: 18, rating: 93, stories: 2400, patients: 19000, feesPhysical: 1000, feesVideo: 699, city: "Bangalore", area: "Jayanagar", languages: ["English", "Kannada"], physical: true, video: true, online: false, nextAvailable: "05:30 PM Today", clinic: "Bone & Joint Care", tag: "",
    clinics: [
      { area: "Jayanagar", clinic: "Bone & Joint Care", feesPhysical: 1000, distance: "1.2 km" },
      { area: "JP Nagar", clinic: "Bone & Joint Care - JP Nagar", feesPhysical: 950, distance: "2.2 km" },
    ] },
  { id: 17, name: "Dr. Sneha Kulkarni", spec: "Orthopedics", dept: "Orthopedic", exp: 10, rating: 91, stories: 1100, patients: 8700, feesPhysical: 900, feesVideo: 599, city: "Online", area: "All India", languages: ["English", "Marathi"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },

  // ========== 6. CARDIOLOGY / HEART ==========
  { id: 18, name: "Dr. Arjun Menon", spec: "Cardiology", dept: "Cardiologist", exp: 20, rating: 96, stories: 3100, patients: 28000, feesPhysical: 1200, feesVideo: 799, city: "Bangalore", area: "MG Road", languages: ["English", "Malayalam"], physical: true, video: true, online: true, nextAvailable: "06:00 PM Today", clinic: "Heart Care Centre", tag: "",
    clinics: [
      { area: "MG Road", clinic: "Heart Care Centre", feesPhysical: 1200, distance: "1.4 km" },
      { area: "Indiranagar", clinic: "Heart Care Centre - Indiranagar", feesPhysical: 1100, distance: "3.0 km" },
    ] },
  { id: 19, name: "Dr. Kavitha Reddy", spec: "Cardiology", dept: "Cardiologist", exp: 14, rating: 94, stories: 1800, patients: 15400, feesPhysical: 1100, feesVideo: 749, city: "Online", area: "All India", languages: ["English", "Telugu"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },

  // ========== 7. PSYCHIATRY / MENTAL HEALTH ==========
  { id: 20, name: "Dr. Rohan Desai", spec: "Psychiatry", dept: "Psychiatrist", exp: 11, rating: 93, stories: 1500, patients: 12000, feesPhysical: 1500, feesVideo: 899, city: "Bangalore", area: "Indiranagar", languages: ["English", "Hindi"], physical: true, video: true, online: true, nextAvailable: "Available Now", clinic: "MindWell Clinic", tag: "",
    clinics: [
      { area: "Indiranagar", clinic: "MindWell Clinic", feesPhysical: 1500, distance: "1.0 km" },
      { area: "Whitefield", clinic: "MindWell Clinic - Whitefield", feesPhysical: 1400, distance: "5.5 km" },
    ] },
  { id: 21, name: "Dr. Ananya Iyer", spec: "Psychiatry", dept: "Psychiatrist", exp: 8, rating: 92, stories: 900, patients: 7600, feesPhysical: 1200, feesVideo: 799, city: "Online", area: "All India", languages: ["English", "Tamil"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },

  // ========== 8. DENTIST / DENTAL ==========
  { id: 22, name: "Dr. Manish Patel", spec: "Dentistry", dept: "Dentist", exp: 13, rating: 94, stories: 2200, patients: 16500, feesPhysical: 500, feesVideo: 299, city: "Bangalore", area: "Whitefield", languages: ["English", "Hindi", "Gujarati"], physical: true, video: false, online: false, nextAvailable: "10:00 AM Today", clinic: "Bright Smile Dental", tag: "",
    clinics: [
      { area: "Whitefield", clinic: "Bright Smile Dental", feesPhysical: 500, distance: "0.8 km" },
      { area: "JP Nagar", clinic: "Bright Smile Dental - JP Nagar", feesPhysical: 450, distance: "6.0 km" },
    ] },
  { id: 23, name: "Dr. Divya S", spec: "Dentistry", dept: "Dentist", exp: 7, rating: 90, stories: 800, patients: 6500, feesPhysical: 450, feesVideo: 299, city: "Bangalore", area: "Electronic City", languages: ["English", "Kannada"], physical: true, video: true, online: true, nextAvailable: "11:00 AM Today", clinic: "Smile Care", tag: "",
    clinics: [
      { area: "Electronic City", clinic: "Smile Care", feesPhysical: 450, distance: "1.0 km" },
      { area: "HSR Layout", clinic: "Smile Care - HSR", feesPhysical: 400, distance: "4.5 km" },
    ] },

  // ========== 9. ENT / EAR NOSE THROAT ==========
  { id: 24, name: "Dr. Sanjay Verma", spec: "ENT", dept: "ENT Specialist", exp: 17, rating: 92, stories: 1900, patients: 17800, feesPhysical: 800, feesVideo: 549, city: "Bangalore", area: "Rajajinagar", languages: ["English", "Hindi"], physical: true, video: true, online: false, nextAvailable: "04:00 PM Today", clinic: "ENT Care Centre", tag: "",
    clinics: [
      { area: "Rajajinagar", clinic: "ENT Care Centre", feesPhysical: 800, distance: "1.0 km" },
      { area: "Malleshwaram", clinic: "ENT Care Centre - Malleshwaram", feesPhysical: 750, distance: "2.0 km" },
    ] },
  { id: 25, name: "Dr. Lakshmi Prasad", spec: "ENT", dept: "ENT Specialist", exp: 9, rating: 91, stories: 950, patients: 8200, feesPhysical: 700, feesVideo: 499, city: "Online", area: "All India", languages: ["English", "Telugu"], physical: false, video: true, online: true, nextAvailable: "Available Now", clinic: "Online Consult", tag: "" },

  // ========== 10. NEUROLOGY / BRAIN ==========
  { id: 26, name: "Dr. Nithin Kumar", spec: "Neurology", dept: "Neurologist", exp: 15, rating: 95, stories: 1600, patients: 14500, feesPhysical: 1100, feesVideo: 749, city: "Bangalore", area: "Hebbal", languages: ["English", "Kannada"], physical: true, video: true, online: true, nextAvailable: "05:00 PM Today", clinic: "Neuro Care", tag: "",
    clinics: [
      { area: "Hebbal", clinic: "Neuro Care", feesPhysical: 1100, distance: "1.2 km" },
      { area: "Yelahanka", clinic: "Neuro Care - Yelahanka", feesPhysical: 1000, distance: "3.8 km" },
    ] },
];

// ===== FAKE API FUNCTIONS - Like Practo Server =====

export const getPhysicalDoctors = (rawSpec) => {
  const spec = normalizeSpec(rawSpec);
  if (!spec) return doctors.filter(d => d.physical === true);
  return doctors.filter(d => d.spec === spec && d.physical === true);
};
export const getVideoDoctors = (rawSpec) => {
  const spec = normalizeSpec(rawSpec);
  if (!spec) return doctors.filter(d => d.video === true);
  return doctors.filter(d => d.spec === spec && d.video === true);
};
export const getOnlineDoctors = (rawSpec) => {
  const spec = normalizeSpec(rawSpec);
  return doctors.filter(d => d.spec === spec && d.video === true && d.online === true)
    .sort((a, b) => b.patients - a.patients);
};

export const clinicAds = [
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "General Physician", count: "9", exp: "8-11 Years Experience", rating: "100%", stories: "2 Patient Stories", area: "Doddakannelli", fees: "₹600 - ₹1000 Consultation Fees" },
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "Skin Specialist", count: "3", exp: "7-9 Years Experience", rating: "100%", stories: "1 Patient Stories", area: "Doddakannelli", fees: "₹600 - ₹1000 Consultation Fees" },
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "Piles / Hemorrhoids", count: "1", exp: "11 Years Experience", rating: "100%", stories: "2 Patient Stories", area: "Doddakannelli", fees: "₹600 - ₹1000 Consultation Fees" },
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "Hernia", count: "1", exp: "11 Years Experience", rating: "100%", stories: "2 Patient Stories", area: "Doddakannelli", fees: "₹600 - ₹1000 Consultation Fees" },
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "Appendicitis", count: "1", exp: "11 Years Experience", rating: "100%", stories: "3 Patient Stories", area: "Doddakannelli", fees: "₹700 - ₹1500 Consultation Fees" },
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "Anal Fissure", count: "1", exp: "11 Years Experience", rating: "100%", stories: "2 Patient Stories", area: "Doddakannelli", fees: "₹900 - ₹2000 Consultation Fees" },
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "Varicose Vein", count: "1", exp: "10 Years Experience", rating: "100%", stories: "4 Patient Stories", area: "Doddakannelli", fees: "₹600 - ₹1000 Consultation Fees" },
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "Kidney Stone", count: "1", exp: "11 Years Experience", rating: "100%", stories: "5 Patient Stories", area: "Doddakannelli", fees: "₹600 - ₹1000 Consultation Fees" },
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "Gall stones", count: "1", exp: "11 Years Experience", rating: "100%", stories: "2 Patient Stories", area: "Doddakannelli", fees: "₹600 - ₹1000 Consultation Fees" },
  { name: "Sarjarpur Clinic and Diagnostic Zone", spec: "Circumcision", count: "1", exp: "11 Years Experience", rating: "100%", stories: "9 Patient Stories", area: "Doddakannelli", fees: "₹600 - ₹1000 Consultation Fees" },
];
export function getClinicAd(spec) {
  return clinicAds.find((a) => a.spec === spec) || clinicAds[0];
}
export const departments = [
  "General Physician", "Gynaecology", "Dermatology",
  "Pediatrics", "Orthopedics", "Cardiology",
  "Psychiatry", "Dentistry", "ENT", "Neurology"
];
export const getDoctorById = (id) => {
  try {
    const found = doctors.find(d => d.id === Number(id));
    if (!found) {
      console.warn("Doctor not found for id:", id);
      return null;
    }
    return found;
  } catch (err) {
    console.log("Error in getDoctorById", err);
    return null;
  }
};

// Location Helper - Picks clinic for selected location
export const getDoctorClinic = (doctor, location) => {
  try {
    if (!doctor) return null;
    if (!doctor.clinics || doctor.clinics.length === 0) {
      return { area: doctor.area, clinic: doctor.clinic, feesPhysical: doctor.feesPhysical, distance: "" };
    }
    return doctor.clinics.find(c => c.area === location) || doctor.clinics[0];
  } catch (err) {
    console.log("Error in getDoctorClinic", err);
    return { area: doctor.area, clinic: doctor.clinic, feesPhysical: doctor.feesPhysical, distance: "" };
  }
};