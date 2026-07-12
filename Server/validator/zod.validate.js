import {email, z} from "zod"

export const login = z.object({
  email: z
    .string()
    .email({ message: "Invalid Email Address" })
    .refine((email) => email.endsWith("@gmail.com"), {
      message: "invaild email address please enter valid email",
    }),
  password: z
    .string()
    .min(5, { message: "Password must be at least 5 char" })
    .max(50, { message: "Password must not be more than 50 char" }),
});

export const signIn = login.extend({
  username: z
    .string()
    .min(3, { message: "Name must be at least 3 char" })
    .max(50, { message: "Name must not be more than 50 char" })
});