import Link from "next/link";

export default function Navbar() {
	return (
		<header className="w-full border-b border-neutral-200 dark:border-neutral-800">
			<div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
				<Link href="/" className="font-semibold">Polly</Link>
				<nav className="flex items-center gap-4 text-sm">
					<Link href="/polls">Polls</Link>
					<Link href="/polls/new">New Poll</Link>
					<Link href="/auth/sign-in">Sign in</Link>
				</nav>
			</div>
		</header>
	);
} 