// ================== Global Variables ==================
const content = document.getElementById("content");
let currentLang = "bn";   // default বাংলা
let currentPage = "home"; // default homepage

// ================== Language Toggle ==================
document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "bn" ? "en" : "bn";

  // বর্তমান পেজ আবার দেখাও
  if (currentPage === "home") showHome();
  else if (currentPage === "symptoms") showSymptoms();
  else if (currentPage === "firstaid") showFirstAid();
  else if (currentPage === "categories") showCategories();
  else if (currentPage === "about") showAbout();
});

// ================== Dark Mode Toggle ==================
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// ================== Side Menu Toggle ==================
function toggleMenu() {
  document.getElementById("sideMenu").classList.toggle("show");
}

// ================== Get Symptoms (Language wise) ==================
function getSymptoms() {
  return currentLang === "bn" ? symptoms_bn : symptoms_en;
}

// ================== Get First Aid (Language wise) ==================
function getFirstAid() {
  return currentLang === "bn" ? firstAid_bn : firstAid_en;
}

// ================== Home Page ==================
function showHome() {
  currentPage = "home";
  content.innerHTML = `
    <!-- স্বাগতমের ছবি -->
    <div class="welcome">
      <img src="welcome.jpg" alt="Welcome" class="welcome-img">
      <h2>${currentLang === "bn" ? "স্বাগতম Health Guide এ" : "Welcome to Health Guide"}</h2>
      <p>${currentLang === "bn" ? "আপনার সমস্যার প্রাথমিক ধারণা নিন" : "Get an initial idea of your problem"}</p>
    </div>

    <!-- চারটি অপশন -->
    <div class="home-grid">
      <div class="home-card">
        <img src="symptom.jpg" class="home-img">
        <button class="home-btn" onclick="showSymptoms()">${currentLang === "bn" ? "উপসর্গ" : "Symptom Checker"}</button>
      </div>
      <div class="home-card">
        <img src="firstaid.jpg" class="home-img">
        <button class="home-btn" onclick="showFirstAid()">${currentLang === "bn" ? "প্রাথমিক চিকিৎসা" : "Home Care"}</button>
      </div>
      <div class="home-card">
        <img src="categories.jpg" class="home-img">
        <button class="home-btn" onclick="showCategories()">${currentLang === "bn" ? "ক্যাটাগরি" : "Categories"}</button>
      </div>
      <div class="home-card">
        <img src="about.jpg" class="home-img">
        <button class="home-btn" onclick="showAbout()">${currentLang === "bn" ? "সম্পর্কে" : "About"}</button>
      </div>
    </div>
  `;
}

// ================== Symptoms Page ==================
function showSymptoms() {
  currentPage = "symptoms";
  const data = getSymptoms();
  content.innerHTML = `<h2>${currentLang === "bn" ? "উপসর্গ বাছাই করুন" : "Select a Symptom"}</h2>`;
  for (let s in data) {
    content.innerHTML += `<button class="symptom-btn" onclick="showDetail('${s}')">${s}</button>`;
  }
}

// ================== Symptom Detail ==================
function showDetail(symptom) {
  const data = getSymptoms();
  const s = data[symptom];
  content.innerHTML = `
    <button class="back-btn" onclick="showSymptoms()">← ${currentLang === "bn" ? "ফিরে যান" : "Back"}</button>
    <h2>${symptom}</h2>
    <div><b>${currentLang === "bn" ? "সম্ভাব্য কারণ:" : "Possible Causes:"}</b> ${s.causes.join(", ")}</div>
    <div><b>${currentLang === "bn" ? "ডাক্তার দেখাবেন:" : "Doctor:"}</b> ${s.doctor}</div>
    <div><b>${currentLang === "bn" ? "ঘরে করণীয়:" : "Home Care:"}</b> ${s.home.join(", ")}</div>
    <div><b>⚠️ ${currentLang === "bn" ? "সতর্কতা:" : "Warning:"}</b> ${s.warning}</div>
  `;
}

// ================== First Aid Page ==================
function showFirstAid() {
  currentPage = "firstaid";
  const data = getFirstAid();
  content.innerHTML = `<h2>${currentLang === "bn" ? "প্রাথমিক চিকিৎসা" : "Home Care / First Aid"}</h2>`;
  for (let f in data) {
    content.innerHTML += `<p><b>${f}:</b> ${data[f].join(", ")}</p>`;
  }
}

// ================== Categories Page ==================
function showCategories() {
  currentPage = "categories";
  content.innerHTML = `<h2>${currentLang === "bn" ? "ক্যাটাগরি" : "Categories"}</h2>`;
  // এখানে আপনার category অনুযায়ী symptom দেখাবেন
}

// ================== About Page ==================
function showAbout() {
  currentPage = "about";
  content.innerHTML = `
    <h2>${currentLang === "bn" ? "অ্যাপ সম্পর্কে" : "About Health Guide"}</h2>
    <p>${currentLang === "bn" ? "⚠️ এই অ্যাপটি চিকিৎসকের বিকল্প নয়" : "⚠️ This app is not a substitute for a doctor."}</p>
  `;
}

// ================== Search Function ==================
function searchSymptom() {
    const text = document.getElementById("searchBox").value.trim().toLowerCase();
    const data = getSymptoms();
    content.innerHTML = `<h2>${currentLang === "bn" ? "সার্চ ফলাফল" : "Search Result"}</h2>`;
    let found = false;
  
    for (let s in data) {
      const name = s.toLowerCase();
  
      // যদি নামের শুরুতে মিলে যায় অথবা নামের মধ্যে থাকে
      if (name.startsWith(text) || name.includes(text)) {
        found = true;
        content.innerHTML += `<button class="symptom-btn" onclick="showDetail('${s}')">${s}</button>`;
      }
    }
  
    if (!found) {
      content.innerHTML += `<p>❌ ${currentLang === "bn" ? "কোনো ফলাফল পাওয়া যায়নি" : "No results found"}</p>`;
    }
  }