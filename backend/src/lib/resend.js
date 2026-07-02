
import { Resend } from "resend";

// 👇 Direct key daal dein taaki error hat jaye aur kaam aage badhe
const apiKey = "re_d9t4ncg3_PjfdmVhNAqwbVoTKmX2DcLBM"; 

export const resendClient = new Resend(apiKey);

export const sender = {
  email: "onboarding@resend.dev",
  name: "Chatify",
};