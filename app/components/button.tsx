type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

type Props = ButtonProps & {
  children: React.ReactNode;
};

export const Button = ({ children, disabled, ...props }: Props) => {
  return (
    <button style={styles({ disabled })} {...props}>
      {children}
    </button>
  );
};

const styles = (props: Pick<Props, "disabled">) =>
  ({
    padding: 2,
    border: "1px solid #ccc",
    background: props.disabled ? "#ccc" : "blue",
    color: props.disabled ? "#666" : "white",
    cursor: props.disabled ? "not-allowed" : "pointer",
  }) as const;
