<<<<<<< HEAD
# Helpdesk Projesi - Prototip Geliştirme

## 📋 Proje Özeti

Bu proje, bir destek talep yönetim sistemi (helpdesk) prototipidir. Kullanıcıların destek talepleri oluşturmasına, listelemesine ve detaylarını görüntülemesine olanak sağlar. Proje, FastAPI (Python) backend ve React (JavaScript) frontend teknolojileri kullanılarak geliştirilmiştir.

## ✨ Özellikler ve Fonksiyonlar

### 1. 🔐 Kullanıcı Girişi (Login)
- Kullanıcı adı ve şifre ile giriş yapma
- Kimlik doğrulama ve yetkilendirme
- Hatalı giriş durumlarında hata mesajı gösterimi
- Başarılı giriş sonrası otomatik yönlendirme

**Ekran Geçişi:** Ana sayfa (`/`) → Giriş Sayfası (`/login`) → Talep Listesi (`/tickets`)

**Hata Durumları:**
- Geçersiz kullanıcı adı veya şifre girildiğinde kırmızı hata mesajı gösterilir
- Backend bağlantı hatası durumunda console'da hata loglanır

### 2. 📋 Talep Listeleme (Ticket Listing)
- Tüm destek taleplerini tablo formatında görüntüleme
- Talep ID, başlık, açıklama, durum ve öncelik bilgilerini gösterme
- Yeni talep oluşturma butonu ile hızlı erişim
- Öncelik seviyesine göre renkli gösterim (High = kırmızı)

**Ekran Geçişi:** Giriş Sayfası → Talep Listesi (`/tickets`) → Yeni Talep Oluştur (`/create-ticket`)

**Boş Durum:** Eğer hiç talep yoksa, tablo boş görünecektir (şu anda demo verisi mevcuttur)

**Hata Durumları:**
- Backend'den veri çekilemediğinde console'da hata loglanır
- API bağlantı hatası durumunda kullanıcı bilgilendirilir

### 3. ➕ Talep Oluşturma (Create Ticket)
- Yeni destek talebi oluşturma formu
- Konu başlığı, açıklama ve öncelik seviyesi seçimi
- Form validasyonu (zorunlu alanlar)
- Başarılı oluşturma sonrası otomatik listeye yönlendirme

**Ekran Geçişi:** Talep Listesi → Yeni Talep Oluştur (`/create-ticket`) → Talep Listesi (geri dönüş)

**Hata Durumları:**
- Form gönderilirken hata oluşursa alert mesajı gösterilir
- Zorunlu alanlar boş bırakılırsa HTML5 validasyonu devreye girer

### 4. 🔍 Talep Detayı (Ticket Detail)
- Belirli bir talebin detaylı bilgilerini görüntüleme
- API endpoint'i mevcuttur (`/tickets/{ticket_id}`)
- Talep bulunamadığında 404 hatası döner

**Ekran Geçişi:** Talep Listesi → Talep Detayı (API üzerinden erişilebilir)

**Hata Durumları:**
- Geçersiz talep ID'si girildiğinde "Talep bulunamadı" hatası döner
- Backend bağlantı hatası durumunda HTTP 404 status kodu döner

## 🛠️ Teknoloji Stack'i

### Backend
- **Python 3.9+**
- **FastAPI** - Modern, hızlı web framework
- **SQLAlchemy** - ORM (Object-Relational Mapping)
- **SQLite** - Veritabanı
- **Pydantic** - Veri doğrulama
- **Uvicorn** - ASGI sunucu

### Frontend
- **React 19.2.3** - Kullanıcı arayüzü kütüphanesi
- **React Router DOM 7.10.1** - Sayfa yönlendirme
- **Axios 1.13.2** - HTTP istekleri
- **React Scripts 5.0.1** - Build araçları

## 📦 Kurulum ve Çalıştırma

### Gereksinimler
- Python 3.9 veya üzeri
- Node.js 14 veya üzeri
- npm veya yarn

### Backend Kurulumu

1. Backend dizinine gidin:
```bash
cd backend
```

2. Sanal ortam oluşturun ve aktifleştirin:
```bash
python3 -m venv venv
source venv/bin/activate  # macOS/Linux için
# veya
venv\Scripts\activate  # Windows için
```

3. Gerekli paketleri yükleyin:
```bash
pip install fastapi uvicorn sqlalchemy pydantic python-multipart
```

4. Backend sunucusunu başlatın:
```bash
uvicorn main:app --reload
```

Backend `http://127.0.0.1:8000` adresinde çalışacaktır.

### Frontend Kurulumu

1. Frontend dizinine gidin:
```bash
cd frontend
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Frontend sunucusunu başlatın:
```bash
npm start
```

Frontend `http://localhost:3000` adresinde çalışacaktır.

## 🚀 Kullanım

### Demo Kullanıcı Bilgileri

Proje başlatıldığında otomatik olarak aşağıdaki demo kullanıcılar oluşturulur:

| Kullanıcı Adı | Şifre | Rol |
|--------------|-------|-----|
| ahmet | 123 | user |
| admin | 123 | admin |

### Kullanım Adımları

1. **Giriş Yapma:**
   - Tarayıcıda `http://localhost:3000` adresine gidin
   - Otomatik olarak giriş sayfasına yönlendirileceksiniz
   - Demo kullanıcı bilgilerinden birini kullanarak giriş yapın

2. **Talep Listesini Görüntüleme:**
   - Giriş sonrası otomatik olarak talep listesi sayfasına yönlendirilirsiniz
   - Mevcut tüm talepler tablo formatında görüntülenir

3. **Yeni Talep Oluşturma:**
   - Talep listesi sayfasındaki "+ Yeni Talep Oluştur" butonuna tıklayın
   - Formu doldurun ve "Talebi Gönder" butonuna tıklayın
   - Başarılı oluşturma sonrası otomatik olarak listeye dönersiniz

4. **Talep Detayını Görüntüleme:**
   - API üzerinden `GET /tickets/{ticket_id}` endpoint'ini kullanarak detay görüntülenebilir
   - Örnek: `http://127.0.0.1:8000/tickets/1`

## 🔌 API Endpoint'leri

### POST /login
Kullanıcı girişi yapar.

**Request Body:**
```json
{
  "username": "ahmet",
  "password": "123"
}
```

**Response:**
```json
{
  "status": "success",
  "role": "user",
  "user_id": 1,
  "token": "fake-jwt-token"
}
```

### GET /tickets
Tüm talepleri listeler.

**Response:**
```json
[
  {
    "id": 1,
    "title": "Yazıcı Çalışmıyor",
    "description": "3. kattaki yazıcı kağıt sıkıştırdı.",
    "status": "Open",
    "priority": "High",
    "owner_id": 1
  }
]
```

### POST /tickets
Yeni talep oluşturur.

**Query Parameters:**
- `user_id` (integer): Talep sahibinin kullanıcı ID'si

**Request Body:**
```json
{
  "title": "Yeni Talep",
  "description": "Talep açıklaması",
  "priority": "Medium"
}
```

**Response:**
```json
{
  "id": 2,
  "title": "Yeni Talep",
  "description": "Talep açıklaması",
  "status": "Open",
  "priority": "Medium",
  "owner_id": 1
}
```

### GET /tickets/{ticket_id}
Belirli bir talebin detaylarını getirir.

**Response:**
```json
{
  "id": 1,
  "title": "Yazıcı Çalışmıyor",
  "description": "3. kattaki yazıcı kağıt sıkıştırdı.",
  "status": "Open",
  "priority": "High",
  "owner_id": 1
}
```

**Hata Durumu (404):**
```json
{
  "detail": "Talep bulunamadı"
}
```

## 📁 Proje Yapısı

```
helpdesk_project/
├── backend/
│   ├── main.py              # FastAPI uygulaması ve API endpoint'leri
│   ├── helpdesk.db          # SQLite veritabanı dosyası
│   └── venv/                # Python sanal ortamı
│
└── frontend/
    ├── src/
    │   ├── App.js           # Ana uygulama ve routing
    │   ├── Login.js         # Giriş sayfası komponenti
    │   ├── TicketList.js    # Talep listesi komponenti
    │   ├── CreateTicket.js # Talep oluşturma komponenti
    │   └── index.js         # React uygulama giriş noktası
    ├── package.json         # Frontend bağımlılıkları
    └── public/              # Statik dosyalar
```

## 🎨 Ekran Geçişleri ve Kullanıcı Akışı

1. **Ana Sayfa (`/`)** → Otomatik yönlendirme → **Giriş Sayfası (`/login`)**
2. **Giriş Sayfası (`/login`)** → Başarılı giriş → **Talep Listesi (`/tickets`)**
3. **Talep Listesi (`/tickets`)** → "+ Yeni Talep Oluştur" butonu → **Talep Oluşturma (`/create-ticket`)**
4. **Talep Oluşturma (`/create-ticket`)** → Başarılı gönderim → **Talep Listesi (`/tickets`)**

## ⚠️ Hata ve Boş Durum Yönetimi

### Giriş Sayfası
- ❌ **Hatalı Giriş:** Kırmızı renkte "Giriş başarısız! Kullanıcı adı: ahmet, Şifre: 123 deneyin." mesajı gösterilir
- ❌ **Backend Bağlantı Hatası:** Console'da hata loglanır, kullanıcıya bilgi verilir

### Talep Listesi
- ⚠️ **Boş Liste:** Tablo boş görünecektir (şu anda demo verisi mevcuttur)
- ❌ **Veri Çekme Hatası:** Console'da "Veri çekilemedi" hatası loglanır

### Talep Oluşturma
- ❌ **Form Validasyonu:** Zorunlu alanlar boş bırakılırsa HTML5 validasyonu devreye girer
- ❌ **Gönderim Hatası:** Alert mesajı ile "Talep oluşturulurken hata oluştu!" gösterilir

### API Endpoint'leri
- ❌ **404 Hatası:** Talep bulunamadığında `{"detail": "Talep bulunamadı"}` döner
- ❌ **400 Hatası:** Hatalı giriş bilgilerinde `{"detail": "Hatalı kullanıcı adı veya şifre"}` döner

## 📝 Notlar

- Bu proje bir **prototip** olarak geliştirilmiştir
- Şifreler şu anda düz metin olarak saklanmaktadır (production için hash'lenmelidir)
- JWT token'ı şu anda fake token olarak döndürülmektedir
- CORS ayarları development için tüm origin'lere açıktır (production'da kısıtlanmalıdır)
- Veritabanı SQLite kullanılmaktadır ve `backend/helpdesk.db` dosyasında saklanır

## 🔗 API Dokümantasyonu

Backend sunucusu çalışırken, FastAPI'nin otomatik dokümantasyonuna şu adreslerden erişebilirsiniz:
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## 👨‍💻 Geliştirici Notları

- Backend ve frontend ayrı portlarda çalışmaktadır
- Backend: `http://127.0.0.1:8000`
- Frontend: `http://localhost:3000`
- Veritabanı ilk çalıştırmada otomatik olarak oluşturulur ve demo veriler eklenir

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.
