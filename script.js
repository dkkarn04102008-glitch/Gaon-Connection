console.log("Welcome to Gaon Connection!");
async function getPincodeData() {
  const pincode = document.getElementById('pincodeInput').value.trim();
  const resultDiv = document.getElementById('pincodeResult');

  if (pincode === '' || isNaN(pincode) || pincode.length !== 6) {
    resultDiv.innerHTML = "<p style='color:red;'>Please enter a valid 6-digit pincode.</p>";
    return;
  }

  resultDiv.innerHTML = "<p>Fetching details...</p>";

  try {
    const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
    const data = await response.json();

    if (data[0].Status === "Success") {
      const postOffice = data[0].PostOffice[0];
      resultDiv.innerHTML = `
        <div class="pincode-card">
          <h3>📍 Pincode: ${pincode}</h3>
          <p><strong>Post Office:</strong> ${postOffice.Name}</p>
          <p><strong>District:</strong> ${postOffice.District}</p>
          <p><strong>State:</strong> ${postOffice.State}</p>
        </div>
      `;
    } else {
      resultDiv.innerHTML = "<p style='color:red;'>No data found for this pincode.</p>";
    }
  } catch (error) {
    resultDiv.innerHTML = "<p style='color:red;'>Error fetching data. Try again later.</p>";
  }
}
// Example artisan database (you can expand this)
const artisansData = [
  {
    name: "Ramesh – Electrician",
    work: "Wiring, solar setup, and home electrical repairs.",
    pincode: "110001",
    img: "images/electrician.jpg"
  },
  {
    name: "Mohit – Carpenter",
    work: "Handmade furniture and home repairs.",
    pincode: "110002",
    img: "images/carpenter.jpg"
  },
  {
    name: "Kiran – Potter",
    work: "Eco-friendly pots and clayware.",
    pincode: "560001",
    img: "images/potter.jpg"
  },
  {
    name: "Sunita – Tailor",
    work: "Local clothing designer and trainer.",
    pincode: "560001",
    img: "images/tailor.jpg"
  }
];

async function getPincodeData() {
  const pincode = document.getElementById('pincodeInput').value.trim();
  const resultDiv = document.getElementById('pincodeResult');
  const artisanGallery = document.getElementById('artisan-gallery');

  if (pincode === '' || isNaN(pincode) || pincode.length !== 6) {
    resultDiv.innerHTML = "<p style='color:red;'>Please enter a valid 6-digit pincode.</p>";
    artisanGallery.innerHTML = "";
    return;
  }

  resultDiv.innerHTML = "<p>Fetching details...</p>";

  try {
    const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
    const data = await response.json();

    if (data[0].Status === "Success") {
      const postOffice = data[0].PostOffice[0];
      resultDiv.innerHTML = `
        <div class="pincode-card">
          <h3>📍 Pincode: ${pincode}</h3>
          <p><strong>District:</strong> ${postOffice.District}</p>
          <p><strong>State:</strong> ${postOffice.State}</p>
        </div>
      `;

      // Filter artisans based on entered pincode
      const nearbyArtisans = artisansData.filter(a => a.pincode === pincode);

      if (nearbyArtisans.length > 0) {
        artisanGallery.innerHTML = nearbyArtisans.map(a => `
          <div class="artisan-card">
            <img src="${a.img}" alt="${a.name}">
            <h3>${a.name}</h3>
            <p>${a.work}</p>
          </div>
        `).join('');
      } else {
        artisanGallery.innerHTML = "<p>No local artisans found for this pincode.</p>";
      }
    } else {
      resultDiv.innerHTML = "<p style='color:red;'>No data found for this pincode.</p>";
      artisanGallery.innerHTML = "";
    }
  } catch (error) {
    resultDiv.innerHTML = "<p style='color:red;'>Error fetching data. Try again later.</p>";
    artisanGallery.innerHTML = "";
  }
}
