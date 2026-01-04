export function Infos({
  cidade,
  estado,
  data,
  temperatura,
  vento,
  chuva,
  descricaoTempo,
  max,
  min,
  icon,
  umidade,
  pais,
}) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between">
        <div className="flex flex-col justify-between">
          <h1 className="leading-none text-3xl font-semibold">{cidade}</h1>
          <h2 className="text-2xl font-light opacity-80">
            {estado}, {pais}
          </h2>
        </div>
        <p className="text-[18px] opacity-80">{data}</p>
      </div>

      <div className="max-md:flex-col flex items-center justify-between gap-8">
        <div className="flex ">
          <img src={icon} alt={descricaoTempo} className=" w-30 h-30" />

          {/* Container da temperatura e descrição */}
          <div className="flex flex-col font-light leading-none">
            <div className="flex items-start">
              <span className="text-[120px]">{temperatura}</span>
              <span className="font-light mt-3 text-2xl">°C</span>
            </div>

            {/* Descrição com quebra de linha */}
            <p className="text-[18px] leading-tight max-w-[120px] break-words">
              {descricaoTempo}
            </p>
          </div>
        </div>

        <div className=" justify-between flex text-[18px] h-[80px] items-center justify-center gap-6">
          <div>
            <div className="text-[26px]">{`${max}°`}</div>
            <div className="text-[26px] opacity-60">{`${min}°`}</div>
          </div>

          <span className="bg-white w-[1px] min-h-full my-1 " />

          <div className="flex flex-col gap-1">
            <div className="flex justify-between gap-6">
              <div className="flex items-center gap-1">
                <img src="/air.svg" alt="" />
              </div>
              <p>{vento}</p>
            </div>

            <div className="flex justify-between gap-6">
              <div className="flex items-center gap-1">
                <img src="/rainy.svg" alt="" />
              </div>
              <p>{chuva}</p>
            </div>

            <div className="flex justify-between gap-6">
              <div className="flex items-center gap-1">
                <img src="/humidity.svg" alt="" />
              </div>
              <p>{umidade}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
