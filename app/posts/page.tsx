import Link from "next/link";
import { resolve } from "path";

export default async function PostsPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return (
    <div>
      <h1>게시글 목록</h1>
      <ul>
        <li>
          <Link href="/posts/1">첫 번쨰 포스트</Link>
        </li>
        <li>
          <Link href="/posts/2">두 번쨰 포스트</Link>
        </li>
      </ul>
    </div>
  );
}
