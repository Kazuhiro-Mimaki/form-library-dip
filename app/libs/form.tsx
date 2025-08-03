import { FormProvider, useForm, type FieldValues } from "@rvf/react-router";

type ChildrenProps = {
  isTouched: boolean;
  isDirty: boolean;
  isValid: boolean;
  isSubmitting: boolean;
};

type Props<T extends FieldValues> = {
  children: (form: ChildrenProps) => React.ReactNode;
} & Parameters<typeof useForm<T>>[0];

export const Form = <T extends FieldValues>({
  children,
  ...props
}: Props<T>) => {
  const form = useForm<T>(props);

  const childrenProps: ChildrenProps = {
    isTouched: form.formState.isTouched,
    isDirty: form.formState.isDirty,
    isValid: form.formState.isValid,
    isSubmitting: form.formState.isSubmitting,
  };

  return (
    <FormProvider scope={form.scope()}>
      <form {...form.getFormProps()}>{children(childrenProps)}</form>
    </FormProvider>
  );
};
