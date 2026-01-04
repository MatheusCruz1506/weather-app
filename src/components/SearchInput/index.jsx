export default function SearchInput({ value, onClick, onChange, onKeyDown }) {
  return (
    <div className="w-full max-w-md relative">
      <div className="relatieve flex items-center">
        <input
          value={value}
          onKeyDown={onKeyDown}
          onChange={onChange}
          type="text"
          placeholder="Buscar local..."
          className="w-full bg-transparent border-2 border-white rounded-full py-3 px-6 pr-14 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
        <button
          onClick={onClick}
          className="absolute right-2 bg-white rounded-full p-2 cursor-pointer hover:opacity-60"
        >
          <img src="/search.svg" alt="search" className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
