function waCategory(message) {

    const phone = "918923114306";

    const whatsappURL =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}


function waWellness(message){
    window.open(
        `https://wa.me/918923114306?text=${encodeURIComponent(message)}`,
        '_blank'
    );
}

function waDisease(disease){

    const messages = {

        "Paralysis":
        "Namaste,\n\nMujhe Paralysis se judi samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Diabetes":
        "Namaste,\n\nMujhe Diabetes (Sugar) ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "High Blood Pressure":
        "Namaste,\n\nMujhe High Blood Pressure (BP) ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Fever":
        "Namaste,\n\nMujhe Bukhar ya baar-baar infection ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Arthritis / Joint Pain":
        "Namaste,\n\nMujhe Joint Pain, Arthritis ya haddiyon se judi samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Kidney Stone":
        "Namaste,\n\nMujhe Kidney Stone ya kidney sambandhit samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Liver Disease":
        "Namaste,\n\nMujhe Liver se judi samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Asthma / Breathing":
        "Namaste,\n\nMujhe Asthma ya saans lene mein dikkat ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Skin Diseases":
        "Namaste,\n\nMujhe Skin ya Allergy se judi samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Piles / Fistula":
        "Namaste,\n\nMujhe Piles ya Fistula ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Thyroid":
        "Namaste,\n\nMujhe Thyroid ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Migraine / Headache":
        "Namaste,\n\nMujhe Migraine ya baar-baar sir dard ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Acidity / Gas":
        "Namaste,\n\nMujhe Acidity, Gas ya Pachan sambandhit samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Anxiety / Sleep":
        "Namaste,\n\nMujhe Anxiety, Stress ya Neend se judi samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Eye Problems":
        "Namaste,\n\nMujhe Aankhon se judi samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Ear Problems":
        "Namaste,\n\nMujhe Kaan se judi samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Hair Fall / Dandruff":
        "Namaste,\n\nMujhe Hair Fall ya Dandruff ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "PCOS / Hormones":
        "Namaste,\n\nMujhe PCOS, PCOD ya Hormonal Imbalance ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Cancer Support":
        "Namaste,\n\nMujhe Cancer Support aur Ayurvedic wellness guidance ke baare mein jaankari chahiye. Kripya margdarshan dein.\n\nDhanyavaad.",

        "Obesity / Weight":
        "Namaste,\n\nMujhe Weight Management ya Motape ki samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Low Immunity":
        "Namaste,\n\nMeri immunity kamzor hai aur main baar-baar beemar padta/padti hoon. Kripya Ayurvedic salah dein.\n\nDhanyavaad.",

        "Dental / Gum":
        "Namaste,\n\nMujhe Daant ya Masoodon se judi samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Pregnancy Care":
        "Namaste,\n\nMujhe Pregnancy Care aur Ayurvedic guidance ke baare mein jaankari chahiye. Kripya margdarshan dein.\n\nDhanyavaad.",

        "Blood Disorders":
        "Namaste,\n\nMujhe Blood sambandhit samasya hai. Kripya Ayurvedic salah aur upchar ke baare mein margdarshan dein.\n\nDhanyavaad."
    };

    const phone = "918923114306"; // Replace with your WhatsApp number

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(messages[disease])}`,
        "_blank"
    );
}

function waAgeConsultation(ageGroup){

    const messages = {

        "Infants & Children":
        "Namaste,\n\nMujhe bachchon (0-12 years) ke swasthya se judi salah chahiye. Kripya Ayurvedic consultation aur uchit margdarshan pradan karein.\n\nDhanyavaad.",

        "Teenagers & Youth":
        "Namaste,\n\nMujhe teenagers aur youth (13-25 years) ke swasthya se judi Ayurvedic salah chahiye. Kripya margdarshan pradan karein.\n\nDhanyavaad.",

        "Adults":
        "Namaste,\n\nMujhe adults (26-55 years) ke liye Ayurvedic consultation aur swasthya sambandhit margdarshan chahiye.\n\nDhanyavaad.",

        "Senior Citizens":
        "Namaste,\n\nMujhe senior citizens (55+ years) ke liye Ayurvedic consultation aur swasthya sambandhit margdarshan chahiye.\n\nDhanyavaad."
    };

    const phone = "918923114306"; // Your WhatsApp Number

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(messages[ageGroup])}`,
        "_blank"
    );
}

function waOwnFormula(formula){

    const messages = {

        "Virilax Power":
        "Namaste,\n\nMujhe purush swasthya, sharirik kamzori, stamina, energy ya performance se judi samasya hai. Kripya Ayurvedic salah aur aapke vishesh formulation ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Shakti Kalpa":
        "Namaste,\n\nMujhe mahila swasthya, hormonal imbalance, periods, PCOS ya menopause se judi samasya hai. Kripya Ayurvedic salah aur aapke vishesh formulation ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Vatanashak Oil":
        "Namaste,\n\nMujhe paralysis, nerve weakness, joint pain ya Vata sambandhit samasya hai. Kripya Ayurvedic salah aur aapke vishesh formulation ke baare mein margdarshan dein.\n\nDhanyavaad.",

        "Immunity Rasayan":
        "Namaste,\n\nMeri immunity kamzor hai ya mujhe baar-baar seasonal infection hota hai. Kripya Ayurvedic salah aur aapke vishesh formulation ke baare mein margdarshan dein.\n\nDhanyavaad."
    };

    const phone = "919258637569"; // Replace with your WhatsApp number

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(messages[formula])}`,
        "_blank"
    );
}



/* Product Data */
const products = [
  {brand:'baidyanath', icon:'👨🏻‍❤️‍👩🏻', name:'Shilajit Gold', use:'Male vigour, stamina & vitality', price:'₹ 180', badge:'Bestseller'},
  {brand:'baidyanath', icon:'🏃🏻‍♂️‍➡️', name:'Keasri Kalp Gold', use:'Royal Chyawanprash, Immunity booster, all ages', price:'₹ 610', badge:'Bestseller'},
  {brand:'baidyanath', icon:'🌿', name:'Ashwagandharishta', use:'Stress, weakness, immunity', price:'₹ 185'},
  {brand:'baidyanath', icon:'🧑🏻‍🦼🧑🏻‍🦯', name:'Mahayograj Guggul', use:'Arthritis, paralysis, Vata disorders', price:'₹ 220', badge:'Top Pick'},
  {brand:'baidyanath', icon:'🌡️', name:'Mahasudarshan Churna', use:'All types of fever & infections', price:'₹ 100'},
  {brand:'baidyanath', icon:'🍃', name:'Triphala Churna', use:'Digestion, detox, constipation', price:'₹ 75'},
  {brand:'baidyanath', icon:'🔥👨🏻‍❤️‍💋‍👩🏻', name:'Kamini Vidrawan Ras', use:'Male sexual wellness', price:'₹ 1020'},
  {brand:'dabur', icon:'🌿', name:'Ashwagandha Churna', use:'Strength, stress relief, vitality', price:'₹ 105'},
  {brand:'dabur', icon:'❤️', name:'Arjunarishta', use:'Heart health, BP management', price:'₹ 195'},
  {brand:'dabur', icon:'🩸', name:'Shilajit Capsules', use:'Energy, diabetes support, strength', price:'₹ 250'},
  {brand:'dabur', icon:'🌸', name:'Shatavari Churna', use:'Women hormones, fertility, energy', price:'₹ 125'},
  {brand:'dabur', icon:'🍛🍜', name:'Liv.52 Syrup', use:'Liver health & detox', price:'₹ 145', badge:'Popular'},
  {brand:'hamdard', icon:'👲🏻', name:'Hamdard Khamira Marvarid', use:'Heart, brain & nerve tonic', price:'₹ 150', badge:'Premium'},
  {brand:'hamdard', icon:'🌿', name:'Safi Blood Purifier', use:'Skin diseases, pimples, acne', price:'₹ 145'},
  {brand:'hamdard', icon:'💪', name:'Habbe Mumsik Tilai', use:'Male sexual wellness', price:'₹ 220'},
  {brand:'hamdard', icon:'😷🤧', name:'Joshina Cough Syrup', use:'Cough, cold, throat problems', price:'₹ 120'},
  {brand:'vyas', icon:'👨🏻‍❤️‍👩🏻', name:'Vyas Shilajit', use:'Strength, diabetes, kidney support', price:'₹ 220'},
  {brand:'vyas', icon:'🌸', name:'Vyas Shatavari Churna', use:'Women hormones, fertility, energy', price:'₹ 150'},
  {brand:'vyas', icon:'🧠', name:'Vyas Brahmi Vati', use:'Memory, concentration, brain health', price:'₹ 155'},
  {brand:'vyas', icon:'🦴', name:'Vyas Virya Stambhan Bati', use:'increase Sperm Count, Improves Semen Quality', price:'₹ 395'},
  {brand:'patanjali', icon:'🧘', name:'Patanjali Ashwagandha', use:'Strength, immunity, stress', price:'₹ 145'},
  {brand:'patanjali', icon:'🍃', name:'Giloy Juice', use:'Immunity, fever, infections, dengue', price:'₹ 160', badge:'Popular'},
  {brand:'zandu', icon:'⚕️', name:'Zandu Balm', use:'Headache, body pain, cold relief', price:'₹ 60', badge:'Bestseller'},
  {brand:'zandu', icon:'💊', name:'Zandu Pancharishta', use:'Digestion, appetite, gut health', price:'₹ 135'},
  {brand:'own', icon:'✦', name:'Savitri Virilax (Men)', use:'Exclusive male vitality formula', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'✦', name:'Savitri Shakti Kalpa', use:'Exclusive women wellness formula', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'✦', name:'Vatanashak Oil', use:'Paralysis & nerve weakness', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'✦', name:'Immunity Rasayan', use:'All ages immunity booster', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'🍯', name:'Pure Herbal Honey', use:'Natural energy, immunity & wellness support', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'🍯', name:'Multiflora Honey', use:'Daily health, digestion & immunity support', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'🌿', name:'Amla Murabba', use:'Rich in Vitamin C, immunity & digestive health', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'🍏', name:'Apple Murabba', use:'General wellness, nutrition & energy support', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'🌹', name:'Gulkand Special', use:'Cooling tonic for digestion & body heat balance', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'🍈', name:'Bel Murabba', use:'Digestive wellness & gut health support', price:'Ask Us', badge:'Exclusive'},
  {brand:'own', icon:'🫚', name:'Ginger Honey Mix', use:'Seasonal wellness, throat & respiratory support', price:'Ask Us', badge:'Exclusive'}

];

function filterProducts(brand, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const list = brand === 'all' ? products : products.filter(p => p.brand === brand);
  document.getElementById('prod-grid').innerHTML = list.map(p => `
    <div class="prod-card">
      <div class="prod-img" style="background:${p.brand==='own'?'#fdf8ec':'#e6f0e6'}">${p.icon}
        ${p.badge ? `<span class="prod-badge ${p.brand==='own'?'excl':''}">${p.badge}</span>` : ''}
      </div>
      <div class="prod-body">
        <div class="prod-brand">${p.brand === 'own' ? 'Savitri Own' : p.brand.charAt(0).toUpperCase() + p.brand.slice(1)}</div>
        <div class="prod-name">${p.name}</div>
        <div class="prod-use">${p.use}</div>
        <div class="prod-footer">
          <span class="prod-price">${p.price}</span>
          <button class="prod-enquire" onclick="window.location.href='https://wa.me/918923114306?text=Namaste%2C%20I%20want%20to%20enquire%20about%20${encodeURIComponent(p.name)}'">Order →</button>
        </div>
      </div>
    </div>
  `).join('');
}
filterProducts('all', document.querySelector('.filter-btn'));

/* Mobile Menu */
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

/* WhatsApp Enquiry */
function sendEnquiry() {
  const name = document.getElementById('f-name').value || 'Customer';
  const phone = document.getElementById('f-phone').value || '';
  const age = document.getElementById('f-age').value || '';
  const concern = document.getElementById('f-concern').value || 'General';
  const msg = document.getElementById('f-msg').value || '';
  const text = `Namaste Savitri Ayurvedic Store,\n\nName: ${name}\nPhone: ${phone}\nAge/Gender: ${age}\nConcern: ${concern}\nMessage: ${msg}\n\nSent from Website`;
  window.location.href = `https://wa.me/918923114306?text=${encodeURIComponent(text)}`;
}

function openWhatsApp() {
  window.location.href = 'https://wa.me/918923114306?text=Namaste%2C%20main%20Savitri%20Ayurvedic%20Store%20se%20baat%20karna%20chahta%20hoon';
}



function waAgeConsultation(ageGroup){

    const messages = {

        "Infants & Children":
        "Namaste, mujhe bachchon ke swasthya sambandhit Ayurvedic salah chahiye.",

        "Teenagers & Youth":
        "Namaste, mujhe teenagers aur youth ke swasthya sambandhit Ayurvedic salah chahiye.",

        "Adults":
        "Namaste, mujhe adults ke liye Ayurvedic consultation aur swasthya margdarshan chahiye.",

        "Senior Citizens":
        "Namaste, mujhe senior citizens ke liye Ayurvedic consultation aur swasthya margdarshan chahiye."
    };

    window.open(
        `https://wa.me/918923114306?text=${encodeURIComponent(messages[ageGroup])}`,
        '_blank'
    );
}

function waOwnFormula(formula){

    const messages = {

        "Virilax Power":
        "Namaste, mujhe purush swasthya, stamina aur vitality se judi salah chahiye.",

        "Shakti Kalpa":
        "Namaste, mujhe mahila swasthya, PCOS, hormones aur periods sambandhit salah chahiye.",

        "Vatanashak Oil":
        "Namaste, mujhe paralysis, joint pain ya nerve weakness sambandhit Ayurvedic salah chahiye.",

        "Immunity Rasayan":
        "Namaste, meri immunity kamzor hai. Mujhe Ayurvedic salah aur margdarshan chahiye."
    };

    window.open(
        `https://wa.me/918923114306?text=${encodeURIComponent(messages[formula])}`,
        '_blank'
    );
}