# TASKFLOW — Görev ve Proje Yönetim Sistemi API

Ekip içindeki görevlerin oluşturulmasını, çalışanlara atanmasını, durum ve öncelik takibini sağlayan bir REST API.
Node.js ve Express.js ile geliştirilmiştir. Veriler `data/tasks.json` dosyasında saklanır.

## Gereksinimler

- [Node.js](https://nodejs.org) (v18 veya üzeri)
- [Postman](https://www.postman.com/downloads/) (test için)

## Kurulum

1. Projeyi indirin (GitHub'da **Code → Download ZIP**) ve klasörü açın.
2. Proje klasöründe bir terminal açıp bağımlılıkları kurun:

   ```bash
   npm install
   ```

3. Sunucuyu başlatın:

   ```bash
   npm start
   ```

4. Terminalde şu mesajı görmelisiniz:

   ```
   Sunucu Şu Portta Çalışıyor: http://localhost:3000
   ```

## Endpoint'ler

| Method | Endpoint | Açıklama |
|---|---|---|
| `POST` | `/tasks` | Yeni görev ekler |
| `GET` | `/tasks` | Tüm görevleri listeler |
| `GET` | `/tasks/:id` | Tek bir görevi getirir |
| `PATCH` | `/tasks/:id` | Görevin gönderilen alanlarını günceller |
| `DELETE` | `/tasks/:id` | Görevi siler |

Örnek görev ekleme isteği (`POST /tasks`, Body → raw → JSON):

```json
{
  "title": "Login API'si yazılacak",
  "description": "Kullanıcı girişi için endpoint",
  "priority": "high",
  "assignee": "musa"
}
```

Görev alanları:

| Alan | Açıklama | Değerler |
|---|---|---|
| `title` | Başlık (zorunlu) | yazı |
| `description` | Açıklama | yazı |
| `status` | Durum | `todo` (varsayılan), `in-progress`, `completed` |
| `priority` | Öncelik | `low`, `medium` (varsayılan), `high` |
| `assignee` | Atanan çalışan | yazı |

`id` ve `createdAt` alanlarını sunucu otomatik verir.

## Test

Tüm istekler `postman/TaskFlow API` klasöründe Postman koleksiyonu olarak hazırdır. Postman'de proje klasörünü açtığınızda "TaskFlow API" koleksiyonu görünür. İstekleri 1'den 5'e sırayla gönderin; 1. istekte (Görev Ekle) dönen `id` otomatik olarak sonraki isteklerde kullanılır. Test ekran görüntüleri `docs/postman` klasöründedir.

### Postman Test Sonuçları

| Test | Ekran görüntüsü |
|---|---|
| Görev ekleme (`POST /tasks` → 201) | [01_gorev_ekle.png](docs/postman/01_gorev_ekle.png) |
| Görev listeleme (`GET /tasks` → 200) | [02_listele.png](docs/postman/02_listele.png) |
| Görev detayı (`GET /tasks/:id` → 200) | [03_detay.png](docs/postman/03_detay.png) |
| Görev güncelleme (`PATCH /tasks/:id` → 200) | [04_guncelle.png](docs/postman/04_guncelle.png) |
| Görev silme (`DELETE /tasks/:id` → 200) | [05_sil.png](docs/postman/05_sil.png) |
| Olmayan görev (`GET /tasks/123` → 404) | [06_hata_404.png](docs/postman/06_hata_404.png) |
| Logger çıktısı (terminal) | [07_logger_terminal.png](docs/postman/07_logger_terminal.png) |

## Proje Yapısı

```
taskflow/
├── src/
│   ├── app.js               → Express app tanımı
│   ├── server.js            → sunucuyu başlatır
│   ├── routes/tasks.js      → /tasks endpoint'leri
│   ├── middleware/logger.js → istekleri konsola kaydeder
│   └── utils/dosya.js       → JSON dosya okuma/yazma
├── data/tasks.json          → görev verileri
├── docs/                    → dokümanlar ve test ekran görüntüleri
├── postman/                 → Postman koleksiyonu
└── package.json
```

## Logger

Her istek terminale method, endpoint ve zaman bilgisiyle yazılır:

```
[2026-12-12T10:00:00.000Z] POST /tasks
[2026-12-12T10:00:05.120Z] GET /tasks
```
