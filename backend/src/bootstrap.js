
import dns from "node:dns";

// Use public DNS servers when configured locally.
const dnsServers = process.env.DNS_SERVERS;

if (dnsServers) {
  dns.setServers(
    dnsServers.split(",").map((server) => server.trim())
  );
}

// Import the actual server only after configuring DNS.
await import("./server.js");
