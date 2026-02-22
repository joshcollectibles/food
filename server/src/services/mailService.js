export async function sendBookingEmail({ to, subject, text }) {
  console.log('Mock email sent', { to, subject, text });
  return true;
}
