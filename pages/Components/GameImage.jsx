import React, { useEffect, useState } from "react";
import gamesImg from "@/Data/Data";
function GameImage() {
  const [games, setGames] = useState();

  useEffect(() => {
    setGames(gamesImg);
  }, []);

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 p-4 mt-10">
      {games?.map((game) => (
        <div key={game.id} className="flex flex-col items-center">
          <img
            className=" hover:animate-bounce transition-all duration-150 cursor-pointer w-[50px] h-[50px]"
            src={game.image}
            alt=""
          />
          <h2>{game.name}</h2>
        </div>
      ))}
    </div>
  );
}

export default GameImage;
