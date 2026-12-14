/**
 * Client Component롤 정의
 */
"use client";

import { useState } from "react";

export default function LikeButton() {
  // 좋아요 상태
  const [likes, setlikes] = useState(0);

  // 클릭할떄마다 상태(likes)를 변경하고 화면 갱신
  return <button onClick={() => setlikes(likes + 1)}>👍{likes}</button>;
}
