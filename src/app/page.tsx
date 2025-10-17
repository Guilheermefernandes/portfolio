"use client";

import { useEffect } from "react";
import { useTheme } from "../../context/themeContext";
import { useRouter } from "next/navigation";

export default function Home() {

	const router = useRouter()

	const theme = useTheme()

	useEffect(() => {
		router.replace('/portfolio')
	}, [])

	return (
		<div className={`${theme?.value === "dark" ? "bg-black" : "bg-white"} h-screen w-screen`}>
			<button onClick={() => theme?.toggleTheme()}
					className={`${theme?.value === "dark" ? "text-white" : "text-black"}`}
				>
				Mudar tema
			</button>
		</div>
	);
}
