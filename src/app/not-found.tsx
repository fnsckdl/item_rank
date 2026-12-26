import { Message, Notice } from "@/components/feedback";
import { IdeaForm } from "@/components/idea-form";

export default function NotFound() {
  return (
    <main className="flex-1 pb-14">
      <div className="bg-sky">
        <div className="page-width pt-1 lg:pt-2">
          <IdeaForm compact />
        </div>
      </div>
      <Message>
        <Notice>없는 주소입니다. 위에 아이템을 적어 찾아보세요.</Notice>
      </Message>
    </main>
  );
}
