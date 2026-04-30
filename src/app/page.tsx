import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Home</h1>
      <Link href="/dashboard">Go to Dashboard</Link>
    </div>
  );
}