```mermaid
erDiagram
    USER ||--o{ BOOKING : makes
    MOVIE ||--o{ SHOW : has
    THEATER ||--o{ SHOW : hosts
    SHOW ||--o{ SEAT : has
    SHOW ||--o{ BOOKING : has

    USER {
        BIGINT id PK
        VARCHAR username
        VARCHAR email
        VARCHAR password
        VARCHAR role
    }

    MOVIE {
        BIGINT id PK
        VARCHAR title
        VARCHAR genre
        INT duration
        DOUBLE rating
        VARCHAR poster_url
    }

    THEATER {
        BIGINT id PK
        VARCHAR name
        VARCHAR location
    }

    SHOW_TIME {
        BIGINT id PK
        BIGINT movie_id FK
        BIGINT theater_id FK
        DATETIME start_time
    }

    SEAT {
        BIGINT id PK
        BIGINT show_id FK
        VARCHAR seat_number
        BOOLEAN is_booked
        DECIMAL price
    }

    BOOKING {
        BIGINT id PK
        BIGINT user_id FK
        BIGINT show_id FK
        DATETIME booking_time
        DECIMAL total_amount
        VARCHAR status
    }
```
