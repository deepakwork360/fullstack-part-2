import admin from "../src/config/firebaseAdmin";

async function setAdmin() {
  const email = "admin@shopapp.com";

  try {
    const user = await admin.auth().getUserByEmail(email);
    console.log("✅ Custom claims:", user.customClaims);

    await admin.auth().setCustomUserClaims(user.uid, { admin: true });
    console.log(`✅ Successfully set admin role for user: ${email}`);
  } catch (err) {
    console.error("❌ Error setting admin role:", err);
  }
}

setAdmin();
