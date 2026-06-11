import { useState } from "react";
import { IoSearch } from "react-icons/io5";
import { Button, Paper, TextField, InputAdornment } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";

import AppLayout from "../../components/layout/AppLayout";
import DashboardTable from "./DashboardTable";



const Dashboard = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const tests = [
    {
      id: 1,
      name: "Mathematics Mock Test",
      subject: "Mathematics",
      status: "draft",
      created_at: "06 Jun 2026",
    },
    {
      id: 2,
      name: "English Grammar Test",
      subject: "English",
      status: "live",
      created_at: "05 Jun 2026",
    },
    {
      id: 3,
      name: "Science Practice Test",
      subject: "Science",
      status: "draft",
      created_at: "04 Jun 2026",
    },
  ];

  const filteredTests = tests.filter((test) =>
    test.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return  (
    <AppLayout> 
      <div className="flex flex-col gap-2">
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 3,
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-end">
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() =>
                navigate("/tests/create")
              }
            >
              Create New Test
            </Button>
          </div>
          {/* Search */}
          <TextField
            fullWidth
            placeholder="Search test by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IoSearch
                      size={18}
                      color="gray"
                    />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              mt: 2,
              "& .MuiOutlinedInput-root": {
                borderRadius: "30px",
                backgroundColor: "#fff",
                height: 50
              },
            }}
          />
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <DashboardTable tests={filteredTests} />
        </Paper>
      </div>
    </AppLayout>
  );
};

export default Dashboard;