{
"info": {
"name": "Task Management API",
"description": "Complete API collection for Task Management System with Authentication and Task CRUD",
"schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
},
"item": [
{
"name": "Authentication",
"item": [
{
"name": "Register User",
"request": {
"method": "POST",
"header": [
{
"key": "Content-Type",
"value": "application/json"
}
],
"url": {
"raw": "{{base_url}}/auth/register",
"host": ["{{base_url}}"],
"path": ["auth", "register"]
},
"body": {
"mode": "raw",
"raw": "{\n \"email\": \"test@example.com\",\n \"password\": \"password123\"\n}"
}
},
"response": []
},
{
"name": "Login",
"request": {
"method": "POST",
"header": [
{
"key": "Content-Type",
"value": "application/json"
}
],
"url": {
"raw": "{{base_url}}/auth/login",
"host": ["{{base_url}}"],
"path": ["auth", "login"]
},
"body": {
"mode": "raw",
"raw": "{\n \"email\": \"test@example.com\",\n \"password\": \"password123\"\n}"
}
},
"response": []
},
{
"name": "Refresh Token",
"request": {
"method": "POST",
"header": [
{
"key": "Content-Type",
"value": "application/json"
}
],
"url": {
"raw": "{{base_url}}/auth/refresh",
"host": ["{{base_url}}"],
"path": ["auth", "refresh"]
},
"body": {
"mode": "raw",
"raw": "{\n \"refreshToken\": \"{{refresh_token}}\"\n}"
}
},
"response": []
},
{
"name": "Logout",
"request": {
"method": "POST",
"header": [
{
"key": "Content-Type",
"value": "application/json"
}
],
"url": {
"raw": "{{base_url}}/auth/logout",
"host": ["{{base_url}}"],
"path": ["auth", "logout"]
},
"body": {
"mode": "raw",
"raw": "{\n \"refreshToken\": \"{{refresh_token}}\"\n}"
}
},
"response": []
}
]
},
{
"name": "Tasks",
"item": [
{
"name": "Get All Tasks (with filters)",
"request": {
"method": "GET",
"header": [
{
"key": "Authorization",
"value": "Bearer {{access_token}}"
}
],
"url": {
"raw": "{{base_url}}/tasks?page=1&limit=10&status=pending&search=project",
"host": ["{{base_url}}"],
"path": ["tasks"],
"query": [
{
"key": "page",
"value": "1"
},
{
"key": "limit",
"value": "10"
},
{
"key": "status",
"value": "pending"
},
{
"key": "search",
"value": "project"
}
]
}
},
"response": []
},
{
"name": "Get All Tasks (basic)",
"request": {
"method": "GET",
"header": [
{
"key": "Authorization",
"value": "Bearer {{access_token}}"
}
],
"url": {
"raw": "{{base_url}}/tasks",
"host": ["{{base_url}}"],
"path": ["tasks"]
}
},
"response": []
},
{
"name": "Create Task",
"request": {
"method": "POST",
"header": [
{
"key": "Authorization",
"value": "Bearer {{access_token}}"
},
{
"key": "Content-Type",
"value": "application/json"
}
],
"url": {
"raw": "{{base_url}}/tasks",
"host": ["{{base_url}}"],
"path": ["tasks"]
},
"body": {
"mode": "raw",
"raw": "{\n \"title\": \"Complete Project\",\n \"description\": \"Finish the task management system development\"\n}"
}
},
"response": []
},
{
"name": "Get Single Task",
"request": {
"method": "GET",
"header": [
{
"key": "Authorization",
"value": "Bearer {{access_token}}"
}
],
"url": {
"raw": "{{base_url}}/tasks/{{task_id}}",
"host": ["{{base_url}}"],
"path": ["tasks", "{{task_id}}"]
}
},
"response": []
},
{
"name": "Update Task",
"request": {
"method": "PATCH",
"header": [
{
"key": "Authorization",
"value": "Bearer {{access_token}}"
},
{
"key": "Content-Type",
"value": "application/json"
}
],
"url": {
"raw": "{{base_url}}/tasks/{{task_id}}",
"host": ["{{base_url}}"],
"path": ["tasks", "{{task_id}}"]
},
"body": {
"mode": "raw",
"raw": "{\n \"title\": \"Updated Task Title\",\n \"description\": \"This task has been updated\"\n}"
}
},
"response": []
},
{
"name": "Toggle Task Status",
"request": {
"method": "PATCH",
"header": [
{
"key": "Authorization",
"value": "Bearer {{access_token}}"
}
],
"url": {
"raw": "{{base_url}}/tasks/{{task_id}}/toggle",
"host": ["{{base_url}}"],
"path": ["tasks", "{{task_id}}", "toggle"]
}
},
"response": []
},
{
"name": "Delete Task",
"request": {
"method": "DELETE",
"header": [
{
"key": "Authorization",
"value": "Bearer {{access_token}}"
}
],
"url": {
"raw": "{{base_url}}/tasks/{{task_id}}",
"host": ["{{base_url}}"],
"path": ["tasks", "{{task_id}}"]
}
},
"response": []
}
]
}
],
"variable": [
{
"key": "base_url",
"value": "http://localhost:3000",
"type": "string"
},
{
"key": "access_token",
"value": "",
"type": "string"
},
{
"key": "refresh_token",
"value": "",
"type": "string"
},
{
"key": "task_id",
"value": "",
"type": "string"
}
]
}
