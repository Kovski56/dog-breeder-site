"use client";

import { useActionState } from "react";
import {
  submitLitterSignUp,
  type LitterSignUpState,
} from "@/app/litter-sign-up/actions";

const initialState: LitterSignUpState = { status: "idle", message: "" };

export default function LitterSignUpForm() {
  const [state, formAction, pending] = useActionState(submitLitterSignUp, initialState);

  if (state.status === "success") {
    return (
      <div
        className="rounded-2xl border border-brand/15 bg-brand-muted/40 p-8 text-center"
        role="status"
      >
        <p className="text-xl font-bold text-brand">You&apos;re on the list 🐾</p>
        <p className="mt-2 text-foreground/70">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="First name"
          name="firstName"
          type="text"
          autoComplete="given-name"
          maxLength={100}
          defaultValue={state.values?.firstName}
        />
        <Field
          label="Last name"
          name="lastName"
          type="text"
          autoComplete="family-name"
          maxLength={100}
          defaultValue={state.values?.lastName}
        />
      </div>
      <Field
        label="Email address"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={254}
        defaultValue={state.values?.email}
      />

      <p className="text-center text-sm text-red-600" aria-live="polite">
        {state.status === "error" ? state.message : ""}
      </p>

      <div className="flex justify-center">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded bg-brand-accent px-10 py-3 font-bold uppercase tracking-wide text-white shadow transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Sending…" : "Submit"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  autoComplete,
  maxLength,
  defaultValue,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete: string;
  maxLength: number;
  defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="sr-only">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={maxLength}
        defaultValue={defaultValue}
        placeholder={label}
        required
        className="w-full rounded-xl border border-brand/20 bg-light-green/40 px-5 py-4 text-foreground outline-none placeholder:uppercase placeholder:tracking-widest placeholder:text-foreground/60 focus:border-brand-accent focus:bg-white focus:ring-2 focus:ring-brand-accent/30"
      />
    </div>
  );
}
