import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-info-content ">
      <div className="container-element items-center flex py-3 gap-4 justify-end">
        <Link to="/login" className="text-neutral-content hover:underline">
          Sign in / Guest
        </Link>
        <Link to="/register" className="text-neutral-content hover:underline">
          Create Account
        </Link>
      </div>
    </header>
  );
}

export default Header;
