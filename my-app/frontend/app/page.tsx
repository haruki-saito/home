import Image from "next/image";

export default async function Home() {
  // 👇 Spring API呼び出し
  const res = await fetch("http://localhost:8080/hello", {
    cache: "no-store",
  });
  const data = await res.text();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="text-3xl font-semibold">
            Springからのレスポンス👇
          </h1>

          {/* 👇 APIの結果表示 */}
          <p className="text-lg text-blue-500">
            {data}
          </p>
        </div>

      </main>
    </div>
  );
}