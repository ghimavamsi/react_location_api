type ButtonProps={
    label:string;
    color?:string;
}

const Button = ({label,color="primary"}:ButtonProps) => {
  return <button className={`btn btn-${color}`}>{label}</button>
}

export default Button;