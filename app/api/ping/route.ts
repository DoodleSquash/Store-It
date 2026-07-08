import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/appwrite";
import { appwriteConfig } from "@/lib/appwrite/config";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { databases } = await createAdminClient();

    // Query users collection with a limit of 1 to register database activity
    await databases.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.usersCollectionId,
      [],
    );

    return NextResponse.json({
      status: "ok",
      message: "Activity registered successfully in Appwrite.",
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Internal server error";
    console.error("Ping failed:", error);
    return NextResponse.json(
      { status: "error", message: errorMessage },
      { status: 500 }
    );
  }
}
