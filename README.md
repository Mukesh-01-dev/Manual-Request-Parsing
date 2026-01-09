# Raw HTTP Request Parsing (Node.js + TCP)

I made this project just to parse the incoming request from client. 
It uses net module 

for testing: 

```
curl -X POST http://localhost:8080/test \
-H "Content-Type: application/json" \
-d '{"name":"Mukesh"}'
```