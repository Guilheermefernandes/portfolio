"use client";

import NavBar from "../../../components/navBar";
import { useTheme } from "../../../context/themeContext";

export default function LayoutPortfolio({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const theme = useTheme()

  return (
      <div className={`flex px-10 py-10 gap-8 h-screen ${theme?.value === 'dark' ? "bg-dark-background-primary" : "bg-white"}`}>
        <div className={`h-auto w-80 rounded-default ${theme?.value === 'dark' ? "bg-dark-background-secondary" : "bg-white"} overflow-hidden`}>
            
			<div className="bg-red-500 w-auto h-28 flex items-end">
				<div className="w-20 h-20 bg-green-500 -mb-10 ml-8 rounded-full"></div>
			</div>
            
			<div className="p-4 mt-10">
				<div>
				<div 
					className={`${theme?.value === 'dark' ? "text-white" : "texte-black"} font-bold text-2xl`}>
					Guilherme Fernnades
				</div>
				</div>
				<button onClick={() => theme?.toggleTheme()}>
					Trocar tema
				</button>
			</div>
        </div>
        <div className="flex flex-col flex-1 h-auto">
          <NavBar/>
          <div className={`flex-1 mt-4 rounded-default p-4 ${theme?.value === 'dark' ? "bg-dark-background-secondary" : "bg-white"}`}>
            {children}
          </div>
        </div>
      </div>
  );
}
