interface ButtonProps { // todo componente precisa ter props definidas, é boa pratica manter a props dentro do componentes
    text: string;
    onClick: () => void;
}

export const ButtonComponentExample = ({ text, onClick }: ButtonProps) => {
    return <button onClick={onClick}>{text}</button>;
};