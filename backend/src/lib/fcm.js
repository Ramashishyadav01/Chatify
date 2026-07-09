import admin from "firebase-admin";
import fs from "fs";
import path from "path";

let fcmInitialized = false;

try {
  const serviceAccountPath = path.resolve("firebase-service-account.json");
  let serviceAccount = null;

  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  } else if (fs.existsSync(serviceAccountPath)) {
    serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf-8"));
  }

  if (serviceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    fcmInitialized = true;
    console.log("Firebase Admin SDK successfully initialized for FCM.");
  } else {
    console.warn("FCM Warning: No firebase-service-account.json found and FIREBASE_SERVICE_ACCOUNT_JSON env var is missing. Push notifications will be disabled.");
  }
} catch (error) {
  console.error("Firebase initialization failed:", error);
}

export const sendPushNotification = async (token, notificationPayload) => {
  if (!fcmInitialized) {
    console.warn("FCM push skipped: Firebase not initialized.");
    return null;
  }
  if (!token) return null;

  try {
    const response = await admin.messaging().send({
      token,
      notification: {
        title: notificationPayload.title,
        body: notificationPayload.body,
      },
      data: notificationPayload.data || {},
      webpush: {
        headers: {
          Urgency: "high",
        },
        notification: {
          icon: "/logo.png",
          badge: "/logo.png",
          sound: "default",
          requireInteraction: true,
        },
      },
    });
    console.log("FCM Notification sent successfully:", response);
    return response;
  } catch (error) {
    console.error("Error sending FCM notification:", error);
    return null;
  }
};
