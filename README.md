# TASKFLOW

Görev ve proje yönetimi için yaptığım bir REST API. Node.js ve Express ile yazdım.
Görev eklenebiliyor, listelenebiliyor, güncellenebiliyor ve silinebiliyor. Görevler `data/tasks.json` dosyasında tutuluyor.

## Projeyi oluştururken

Projeyi şu komutlarla oluşturdum:

```
npm init -y
npm install express
```

## Kurulum ve çalıştırma

Bilgisayarda Node.js kurulu olmalı.

1. Projeyi indirin (Code > Download ZIP) ve klasörü açın.
2. Klasörde terminal açıp paketleri kurun (`package.json` içindeki express kurulur):

```
npm i
```

3. `src` klasörüne geçip sunucuyu başlatın:

```
cd src
node --watch server.js
```

Terminalde `Sunucu Şu Portta Çalışıyor: http://localhost:3000` yazısı çıkınca API hazırdır. `--watch` sayesinde kodda değişiklik yapınca sunucu kendiliğinden yeniden başlıyor.

## Endpointler

| Method | Adres | Açıklama |
|---|---|---|
| POST | /tasks | Yeni görev ekler |
| GET | /tasks | Tüm görevleri listeler |
| GET | /tasks/:id | Tek bir görevi getirir |
| PATCH | /tasks/:id | Görevi günceller |
| DELETE | /tasks/:id | Görevi siler |

### Ek özellikler (isteğe bağlı kısım)

| Method | Adres | Açıklama |
|---|---|---|
| GET | /tasks?status=completed | Duruma göre filtreler |
| GET | /tasks?priority=high | Önceliğe göre filtreler |
| GET | /tasks?sort=createdAt | En yeni görevler en üstte |
| GET | /tasks?page=1&limit=10 | Sayfalama |
| GET | /tasks/search?keyword=backend | Başlık veya açıklamada arama |
| GET | /tasks/assignee/celal | Bir kişiye atanan görevler |
| GET | /reports/completed | Tamamlanan görev sayısı |
| GET | /reports/pending | Bekleyen görev sayısı |
| GET | /reports/summary | Genel özet |

Filtreler birlikte de kullanılabilir, örneğin `/tasks?status=todo&priority=high`.

Görev eklerken gönderilecek örnek body:

```json
{
  "title": "Login API'si yazılacak",
  "priority": "high",
  "assignee": "celal"
}
```

Görevin alanları:

- `title`: görevin başlığı (zorunlu)
- `description`: açıklama
- `status`: durum, `todo`, `in-progress` veya `completed` olabilir (gönderilmezse `todo`)
- `priority`: öncelik, `low`, `medium` veya `high` olabilir (gönderilmezse `medium`)
- `assignee`: görevin atandığı kişi

`id` ve `createdAt` alanlarını sunucu kendisi ekliyor.

## Testler

İstekleri Postman ile test ettim. Ekran görüntüleri `docs/postman` klasöründe:

- [Görev ekleme](docs/postman/01_gorev_ekle.png)
- [Görev listeleme](docs/postman/02_listele.png)
- [Görev detayı](docs/postman/03_detay.png)
- [Görev güncelleme](docs/postman/04_guncelle.png)
- [Görev silme](docs/postman/05_sil.png)
- [Olmayan görev, 404 hatası](docs/postman/06_hata_404.png)
- [Logger çıktısı](docs/postman/07_logger_terminal.png)

Postman istekleri `postman` klasöründe de var.

## Klasör yapısı

```
src/
  app.js              Express ayarları
  server.js           sunucuyu başlatır
  routes/tasks.js     görev endpointleri
  routes/reports.js   rapor endpointleri
  middleware/logger.js  istekleri konsola yazar
  utils/dosya.js      json dosyasını okur/yazar
data/tasks.json       görevler
docs/                 dokümanlar ve ekran görüntüleri
```

## Logger

Her istek terminale şöyle yazılıyor:

```
[2026-12-12T10:00:00.000Z] POST /tasks
[2026-12-12T10:00:05.120Z] GET /tasks
```
