import Link from "next/link";

export default function Logo({ href }: Readonly<{ href: string }>) {
  return (
    <Link
      href={href}
      className="display whitespace-nowrap py-2 text-xl text-white hover:text-orange"
    >
      Jakub Owczarek
    </Link>
  );
}
