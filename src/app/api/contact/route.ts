import { getContactConfig } from "@/features/contact/server/contact-config";
import { sendContact, verifyChallenge } from "@/features/contact/server/contact-delivery";
import { handleContact } from "@/features/contact/server/contact-handler";

export async function POST(request: Request): Promise<Response> {
  return handleContact(request, getContactConfig(), { verify: verifyChallenge, deliver: sendContact });
}
