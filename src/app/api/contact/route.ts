import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parseResult = contactFormSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields correctly.",
          errors: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const validData = parseResult.data;

    // Check optional Supabase environment configuration
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    let dbSaved = false;
    if (supabaseUrl && supabaseKey) {
      try {
        const { createClient } = await import("@supabase/supabase-js");
        const supabase = createClient(supabaseUrl, supabaseKey);
        const { error: dbError } = await supabase.from("contact_messages").insert({
          full_name: validData.fullName,
          email: validData.email,
          phone: validData.phone || null,
          subject: validData.subject,
          message: validData.message,
          created_at: new Date().toISOString(),
        });
        if (!dbError) dbSaved = true;
      } catch (err) {
        console.warn("[Contact API] Supabase error:", err);
      }
    }

    // Optional Resend email
    const resendApiKey = process.env.RESEND_API_KEY;
    const notificationEmail = process.env.CONTACT_NOTIFICATION_EMAIL;
    let emailSent = false;
    if (resendApiKey && notificationEmail) {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(resendApiKey);
        await resend.emails.send({
          from: "Agasthiyar Nadi <noreply@agasthiyarnadionline.com>",
          to: [notificationEmail],
          subject: `Contact Inquiry: ${validData.subject} (${validData.fullName})`,
          text: `Contact message received:\n\nFrom: ${validData.fullName} <${validData.email}>\nPhone: ${validData.phone || "N/A"}\nSubject: ${validData.subject}\n\nMessage:\n${validData.message}\n`,
        });
        emailSent = true;
      } catch (err) {
        console.warn("[Contact API] Resend error:", err);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for reaching out. Your message has been received, and our team will get back to you shortly.",
        details: {
          referenceId: `MSG-${Date.now().toString().slice(-6)}`,
          dbSaved,
          emailSent,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Contact API Error]:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred while sending your message.",
      },
      { status: 500 }
    );
  }
}
