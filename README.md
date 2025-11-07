# Vardiya API – Vardiya Yönetim Sistemi (Ruby on Rails 8)

Vardiya API; çalışan, vardiya ve atama süreçlerini yönetmek için geliştirilmiş **API-only** bir Ruby on Rails 8 uygulamasıdır. PostgreSQL veritabanı ve Cypress E2E testleriyle desteklenen proje, Lovable tabanlı frontend ile entegre çalışır.

---

## Genel Bakış

| Katman | Teknoloji |
| --- | --- |
| Framework | Ruby on Rails 8.0.4 |
| Veritabanı | PostgreSQL |
| Mimari | API-only (UI yok) |
| Test Aracı | Cypress (E2E) |
| CRUD Kapsamı | Employees, Shifts, Assignments |

---

## Model Yapısı ve İlişkiler

| Model | İlişkiler | Açıklama |
| --- | --- | --- |
| Employee | `has_many :assignments` | Çalışan bilgilerini saklar |
| Shift | `has_many :assignments` | Vardiya planlarını içerir |
| Assignment | `belongs_to :employee`, `belongs_to :shift` | Çalışan–vardiya eşleşmelerini tutar |

---

## Endpoint Özeti

| Model | HTTP | URL | Açıklama |
| --- | --- | --- | --- |
| Employees | GET / POST / PUT / DELETE | `/api/v1/employees` | Çalışan CRUD |
| Shifts | GET / POST / PUT / DELETE | `/api/v1/shifts` | Vardiya CRUD |
| Assignments | GET / POST / PUT / DELETE | `/api/v1/assignments` | Çalışan–vardiya atamaları |

---

## Postman / API Örnekleri

### GET Employees
```bash
curl http://localhost:3000/api/v1/employees
# => [ { "id": 1, "name": "Test Çalışanı", "position": "Operatör" } ]
```

### POST Shift
```bash
curl -X POST http://localhost:3000/api/v1/shifts \
  -H "Content-Type: application/json" \
  -d '{ "shift": { "name": "Sabah", "start_time": "08:00", "end_time": "16:00" } }'
```

### POST Assignment
```bash
curl -X POST http://localhost:3000/api/v1/assignments \
  -H "Content-Type: application/json" \
  -d '{ "assignment": { "employee_id": 1, "shift_id": 1 } }'
```

---

## Kurulum

1. **Sürümleri doğrula**
   ```bash
   ruby -v
   rails -v
   psql --version
   ```
2. **Bağımlılıkları yükle**
   ```bash
   bundle install
   ```
3. **Veritabanını hazırla**
   ```bash
   rails db:create
   rails db:migrate
   ```
4. **Sunucuyu başlat**
   ```bash
   rails s
   ```
5. **API’yi test et**
   - `http://localhost:3000/api/v1/employees`

---

## Cypress E2E Durumu

- `/api/v1/employees` → 200 OK
- `/api/v1/shifts` → 200 OK
- `/api/v1/assignments` → 200 OK

Tüm senaryolar başarılı şekilde geçti; test kayıtları Cypress tarafından saklanır. Süreç Lovable frontend ile birlikte doğrulandı.

---

## Kaynaklar

- **Backend (Rails API):** https://github.com/ceydasaricelik/vardiya_api
- **Frontend (Lovable):** https://github.com/ceydasaricelik/vardiya-frontend
- **Demo Video:** https://youtu.be/OfNNLF259mw

---

## Teşekkür

Proje boyunca destekleri için Nurettin Şenyer ve Ömer Durmuş hocalarıma teşekkür ederim.

Hazırlayan: **Halide Ceyda Sarıçiçek**

`#RubyOnRails #PostgreSQL #Cypress #E2E #VardiyaAPI`
