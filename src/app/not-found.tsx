import Link from "next/link";
export default function NotFound() {
  return (
    <main className="blockSection">
      <p className="micro">404</p>
      <h1 className="statusTitle">Page not found</h1>
      <Link href="/" className="btn primary">
        Return to portfolio
      </Link>
    </main>
  );
}
