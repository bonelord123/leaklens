import { analyzeWebsite } from "@/lib/analyzer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url) {
      return Response.json(
        {
          error: "Hiányzó URL"
        },
        {
          status: 400
        }
      );
    }

    const report = await analyzeWebsite(url);

    return Response.json(report);
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Hiba történt az elemzés során"
      },
      {
        status: 500
      }
    );
  }
}