import { useField } from "@rvf/react-router";

type ChildrenProps = {
  input: {
    name?: string;
    type?: string;
    defaultValue?: any;
    value?: string | number;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  };
  error: string | null;
  dirty: boolean;
};

type Props = {
  name: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  children: (field: ChildrenProps) => React.ReactNode;
};

export const Field = <T,>({ name, value, onChange, children }: Props) => {
  const field = useField<T>(name);

  const childrenProps: ChildrenProps = {
    input: field.getInputProps({ value, onChange }),
    error: field.error(),
    dirty: field.dirty(),
  };

  return (
    <div style={rootStyles}>
      {children(childrenProps)}
      {field.error() && <span style={errorStyles}>{field.error()}</span>}
    </div>
  );
};

const rootStyles = {
  display: "flex",
  flexDirection: "column",
  gap: 4,
} as const;

const errorStyles = {
  color: "red",
  fontSize: 12,
} as const;
