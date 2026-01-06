import PokeballIcon from "../icon/pokeball-icon";

const Loading = () => {
  return (
    <div className="absolute inset-0 bg-slate-500/10 w-full h-full flex justify-center items-center rounded-xl">
      <PokeballIcon size={50} className="animate-spin" color="#dc0a2d" />
    </div>
  );
};

export default Loading;
