import AppLayout from "../../components/layout/AppLayout";

import QuestionSidebar from "./QuestionSidebar";
import QuestionSummaryCard from "./QuestionSummaryCard";
import QuestionForm from "./QuestionForm";

const AddQuestions = () => {
  return (
    <AppLayout>
      <div className="flex gap-6 h-full">

        <QuestionSidebar />

        <div className="flex-1 flex flex-col gap-4">
          <QuestionSummaryCard />

          <QuestionForm />
        </div>

      </div>
    </AppLayout>
  );;
};

export default AddQuestions;