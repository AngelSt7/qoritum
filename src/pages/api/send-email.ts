import { Resend } from 'resend';

const resend = new Resend('TU_API_KEY_DE_RESEND');

export async function POST({ request }: { request: Request }) {
  const data = await request.json();
  const { nombre, email, mensaje } = data;

  try {
    await resend.emails.send({
      from: 'Qoritum Web <onboarding@resend.dev>',
      to: 'tu-correo@gmail.com',
      subject: `Nuevo Lead: ${nombre}`,
      html: `<p>Nombre: ${nombre}</p><p>Email: ${email}</p><p>Mensaje: ${mensaje}</p>`,
    });
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: errorMessage }), { status: 500 });
  }
}