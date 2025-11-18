export default function sendResetEmail(email: string, token: string) {
  const resetLink = `${process.env.FRONTEND_URL ?? "http://localhost:5173"}/reset-password/${token}`;

  // For assignment/demo we print the link to console. Replace with real email in production.
  console.log("\n🔔 Password reset link (send to user email):");
  console.log(`User: ${email}`);
  console.log(resetLink);
  console.log("\n(Use this link when demonstrating the flow.)\n");

  return true;
}
