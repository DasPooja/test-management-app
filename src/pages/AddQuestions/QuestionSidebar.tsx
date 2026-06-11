import { Paper } from "@mui/material";

const QuestionSidebar = () => {
  const questions = [1, 2, 3, 4, 5, 6];

  return (
    <Paper
      elevation={0}
      sx={{
        width: 220,
        p: 2,
        borderRadius: 3,
      }}
    >
      <div className="flex flex-col gap-4">

        <div>
          <h3 className="font-medium text-sm">
            Question Creation
          </h3>

          <p className="text-xs text-gray-500 mt-2">
            Total Questions : 50
          </p>
        </div>

        <div className="flex flex-col gap-2">
          {questions.map((item) => (
            <button
              key={item}
              className="
                h-10
                rounded-md
                border
                border-[#D1FAE5]
                bg-[#ECFDF5]
                text-[#059669]
                text-sm
              "
            >
              Question {item}
            </button>
          ))}
        </div>

      </div>
    </Paper>
  )
}

export default QuestionSidebar;