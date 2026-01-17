"use client";
import { Button } from "@repo/ui/components/ui/button";

export default function Home() {
	return (
		<main>
			<Button onClick={() => console.log("teste 2")} variant="default">
				teste 2
			</Button>
			<p className="text-red-500">teste 3</p>
		</main>
	);
}
