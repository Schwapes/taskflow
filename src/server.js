const app = require('./app');

const port = 3000;

app.listen(port, () => {
    console.log(`Sunucu Şu Portta Çalışıyor: http://localhost:${port}`);
});
