/**
 * Decodes a Base64URL-encoded string to a UTF-8 string.
 * Handles the URL-safe alphabet and missing padding.
 */
export function base64UrlDecode(input: string): string {
  // Replace URL-safe characters with standard Base64
  let base64 = input.replace(/-/g, "+").replace(/_/g, "/");

  // Add padding if necessary
  const pad = base64.length % 4;
  if (pad === 2) base64 += "==";
  else if (pad === 3) base64 += "=";

  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}
