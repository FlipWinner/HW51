interface Props {
    number: number;
}

export const Slot: React.FC<Props> = ({number}) => {
    return (
        <div className="slot">{number}</div>
    );
};