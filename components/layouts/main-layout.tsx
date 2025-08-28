import Head from "next/head";
import { ReactNode } from "react";
import { Flex, Box } from "@chakra-ui/react";

import Nav from "../common/nav";
import Footer from "../common/footer";

interface MainLayoutProps {
  children: ReactNode;
  hideBackground?: boolean
}

export default function MainLayout(props: MainLayoutProps) {
  return (
    <>
      <Head>
        <title>免费 MBTI 测试入口 | 基于 MBTI 理论，科学认知自我性格</title>
        <meta  name="description" content="免费参与专业 MBTI 性格测试，本页面所有测试基于 MBTI 理论开发，通过科学测试流程生成精准结果，助力你深度了解自身性格，提升自我认知。"
        />
        <meta  name="keywords" content="MBTI 性格测试, MBTI 测试, MBTI 性格测试入口, 免费 MBTI 测试"
        />
        <meta  name="author" content="Tekin" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
        <link
          rel="icon"
          href="/favicon.ico"
        />
      </Head>
      {/* linear-gradient(to bottom, rgba(66, 152, 255, 1) 0%, rgba(66, 152, 255, 0.6) 80px, rgba(127, 187, 255, 0.6), rgba(244, 244, 180, 0.6), rgba(252, 242, 59, 0.6)) */}
      <Box
        w="full"
        minH="100vh"
        background={props.hideBackground ? 'transparent' : 'linear-gradient(to bottom, rgb(17 188 106) 0%, #2fae39 80px, rgb(255 255 255), rgba(244, 244, 180, 0.6), rgb(116 212 153 / 60%))'}
      >
        <Nav />
        <Flex
          as="main"
          w="100%"
          minH="calc(100vh - 80px)"
          justifyContent="center"
          alignItems="center"
          position="relative"
        >
          {props.children}
        </Flex>
      </Box>
      <Footer />
    </>
  );
}
