interface PagesFunctionContext {
  request: Request;
  next: () => Promise<Response>;
}

// Enforce a single canonical apex domain (https://tinyanimalworlds.com)
// to prevent duplicate www / non-www indexing and AdSense host mismatch.
export const onRequest = async (context: PagesFunctionContext): Promise<Response> => {
  const url = new URL(context.request.url);

  if (url.hostname === "www.tinyanimalworlds.com") {
    url.hostname = "tinyanimalworlds.com";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
};
