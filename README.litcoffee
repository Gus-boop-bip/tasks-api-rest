# Tasks API - CRUD RESTful con Express

## Instalación
npm install

## Ejecución
npm run dev

## Variables de entorno
PORT=3000

## Endpoints

GET /tasks
GET /tasks/:id
POST /tasks
PUT /tasks/:id
DELETE /tasks/:id

## Formato de Respuesta

Éxito:
{ "ok": true, "data": ... }

Error:
{ "ok": false, "error": "mensaje" }

## Cómo probar
Usar Postman o curl.

## Persistencia
Archivo JSON local en src/data/tasks.json

## Uso de IA
Se utilizó IA como apoyo para estructura y validaciones.