
export default {
  async fetch(request) {
    const target = new URL(request.url);
    target.protocol = "https:";
    target.hostname = "elon-private-bank-xfzvf0.v2.appdeploy.ai";
    target.port = "";

    const headers = new Headers(request.headers);
    headers.delete("host");

    const response = await fetch(new Request(target, {
      method: request.method,
      headers,
      body: ["GET", "HEAD"].includes(request.method)
        ? undefined
        : request.body,
      redirect: "manual"
    }));

    return response;
  }
};
