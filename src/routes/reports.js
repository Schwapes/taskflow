const express = require('express');
const { gorevleriOku } = require('../utils/dosya');

const router = express.Router();

// GET /reports/completed: tamamlanan görev sayısı
router.get('/completed', (req, res) => {
    const gorevler = gorevleriOku();
    const tamamlanan = gorevler.filter(gorev => gorev.status === 'completed');
    res.status(200).json({ completed: tamamlanan.length });
});

// GET /reports/pending: bekleyen (tamamlanmamış) görev sayısı
router.get('/pending', (req, res) => {
    const gorevler = gorevleriOku();
    const bekleyen = gorevler.filter(gorev => gorev.status !== 'completed');
    res.status(200).json({ pending: bekleyen.length });
});

// GET /reports/summary: genel sistem özeti
router.get('/summary', (req, res) => {
    const gorevler = gorevleriOku();

    res.status(200).json({
        total: gorevler.length,
        todo: gorevler.filter(gorev => gorev.status === 'todo').length,
        inProgress: gorevler.filter(gorev => gorev.status === 'in-progress').length,
        completed: gorevler.filter(gorev => gorev.status === 'completed').length,
        highPriority: gorevler.filter(gorev => gorev.priority === 'high').length
    });
});

module.exports = router;
