# TASKFLOW — Proje Tanıtım Dokümanı

## Amaç

Bu proje, Node.js Backend Programlama eğitiminde öğrenilen konuları (Node.js, Express.js, REST API, routing, middleware, CRUD ve JSON ile veri yönetimi) uygulamalı olarak göstermek için geliştirilmiştir.

## Senaryo

Bir yazılım şirketi, ekip içindeki görevleri ve bu görevlerden kimin sorumlu olduğunu takip etmek istemektedir. Bunun için görevlerin oluşturulabildiği, çalışanlara atanabildiği, durum ve önceliklerinin takip edilip güncellenebildiği bir sisteme ihtiyaç vardır.

TASKFLOW bu ihtiyaç için geliştirilmiş bir REST API'dir. Arayüzü yoktur. Postman gibi bir araç ya da ileride yazılacak bir web/mobil uygulama bu API'ye istek göndererek görevleri yönetir.

## Sistem Özellikleri

| İhtiyaç | Sistemdeki karşılığı |
|---|---|
| Görev oluşturma | `POST /tasks` |
| Görevleri görüntüleme | `GET /tasks` ve `GET /tasks/:id` |
| Çalışana atama | Görevdeki `assignee` alanı |
| Durum takibi | `status` alanı: `todo` → `in-progress` → `completed` |
| Öncelik yönetimi | `priority` alanı: `low`, `medium`, `high` |
| Görev güncelleme | `PATCH /tasks/:id` ile sadece gönderilen alanlar değişir |
| Görev silme | `DELETE /tasks/:id` |
| İstek kaydı | Logger middleware: her isteğin method, endpoint ve zamanı konsola yazılır |

## Veri Modeli

Her görev şu alanlardan oluşur:

| Alan | Açıklama |
|---|---|
| `id` | Görev numarası, sunucu tarafından `Date.now()` ile verilir |
| `title` | Görev başlığı (zorunlu) |
| `description` | Görev açıklaması |
| `status` | Durum: `todo`, `in-progress`, `completed` (varsayılan `todo`) |
| `priority` | Öncelik: `low`, `medium`, `high` (varsayılan `medium`) |
| `assignee` | Görevin atandığı çalışan |
| `createdAt` | Oluşturulma zamanı |

Görevler `data/tasks.json` dosyasında saklanır ve Node.js'in `fs` modülüyle okunup yazılır. Bu sayede sunucu kapanıp açıldığında veriler kaybolmaz.

## Hata Yönetimi

| Durum | HTTP Kodu |
|---|---|
| `title` alanı gönderilmeden görev eklenmeye çalışılırsa | `400 Bad Request` |
| Güncelleme isteğinde değiştirilecek alan yoksa | `400 Bad Request` |
| İstenen id'ye sahip görev yoksa | `404 Not Found` |

## Mimari

Proje, her dosyanın tek bir görevi olacak şekilde katmanlara ayrılmıştır:

- **server.js:** Sunucuyu 3000 portunda başlatır.
- **app.js:** Express uygulamasını tanımlar, middleware'leri ve route'ları bağlar.
- **routes/tasks.js:** `/tasks` adresine gelen istekleri karşılayan CRUD işlemleri (Express Router).
- **middleware/logger.js:** Her isteği kayıt altına alan middleware.
- **utils/dosya.js:** JSON dosyasını okuyan ve yazan yardımcı fonksiyonlar.

Bir isteğin akışı: `İstek → express.json() → logger → routes/tasks.js → utils/dosya.js → Yanıt`

## Kullanılan Teknolojiler

Node.js · Express.js · JSON (fs modülü) · Postman

Kurulum adımları için `README.md`, test ekran görüntüleri için `docs/postman` klasörüne bakınız.
