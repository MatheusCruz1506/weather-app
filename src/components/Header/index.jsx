export function Header() {
  return (
    <header className="max-md:text-[18px] max-md:px-6 bg-white/20 py-3 px-16 flex justify-between items-center text-2xl">
      <div className="flex items-center gap-5 max-sm: gap-2">
        <img src="/PartlyCloudy.svg" alt="" className="max-md: w-[52px] h-[52px]" />
        <p>WeatherApp</p>
      </div>
      <div className="flex">
        <a target="_blank" href="https://github.com/MatheusCruz1506">
          Github
        </a>
      </div>
    </header>
  );
}
