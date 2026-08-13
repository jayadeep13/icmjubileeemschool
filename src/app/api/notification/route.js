import { getNotificationText } from "@/lib/notification";

export async function GET() {
  const text = await getNotificationText();
  return Response.json({ text });
}
