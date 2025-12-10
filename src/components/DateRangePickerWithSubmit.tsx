import { Box, Button } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";

interface Props {
    onSubmit: (start: Dayjs | null, end: Dayjs | null) => void;
    startLabel?: string;
    endLabel?: string;
    buttonLabel?: string;
}

const DateRangePickerWithSubmit = ({
    onSubmit,
    startLabel = "From Date",
    endLabel = "To Date",
    buttonLabel = "Submit"
}: Props) => {

    const [startDate, setStartDate] = useState<Dayjs | null>(dayjs());
    const [endDate, setEndDate] = useState<Dayjs | null>(dayjs());

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: `calc(30%)`,
                padding: 1,
                borderRadius: 1,
                background: "linear-gradient(105deg, #d2def0ff, #a2c5f0ff)",
                border: "1px solid #d0d7e2",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                width: "100%",
            }}
        >
            <LocalizationProvider dateAdapter={AdapterDayjs}>

                {/* Start Date */}
                <DateTimePicker
                    label={startLabel}
                    value={startDate}
                    onChange={(value) => setStartDate(value)}
                    slotProps={{
                        textField: {
                            sx: {
                                minWidth: 100,
                                "& .MuiInputBase-root": {
                                    backgroundColor: "#ffffff",
                                    borderRadius: 2,
                                },
                                "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "#1976d2",
                                },
                                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "#1976d2",
                                },
                            },
                        },
                    }}
                />

                {/* End Date */}
                <DateTimePicker
                    label={endLabel}
                    value={endDate}
                    onChange={(value) => setEndDate(value)}
                    slotProps={{
                        textField: {
                            sx: {
                                minWidth: 100,
                                "& .MuiInputBase-root": {
                                    backgroundColor: "#ffffff",
                                    borderRadius: 2,
                                },
                                "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "#1976d2",
                                },
                                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "#1976d2",
                                },
                            },
                        },
                    }}
                />
 </LocalizationProvider>
                {/* Submit Button */}
                <Button
                    variant="contained"
                    sx={{
                        height: 44,
                        px: 4,
                        borderRadius: 2,
                        fontWeight: 600,
                        textTransform: "none",
                        backgroundColor: "#1976d2",
                        "&:hover": {
                            backgroundColor: "#125aa0",
                        },
                        boxShadow: "0px 3px 6px rgba(25,118,210,0.3)",
                    }}
                    onClick={() => onSubmit(startDate, endDate)}
                >
                    {buttonLabel}
                </Button>
        </Box>
    );
};

export default DateRangePickerWithSubmit;
