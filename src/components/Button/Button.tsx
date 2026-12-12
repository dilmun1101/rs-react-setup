interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClick?: () => void;
}

function Button({ onClick, ...rest }: Props) {
  return <button onClick={onClick} {...rest} />;
}

export default Button;
