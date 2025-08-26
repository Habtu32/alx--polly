import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function PollDetailPage({ params }: { params: { id: string } }) {
	const { id } = params;
	const poll = {
		id,
		question: "Your favorite JS framework?",
		options: ["Next.js", "Remix", "Nuxt", "SvelteKit"],
	};
	return (
		<div className="max-w-xl">
			<Card>
				<CardHeader>
					<CardTitle>{poll.question}</CardTitle>
				</CardHeader>
				<CardContent>
					<ul className="grid gap-2">
						{poll.options.map((opt) => (
							<li key={opt} className="flex items-center justify-between border rounded-md px-3 py-2">
								<span>{opt}</span>
								<Button size="sm" variant="outline">Vote</Button>
							</li>
						))}
					</ul>
				</CardContent>
				<CardFooter>
					<p className="text-xs text-neutral-500">ID: {poll.id}</p>
				</CardFooter>
			</Card>
		</div>
	);
} 