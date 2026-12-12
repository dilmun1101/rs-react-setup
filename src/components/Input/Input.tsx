interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  labelText?: string;
}

function Input({ labelText, id, ...rest }: Props) {
  return (
    <div>
      <label htmlFor={id}>{labelText}</label>
      <input id={id} {...rest} />
    </div>
  );
}

export default Input;
