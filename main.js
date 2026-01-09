import net from "net";

const server = net.createServer((socket) => {
  socket.on("data", (buffer) => {
    console.log("========== RAW BYTES ==========");
    console.log(buffer);

    const text = buffer.toString("utf-8");
    console.log("========== DECODED STRING ==========");
    console.log(text);

    // 1. Split headers and body
    const parts = text.split("\r\n\r\n");
    const headersPart = parts[0];
    const bodyPart = parts[1] || "";

    // 2. Split header lines
    const lines = headersPart.split("\r\n");
    const requestLine = lines[0];

    // 3. Extract method, path, version
    const requestParts = requestLine.split(" ");
    const method = requestParts[0];
    const path = requestParts[1];
    const version = requestParts[2];

    console.log("METHOD:", method);
    console.log("PATH:", path);
    console.log("VERSION:", version);

    // 4. Parse headers into key-value map
    const headers = {};
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      const index = line.indexOf(":");

      if (index !== -1) {
        const key = line.substring(0, index).trim();
        const value = line.substring(index + 1).trim();
        headers[key] = value;
      }
    }

    console.log("HEADERS:", headers);

    // 5. Validate constraints
    if (method !== "POST") {
      socket.write("HTTP/1.1 405 Method Not Allowed\r\n\r\nOnly POST allowed");
      return;
    }

    if (headers["Content-Type"] !== "application/json") {
      socket.write("HTTP/1.1 415 Unsupported Media Type\r\n\r\nOnly application/json allowed");
      return;
    }

    // 6. Parse JSON body
    let parsedBody = null;
    try {
      parsedBody = JSON.parse(bodyPart);
    } catch (err) {
      socket.write("HTTP/1.1 400 Bad Request\r\n\r\nInvalid JSON");
      return;
    }

    console.log("PARSED BODY:", parsedBody);

    // 7. Send response
    socket.write(
      "HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\n\r\nOK"
    );
  });
});

server.listen(8080, () => {
  console.log("TCP server listening on port 8080");
});
