```mermaid
graph TD
    A[📱 React Native Mobil İstemci] -->|RESTful API İstekleri / HTTP| B(🟢 Node.js / Express Sunucusu)
    B -->|SQL Sorguları & Güvenli Veri İşleme| C[(🐘 PostgreSQL Veritabanı)]
    C -->|Veri Döndürme| B
    B -->|JSON Yanıtı| A
    
    style A fill:#20232a,stroke:#61dafb,stroke-width:2px,color:#61dafb
    style B fill:#20232a,stroke:#339933,stroke-width:2px,color:#339933
    style C fill:#20232a,stroke:#336791,stroke-width:2px,color:#336791
