const express = require('express');
const { gorevleriOku, gorevleriYaz } = require('../utils/dosya');

const router = express.Router();

// POST /tasks: yeni görev ekler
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

// GET /tasks: tüm görevleri listeler
router.get('/', (req, res) => {
    const gorevler = gorevleriOku();
    res.status(200).json(gorevler);
});

// GET /tasks/:id: tek bir görevi getirir
router.get('/:id', (req, res) => {
    const gorevId = parseInt(req.params.id);
    const gorevler = gorevleriOku();
    const gorev = gorevler.find(gorev => gorev.id === gorevId);

    if (!gorev) {
        return res.status(404).json({ message: 'Görev bulunamadı.' });
    }

    res.status(200).json(gorev);
});

// PATCH /tasks/:id: görevin gönderilen alanlarını günceller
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

    if (req.body.title === undefined && req.body.description === undefined &&
        req.body.status === undefined && req.body.priority === undefined &&
        req.body.assignee === undefined) {
        return res.status(400).json({ message: 'Güncellenecek alan belirtilmedi.' });
    }

    if (req.body.title !== undefined) {
        gorev.title = req.body.title;
    }

    if (req.body.description !== undefined) {
        gorev.description = req.body.description;
    }

    if (req.body.status !== undefined) {
        gorev.status = req.body.status;
    }

    if (req.body.priority !== undefined) {
        gorev.priority = req.body.priority;
    }

    if (req.body.assignee !== undefined) {
        gorev.assignee = req.body.assignee;
    }

    gorevleriYaz(gorevler);
    res.status(200).json(gorev);
});

// DELETE /tasks/:id: görevi siler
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
