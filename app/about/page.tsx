import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <p>블로그 소개</p>
      {/** public/images/images.jpg => /images/images.jpg
       * <img src="">
       * eager : 바로 코딩
       * lazy : 스코롤 다운했을떄 이미지 근처를 랜더링할떄 로딩
       */}
      <Image
        src="/images/images.jpg"
        alt="개발자 프로필 사진"
        width={200}
        height={160}
        loading="eager"
      />
    </>
  );
}
