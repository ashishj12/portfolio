import Link from "next/link";
export default function NotFound() {
  return (
    <main className="blockSection">
      <p className="label">404</p>
      <h1 className="statusTitle">Page not found</h1>
      <Link href="/" className="textLink">
        Return to portfolio
      </Link>
    </main>
  );
}
