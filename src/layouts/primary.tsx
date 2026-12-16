import React from "react";

export function PrimaryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[54rem] flex-col px-5 sm:px-8">
      {children}
    </div>
  );
}
