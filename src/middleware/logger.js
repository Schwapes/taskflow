// Her isteğin method, endpoint ve zamanını konsola yazar
const logger = (req, res, next) => {
    const zaman = new Date().toISOString();
    console.log(`[${zaman}] ${req.method} ${req.originalUrl}`);
    next(); // isteği bir sonraki adıma (route'a) gönder
};

module.exports = logger;
