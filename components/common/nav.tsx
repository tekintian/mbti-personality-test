import Link from "next/link";
import { Flex, Button } from "@chakra-ui/react";
import { BiHistory } from "react-icons/bi";

export default function Nav() {
  return (
    <Flex
      as="nav"
      py={2}
      px={5}
      w="full"
      h={20}
      justifyContent="space-between"
      alignItems="center"
      overflowX="hidden"
    >
      <Flex
        gap={5}
        alignItems="center"
        overflowX="hidden"
      >
        <Link href="https://mbti.tekin.cn/">
          <Button
            colorScheme="black"
            variant="link"
            fontWeight="bold"
            textTransform="uppercase"
          >
           专业免费的 MBTI 性格测试
          </Button>
        </Link>
        {/* GitHub Repo stars */}
        <a
          href="https://dev.tekin.cn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            colorScheme="black"
            variant="link"
            fontWeight="bold"
            textTransform="uppercase">
              Dev
            </Button>
        </a>
      </Flex>
      <Link href="/test/result/history">
        <Button
          variant="solid"
          leftIcon={<BiHistory size={24} />}
        >
          测试历史
        </Button>
      </Link>
    </Flex>
  );
}
