"use client";

import React from "react";

import Head from "next/head";

const Home = ({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) => {
  return (
    <div className="container mx-auto p-3">
      <Head>
        <title>{title}</title>
        <link rel="icon" href="/favicon.png" />
      </Head>
      <div className="mx-auto mb-8 md:w-3/4">
        <div className="my-3 mb-2 md:mb-8">
          <h1 className="text-center font-heading text-3xl">{title}</h1>
        </div>

        {children}
      </div>
    </div>
  );
};

export default Home;
