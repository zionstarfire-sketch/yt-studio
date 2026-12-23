import Link from 'next/link';
export default function NotFound() {
  return (<main><h1>Page not found</h1><p>That page doesn&apos;t exist (yet).</p><Link className="btn primary" href="/courses/">Go to the courses</Link></main>);
}
