import { Button } from "@/components/ui/button";
import Link from "next/link";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-6xl font-bold text-gray-800 mb-2">404</h1>
      <p className="text-xl text-gray-600 mb-8">お探しのページは見つかりませんでした。</p>
      <Link href="/">
        <Button className="h-full rounded-lg bg-linear-to-b from-primary-400 to-primary-300">
          <span className="px-12 py-1 text-lg text-white font-hiragino ">ホームに戻る</span>
        </Button>
      </Link>
    </div>
  );
}

export default NotFound;