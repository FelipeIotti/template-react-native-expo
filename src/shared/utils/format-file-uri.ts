export function formatFileUri(uri: string): {
  uri: string;
  name: string;
  type: string;
} {
  let name = uri.split("/").pop() || `photo_${Date.now()}.jpg`;

  if (!name.includes(".")) {
    name += ".jpg";
  }

  const extension = name.split(".").pop()?.toLowerCase() || "jpg";

  const type = extension === "png" ? "image/png" : "image/jpeg";

  return {
    uri,
    name,
    type,
  };
}
