"use server";

import { revalidatePath } from "next/cache";
import { actionClient } from "../lib/auth";

export async function updateCopy(id: string, form: FormData) {
  function field(name: string) {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() || null : null;
  }

  const price = field("price");
  const currency = field("currency")?.toUpperCase() ?? null;
  if (price && !/^\d{1,10}(\.\d{1,2})?$/.test(price)) {
    return "Enter a nonnegative price with up to two decimal places.";
  }
  if ((price && !currency) || (currency && !/^[A-Z]{3}$/.test(currency))) {
    return "Enter a three-letter currency code, such as CAD.";
  }

  const client = await actionClient();
  const { error } = await client.from("owned_copies")
    .update({
      condition: field("condition"),
      pressing: field("pressing"),
      purchase_price: price,
      currency,
      notes: field("notes"),
    })
    .eq("id", id)
    .select("id")
    .single();
  if (error) return "Couldn’t update this copy. Reload your collection and try again.";
  revalidatePath("/");
  return null;
}
