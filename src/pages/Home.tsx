import DashboardLayout from "@/layouts/DashboardLayout";
import DynamicGrid from "@/components/DynamicGrid";
import DateRangePickerWithSubmit from "@/components/DateRangePickerWithSubmit";
import { Box, Typography } from "@mui/material";
import { Dayjs } from "dayjs";

const Home = () => {

    const handleSubmit = (start: Dayjs | null, end: Dayjs | null) => {
        console.log("Start:", start?.toString());
        console.log("End:", end?.toString());
    };


    const reportName = "PRODUCTION BOOKING";

    return (
        <DashboardLayout>
            <Box
                sx={{
                    padding: 1,
                    borderRadius: 0,
                    background: "linear-gradient(105deg, #9aa9c3ff, #d5d9e0ff, #9eb3cdff)",
                    border: "1px solid #cfd5df",
                    boxShadow: "0 6px 15px rgba(0,0,0,0.06)",
                    width: "100%",
                    maxHeight: "calc(100vh - 90px)",
                }}
            >
                
                <DateRangePickerWithSubmit onSubmit={handleSubmit} />
                
                <Box
                    mt={1}
                    sx={{
                        padding: 1,
                        borderRadius:2,
                        background: "linear-gradient(105deg, #d2def0ff, #a2c5f0ff)",
                        border: "1px solid #d6dce5",

                    }}
                >
                    <Typography sx={{textAlign:"center"}}>{reportName} 05/12/2025 17:15:30 NO OF RECORDS : 1 DATA RETRIEVAL TIME : 0.172 seconds</Typography>
                    <Typography sx={{textAlign:"center"}}>FROM :2025-12-5 TO :2025-12-5</Typography>
                    <DynamicGrid
                        data={[
                            [
                                "12/2/2025 1:41:21 PM IST",
                                "ASSEMBLY",
                                null,
                                "MONTHLY_PRODUCTION_PLAN",
                                "4675",
                                "adubey",
                                "adubey",
                                "adubey",
                                "adubey",
                                "adubey",
                                "adubey"
                            ]
                        ]}
                        headers={["TIME", "SHOP", "LINE", "METRIC", "VALUE", "USER", "USER", "USER", "USER", "USER", "USER"]}
                        reportName={reportName}
                        // maxWidth={isSideBarVisible ? "calc(100vw - 260px)" : "calc(100vw - 20px)"}
                    />
                </Box>

            </Box>
        </DashboardLayout>
    );
};

export default Home;

