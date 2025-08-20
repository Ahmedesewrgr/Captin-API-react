import React from "react";
import Navbar from "../components/Navbar";

type Props = {
  children: React.ReactNode;
  userType: "captain" | "owner" | "user";
};

const MainLayout: React.FC<Props> = ({ children, userType }) => {
  return (
    <>
     
      <Navbar  />

     
      <main className="container py-4">{children}</main>
    </>
  );
};

export default MainLayout;