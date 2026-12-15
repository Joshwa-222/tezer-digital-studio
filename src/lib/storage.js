import { deleteObject, ref, uploadBytes } from "firebase/storage";
import { storage, requireFirebase } from "./firebase.js";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf", "image/jpeg", "image/png", "image/webp"
]);

function safeFileName(name) {
  return name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100) || "attachment";
}

export async function uploadUserAttachment(userId, file) {
  requireFirebase();
  if (!userId || !file) throw new Error("A signed-in user and a file are required.");
  if (file.size > MAX_FILE_SIZE) throw new Error("File must be 10 MB or smaller.");
  if (!ALLOWED_TYPES.has(file.type)) throw new Error("Only PDF, JPEG, PNG, and WebP files are accepted.");

  const path = `user-uploads/${userId}/${Date.now()}-${safeFileName(file.name)}`;
  const fileRef = ref(storage, path);
  const result = await uploadBytes(fileRef, file, {
    contentType: file.type,
    customMetadata: { ownerUid: userId }
  });
  // Return a storage path, not a public download URL. Access remains governed by Storage Rules.
  return { fullPath: result.metadata.fullPath, name: file.name, size: file.size, contentType: file.type };
}

export async function deleteUserAttachment(fullPath) {
  requireFirebase();
  if (!fullPath || !fullPath.startsWith("user-uploads/")) {
    throw new Error("Invalid attachment path.");
  }
  await deleteObject(ref(storage, fullPath));
}