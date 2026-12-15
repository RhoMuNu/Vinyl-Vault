"use server";

import { revalidatePath } from "next/cache";
import { actionClient } from "../lib/auth";

export async function addCopy(form: FormData) {
  const field = (name: string) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const artist = field("artist");
  const album = field("album");
  const format = field("format");
  if (!artist || !album || !["vinyl", "cd", "cassette"].includes(format)) {
    return "Enter an artist, album, and format.";
  }

  const client = await actionClient();
  const { error } = await client.rpc("add_manual_copy", {
    copy_id: field("copyId"),
    artist_name: artist,
    album_title: album,
    media_format: format,
    pressing_text: field("pressing"),
  });
  if (error) return "Couldn’t save this copy. Please try again.";
  revalidatePath("/");
  return null;
}
