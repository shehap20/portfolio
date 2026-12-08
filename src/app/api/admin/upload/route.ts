import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  uploadCvPdf,
  uploadImageWithThumbnail,
  uploadModelFile,
} from "@/lib/storage/upload";

export async function POST(request: NextRequest) {
  try {
    // 1. Verify authenticated admin user
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: adminRow } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!adminRow) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // 2. Parse FormData
    const formData = await request.formData();
    const file = formData.get("file");
    const bucketParam = (formData.get("bucket") as string) || "project-images";
    const folderParam = (formData.get("folder") as string) || "uploads";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Missing file in form data" },
        { status: 400 }
      );
    }

    // 3. Dispatch upload
    if (bucketParam === "models") {
      const result = await uploadModelFile(file, folderParam);
      return NextResponse.json(result, { status: 201 });
    }

    if (bucketParam === "cv") {
      const result = await uploadCvPdf(file);
      return NextResponse.json(result, { status: 201 });
    }

    const targetBucket =
      bucketParam === "site-assets" ? "site-assets" : "project-images";
    const result = await uploadImageWithThumbnail(file, targetBucket, folderParam);

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
