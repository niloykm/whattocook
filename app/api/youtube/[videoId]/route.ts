import { NextRequest, NextResponse } from "next/server";
import { importRecipeFromYoutube } from "@/app/actions/importer";
import { checkAdminAuth, unauthorizedResponse } from "@/lib/adminAuth";
import { getClientIp, rateLimit, tooManyRequests } from "@/lib/rateLimit";

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

// GET /api/youtube/[videoId] - Get YouTube video metadata (read-only, no DB import)
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ videoId: string }> }
) {
  const { videoId } = await params;

  if (!YOUTUBE_ID_REGEX.test(videoId)) {
    return NextResponse.json(
      { error: "Invalid YouTube video ID" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch video");
    }

    const html = await response.text();
    const match = html.match(/var ytInitialPlayerResponse = ({.+?});var/);

    if (match && match[1]) {
      const playerResponse = JSON.parse(match[1]);
      const videoDetails = playerResponse.videoDetails;
      const microformat = playerResponse.microformat?.playerMicroformatRenderer;

      if (videoDetails) {
        const seconds = parseInt(videoDetails.lengthSeconds || "0", 10);
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        const duration = `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;

        const views = parseInt(videoDetails.viewCount || "0", 10);
        const viewCount = views.toLocaleString();

        return NextResponse.json({
          title: videoDetails.title,
          duration,
          durationSeconds: seconds,
          viewCount,
          views,
          author: videoDetails.author,
          thumbnail: videoDetails.thumbnail?.thumbnails?.slice(-1)[0]?.url,
          publishDate: microformat?.publishDate,
          uploadDate: microformat?.uploadDate,
        });
      }
    }

    return NextResponse.json({
      error: "Could not extract full metadata",
      videoId,
    });
  } catch (error) {
    console.error("Error fetching YouTube metadata:", error);
    return NextResponse.json(
      { error: "Failed to fetch video metadata", videoId },
      { status: 500 }
    );
  }
}

// POST /api/youtube/[videoId] - Admin-authenticated YouTube recipe import
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ videoId: string }> }
) {
  if (!(await checkAdminAuth(request))) {
    return unauthorizedResponse();
  }

  const ip = getClientIp(request);
  const rl = rateLimit(`yt-import:${ip}`, 10, 60_000);
  if (!rl.ok) return tooManyRequests(rl.retryAfterSec);

  const { videoId } = await params;
  if (!YOUTUBE_ID_REGEX.test(videoId)) {
    return NextResponse.json(
      { error: "Invalid YouTube video ID" },
      { status: 400 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const preview = searchParams.get("preview") === "true";
    const result = await importRecipeFromYoutube(videoId, { preview });
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  } catch (error) {
    console.error("Error importing YouTube recipe:", error);
    return NextResponse.json(
      { success: false, error: "Failed to import recipe from YouTube" },
      { status: 500 }
    );
  }
}
