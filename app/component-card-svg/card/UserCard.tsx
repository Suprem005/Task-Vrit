import { Button } from "@/components/ui/button";
import Link from "next/link";

export interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

export default function UserCard({ user }: { user: User }) {
  return (
    <div className="border rounded-3xl hover:shadow-sm hover:cursor-pointer p-3 mb-3 flex flex-col items-start justify-center gap-2">
      <h3 className="font-sans text-md font-medium">Name: {user.name}</h3>
      <p className="font-sans text-sm font-medium">Email: {user.email}</p>
      <p className="font-sans text-sm font-medium">
        Company: {user.company.name}
      </p>

      <Link href={`/users/${user.id}`}>
        <Button>View Posts</Button>
      </Link>
    </div>
  );
}
