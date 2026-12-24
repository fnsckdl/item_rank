import { Notice } from "@/components/feedback";
import { Examples } from "@/components/help";
import { IdeaForm } from "@/components/idea-form";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-4 pb-16 sm:px-8 sm:pt-8">
      <IdeaForm compact />
      <div className="mt-8 space-y-8">
        <Notice>없는 주소입니다. 위에 아이템을 적어 찾아보세요.</Notice>
        <Examples />
      </div>
    </main>
  );
}
