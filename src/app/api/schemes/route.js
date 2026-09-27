import { NextResponse } from "next/server";

import { getActiveSchemes } from "@/lib/schemes";
import { checkAllSchemes } from "@/lib/eligibility";
import { adminDb } from "@/lib/firebaseAdmin";

// ==================================================
// GET /api/schemes
// ==================================================

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const level = searchParams.get("level") || "";

    let schemes = await getActiveSchemes();

    // -----------------------------------------------
    // Search
    // -----------------------------------------------

    if (search) {
      const searchTerm = search.toLowerCase().trim();

      schemes = schemes.filter((scheme) => {
        const searchableText = [
          scheme.name,
          scheme.description,
          scheme.benefits,
          scheme.eligibilityText,
          scheme.application,
          scheme.level,

          ...(Array.isArray(scheme.categories)
            ? scheme.categories
            : []),

          ...(Array.isArray(scheme.category)
            ? scheme.category
            : []),

          ...(Array.isArray(scheme.tags)
            ? scheme.tags
            : []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(searchTerm);
      });
    }

    // -----------------------------------------------
    // Category
    // -----------------------------------------------

    if (category) {
      schemes = schemes.filter((scheme) => {
        const categories = Array.isArray(scheme.categories)
          ? scheme.categories
          : Array.isArray(scheme.category)
            ? scheme.category
            : scheme.category
              ? [scheme.category]
              : [];

        return categories.some(
          (item) =>
            String(item).trim().toLowerCase() ===
            category.trim().toLowerCase()
        );
      });
    }

    // -----------------------------------------------
    // Level
    // -----------------------------------------------

    if (level) {
      schemes = schemes.filter(
        (scheme) =>
          String(scheme.level || "")
            .trim()
            .toLowerCase() === level.trim().toLowerCase()
      );
    }

    return NextResponse.json({
      success: true,
      count: schemes.length,
      schemes,
    });
  } catch (error) {
    console.error("Error fetching schemes:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Unable to fetch schemes.",
      },
      {
        status: 500,
      }
    );
  }
}

// ==================================================
// POST /api/schemes
// ==================================================
//
// Request:
//
// {
//   "profile": {
//      ...existing user profile...
//   }
// }
//
// Response:
//
// {
//   "success": true,
//   "totalSchemes": 10,
//   "eligibleCount": 4,
//   "schemes": [...eligible schemes],
//   "results": [...all evaluated schemes]
// }
//
// ==================================================

export async function POST(request) {
  try {
    const body = await request.json();
    const { profile } = body;

    console.log("Eligibility request received.");

    if (!profile) {
      return NextResponse.json(
        {
          success: false,
          error: "Profile information is required.",
        },
        { status: 400 }
      );
    }

    console.log("Fetching active schemes...");

    const snapshot = await adminDb
      .collection("schemes")
      .where("status", "==", "active")
      .get();

    const schemes = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log(`Fetched ${schemes.length} active schemes.`);

    const results = checkAllSchemes(profile, schemes);

    const eligibleSchemes = results.filter(
      (scheme) => scheme.eligible === true
    );

    console.log(
      `Eligibility evaluation completed. ${eligibleSchemes.length}/${results.length} eligible.`
    );

    return NextResponse.json({
      success: true,
      totalSchemes: results.length,
      eligibleCount: eligibleSchemes.length,
      schemes: eligibleSchemes,
      results,
    });
  } catch (error) {
    console.error("Eligibility API error:", error);

    // Firestore quota exhaustion
    if (
      error?.code === 8 ||
      error?.code === "resource-exhausted" ||
      String(error?.message || "")
        .toLowerCase()
        .includes("resource_exhausted")
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "The scheme database quota has been temporarily exhausted. Please try again later.",
          code: "RESOURCE_EXHAUSTED",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Unable to determine scheme eligibility.",
      },
      { status: 500 }
    );
  }
}