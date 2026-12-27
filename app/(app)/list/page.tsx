import type { Metadata } from "next";
import { MyList } from "./MyList";

export const metadata: Metadata = { title: "Your list · GameCom" };

// Page 4 of the design
export default function ListPage() {
  return <MyList />;
}
