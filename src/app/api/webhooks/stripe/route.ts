import { sendWorkflowExecution } from "@/inngest/utils";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    console.log("📩 Received Google Form webhook");

    const url = new URL(request.url);
    const workflowId = url.searchParams.get("workflowId");
    console.log("🔍 workflowId:", workflowId);

    if (!workflowId) {
      console.log("❌ Missing workflowId");
      return NextResponse.json(
        { success: false, error: "Missing required query parameter workflowId" },
        { status: 400 }
      );
    }

    const body = await request.json();
    console.log("🧾 Request body:", body);

    const stripeData     = {
     //Event metadata
     eventId: body.id,
     eventType:body.type,
     timedtamp: body.created,
     livemode: body.livemode,
     raw: body.data?.object,

    };

    console.log("🚀 Triggering Inngest workflow...");
    const result = await sendWorkflowExecution({
      workflowId,
      initialData: { stripe: stripeData },
    });

    return NextResponse.json(
      { success: true,},
      { status: 200 }
    );
  } catch (error) {
    console.error("💥Stripe webhook error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process stripe event submission" },
      { status: 500 }
    );
  }
}
