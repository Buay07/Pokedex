import { BrowserRouter, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HeroUIProvider } from "@heroui/react";
import { ToastContainer } from "react-toastify";
import { lazy, Suspense } from "react";
import Loading from "./components/loading/loading";

const HomePage = lazy(() => import("./pages/home/home-page"));
const PokemonPage = lazy(() => import("./pages/pokemon/pokemon-page"));
const DetailPokemonPage = lazy(() => import("./pages/detail-pokemon/detail-pokemon-page"));

const queryClient = new QueryClient();

function App() {
  return (
    <HeroUIProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Suspense
            fallback={
              <div className="flex h-dvh w-full items-center justify-center">
                <Loading />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/pokemon" element={<PokemonPage />} />
              <Route path="/pokemon/:pokemonId" element={<DetailPokemonPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        <ToastContainer position="top-right" autoClose={3000} />
      </QueryClientProvider>
    </HeroUIProvider>
  );
}

export default App;
