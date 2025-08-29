import Link from "next/link";
import { Flex, Text, Button } from "@chakra-ui/react";
import Script from "next/script";

export default function Footer() {
  return (
    <Flex
      as="footer"
      py={2}
      w="100%"
      h="full"
      bg="black"
      color="white"
      direction="column"
      justifyContent="center"
      alignItems="center"
    >
      <Text>
        本网站上的所有测试都基于{" "}
        <Link
          href="/MBTI-personality-test.pdf"
          target="_blank"
        >
          <Button
            colorScheme="primary"
            variant="link"
          >
            MBTI Personality Test
          </Button>
        </Link>
      </Text>
      <Text>
        by{" "}
        <Link
          href="https://dev.tekin.cn"
          target="_blank"
        >
          <Button
            colorScheme="primary"
            variant="link"
          >
            Tekin
          </Button>
        </Link>
       &nbsp; &nbsp;&nbsp;&nbsp;项目源码 {" "}
        <Link
          href="https://github.com/tekintian/mbti-personality-test"
          target="_blank"
        >
          <Button
            colorScheme="primary"
            variant="link"
          >
            GitHub
          </Button>
        </Link>
      </Text>
      <Script
          id="baidu-hm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var _hmt = _hmt || [];
              (function() {
                var hm = document.createElement("script");
                hm.src = "//hm.baidu.com/hm.js?b75391aec087f01ff25051f726ad15ed";
                var s = document.getElementsByTagName("script")[0]; 
                s.parentNode.insertBefore(hm, s);
              })();
            `,
          }}
        />
    </Flex>
    
  );
}
