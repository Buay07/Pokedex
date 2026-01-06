import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";
import { fetchPokemonDetail } from "../../services/pokemon-api-service";
import { formatNumber } from "../../utils/format";
import { getPokemonTypeColor } from "../../utils/pokemon-helper";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Button, Image } from "@heroui/react";
import Loading from "../../components/loading/loading";
import PokeballIcon from "../../components/icon/pokeball-icon";

const DetailPokemonPage = () => {
  const { pokemonId } = useParams();

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["detailPokemon", pokemonId],
    queryFn: () => fetchPokemonDetail(pokemonId || ""),
    enabled: Boolean(pokemonId),
    staleTime: Infinity,
  });

  if (pokemonId === undefined || parseInt(pokemonId) <= 0) {
    return pokemonId;
  }

  const prevId = parseInt(pokemonId) - 1;
  const nextId = parseInt(pokemonId) + 1;



  if (isLoading && isFetching) {
    return <Loading />;
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-2 justify-center font-bold h-screen">
        <PokeballIcon size={50} color="#dc0a2d" />
        <p className="text-primary text-2xl text-center ">
          Someting went wrong
        </p>
        <p className="text-center text-lg font-normal leading-7 text-default-500 sm:w-[500px] ">
          We couldn't fetch the Pokémon details at this time. Please try again
          later.
        </p>
        <Button color="primary" className="mt-4" as={Link} to="/pokemon">
          Back to Pokémon List
        </Button>
      </div>
    );
  }

  return (
    <div className="flex  min-h-screen  items-center justify-center w-full ">
      {data?.types.slice(0, 1).map((poke, index) => (
        <div
          key={index}
          className={`relative h-screen  md:h-full xl:h-screen w-full  flex flex-col  `}
          style={{ backgroundColor: getPokemonTypeColor(poke.type.name) }}
        >
          <div className=" right-5 top-5 absolute">
            <div className="flex  h-52 w-52 items-center justify-center opacity-10">
              <svg
                width="206"
                height="208"
                viewBox="0 0 206 208"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0"
              >
                <path
                  d="M127.762 104C127.762 117.676 116.676 128.762 103 128.762C89.3244 128.762 78.2381 117.676 78.2381 104C78.2381 90.3244 89.3244 79.2381 103 79.2381C116.676 79.2381 127.762 90.3244 127.762 104Z"
                  fill="white"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M103 208C155.393 208 198.738 169.257 205.947 118.857H145.035C138.917 136.169 122.407 148.571 103 148.571C83.5933 148.571 67.0835 136.169 60.9648 118.857H0.0532227C7.26235 169.257 50.6067 208 103 208ZM60.9648 89.1429H0.0532227C7.26235 38.7431 50.6067 0 103 0C155.393 0 198.738 38.7431 205.947 89.1429H145.035C138.917 71.8314 122.407 59.4286 103 59.4286C83.5933 59.4286 67.0835 71.8314 60.9648 89.1429ZM127.762 104C127.762 117.676 116.676 128.762 103 128.762C89.3244 128.762 78.2381 117.676 78.2381 104C78.2381 90.3244 89.3244 79.2381 103 79.2381C116.676 79.2381 127.762 90.3244 127.762 104Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>
          <div className="flex gap-2 m-3 items-center text-white">
            <Link to={"/pokemon"}>
              <Icon
                icon={"iconamoon:arrow-left-2-bold"}
                className="h-6 w-6 md:h-8 md:w-8 drop-shadow-xl"
              />
            </Link>
            <p className=" uppercase font-bold text-2xl md:text-4xl drop-shadow-xl tracking-wide">
              {data.name}
            </p>
            <p className="ml-auto font-bold text-2xl drop-shadow-xl">
              {formatNumber(data.id)}
            </p>
          </div>

          <div className=" relative flex items-center justify-center bg-white  w-full md:w-1/2 m-0 md:m-2 rounded-b-none rounded-t-3xl md:rounded-3xl mt-auto md:h-full">
            <div className=" bottom-[26rem] md:top-[50%] md:left-[98%]  flex   absolute items-center  w-full justify-evenly">
              <Link to={`/pokemon/${prevId}`}>
                <Icon
                  icon={"iconamoon:arrow-left-2-bold"}
                  className={`drop-shadow-2xl  text-white ${parseInt(pokemonId) === 1 ? "hidden" : ""
                    }`}
                  fontSize={50}
                />
              </Link>

              <Image
                isBlurred
                alt={data.name}
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`}
              />

              <Link to={`/pokemon/${nextId}`}>
                <Icon
                  icon={"iconamoon:arrow-right-2-bold"}
                  className="drop-shadow-2xl  text-white"
                  fontSize={50}
                />
              </Link>
            </div>
            <div className="flex flex-col items-center ">
              <div className="flex mt-20 xl:mt-5 justify-center gap-4">
                {data?.types.map((poke) => (
                  <p
                    key={poke.type.name}
                    className={`py-1 px-2 text-xs md:text-xl capitalize text-white font-bold rounded-xl`}
                    style={{ backgroundColor: getPokemonTypeColor(poke.type.name) }}
                  >
                    {poke.type.name}
                  </p>
                ))}
              </div>
              <div className="flex mt-5 md:mt-10 justify-center ">
                <p
                  className={` text-lg capitalize  font-bold md:text-2xl `}
                  style={{ color: getPokemonTypeColor(poke.type.name) }}
                >
                  About
                </p>
              </div>

              <div className="divide-x  w-full  flex md:flex-col xl:flex-row space-y-0 md:space-y-4 xl:space-y-0 h-full items-center mt-5 md:mt-10">
                <div className="flex-col justify-between flex  h-[4rem] md:h-[5rem]  w-full">
                  <div className="flex gap-2 justify-center items-center mt-4 ">
                    <Icon
                      icon={"material-symbols:weight"}
                      className="h-4 w-4 md:h-6 md:w-6 text-neutral-700"
                    />

                    <p className="text-neutral-700 text-sm md:text-xl">
                      {data.weight / 10} kg
                    </p>
                  </div>
                  <p className="text-neutral-500 text-xs text-center">Weight</p>
                </div>

                <div className=" flex-col justify-between flex  h-[4rem] md:h-[5rem]  w-full">
                  <div className="flex gap-2 justify-center items-center mt-4 ">
                    <Icon
                      icon={"majesticons:line-height"}
                      className="h-4 w-4 md:h-6 md:w-6 text-neutral-700"
                    />

                    <p className="text-neutral-700 text-sm md:text-xl">
                      {" "}
                      {data.height / 10} m
                    </p>
                  </div>
                  <p className="text-neutral-500 text-xs text-center">Height</p>
                </div>

                <div className="flex-col justify-between items-center flex  h-[4rem] w-full">
                  {data?.moves.slice(0, 2).map((poke, index) => (
                    <p
                      key={index}
                      className="text-neutral-700 text-sm capitalize md:text-xl"
                    >
                      {poke.move.name}
                    </p>
                  ))}

                  <p className="text-neutral-500 text-xs text-center ">Moves</p>
                </div>
              </div>

              <div className="mt-5 mx-5 md:mt-14 xl:mt-5">
                <p className=" text-neutral-700 text-sm md:text-lg text-center">
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Aliquam, obcaecati.
                </p>
              </div>

              <div className="flex my-5 md:my-6 justify-center ">
                <p
                  className={` text-lg capitalize md:text-2xl  font-bold`}
                  style={{ color: getPokemonTypeColor(poke.type.name) }}
                >
                  Base Stats
                </p>
              </div>

              <div className="flex  w-3/4 my-2 ">
                <div
                  className={`text-end  space-y-0  md:space-y-4 text-xs md:text-lg font-bold`}
                  style={{ color: getPokemonTypeColor(poke.type.name) }}
                >
                  <p>HP</p>
                  <p>ATK</p>
                  <p>DEF</p>
                  <p>SATK</p>
                  <p>SDEF</p>
                  <p>SPD</p>
                </div>
                <div className="mx-2 w-px bg-gray-200 h-auto"></div>
                <div className="flex-grow text-end text-xs  md:text-lg font-bold text-neutral-700 space-y-0 md:space-y-4">
                  {data.stats?.map((pokeSub, index) => (
                    <div
                      key={index}
                      className="flex justify-start items-center space-x-2"
                    >
                      <p className=" w-8 text-start">{pokeSub.base_stat}</p>
                      <div
                        className={`  w-full  h-1.5 md:h-2.5 rounded-full overflow-hidden bg-gray-100`}
                      >
                        <div
                          className={`  h-1.5 md:h-2.5 bg-${getPokemonTypeColor(
                            poke.type.name
                          )}`}
                          style={{
                            width: `${pokeSub.base_stat}px`,
                            backgroundColor: getPokemonTypeColor(poke.type.name),
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DetailPokemonPage;
