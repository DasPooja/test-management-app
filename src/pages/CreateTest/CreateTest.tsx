import { useState } from "react";
import { IoChevronDown } from "react-icons/io5";
import { TextField, MenuItem, Paper, FormControl, RadioGroup, FormControlLabel, Radio, Button } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppLayout from "../../components/layout/AppLayout";
import Breadcrumbs from "../../components/common/Breadcrumbs";
import { createTestSchema } from "../../schemas/createTestSchema";
import type { CreateTestFormData } from "../../schemas/createTestSchema";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../store/hooks";
import { setCurrentTest } from "../../store/testSlice";

const CreateTest = () => {
  const [selectedTab, setSelectedTab] =
  useState("Chapterwise");

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const tabs = [
  "Chapterwise",
  "PYQ",
  "Mock Test",
];

  const { 
    register, 
    handleSubmit, 
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createTestSchema)
  });

  console.log(errors);

  const correctAnswer = watch("correctAnswer");
  const noOfQuestions = watch("noOfQuestions");

  const totalMarks = (correctAnswer || 0) * (noOfQuestions || 0);

  const onSubmit = (data: CreateTestFormData) => {
    console.log("FORM SUBMITTED");
    console.log(data);
    dispatch(setCurrentTest(data));

    navigate("/tests/temp/questions");
  };

  return (
    <AppLayout>
      <Paper
        elevation={0}
        sx={{
          p: 2,
          backgroundColor: "#fff",
        }}
      >
        <div className="flex flex-col gap-4">

          <Breadcrumbs
            items={[
              "Test Creation",
              "Create Test",
              selectedTab,
            ]}
          />

          <div className="w-fit flex gap-6 border border-gray-300 rounded-xl py-1! mt-4! text-sm">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`
                  px-3! py-2! ml-2! rounded-lg text-sm transition-all
                  ${
                    selectedTab === tab
                      ? "bg-[#F8FAFF] text-[#384EC7] font-medium"
                      : "text-[#9CA3AF] font-normal hover:bg-gray-100"
                  }
                `}
              >
                {tab}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-2 gap-10"
          >
            {/* Subject */}
            <div>
              <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                Subject
              </label>

              <TextField
                select
                fullWidth
                defaultValue=""
                {...register("subject")}
                placeholder="Choose from Drop-down"
                slotProps={{
                  select: {
                    IconComponent: IoChevronDown,
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: 46,
                    borderRadius: "8px",
                  },
                }}
                error={!!errors.subject}
                helperText={errors.subject?.message}
              >
                <MenuItem disabled value="">
                  Choose from Drop-down
                </MenuItem>

                <MenuItem value="English">
                  English
                </MenuItem>

                <MenuItem value="Mathematics">
                  Mathematics
                </MenuItem>
              </TextField>
            </div>

            {/* Test Name */}
            <div>
              <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                Name of Test
              </label>

              <TextField
                fullWidth
                placeholder="Enter name of Test"
                {...register("testName")}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: 46,
                    borderRadius: "8px",
                  },
                }}
                error={!!errors.testName}
                helperText={errors.testName?.message}
              />
            </div>

            {/* Topic */}
            <div>
              <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                Topic
              </label>

              <TextField
                select
                fullWidth
                defaultValue=""
                {...register("topic")}
                placeholder="Choose from Drop-down"
                slotProps={{
                  select: {
                    IconComponent: IoChevronDown,
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: 46,
                    borderRadius: "8px",
                  },
                }}
                error={!!errors.topic}
                helperText={errors.topic?.message}
              >
                <MenuItem disabled value="">
                  Choose from Drop-down
                </MenuItem>

                <MenuItem value="English">
                  English
                </MenuItem>

                <MenuItem value="Mathematics">
                  Mathematics
                </MenuItem>
              </TextField>
            </div>

            {/* Sub Topic */}
            <div>
              <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                Sub Topic
              </label>

              <TextField
                select
                fullWidth
                defaultValue=""
                {...register("subTopic")}
                placeholder="Choose from Drop-down"
                slotProps={{
                  select: {
                    IconComponent: IoChevronDown,
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: 46,
                    borderRadius: "8px",
                  },
                }}
                error={!!errors.subTopic}
                helperText={errors.subTopic?.message}
              >
                <MenuItem disabled value="">
                  Choose from Drop-down
                </MenuItem>

                <MenuItem value="English">
                  English
                </MenuItem>

                <MenuItem value="Mathematics">
                  Mathematics
                </MenuItem>
              </TextField>
            </div>

            {/* Duration */}
            <div>
              <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                Duration (Minutes)
              </label>

              <TextField
                fullWidth
                placeholder="Enter the time"
                {...register("duration")}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: 46,
                    borderRadius: "8px",
                  },
                }}
                error={!!errors.duration}
                helperText={errors.duration?.message}
              />
            </div>

            <div>
              <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                Test Difficulty Level
              </label>

              <FormControl error={!!errors.difficulty}>
                <RadioGroup 
                  row
                  defaultValue=""
                  sx={{
                    gap: "90px",
                  }}
                >
                  <FormControlLabel
                    value="Easy"
                    control={
                      <Radio
                      {...register("difficulty")}
                        sx={{
                          color: "#7489FF",
                          "&.Mui-checked": {
                            color: "#7489FF",
                          },
                        }}
                      />
                    }
                    label="Easy"
                  />

                  <FormControlLabel
                    value="Medium"
                    control={
                      <Radio  
                        {...register("difficulty")}         
                        sx={{
                          color: "#7489FF",
                          "&.Mui-checked": {
                            color: "#7489FF",
                          },
                        }} 
                      />}
                    label="Medium"
                  />

                  <FormControlLabel
                    value="Difficult"
                    control={
                      <Radio
                        {...register("difficulty")}
                        sx={{
                          color: "#7489FF",
                          "&.Mui-checked": {
                            color: "#7489FF",
                          },
                      }}
                      />
                    }
                    label="Difficult"
                  />
                  {errors.difficulty && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.difficulty.message}
                    </p>
                  )}
                </RadioGroup>
              </FormControl>
            </div>

            <div className="col-span-2 mb-2!">
              <p className="mb-4! font-medium text-[16px] text-[#374151]">
                Marking Scheme:
              </p>

              <div 
                className="grid gap-10" 
                style={{
                  gridTemplateColumns: "150px 150px 150px 1fr 1fr",
                }}
              >
                <div> 
                  <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                    Wrong Answer
                  </label>
                  <TextField
                    type="number"
                    fullWidth
                    defaultValue={-1}
                    {...register("wrongAnswer", {
                      valueAsNumber: true,
                    })}
                    sx={{
                    "& .MuiOutlinedInput-root": {
                      height: 46,
                      borderRadius: "8px",
                    },
                  }}
                  />
                </div>

                <div> 
                  <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                    Unattempted
                  </label>
                  <TextField
                    type="number"
                    fullWidth
                    defaultValue={0}
                    {...register("unattempted", {
                      valueAsNumber: true,
                    })}
                    sx={{
                    "& .MuiOutlinedInput-root": {
                      height: 46,
                      borderRadius: "8px",
                    },
                  }}
                  />
                </div>

                <div> 
                  <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                    Correct Answer
                  </label>
                  <TextField
                    type="number"
                    fullWidth
                    defaultValue={+5}
                    {...register("correctAnswer", {
                      valueAsNumber: true,
                    })}
                    sx={{
                    "& .MuiOutlinedInput-root": {
                      height: 46,
                      borderRadius: "8px",
                    },
                  }}
                  />
                </div>

                <div> 
                  <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                    No of Questions
                  </label>
                  <TextField
                    placeholder="Ex: 10 Questions"
                    fullWidth
                    {...register("noOfQuestions", {
                      valueAsNumber: true,
                    })}
                    sx={{
                    "& .MuiOutlinedInput-root": {
                      height: 46,
                      borderRadius: "8px",
                    },
                  }}
                  />
                </div>

                <div> 
                  <label className="block mb-3! text-[16px] font-medium text-[#374151]">
                   Total Marks
                  </label>
                  <TextField
                    placeholder="Ex:250 Marks"
                    fullWidth
                    value={totalMarks}
                    disabled
                    sx={{
                    "& .MuiOutlinedInput-root": {
                      height: 46,
                      borderRadius: "8px",
                    },
                  }}
                  />
                </div>
              </div>
            </div>

            <div className="col-span-2 flex justify-end gap-4 mt-4! mb-8!">
              <Button
                variant="outlined"
                className="bg-[#F8FAFF]! px-10! rounded-md! border-0! text-[10px]"
              >
                Cancel
              </Button>

              <Button
                variant="contained"
                type="submit"
                className="bg-[#7489FF]! px-10! rounded-md! text-[10px]"
              >
                Next
              </Button>
            </div>
          </form>
        </div>
      </Paper>
    </AppLayout>
  );
};

export default CreateTest;