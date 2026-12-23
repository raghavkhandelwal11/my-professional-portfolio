import Link from "next/link";
import { Plate } from "@/components/plate";

export default function NotFound() {
  return (
    <section className="lost chart">
      <div className="lost-view"><Plate name="gap" text="a signal that drops out in the middle." /></div>
      <div className="wrap">
        <h1>No signal here.</h1>
        <p className="lead">This page doesn’t exist, or it moved.</p>
        <p><Link className="button" href="/">Go to the start</Link></p>
      </div>
    </section>
  );
}
