const CITIES = [
  "mumbai", "delhi", "chennai", "hyderabad", "pune",
  "kolkata", "bangalore", "ahmedabad", "jaipur", "lucknow"
];

const SPECIALTIES = [
  "general-physician", "dentist", "dermatologist",
  "gynecologist", "orthopedist", "pediatrician",
  "ophthalmologist", "ent-specialist", "cardiologist"
];

// Generate Practo listing URLs
const urls = [];
for (const city of CITIES) {
  for (const spec of SPECIALTIES.slice(0, 3)) { // top 3 specialties per city
    urls.push(`https://www.practo.com/${city}/${spec}`);
  }
}

// Output URLs for scraping
urls.forEach(u => console.log(u));
