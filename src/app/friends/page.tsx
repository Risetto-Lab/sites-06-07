import type { Metadata } from "next";
import FriendsHub from "@/components/FriendsHub";

export const metadata: Metadata = {
  title: "Meet the Friends — Little Brave Hearts",
  description:
    "Meet Milo the fox, Nia the rabbit, and Theo the badger — the three friends at the heart of the Little Brave Hearts picture-book series.",
};

export default function FriendsPage() {
  return <FriendsHub />;
}
