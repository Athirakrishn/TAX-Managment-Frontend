import React from "react";

const Header = () => {
  return (
    <header className="bg-gray-50 shadow-sm px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-blue-800">
          Tax Management System
        </h1>
        <p className="text-sm text-gray-500">
          Manage taxes, invoices & clients
        </p>
      </div>
      <div className="flex items-center gap-2 cursor-pointer">
        <div  className="rounded-4xl text-slate-700" size={28} />

        <div className="hidden md:block">
          <p className="text-sm font-semibold text-blue-800">
           LOGIN
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;