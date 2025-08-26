import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";

export default function NewPollPage() {
	return (
		<div className="max-w-xl mx-auto">
			<Card>
				<CardHeader>
					<CardTitle>Create a new poll</CardTitle>
				</CardHeader>
				<CardContent>
					<form className="grid gap-4">
						<div className="grid gap-2">
							<Label htmlFor="question">Question</Label>
							<Input id="question" placeholder="What's your question?" />
						</div>
						<div className="grid gap-2">
							<Label htmlFor="options">Options (one per line)</Label>
							<Textarea id="options" placeholder={"Option A\nOption B"} />
						</div>
						<Button type="submit">Create poll</Button>
					</form>
				</CardContent>
				<CardFooter>
					<p className="text-xs text-neutral-500">Submitting does nothing yet.</p>
				</CardFooter>
			</Card>
		</div>
	);
} 