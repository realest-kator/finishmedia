import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/adminAuth";
import { getCloudinary } from "@/lib/cloudinary";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;    // 5 MB
const MAX_VIDEO_BYTES = 100 * 1024 * 1024;  // 100 MB
const MAX_EBOOK_BYTES = 50 * 1024 * 1024;   // 50 MB

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const ALLOWED_VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-msvideo",
]);

const ALLOWED_EBOOK_TYPES = new Set([
  "application/pdf",
  "application/epub+zip",
]);

export async function POST(req: NextRequest) {
  const admin = await verifyAdminRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (
    !process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    return NextResponse.json(
      { error: "Cloudinary credentials are not configured on the server." },
      { status: 503 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") || "image");
    const altText = String(formData.get("alt") || "").slice(0, 300);

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const isEbook = kind === "ebook";
    const isVideo = kind === "video";

    let maxBytes: number;
    if (isEbook) maxBytes = MAX_EBOOK_BYTES;
    else if (isVideo) maxBytes = MAX_VIDEO_BYTES;
    else maxBytes = MAX_IMAGE_BYTES;

    if (file.size > maxBytes) {
      const label = isEbook ? "50 MB" : isVideo ? "100 MB" : "5 MB";
      return NextResponse.json(
        { error: `File exceeds ${label} limit.` },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "";

    if (isEbook) {
      if (
        !ALLOWED_EBOOK_TYPES.has(file.type) &&
        ext !== "pdf" &&
        ext !== "epub"
      ) {
        return NextResponse.json(
          { error: "Only PDF or EPUB files are allowed for eBooks." },
          { status: 400 }
        );
      }
    } else if (isVideo) {
      if (!ALLOWED_VIDEO_TYPES.has(file.type) && !file.type.startsWith("video/")) {
        return NextResponse.json(
          { error: "Only MP4, WebM, MOV, or AVI video files are allowed." },
          { status: 400 }
        );
      }
    } else if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP, or GIF images are allowed." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const cloudinary = getCloudinary();

    let folder: string;
    let resourceType: "image" | "video" | "raw";
    if (isEbook) {
      folder = "finish_media/documents";
      resourceType = "raw";
    } else if (isVideo) {
      folder = "finish_media/videos";
      resourceType = "video";
    } else {
      folder = "finish_media/images";
      resourceType = "image";
    }

    const result = await new Promise<{
      secure_url: string;
      public_id: string;
      resource_type: string;
    }>((resolve, reject) => {
      const baseOptions = {
        folder,
        resource_type: resourceType,
        use_filename: true,
        unique_filename: true,
        context: altText ? { alt: altText } : undefined,
      } as const;

      // Apply image transformation only for images (not video or ebook)
      const uploadOptions = isVideo || isEbook
        ? baseOptions
        : { ...baseOptions, transformation: [{ fetch_format: "auto", quality: "auto" }] };

      const stream = cloudinary.uploader.upload_stream(
        uploadOptions,
        (err, res) => {
          if (err || !res) {
            reject(err || new Error("Upload failed"));
          } else {
            resolve(res);
          }
        }
      );
      stream.end(buffer);
    });

    return NextResponse.json({
      url: result.secure_url,
      public_id: result.public_id,
      resource_type: result.resource_type,
      folder,
      alt: altText,
    });
  } catch (error) {
    console.error("[Admin Upload Error]:", error);
    return NextResponse.json(
      { error: "Failed to upload file to Cloudinary." },
      { status: 500 }
    );
  }
}
