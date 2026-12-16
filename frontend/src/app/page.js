import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Full Stack Assessment Starter Project</h1>
      <p>This is a Next.js application with a backend API.</p>
      <Image src="/logo.png" alt="Logo" width={200} height={200} />
    </div>
  );
}
