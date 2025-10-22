import React from "react";
import { IoCreateOutline } from "react-icons/io5";
import { IoIosLogIn } from "react-icons/io";
import { useSession, signIn, signOut } from "next-auth/react";

function Header() {
  const { data: session } = useSession();

  return (
    <div className="flex justify-between p-4">
      <img className="w-[50px] rounded-full" src="/Imgs/Logo.jpg" alt="" />

      <div className="flex items-center gap-3">
        {!session ? (
          <button
            onClick={() => signIn()}
            className="bg-black p-3 rounded-full text-white cursor-pointer"
          >
            <span className="hidden sm:block"> Sign In</span>
            <IoIosLogIn className="block sm:hidden" />
          </button>
        ) : (
          <button
            onClick={() => signOut()}
            className="bg-black p-3 rounded-full text-white cursor-pointer"
          >
            <span className="hidden sm:block"> Sign Out</span>
            <IoIosLogIn className="block sm:hidden" />
          </button>
        )}

        <button className="bg-[#e88b00] p-3 rounded-full text-black cursor-pointer">
          <span className="hidden sm:block"> Create Post</span>
          <IoCreateOutline className="block sm:hidden" />
        </button>

        <img
          className="w-[50px] rounded-full"
          src={session?.user?.image || "/Imgs/Profle.jpg"}
          alt=""
        />
      </div>
    </div>
  );
}

export default Header;
