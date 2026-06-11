import { Paper } from "@mui/material";

const QuestionSummaryCard = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      <div className="flex justify-between">

        <div>
          <div className="inline-block px-3 py-1 rounded-full bg-[#151B54] text-white text-xs">
            Chapter Wise
          </div>

          <div className="mt-4 flex items-center gap-3">
            <h3 className="font-semibold text-lg">
              Chapter 1
            </h3>

            <span className="px-3 py-1 rounded-full bg-[#14B8A6] text-white text-xs">
              Easy
            </span>
          </div>

          <div className="mt-4 space-y-2 text-sm">
            <p>Subject : English</p>
            <p>Topic : Grammar, Writing</p>
            <p>Sub Topic : Application</p>
          </div>
        </div>

        <div className="flex items-end gap-4 text-sm text-gray-600">
          <span>60 Min</span>
          <span>50 Questions</span>
          <span>250 Marks</span>
        </div>

      </div>
    </Paper>
  );
};

export default QuestionSummaryCard;