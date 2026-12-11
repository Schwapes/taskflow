# TASKFLOW API Tasarımı

## Görev (Task) veri modeli

| Alan | Açıklama | Örnek |
|---|---|---|
| id | Görevin numarası, sunucu verir (Date.now()) | 1765530000000 |
| title | Görevin başlığı (zorunlu) | "Login API'si yazılacak" |
| description | Görevin açıklaması | "Kullanıcı girişi için endpoint" |
| status | Durum: todo, in-progress, completed | "todo" |
| priority | Öncelik: low, medium, high | "high" |
| assignee | Görevin atandığı kişi | "celal" |
| createdAt | Oluşturulma zamanı, sunucu verir | "2026-12-12T10:00:00.000Z" |

Örnek görev:

```json
{
  "id": 1765530000000,
  "title": "Login API'si yazılacak",
  "description": "Kullanıcı girişi için endpoint",
  "status": "todo",
  "priority": "high",
  "assignee": "celal",
  "createdAt": "2026-12-12T10:00:00.000Z"
}
```

Görevler `data/tasks.json` dosyasında tutuluyor.

## Endpoint listesi

Adres: http://localhost:3000

| Method | Endpoint | Ne yapar | Başarılı cevap |
|---|---|---|---|
| POST | /tasks | Yeni görev ekler | 201 + eklenen görev |
| GET | /tasks | Tüm görevleri listeler | 200 + görev listesi |
| GET | /tasks/:id | Tek bir görevi getirir | 200 + görev |
| PATCH | /tasks/:id | Gönderilen alanları günceller | 200 + güncel görev |
| DELETE | /tasks/:id | Görevi siler | 200 + mesaj |

## Hata durumları

| Durum | Kod | Cevap |
|---|---|---|
| Görev bulunamadı | 404 | { "message": "Görev bulunamadı." } |
| title gönderilmedi | 400 | { "message": "title alanı zorunludur." } |
| Güncellenecek alan yok | 400 | { "message": "Güncellenecek alan belirtilmedi." } |

## Klasör yapısı

```
taskflow/
  src/
    app.js
    server.js
    routes/tasks.js
    middleware/logger.js
    utils/dosya.js
  data/tasks.json
  docs/
  postman/
  package.json
  README.md
```

Bir isteğin yolu: logger, sonra routes/tasks.js, sonra utils/dosya.js ve en son cevap.
