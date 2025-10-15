// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
import { Header } from "./components/Header";
import ProductList from "./components/ProductList";

function App() {

  return (
    <main className='flex flex-col min-h-full w-full items-center justify-start'>
      <Header />
      <ProductList />
    </main>

  );
}

export default App