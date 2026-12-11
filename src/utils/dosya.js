const fs = require('fs');
const path = require('path');

// data/tasks.json dosyasının tam yolu
const dosyaYolu = path.join(__dirname, '..', '..', 'data', 'tasks.json');

// Dosyadaki görevleri okur ve dizi olarak döndürür
function gorevleriOku() {
    const veri = fs.readFileSync(dosyaYolu, 'utf-8');
    return JSON.parse(veri);
}

// Verilen görev dizisini dosyaya yazar
function gorevleriYaz(gorevler) {
    fs.writeFileSync(dosyaYolu, JSON.stringify(gorevler, null, 2));
}

module.exports = { gorevleriOku, gorevleriYaz };
