export default {
  fetch(request: Request): Response {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ status: "ok" });
    }

    return Response.json({
      message: "Hello from a Worker deployed by Vibe Deploy",
      path: url.pathname,
    });
  },
};
