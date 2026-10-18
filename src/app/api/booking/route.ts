import { NextRequest, NextResponse } from "next/server";
import { bookingFormSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parseResult = bookingFormSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed. Please review the highlighted fields.",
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
        const { error: dbError } = await supabase.from("consultation_inquiries").insert({
          full_name: validData.fullName,
          email: validData.email,
          phone: validData.phone,
          preferred_contact: validData.preferredContact,
          consultation_type: validData.consultationType,
          preferred_date: validData.preferredDate || null,
          time_zone: validData.timeZone,
          gender_for_thumbprint: validData.genderForThumbprint || null,
          message: validData.message || null,
          status: "pending_review",
          created_at: new Date().toISOString(),
        });
        if (!dbError) {
          dbSaved = true;
        } else {
          console.warn("[Booking API] Supabase insertion error:", dbError.message);
        }
      } catch (err) {
        console.warn("[Booking API] Supabase client initialization error:", err);
      }
    }

    // Check optional Resend email notification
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
          subject: `New Consultation Inquiry from ${validData.fullName}`,
          text: `A new consultation booking inquiry has been received:\n\nName: ${validData.fullName}\nEmail: ${validData.email}\nPhone: ${validData.phone}\nService: ${validData.consultationType}\nTime Zone: ${validData.timeZone}\nPreferred Contact: ${validData.preferredContact}\nMessage: ${validData.message || "N/A"}\nSubmitted at: ${new Date().toISOString()}`,
        });
        emailSent = true;
      } catch (emailErr) {
        console.warn("[Booking API] Resend email error:", emailErr);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Your consultation inquiry has been successfully received. Our coordination desk will review your details and reach out within 24 hours.",
        details: {
          inquiryId: `INQ-${Date.now().toString().slice(-6)}`,
          consultationType: validData.consultationType,
          preferredContact: validData.preferredContact,
          dbSaved,
          emailSent,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Booking API Error]:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred while processing your inquiry.",
      },
      { status: 500 }
    );
  }
}
