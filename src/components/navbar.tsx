import React from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "./ui/navigation-menu";
import Link from "next/link";
import { cn } from "@/lib/utils";

const NavBar = () => {
  return (
    <NavigationMenu className="w-full max-w-none p-4 shadow-lg rounded-b-xl">
      <div className="container mx-auto flex justify-between items-center px-4">
        <div className="flex items-center space-x-3">
          <img
            src="https://placehold.co/40x40/ffffff/000000?text=LOGO" 
            alt="Football Academy Logo"
            className="w-10 h-10 rounded-full border-2 border-white shadow-md"
          />
          <span className="text-black text-2xl font-extrabold tracking-tight font-inter">
           {/* Parashuram Football Academy */}
           পরশুরাম ফুটবল একাডেমি 
          </span>
        </div>

        <NavigationMenuList className="flex space-x-8">
          <NavigationMenuItem>
            <Link href="/"  passHref
                className={cn(
                  navigationMenuTriggerStyle(), 
                  "text-black transition duration-300 ease-in-out font-semibold text-lg py-2 px-3 rounded-md hover:bg-gray-300"
                )}
              >
                Home
              </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/about"  passHref
                className={cn(
                  navigationMenuTriggerStyle(),
                  "text-black transition duration-300 ease-in-out font-semibold text-lg py-2 px-3 rounded-md hover:bg-gray-300"
                )}
              >
                About
              </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/members"  passHref
                className={cn(
                  navigationMenuTriggerStyle(),
                  "text-black transition duration-300 ease-in-out font-semibold text-lg py-2 px-3 rounded-md hover:bg-gray-300"
                )}
              >
                News
              </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/members"  passHref
                className={cn(
                  navigationMenuTriggerStyle(),
                  "text-black transition duration-300 ease-in-out font-semibold text-lg py-2 px-3 rounded-md hover:bg-gray-300"
                )}
              >
                Players
              </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </div>
    </NavigationMenu>
  );
};

export default NavBar;
