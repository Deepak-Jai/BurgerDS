import React from "react";
import Layout from "../../components/Layouts/Layout";
import "../../styles/HomeStyle.css";
import Section2 from "./Section2";
import Section3 from "./Section3";
import Section4 from "./Section4";
import Section5 from "./Section5";
import Section6 from "./Section6";
import Section7 from "./Section7";
import Section8 from "./Section8";

const Home = () => {
  return (
    <>
      <Layout>
        {/* Home Section Hero Banner*/}
        <Section2 />

        {/* Home Section About */}
        <Section3 />

        {/* Home Section About Menu*/}
        <Section4 />

        {/* Home Section Promotion*/}
        <Section5 />

        {/* Home Section Shop*/}
        <Section6 />

        {/* Home Section Blog*/}
        <Section7 />

        {/* Home Section Contact*/}
        <Section8 />
      </Layout>
    </>
  );
};

export default Home;
