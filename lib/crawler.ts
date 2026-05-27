export async function crawlPage(url: string) {
  try {
    let finalUrl = url.trim();

    if (!finalUrl.startsWith("http")) {
      finalUrl = "https://" + finalUrl;
    }

    const response = await fetch(finalUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 LeakLens Audit Bot"
      }
    });

    const html = await response.text();

    return html.toLowerCase();
  } catch (error) {
    console.error("Crawler hiba:", error);

    return "";
  }
}