# TASKFLOW Proje Tanıtımı

## Projenin amacı

Bu projeyi Node.js Backend eğitiminde öğrendiklerimi uygulamak için yaptım. Projede Node.js, Express, routing, middleware, CRUD işlemleri ve JSON dosyasıyla veri saklama konularını kullandım.

## Senaryo

Bir yazılım şirketi, ekipteki görevleri ve bu görevlerden kimin sorumlu olduğunu takip etmek istiyor. Görevlerin eklenebildiği, bir çalışana atanabildiği, durumunun ve önceliğinin takip edilebildiği bir sisteme ihtiyaç var.

TASKFLOW bu iş için yazdığım bir REST API. Arayüzü yok, istekler Postman ile gönderiliyor.

## Sistemin özellikleri

- Yeni görev eklenebiliyor (POST /tasks)
- Tüm görevler listelenebiliyor (GET /tasks)
- Tek bir görev görüntülenebiliyor (GET /tasks/:id)
- Görev güncellenebiliyor (PATCH /tasks/:id). Sadece gönderilen alanlar değişiyor.
- Görev silinebiliyor (DELETE /tasks/:id)
- Görev bir çalışana atanabiliyor (`assignee` alanı)
- Görevin durumu takip edilebiliyor (`status` alanı: todo, in-progress, completed)
- Göreve öncelik verilebiliyor (`priority` alanı: low, medium, high)
- Gelen her istek logger middleware ile konsola yazılıyor (method, adres ve zaman)

Zorunlu kısmın yanında isteğe bağlı kısımdan şunları da ekledim:

- Duruma ve önceliğe göre filtreleme, sıralama ve sayfalama (query parametreleri ile)
- Başlık ve açıklamada kelime arama (GET /tasks/search)
- Kişiye göre görev listeleme (GET /tasks/assignee/:name)
- Raporlar: tamamlanan, bekleyen görev sayısı ve genel özet (GET /reports/...)

## Veri

Bir görev şu alanlardan oluşuyor: `id`, `title`, `description`, `status`, `priority`, `assignee`, `createdAt`.

Görevleri `data/tasks.json` dosyasında saklıyorum. Dosyayı `fs` modülüyle okuyup yazıyorum, bu sayede sunucu kapanıp açılsa da veriler kaybolmuyor.

## Hatalar

- Başlık (title) gönderilmeden görev eklenmeye çalışılırsa 400 hatası dönüyor.
- Güncellemede hiçbir alan gönderilmezse 400 hatası dönüyor.
- Olmayan bir görev istenirse 404 hatası dönüyor.

## Dosya yapısı

Kodu derste gördüğümüz klasör yapısına göre böldüm:

- `server.js` sunucuyu 3000 portunda başlatıyor.
- `app.js` Express'i ayarlıyor, middleware ve route'ları bağlıyor.
- `routes/tasks.js` CRUD işlemlerinin, filtrelemenin ve aramanın olduğu dosya.
- `routes/reports.js` rapor endpointleri.
- `middleware/logger.js` istekleri konsola yazan middleware.
- `utils/dosya.js` json dosyasını okuyan ve yazan fonksiyonlar.

## Kullanılan teknolojiler

Node.js, Express.js, Postman
