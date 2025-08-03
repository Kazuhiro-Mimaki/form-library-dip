type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

type Props = InputProps & {
  error?: string | null;
};

export const TextField = (props: Props) => {
  return <input style={styles(props)} {...props} />;
};

const styles = (props: Pick<Props, "error">) =>
  ({
    padding: 2,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: props.error ? "red" : "#ccc",
  }) as const;
