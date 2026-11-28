"use server";

import { sendApplicationEmail } from "@/lib/mailer";
import { site } from "@/lib/site";

export type LitterSignUpValues = {
  firstName: string;
  lastName: string;
  email: string;
};

export type LitterSignUpState = {
  status: "idle" | "success" | "error";
  message: string;
  // Returned on errors so the form keeps what the visitor typed.
  values?: LitterSignUpValues;
};

export async function submitLitterSignUp(
  _prevState: LitterSignUpState,
  formData: FormData,
): Promise<LitterSignUpState> {
  const get = (key: string, maxLength: number) =>
    String(formData.get(key) ?? "").trim().slice(0, maxLength);

  const values: LitterSignUpValues = {
    firstName: get("firstName", 100),
    lastName: get("lastName", 100),
    email: get("email", 254),
  };
  const fail = (message: string): LitterSignUpState => ({
    status: "error",
    message,
    values,
  });

  if (!values.firstName) return fail("Please enter your first name.");
  if (!values.lastName) return fail("Please enter your last name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    return fail("Please enter a valid email address.");

  try {
    await sendApplicationEmail(
      {
        "First Name": values.firstName,
        "Last Name": values.lastName,
        "Email": values.email,
      },
      `New Litter Sign-Up — ${values.firstName} ${values.lastName}`,
      "Litter Sign-Up",
    );
  } catch (err) {
    console.error("Litter sign-up email failed:", err);
    return fail(
      `Sorry, something went wrong signing you up. Please try again or email us directly at ${site.email}.`,
    );
  }

  return {
    status: "success",
    message: "Thank you for signing up! We'll be in touch about upcoming litters.",
  };
}
