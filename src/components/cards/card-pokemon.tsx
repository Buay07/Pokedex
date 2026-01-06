import { Link } from "react-router";
import { Species } from "../../types/pokemon";
import { Image, Skeleton } from "@heroui/react";
import { formatNumber } from "../../utils/format";

import { getPokemonIdFromUrl } from "../../utils/pokemon-helper";

interface CardPokemonProps extends Species {
  isLoading?: boolean;
}

const CardPokemon = ({ name, url, isLoading }: CardPokemonProps) => {
  const number = getPokemonIdFromUrl(url);

  if (isLoading) {
    return (
      <div className=" relative rounded-xl bg-white shadow  w-[200px] h-[200px] lg:w-[250px]  lg:h-[250px]">
        <div className="flex flex-wrap justify-center items-center">
          <div className="w-full flex justify-end mt-2 me-3">
            <Skeleton className="w-10 h-4  rounded-2xl  " />
          </div>
          <div className="mt-1.5 flex justify-center mx-auto  z-10">
            <Skeleton className=" lg:w-[180px] lg:h-[180px] w-[130px] h-[130px] rounded-xl " />
          </div>
          <div className="  bottom-0  absolute rounded-xl w-full bg-zinc-100  pt-6 xl:pt-8 pb-1  text-default-600  ">
            <div className="flex justify-center ">
              <Skeleton className="w-40 h-6  rounded-2xl mb-1  " />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link to={`/pokemon/${number}`}>
      <div className=" relative rounded-xl bg-white shadow   w-[200px] h-[200px] lg:w-[250px]  lg:h-[250px] transition-transform duration-300 hover:scale-105 hover:shadow-xl group">
        <div className="flex flex-wrap justify-center items-center">
          <div className="w-full text-end me-3 mt-1.5 text-neutral-500 text-sm">
            <p>{formatNumber(number)}</p>
          </div>
          <div className="mt-1.5 flex justify-center mx-auto  z-10 transition-transform duration-300 group-hover:scale-110">
            <Image
              isBlurred
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${number}.png`}
              alt={name}
              className=" lg:w-[180px] lg:h-[180px] w-[130px] h-[130px] "
            />
          </div>
          <div className="  bottom-0 absolute rounded-xl w-full bg-zinc-100  pt-6 xl:pt-8 pb-1 text-center text-default-600  ">
            <p className=" text-sm xl:text-lg font-bold tracking-wide uppercase">
              {name}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CardPokemon;
