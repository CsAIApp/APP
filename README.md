```mermaid
graph TD
    A[📱 React Native Mobil İstemci] -->|RESTful API İstekleri / HTTP| B(🟢 Node.js / Express Sunucusu)
    B -->|SQL Sorguları & Güvenli Veri İşleme| C[(🐘 PostgreSQL Veritabanı)]
    C -->|Veri Döndürme| B
    B -->|JSON Yanıtı| A
    
    style A fill:#20232a,stroke:#61dafb,stroke-width:2px,color:#61dafb
    style B fill:#20232a,stroke:#339933,stroke-width:2px,color:#339933
    style C fill:#20232a,stroke:#336791,stroke-width:2px,color:#336791

## Derleme ve backend bağlantısı

**Backend adresi:** `.env.example` dosyasını `.env` olarak kopyalayıp `EXPO_PUBLIC_API_URL` değerine [CsAIApp/backend](https://github.com/CsAIApp/backend) sunucusunun adresini yaz. Boş bırakılırsa uygulama demo verisiyle çalışır ve giriş ekranı her şifreyi kabul eder.

**Telefona kurulacak APK (Android test):**

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

**Mağaza derlemeleri:** `eas build -p android --profile production` (Google Play için AAB) ve `eas build -p ios --profile production` (App Store / TestFlight, Apple Developer hesabı gerekir).

`android/` ve `ios/` klasörleri repoda tutulmuyor; EAS Build ve `npx expo run:android` bunları `app.json`'dan otomatik üretir.
