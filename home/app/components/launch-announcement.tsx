import Link from "next/link";

export function LaunchAnnouncement() {
  return <div className="launch-banner">
    <strong>MVP launching soon</strong>
    <Link href="/waitlist">Join the waitlist <span aria-hidden="true">↗</span></Link>
  </div>;
}
