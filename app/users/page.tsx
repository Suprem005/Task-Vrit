"use client";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import $axios from "@/lib/axios";
import { setUsers } from "@/redux/user/userSlice";
import { UserType } from "@/redux/user/userTypes";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import UserCard from "../component-card-svg/card/UserCard";

const UserListing = () => {
  const dispatch = useDispatch();
  const users = useSelector((state: { users: { users: UserType[] } }) => {
    return state.users.users;
  });
  const [loadingApi, setLoadingApi] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoadingApi(true);
        const res = await $axios.get("/users");
        dispatch(setUsers(res.data));
      } catch {
        setError("Error Fetching Data!.");
      } finally {
        setLoadingApi(false);
      }
    };
    fetchUsers();
  }, [dispatch]);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col p-8 gap-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold text-red-800">Users lists</h1>
        </div>
        <div className="flex gap-4">
          <Field>
            <Input
              id="input-button-group"
              placeholder="Type to search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            />
          </Field>
          <Link href={"/"}>
            <Button
              variant={"default"}
              className="flex items-center w-[100px] justify-center hover:cursor-pointer"
            >
              Home
            </Button>
          </Link>
        </div>
      </div>
      {loadingApi && <p>Loading users...</p>}
      {error && <p>{error}</p>}
      <div className="grid grid-cols-4 gap-6">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UserListing;
