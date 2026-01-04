export function Day({ diaDaSemana, min, max, icon }) {
  return (
    <div className="flex flex-col items-center">
      <p>{diaDaSemana}</p>
      <img src={icon} alt="" />
      <div className="flex gap-1">
        <div className="text-[20px]">{`${max}°`}</div>
        <div className="text-[20px] opacity-60">{`${min}°`}</div>
      </div>
    </div>
  );
}
