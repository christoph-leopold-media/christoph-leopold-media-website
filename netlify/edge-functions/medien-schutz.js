// Verhindert, dass Videos und Bilder aus /medien/ direkt im Browser
// geöffnet (und damit gespeichert) werden. Die Webseite selbst darf sie
// weiterhin als Video/Bild einbinden.
export default async (request, context) => {
  const ziel = request.headers.get("sec-fetch-dest");
  if (ziel === "document" || ziel === "iframe" || ziel === "embed" || ziel === "object") {
    return new Response("Dieser Inhalt ist geschützt.", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
    });
  }
  return context.next();
};

export const config = { path: "/medien/*" };
