// Sends http://example.com/page and www.example.com/page to https://example.com/page
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.hostname = url.hostname.replace(/^www\./, "");
    return Response.redirect(url.href, 301);
  },
};
