interface Props {
  items: string[];
}

const Breadcrumbs = ({ items }: Props) => {
  return (
    <div className="text-[16px] text-[#00000099]">
      {items.map((item, index) => (
        <span key={item}>
          {index === 0 ? (
            <span className="font-medium">{item}</span>
          ) : (
            <span>{item}</span>
          )}

          {index !== items.length - 1 && " / "}
        </span>
      ))}
    </div>
  );
};

export default Breadcrumbs;