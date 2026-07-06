const port = Number(process.env.PORT ?? 3000);

const server = Bun.serve({
  port,
  fetch(_req) {
    return new Response(`bun-port-env up on :${server.port}\n`);
  },
});

console.log(`Listening on :${server.port}`);
