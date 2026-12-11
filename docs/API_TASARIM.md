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

## Ek endpointler (isteğe bağlı kısım)

| Method | Endpoint | Ne yapar |
|---|---|---|
| GET | /tasks?status=completed | Duruma göre filtreler |
| GET | /tasks?priority=high | Önceliğe göre filtreler |
| GET | /tasks?sort=createdAt | En yeniden eskiye sıralar |
| GET | /tasks?page=1&limit=10 | Sayfalama |
| GET | /tasks/search?keyword=backend | Başlık veya açıklamada arar |
| GET | /tasks/assignee/:name | Kişiye atanan görevleri listeler |
| GET | /reports/completed | { "completed": 1 } |
| GET | /reports/pending | { "pending": 3 } |
| GET | /reports/summary | toplam, todo, inProgress, completed, highPriority sayıları |

## Hata durumları

| Durum | Kod | Cevap |
|---|---|---|
| Görev bulunamadı | 404 | { "message": "Görev bulunamadı." } |
| title gönderilmedi | 400 | { "message": "title alanı zorunludur." } |
| Aramada keyword yok | 400 | { "message": "keyword alanı zorunludur." } |
| Güncellenecek alan yok | 400 | { "message": "Güncellenecek alan belirtilmedi." } |

## Klasör yapısı

```
taskflow/
  src/
    app.js
    server.js
    routes/tasks.js
    routes/reports.js
    middleware/logger.js
    utils/dosya.js
  data/tasks.json
  docs/
  postman/
  package.json
  README.md
```

Bir isteğin yolu: logger, sonra routes/tasks.js, sonra utils/dosya.js ve en son cevap.
