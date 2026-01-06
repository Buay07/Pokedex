import { Button } from "@heroui/react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";

const HomePage = () => {
  const nav = useNavigate();
  return (
    <div className=" flex h-dvh w-full overflow-hidden bg-background">
      <main className="container mx-auto flex flex-1 flex-col items-center justify-center overflow-hidden px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className=" flex flex-col items-center justify-center gap-[18px] sm:gap-6"
        >
          <div className="text-center font-bold">
            <motion.p
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-primary text-7xl xs:text-8xl"
            >
              Pokédex
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-default-600 text-3xl xs:text-4xl"
            >
              Search, Learn, and Master Pokémon!
            </motion.p>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-center text-lg font-normal leading-7 text-default-500 sm:w-[600px] "
          >
            Discover detailed stats, moves, abilities, and evolutions of every
            Pokémon. Search, compare, and explore like never before!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              variant="shadow"
              color="primary"
              className="font-medium px-10 tracking-wider"
              radius="full"
              onPress={() => nav("/pokemon")}
            >
              Get Started
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default HomePage;
