import React from "react";
import { MapPin } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50">
      {/* SBB Red Bar */}
      <div className="w-full bg-[#e2001a]">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3 text-white">
              <div className="flex items-center justify-center w-9 h-9 bg-black/10 rounded-md">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-base font-semibold tracking-tight">Zurich Day Planner</span>
            </div>
          </div>
        </div>
      </div>
      {/* Subtle divider */}
      <div className="w-full border-b border-gray-200 bg-white"></div>
    </header>
  );
};

export default Header;
