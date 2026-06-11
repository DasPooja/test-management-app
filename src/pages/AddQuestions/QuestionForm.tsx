import {
  Button,
  Paper,
  TextField,
} from "@mui/material";

const QuestionForm = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      <div className="flex flex-col gap-6">

        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-lg">
            Question 1/50
          </h3>

          <div className="flex gap-3">
            <Button size="small">
              + MCQ
            </Button>

            <Button size="small">
              CSV
            </Button>
          </div>
        </div>

        {/* Question */}
        <TextField
          multiline
          rows={6}
          placeholder="Type question here..."
          fullWidth
        />

        {/* Options */}
        <div>
          <p className="mb-4 font-medium">
            Type the options below
          </p>

          <div className="flex flex-col gap-4">
            {[1, 2, 3, 4].map((item) => (
              <TextField
                key={item}
                fullWidth
                placeholder={`Option ${item}`}
              />
            ))}
          </div>
        </div>

        {/* Solution */}
        <div>
          <p className="mb-4 font-medium">
            Add Solution
          </p>

          <TextField
            multiline
            rows={4}
            fullWidth
            placeholder="Type solution..."
          />
        </div>

        <div className="flex justify-between mt-6">
          <Button
            color="error"
            variant="contained"
          >
            Exit Test Creation
          </Button>

          <Button
            variant="contained"
          >
            Next
          </Button>
        </div>

      </div>
    </Paper>
  );
};

export default QuestionForm;