import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return Response.json(
        { success: false, message: "Semua field wajib diisi." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return Response.json(
        { success: false, message: "RESEND_API_KEY belum diatur." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "Website Contact <onboarding@resend.dev>",
      to: ["EMAIL_ANDA@gmail.com"],
      subject: `Pesan Baru: ${subject}`,
      replyTo: email,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Pesan Baru dari Website</h2>
          <p><strong>Nama:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subjek:</strong> ${subject}</p>
          <p><strong>Pesan:</strong></p>
          <p>${message}</p>
        </div>
      `,
    });

    if (error) {
      return Response.json(
        { success: false, message: "Gagal mengirim email." },
        { status: 500 }
      );
    }

    return Response.json(
      { success: true, message: "Pesan berhasil dikirim." },
      { status: 200 }
    );
  } catch (error) {
    console.error("CONTACT_API_ERROR:", error);

    return Response.json(
      { success: false, message: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}