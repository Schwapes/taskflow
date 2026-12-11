const express = require('express');
const { gorevleriOku, gorevleriYaz } = require('../utils/dosya');

const router = express.Router();

// POST /tasks → yeni görev ekler
router.post('/', (req, res) => {
    if (!req.body || !req.body.title) {
        return res.status(400).json({ message: 'title alanı zorunludur.' });
    }

    const gorevler = gorevleriOku();

    const yeniGorev = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description || '',
        status: req.body.status || 'todo',
        priority: req.body.priority || 'medium',
        assignee: req.body.assignee || '',
        createdAt: new Date().toISOString()
    };

    gorevler.push(yeniGorev);
    gorevleriYaz(gorevler);

    res.status(201).json(yeniGorev);
});

// GET /tasks → tüm görevleri listeler
router.get('/', (req, res) => {
    const gorevler = gorevleriOku();
    res.status(200).json(gorevler);
});

// GET /tasks/:id → tek bir görevi getirir
router.get('/:id', (req, res) => {
    const gorevId = parseInt(req.params.id);
    const gorevler = gorevleriOku();
    const gorev = gorevler.find(gorev => gorev.id === gorevId);

    if (!gorev) {
        return res.status(404).json({ message: 'Görev bulunamadı.' });
    }

    res.status(200).json(gorev);
});

// PATCH /tasks/:id → görevin gönderilen alanlarını günceller
router.patch('/:id', (req, res) => {
    const gorevId = parseInt(req.params.id);
    const gorevler = gorevleriOku();
    const gorev = gorevler.find(gorev => gorev.id === gorevId);

    if (!gorev) {
        return res.status(404).json({ message: 'Görev bulunamadı.' });
    }

    if (!req.body) {
        return res.status(400).json({ message: 'Güncellenecek alan belirtilmedi.' });
    }

    const alanlar = ['title', 'description', 'status', 'priority', 'assignee'];
    let guncellendi = false;

    alanlar.forEach(alan => {
        if (req.body[alan] !== undefined) {
            gorev[alan] = req.body[alan];
            guncellendi = true;
        }
    });

    if (!guncellendi) {
        return res.status(400).json({ message: 'Güncellenecek alan belirtilmedi.' });
    }

    gorevleriYaz(gorevler);
    res.status(200).json(gorev);
});

// DELETE /tasks/:id → görevi siler
router.delete('/:id', (req, res) => {
    const gorevId = parseInt(req.params.id);
    const gorevler = gorevleriOku();
    const gorev = gorevler.find(gorev => gorev.id === gorevId);

    if (!gorev) {
        return res.status(404).json({ message: 'Görev bulunamadı.' });
    }

    const kalanGorevler = gorevler.filter(gorev => gorev.id !== gorevId);
    gorevleriYaz(kalanGorevler);

    res.status(200).json({ message: 'Görev silindi.' });
});

module.exports = router;
