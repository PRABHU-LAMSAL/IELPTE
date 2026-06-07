import { ReadingTestInterface } from "@/components/test/reading-test-interface";

interface ReadingTestPageProps {
  params: Promise<{ testId: string }>;
}

export default async function ReadingTestPage({
  params,
}: ReadingTestPageProps) {
  const { testId } = await params;
  void testId;

  return <ReadingTestInterface />;
}
