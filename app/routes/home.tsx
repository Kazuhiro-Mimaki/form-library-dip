import z from "zod";
import { Form, Field } from "~/libs";
import { Button, TextField } from "~/components";

const schema = z
  .object({
    email: z.email(),
    password: z.string().min(1),
    confirmPassword: z.string().min(1),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords do not match",
        path: ["confirmPassword"],
      });
    }
  });

export default function Home() {
  return (
    <div style={rootStyles}>
      <Form
        schema={schema}
        defaultValues={{ email: "", password: "", confirmPassword: "" }}
      >
        {(form) => (
          <div style={formStyles}>
            <Field name={"email"}>
              {(field) => (
                <TextField type="email" error={field.error} {...field.input} />
              )}
            </Field>
            <Field name={"password"}>
              {(field) => (
                <TextField
                  type="password"
                  error={field.error}
                  {...field.input}
                />
              )}
            </Field>
            <Field name={"confirmPassword"}>
              {(field) => (
                <TextField
                  type="password"
                  error={field.error}
                  {...field.input}
                />
              )}
            </Field>

            <Button type="submit" disabled={!form.isValid}>
              submit
            </Button>
          </div>
        )}
      </Form>
    </div>
  );
}

const rootStyles = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
} as const;

const formStyles = {
  display: "flex",
  flexDirection: "column",
  gap: 8,
  width: "640px",
} as const;
