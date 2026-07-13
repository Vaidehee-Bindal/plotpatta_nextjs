import localities from "@/data/localities.json";

export function GET() {
  return Response.json(localities);
}
