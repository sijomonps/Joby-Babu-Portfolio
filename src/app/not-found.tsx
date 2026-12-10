import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found wrap">
      <h1>Page not found.</h1>
      <Link className="primary-action" href="/">Return to the portfolio</Link>
    </main>
  );
}
