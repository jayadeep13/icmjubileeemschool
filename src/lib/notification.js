import { readRawText, writeRawText } from "@/lib/rawTextStore";

export const NOTIFICATION_PUBLIC_ID = "icm-jubilee/site/notification";

// Returns the current ticker text, or null if none is set (bar stays hidden)
// or Cloudinary isn't configured yet.
export async function getNotificationText() {
  return readRawText(NOTIFICATION_PUBLIC_ID);
}

export async function setNotificationText(text) {
  return writeRawText(NOTIFICATION_PUBLIC_ID, text);
}
