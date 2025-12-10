import DashboardLayout from "@/layouts/DashboardLayout";
import {
    Box,
    Paper,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Typography,
    Snackbar,
    Alert,
    CircularProgress,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody
} from "@mui/material";
import { useState, useEffect } from "react";

const PALLET_ENGINE_INFO = () => {
    const [formData, setFormData] = useState({
        dropdown1: "", // Operation
        dropdown2: "", // Shop
        dropdown3: "", // Line
        textbox1: "",  // Pallet No
        textbox2: ""   // Engine No
    });

    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState({
        open: false,
        type: "success",
        message: ""
    });

    const [tableData, setTableData] = useState<any | null>(null);

    // Auto-clear when OPERATION changes
    useEffect(() => {
        setFormData((prev) => ({
            ...prev,
            dropdown2: "",
            dropdown3: "",
            textbox1: "",
            textbox2: ""
        }));
    }, [formData.dropdown1]);

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e: any) => {
    e.preventDefault();

    // Validation
    if (formData.dropdown1 === "") return showAlert("error", "Please select OPERATION.");
    if (formData.dropdown1 === "PALLET_INFO" && formData.textbox1 === "") return showAlert("error", "Please enter PALLET NO.");
    if (formData.dropdown1 === "ENGINE_INFO" && formData.textbox2 === "") return showAlert("error", "Please enter ENGINE NO.");

    setLoading(true);

    setTimeout(() => {
        setLoading(false);
        showAlert("success", "Data submitted successfully!");

        // Prepare result data
        const result = {
            palletNo: formData.textbox1 || "-",
            engineNo: formData.textbox2 || "-",
            serialNo: "SN12345",
            orderNo: "ORD56789",
            orderState: "IN_PROGRESS",
            levid: "LEV904",
            station: "STN-22"
        };

        // SET TABLE DATA
        setTableData(result);

        // PRINT TO CONSOLE
        console.log("Submitted Data:", result);

    }, 1500);
};

    const showAlert = (type: any, message: string) => {
        setAlert({ open: true, type, message });
    };

    const closeAlert = () => {
        setAlert({ ...alert, open: false });
    };

    // Conditional Visibility
    const hideAllExceptEngine = formData.dropdown1 === "ENGINE_INFO";
    const showPalletNo =
        formData.dropdown1 === "PALLET_INFO" ||
        formData.dropdown1 === "P_ENGAGE" ||
        formData.dropdown1 === "P_DISENGAGE";
    const showEngineNo =
        formData.dropdown1 === "ENGINE_INFO" ||
        formData.dropdown1 === "P_ENGAGE" ||
        formData.dropdown1 === "P_DISENGAGE";

    // LINE OPTIONS
    const assemblyLines = ["ASLB", "ASPT", "ASCH", "ASTG", "ASPL", "ASFA"];
    const machiningLines = ["MCCB", "MCCH"];
    const lineOptions =
        formData.dropdown2 === "MACHINING" ? machiningLines : assemblyLines;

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
                    minHeight: "calc(100vh - 90px)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center"
                }}
            >
                {/* Centered Form */}
                <Paper
                    elevation={6}
                    sx={{
                        padding: 3,
                        width: "90%",
                        maxWidth: 700,
                        borderRadius: 2,
                        background: "white",
                        marginTop: 4
                    }}
                >
                    <Typography variant="h5" align="center" gutterBottom>
                        PALLET & ENGINE INFO
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        {/* DROPDOWNS IN A ROW */}
                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                            {/* OPERATION */}
                            <FormControl sx={{ flex: 1, minWidth: 120 }} margin="normal">
                                <InputLabel>SELECT OPERATION</InputLabel>
                                <Select
                                    name="dropdown1"
                                    value={formData.dropdown1}
                                    label="SELECT OPERATION"
                                    onChange={handleChange}
                                >
                                    <MenuItem value="PALLET_INFO">PALLET NO INFO</MenuItem>
                                    <MenuItem value="ENGINE_INFO">ENGINE NO INFO</MenuItem>
                                    <MenuItem value="P_ENGAGE">PALLET ENGAGE</MenuItem>
                                    <MenuItem value="P_DISENGAGE">PALLET DISENGAGE</MenuItem>
                                </Select>
                            </FormControl>

                            {/* SHOP */}
                            {!hideAllExceptEngine && (
                                <FormControl sx={{ flex: 1, minWidth: 120 }} margin="normal">
                                    <InputLabel>SHOP NAME</InputLabel>
                                    <Select
                                        name="dropdown2"
                                        value={formData.dropdown2}
                                        label="SHOP NAME"
                                        onChange={handleChange}
                                    >
                                        <MenuItem value="ASSEMBLY">ASSEMBLY</MenuItem>
                                        <MenuItem value="MACHINING">MACHINING</MenuItem>
                                    </Select>
                                </FormControl>
                            )}

                            {/* LINE */}
                            {!hideAllExceptEngine && (
                                <FormControl sx={{ flex: 1, minWidth: 120 }} margin="normal">
                                    <InputLabel>LINE NAME</InputLabel>
                                    <Select
                                        name="dropdown3"
                                        value={formData.dropdown3}
                                        label="LINE NAME"
                                        onChange={handleChange}
                                    >
                                        {lineOptions.map((line) => (
                                            <MenuItem key={line} value={line}>
                                                {line}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            )}
                        </Box>

                        {/* TEXTBOXES IN A ROW */}
                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 1 }}>
                            {showPalletNo && (
                                <TextField
                                    sx={{ flex: 1, minWidth: 120 }}
                                    label="PALLET NO"
                                    name="textbox1"
                                    value={formData.textbox1}
                                    onChange={handleChange}
                                />
                            )}

                            {showEngineNo && (
                                <TextField
                                    sx={{ flex: 1, minWidth: 120 }}
                                    label="ENGINE NO"
                                    name="textbox2"
                                    value={formData.textbox2}
                                    onChange={handleChange}
                                />
                            )}
                        </Box>

                        {/* SUBMIT BUTTON */}
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            sx={{ mt: 2, py: 1 }}
                            disabled={loading}
                        >
                            {loading ? <CircularProgress size={26} sx={{ color: "white" }} /> : "Process"}
                        </Button>
                    </form>
                </Paper>

                {/* TABLE RESULT */}
                {tableData && (
                    <TableContainer
                        component={Paper}
                        sx={{ width: "95%", marginTop: 4, padding: 2 }}
                    >
                       

                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell><b>PALLET NO</b></TableCell>
                                    <TableCell><b>PSN NO</b></TableCell>
                                    <TableCell><b>ENGINE NO</b></TableCell>
                                    <TableCell><b>ORDER NO</b></TableCell>
                                    <TableCell><b>LEVID</b></TableCell>
                                    <TableCell><b>ORDER STATE</b></TableCell>
                                    <TableCell><b>CURRENT STATION</b></TableCell>                                       
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell>{tableData.palletNo}</TableCell>
                                    <TableCell>{tableData.psnNo}</TableCell>
                                    <TableCell>{tableData.engineNo}</TableCell>
                                    <TableCell>{tableData.orderNo}</TableCell>
                                    <TableCell>{tableData.levid}</TableCell>
                                    <TableCell>{tableData.orderState}</TableCell>
                                    <TableCell>{tableData.station}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}

                {/* ALERT MESSAGE */}
                <Snackbar open={alert.open} autoHideDuration={3000} onClose={closeAlert}>
                    <Alert severity={alert.type as any} variant="filled">
                        {alert.message}
                    </Alert>
                </Snackbar>
            </Box>
        </DashboardLayout>
    );
};

export default PALLET_ENGINE_INFO;
