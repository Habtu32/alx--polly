import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const mockPolls = [
	{ id: "1", question: "Your favorite JS framework?" },
	{ id: "2", question: "Tabs or spaces?" },
];

export default function PollsPage() {
	return (
		<div className="grid gap-4">
			<div className="flex items-center justify-between">
				<h1 className="text-xl font-semibold">Polls</h1>
				<Link href="/polls/new" className="text-sm underline">Create new</Link>
			</div>
			<div className="grid gap-4 md:grid-cols-2">
				{mockPolls.map((poll) => (
					<Link key={poll.id} href={`/polls/${poll.id}`}>
						<Card>
							<CardHeader>
								<CardTitle>{poll.question}</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-neutral-500 dark:text-neutral-400">View results and vote</p>
							</CardContent>
						</Card>
					</Link>
				))}
			</div>
		</div>
	);
} 