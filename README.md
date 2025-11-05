# Payco API

API REST + SOAP de billetera virtual construida con **NestJS**, **Sequelize**, **PostgreSQL** y **Docker**.

---

## Requisitos

* **Node.js** >= 20
* **npm** o **yarn**
* **Docker** y **Docker Compose**
* Git (o GitHub Desktop para clonar el repositorio)

---

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/usuario/payco-api.git
```

2. Crear un archivo `.env` en la raíz del proyecto con los datos de configuración.
   Este archivo debe contener variables de conexión a la base de datos y SMTP (correo).
   **No subirlo a GitHub.**

---

## Levantar la base de datos con Docker

Archivo `docker-compose.yml` recomendado:

```yaml
version: '3.9'

services:
  payco-db:
    image: postgres:15
    container_name: payco_db
    restart: always
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: payco_secure_pass
      POSTGRES_DB: payco_db
    ports:
      - "5432:5432"
    volumes:
      - ./postgres_data:/var/lib/postgresql/data
```

Comandos útiles:

```bash
# Levantar contenedor
docker-compose up -d

# Ver logs
docker logs -f payco_db

# Acceder al contenedor
docker exec -it payco_db psql -U postgres -d payco_db
```

> Nota: No es necesario tener PostgreSQL instalado localmente si se usa Docker.

---

## Instalar dependencias

```bash
npm install
# o
yarn install
```

---

## Levantar la API en modo desarrollo

```bash
npm run start:dev
# o
yarn start:dev
```

La API estará disponible en:

```
http://localhost:3000
```

---

## Swagger

La documentación y pruebas de los endpoints están disponibles en:

```
http://localhost:3000/api/docs
```

Desde allí puedes probar todos los endpoints:

* `POST /soap/register-client`
* `POST /soap/recharge`
* `POST /soap/buy`
* `POST /soap/confirm-payment`
* `POST /soap/get-balance`

---

## Configuración de correo (Nodemailer)

1. Habilitar **Verificación en dos pasos** en Gmail.
2. Crear una **contraseña de aplicación** de 16 caracteres para Nodemailer.
3. Colocar la contraseña en el `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=tu_correo@gmail.com
SMTP_PASS=contraseña_de_aplicacion
```

---

## Ejemplos de JSON para Postman

### Registrar cliente

```json
POST /soap/register-client
{
  "document": "123456789",
  "names": "Raul Reyes",
  "email": "correo@dominio.com",
  "phone": "5551234567"
}
```

### Recargar saldo

```json
POST /soap/recharge
{
  "document": "123456789",
  "phone": "5551234567",
  "amount": 500
}
```

### Crear sesión de compra

```json
POST /soap/buy
{
  "document": "123456789",
  "phone": "5551234567",
  "amount": 200
}
```

### Confirmar pago

```json
POST /soap/confirm-payment
{
  "sessionId": "ab509537-9b27-4bb5-9ad8-f83d8679de75",
  "token": "359415"
}
```

### Consultar saldo

```json
POST /soap/get-balance
{
  "document": "123456789",
  "phone": "5551234567"
}
```
