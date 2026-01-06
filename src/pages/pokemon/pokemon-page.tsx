import {
  Input,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Button,
  RadioGroup,
  Radio,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import {
  fetchPokemonByNameOrNumber,
  fetchPokemonList,
} from "../../services/pokemon-api-service";
import CardPokemon from "../../components/cards/card-pokemon";
import PokeballIcon from "../../components/icon/pokeball-icon";
import Loading from "../../components/loading/loading";

const PokemonPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const offset = parseInt(searchParams.get("offset") || "0");
  const limit = parseInt(searchParams.get("limit") || "10");

  const [selecteSearchBy, setSelecteSearchBy] = useState<"number" | "name">(
    "number"
  );
  const [searchValue, setSearchValue] = useState<string>("");
  const [submittedValue, setSubmittedValue] = useState<string>("");

  const currentUrl = `/?offset=${offset}&limit=${limit}`;

  const pokemonListQuery = useQuery({
    queryKey: ["pokeList", offset, limit],
    queryFn: () => fetchPokemonList(currentUrl),
    staleTime: Infinity,
    placeholderData: (previousData) => previousData,
  });

  const searchPokemonQuery = useQuery({
    queryKey: ["searchPokemon", submittedValue],
    queryFn: () => fetchPokemonByNameOrNumber(submittedValue),
    enabled: Boolean(submittedValue),
    staleTime: Infinity,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedValue(searchValue.trim());
  };

  const handleNext = () => {
    setSearchParams({ offset: (offset + limit).toString(), limit: limit.toString() });
  };

  const handlePrevious = () => {
    const newOffset = Math.max(0, offset - limit);
    setSearchParams({ offset: newOffset.toString(), limit: limit.toString() });
  };

  const isLoading = useMemo(() => {
    return pokemonListQuery.isLoading ||
    pokemonListQuery.isFetching ||
    searchPokemonQuery.isFetching ||
    searchPokemonQuery.isLoading;
  }, [pokemonListQuery.isLoading, pokemonListQuery.isFetching, searchPokemonQuery.isFetching, searchPokemonQuery.isLoading]);

  const showSearchResult = useMemo(() => submittedValue.length > 0, [submittedValue]);

  return (
    <div className="min-h-dvh w-full bg-primary flex flex-col">
      <div className="text-5xl font-medium p-5 text-background flex justify-between flex-wrap gap-2 items-center">
        <div className="flex items-center gap-4">
          <PokeballIcon />
          <p className="font-bold">Pokédex</p>
        </div>
        <div className="flex w-full md:w-fit items-center gap-2">
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 w-full md:w-fit"
          >
            <Input
              type={selecteSearchBy === "number" ? "number" : "text"}
              radius="full"
              classNames={{
                inputWrapper: "shadow-inner",
                input: "caret-black text-[17px] text-default-700",
                clearButton: "text-primary",
              }}
              placeholder={`Search by ${selecteSearchBy === "number" ? "number" : "name"
                }`}
              className="w-full md:w-[320px]"
              value={searchValue}
              onValueChange={setSearchValue}
              onClear={() => {
                setSearchValue("");
                setSubmittedValue("");
              }}
            />

            <Button
              type="submit"
              variant="solid"
              className="bg-white shadow-inner"
              radius="full"
              isIconOnly
            >
              <Icon
                className="text-primary size-5"
                icon="material-symbols:search-rounded"
              />
            </Button>
          </form>
          <Popover
            classNames={{
              content: "shadow-xl border-2 border-primary-300 bg-primary",
            }}
          >
            <PopoverTrigger>
              <Button
                radius="full"
                className="bg-white shadow-inner"
                variant="solid"
                isIconOnly
              >
                <Icon
                  className="text-primary size-5"
                  icon={
                    selecteSearchBy === "number"
                      ? "mingcute:hashtag-fill"
                      : "ph:text-a-underline-bold"
                  }
                />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="flex items-start flex-col gap-2">
              <p className="font-semibold text-white text-lg">Search by:</p>
              <div className="bg-white rounded-xl w-full p-5 mb-2">
                <RadioGroup
                  color="primary"
                  value={selecteSearchBy}
                  onValueChange={(value) => {
                    setSelecteSearchBy(value as "number" | "name");
                    setSearchValue("");
                  }}
                >
                  <Radio value="number">Number</Radio>
                  <Radio value="name">Name</Radio>
                </RadioGroup>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      <div className="bg-white mb-5 mx-5 h-full flex justify-center items-center flex-grow p-5 rounded-xl relative">
        {showSearchResult ? (
          searchPokemonQuery.isFetching ? (
            <Loading />
          ) : (
            <div className="flex flex-1 flex-col items-center justify-between h-full">
              <div className="flex flex-wrap justify-center items-center p-2 my-5 gap-6">
                {searchPokemonQuery.data ? (
                  <CardPokemon
                    name={searchPokemonQuery.data.name}
                    url={searchPokemonQuery.data.id}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 justify-center font-bold">
                    <PokeballIcon size={50} color="#dc0a2d" />
                    <p className="text-primary text-2xl text-center ">
                      No Pokémon Found
                    </p>
                    <p className="text-center text-lg font-normal leading-7 text-default-500 sm:w-[500px] ">
                      We couldn't find any Pokémon matching your search. Please
                      try a different name or number.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )
        ) : pokemonListQuery.isLoading ? (
          <Loading />
        ) : (
          <div className="flex flex-1 flex-col items-center justify-between h-full">
            <div className="flex flex-wrap justify-center items-center p-2 my-5 gap-6">
              {pokemonListQuery.data?.results.map((pokemon) => (
                <CardPokemon
                  key={pokemon.name}
                  name={pokemon.name}
                  url={pokemon.url}
                />
              ))}
            </div>
            <div className="flex gap-4 mt-4">
              <Button
                color="primary"
                isDisabled={!pokemonListQuery.data?.previous || isLoading}
                onPress={handlePrevious}
              >
                Previous
              </Button>
              <Button
                color="primary"
                isDisabled={!pokemonListQuery.data?.next || isLoading}
                onPress={handleNext}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PokemonPage;
