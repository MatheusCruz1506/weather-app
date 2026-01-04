import { Card } from "./components/Card";
import { Header } from "./components/Header";

function App() {
  return (
    <>
      <div className="bg-gradiente-azul flex flex-col gap-12 min-h-screen justify-between">
        <Header />
        <main className="flex justify-center">
          <Card />
        </main>
        <footer className="mb-12 mx-auto text-[18px]">MATHEUS CRUZ 2025</footer>
      </div>
    </>
  );
}

export default App;
