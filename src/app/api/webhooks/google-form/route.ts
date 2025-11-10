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

    const formData = {
      formId: body.formId,
      formTitle: body.formTitle,
      responseId: body.responseId,
      timestamp: body.timestamp,
      respondentEmail: body.respondentEmail,
      response: body.response,
      raw: body,
    };

    console.log("🚀 Triggering Inngest workflow...");
    const result = await sendWorkflowExecution({
      workflowId,
      initialData: { googleForm: formData },
    });

    console.log("✅ Inngest result:", result);

    return NextResponse.json(
      { success: true, message: "Google Form submission processed successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("💥 Google Form webhook error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process Google Form submission" },
      { status: 500 }
    );
  }
}
