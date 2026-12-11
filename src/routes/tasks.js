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
// İsteğe bağlı filtreler: ?status=completed  ?priority=high  ?sort=createdAt  ?page=1&limit=10
router.get('/', (req, res) => {
    let gorevler = gorevleriOku();

    // Duruma göre filtreleme
    if (req.query.status) {
        gorevler = gorevler.filter(gorev => gorev.status === req.query.status);
    }

    // Önceliğe göre filtreleme
    if (req.query.priority) {
        gorevler = gorevler.filter(gorev => gorev.priority === req.query.priority);
    }

    // Oluşturulma tarihine göre sıralama (en yeni en üstte)
    if (req.query.sort === 'createdAt') {
        gorevler.sort((a, b) => b.id - a.id);
    }

    // Sayfalama
    if (req.query.page) {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const startIndex = (page - 1) * limit;
        gorevler = gorevler.slice(startIndex, startIndex + limit);
    }

    res.status(200).json(gorevler);
});

// GET /tasks/search?keyword=backend: başlığında veya açıklamasında kelime geçen görevler
router.get('/search', (req, res) => {
    if (!req.query.keyword) {
        return res.status(400).json({ message: 'keyword alanı zorunludur.' });
    }

    const kelime = req.query.keyword.toLowerCase();
    const gorevler = gorevleriOku();
    const sonuc = gorevler.filter(gorev =>
        gorev.title.toLowerCase().includes(kelime) ||
        gorev.description.toLowerCase().includes(kelime)
    );

    res.status(200).json(sonuc);
});

// GET /tasks/assignee/celal: bir kişiye atanmış görevler
router.get('/assignee/:name', (req, res) => {
    const gorevler = gorevleriOku();
    const sonuc = gorevler.filter(gorev => gorev.assignee === req.params.name);
    res.status(200).json(sonuc);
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
