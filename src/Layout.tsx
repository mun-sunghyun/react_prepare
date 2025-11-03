import React from "react";
import Hd from "./layout/Hd";
import Ft from "./layout/Ft";
import Quick from "./layout/Quick";

interface LayoutProps {
  children: React.ReactNode;
  id? : string;
}

const Layout: React.FC<LayoutProps> = ({ children, id }) => {
  return (
    <div className="layout-container" id={id}>
        <Hd cls="fixed top-0 start-0 w-full flex items-center justify-between bg-white z-50
        py-2 md:py-3 lg:py-4
        px-sm md:px-md lg:[padding-inline:clamp(1rem,4vw,80px)] xl:px-xl
        "/>
        

        <main className="layout-main">
            {children}
        </main>
        <Ft />
        <Quick />
    </div>
  );
};

export default Layout;