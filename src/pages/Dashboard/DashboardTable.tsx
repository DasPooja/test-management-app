import {
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

interface DashboardTableProps {
  tests: {
    id: number;
    name: string;
    subject: string;
    status: string;
    created_at: string;
  }[];
}

const DashboardTable = ({tests}: DashboardTableProps) => {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              Test Name
            </TableCell>

            <TableCell>
              Subject
            </TableCell>

            <TableCell>
              Status
            </TableCell>

            <TableCell>
              Created Date
            </TableCell>

            <TableCell align="center">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {tests.map((test) => (
            <TableRow key={test.id}>
              <TableCell>
                {test.name}
              </TableCell>

              <TableCell>
                {test.subject}
              </TableCell>

              <TableCell>
                <Chip
                  label={test.status}
                  color={
                    test.status === "live"
                      ? "success"
                      : "warning"
                  }
                  size="small"
                />
              </TableCell>

              <TableCell>
                {test.created_at}
              </TableCell>

              <TableCell align="center">
                <Tooltip title="Edit">
                  <IconButton>
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="View">
                  <IconButton>
                    <VisibilityIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Delete">
                  <IconButton color="error">
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DashboardTable;