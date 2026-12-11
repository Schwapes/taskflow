# TASKFLOW — Veri Modeli ve API Tasarımı

## 1. Senaryo

Bir yazılım şirketi, ekipteki görevleri ve bu görevlerden kimin sorumlu olduğunu takip etmek istiyor.
TASKFLOW bu iş için yazılmış bir REST API'dir: görev eklenir, bir çalışana atanır, durumu ve önceliği güncellenir, gerektiğinde silinir.

## 2. Veri Modeli — Görev (Task)

| Alan | Açıklama | Örnek |
|---|---|---|
| `id` | Görevin numarası, sunucu verir (`Date.now()`) | `1765530000000` |
| `title` | Görevin başlığı (zorunlu) | `"Login API'si yazılacak"` |
| `description` | Görevin açıklaması | `"Kullanıcı girişi için endpoint"` |
| `status` | Durum: `todo` / `in-progress` / `completed` | `"todo"` |
| `priority` | Öncelik: `low` / `medium` / `high` | `"high"` |
| `assignee` | Görevin atandığı çalışan | `"musa"` |
| `createdAt` | Oluşturulma zamanı, sunucu verir | `"2026-12-12T10:00:00.000Z"` |

Örnek görev:

```json
{
  "id": 1765530000000,
  "title": "Login API'si yazılacak",
  "description": "Kullanıcı girişi için endpoint",
  "status": "todo",
  "priority": "high",
  "assignee": "musa",
  "createdAt": "2026-12-12T10:00:00.000Z"
}
```

Görevler `data/tasks.json` dosyasında saklanır (fs ile okunup yazılır). Böylece sunucu kapanıp açılsa da veriler kaybolmaz.

## 3. Endpoint Listesi

Adres: `http://localhost:3000`

| # | Method | Endpoint | Ne yapar | Başarılı yanıt |
|---|---|---|---|---|
| 1 | `POST` | `/tasks` | Yeni görev ekler | `201` + eklenen görev |
| 2 | `GET` | `/tasks` | Tüm görevleri listeler | `200` + görev listesi |
| 3 | `GET` | `/tasks/:id` | Tek bir görevi getirir | `200` + görev |
| 4 | `PATCH` | `/tasks/:id` | Görevin gönderilen alanlarını günceller | `200` + güncel görev |
| 5 | `DELETE` | `/tasks/:id` | Görevi siler | `200` + mesaj |

Hatalar:

| Durum | Kod | Yanıt |
|---|---|---|
| Görev bulunamadı | `404` | `{ "message": "Görev bulunamadı." }` |
| `title` gönderilmedi | `400` | `{ "message": "title alanı zorunludur." }` |
| Güncellenecek alan yok | `400` | `{ "message": "Güncellenecek alan belirtilmedi." }` |

## 4. Klasör Yapısı

```
taskflow/
├── src/
│   ├── app.js            → Express app tanımı
│   ├── server.js         → sunucuyu başlatır (PORT dinler)
│   ├── routes/
│   │   └── tasks.js      → /tasks endpoint'leri
│   ├── middleware/
│   │   └── logger.js     → her isteği kaydeder
│   └── utils/
│       └── dosya.js      → tasks.json okuma/yazma (fs)
├── data/
│   └── tasks.json        → görevler
├── docs/                 → dokümanlar ve Postman ekran görüntüleri
├── postman/              → Postman koleksiyonu
├── .gitignore
├── package.json
└── README.md
```

Bir isteğin yolu: `İstek → logger → routes/tasks.js → utils/dosya.js → Yanıt`
